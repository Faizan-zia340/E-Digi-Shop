import { formatPrice, displayTitle, productImage } from "../../utils/productDisplay";
import { validId } from "../../utils/security";
import { safeParse } from "../../utils/session";
import { useNavigate } from "react-router";
import Layout from "../../components/layout/Layout";
import { useContext, useEffect, useState } from "react";
import myContext from "../../context/myContext";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { addToCart, deleteFromCart } from "../../redux/cartSlice";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { ProductGridSkeleton, EmptyState } from "../../components/ui/States";

// Firebase imports
import { auth, fireDB } from "../../firebase/FirebaseConfig";
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

const AllProduct = () => {
  const navigate = useNavigate();
  const context = useContext(myContext);
  const { getAllProduct, loading } = context;

  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);
  const [unsubscribeWishlist, setUnsubscribeWishlist] = useState(null);

  // Track logged-in user
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser || null);
    });
    return () => unsub();
  }, []);

  // Real-time wishlist sync
  useEffect(() => {
    if (unsubscribeWishlist) {
      unsubscribeWishlist();
      setUnsubscribeWishlist(null);
    }

    if (user?.uid) {
      const wishlistRef = collection(fireDB, "wishlists", user.uid, "items");
      const unsub = onSnapshot(wishlistRef, (snapshot) => {
        const ids = [];
        snapshot.forEach((doc) => ids.push(doc.id));
        setWishlist(ids);
      });
      setUnsubscribeWishlist(() => unsub);
      return () => unsub();
    } else {
      setWishlist(safeParse("wishlist", []));
    }
  }, [user]);

  // Keep guest wishlist locally
  useEffect(() => {
    if (!user) {
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }
  }, [wishlist, user]);

  // Toggle wishlist
  const toggleWishlist = async (item) => {
    const pid = String(item.id); if (!validId(pid)) return;

    if (!user) {
      if (wishlist.includes(pid)) {
        setWishlist((prev) => prev.filter((id) => id !== pid));
        toast(" Removed from wishlist");
      } else {
        setWishlist((prev) => [...prev, pid]);
        toast.success(" Added to wishlist");
      }
      return;
    }

    const wasWishlisted = wishlist.includes(pid);
    const previous = wishlist;
    setWishlist(wasWishlisted ? wishlist.filter((id) => id !== pid) : [...wishlist, pid]);
    try {
      const itemRef = doc(fireDB, "wishlists", user.uid, "items", pid);
      if (wasWishlisted) await deleteDoc(itemRef);
      else await setDoc(itemRef, { productId: pid, addedAt: Date.now() });
      toast.success(wasWishlisted ? " Removed from wishlist" : " Added to wishlist");
    } catch (error) {
      setWishlist(previous);
      console.error("Error updating wishlist:", error);
      toast.error("Wishlist could not be updated");
    }
  };

  const addCart = (item) => {
    dispatch(addToCart(item));
    toast.success(" Added to cart");
  };

  const deleteCart = (item) => {
    dispatch(deleteFromCart(item));
    toast(" Removed from cart");
  };

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <Layout>
      <div className="py-14 bg-[#FAF8F3] min-h-screen">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 text-4xl font-extrabold text-ink tracking-wide"
        >
          Explore All Products
        </motion.h1>

        <div className="container mx-auto px-4 sm:px-6">
          {loading && getAllProduct.length === 0 ? <ProductGridSkeleton /> : getAllProduct.length === 0 ? <EmptyState title="No products available" text="Products could not be loaded right now. Please refresh the page or check again shortly." /> : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10"
          >
            {getAllProduct.map((item, index) => {
              const { id, title, price, productImageUrl } = item;
              const isInCart = cartItems.some((p) => p.id === id);
              const isWishlisted = wishlist.includes(id.toString());

              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                  className="relative rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-2xl border border-gray-200"
                >
                  {/*  Wishlist Heart */}
                  <motion.div
                    onClick={() => toggleWishlist(item)}
                    whileTap={{ scale: 0.9 }}
                    className="absolute top-3 right-3 z-10 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow cursor-pointer"
                  >
                    <Heart
                      size={22}
                      className={`transition-all duration-300 ${
                        isWishlisted ? "fill-red-500 text-red-500" : "text-gray-500"
                      }`}
                    />
                  </motion.div>

                  {/* Product Image */}
                  <div className="relative group">
                    <img
                      src={productImage(item)} loading="lazy" decoding="async" width="800" height="600"
                      alt={displayTitle(title)}
                      onClick={() => navigate(`/productinfo/${id}`)}
                      className="aspect-[4/3] w-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-110 cursor-pointer"
                    />
                    <div className="absolute inset-x-3 bottom-3 flex gap-2">
                      {isInCart ? (
                        <button
                          onClick={() => deleteCart(item)}
                          className="bg-red-500 hover:bg-red-600 text-white font-semibold flex-1 py-2 px-3 text-sm text-center rounded-full transition-all shadow-md"
                        >
                          Remove from Cart
                        </button>
                      ) : (
                        <button
                          onClick={() => addCart(item)}
                          className="bg-accent hover:bg-[#D19400] text-ink font-semibold flex-1 py-2 px-3 text-sm text-center rounded-full transition-all shadow-md"
                        >
                          Add to Cart
                        </button>
                      )}
                      <button
                        onClick={() => navigate(`/productinfo/${id}`)}
                        className="bg-white text-ink font-semibold flex-1 py-2 px-3 text-sm text-center rounded-full shadow-md hover:bg-[#EEF1F3] transition-all"
                      >
                        View Details
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-5 text-center">
                    <h1 className="text-lg font-bold text-gray-800 truncate">
                      {title}
                    </h1>
                    <p className="text-xl font-extrabold text-[#8A5F00] mt-1">
                      {formatPrice(item)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AllProduct;
