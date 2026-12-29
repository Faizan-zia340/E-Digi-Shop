import { formatPrice, displayTitle, displayCategory, productImage } from "../../utils/productDisplay";
import { safeParse } from "../../utils/session";
import { useNavigate, useParams } from "react-router";
import Layout from "../../components/layout/Layout";
import { useContext, useEffect, useState } from "react";
import myContext from "../../context/myContext";
import { ProductGridSkeleton, EmptyState } from "../../components/ui/States";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, deleteFromCart } from "../../redux/cartSlice";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { fireDB } from "../../firebase/FirebaseConfig";
import { doc, setDoc, deleteDoc } from "firebase/firestore";
import { validCategory, validId } from "../../utils/security";

const CategoryPage = () => {
  const { categoryname } = useParams();
  const context = useContext(myContext);
  const { getAllProduct, loading, user } = context;

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);

  //  Filter product by category
  const safeCategory = validCategory(categoryname) ? String(categoryname).toLowerCase() : "";
  const filterProduct = safeCategory ? (getAllProduct || []).filter((obj) => String(obj.category || "").toLowerCase() === safeCategory) : [];

  //  Wishlist State
  const [wishlist, setWishlist] = useState(
    safeParse("wishlist", [])
  );

  //  Add / Remove from cart
  const addCart = (item) => {
    dispatch(addToCart(item));
    toast.success(" Added to cart");
  };

  const deleteCart = (item) => {
    dispatch(deleteFromCart(item));
    toast.error(" Removed from cart");
  };

  //  Toggle Wishlist
  const toggleWishlist = async (id) => {
    const pid = String(id); if (!validId(pid)) return;

    if (!user) {
      // Guest user (localStorage)
      let updated = wishlist.includes(pid)
        ? wishlist.filter((wid) => wid !== pid)
        : [...wishlist, pid];

      setWishlist(updated);
      localStorage.setItem("wishlist", JSON.stringify(updated));
      toast(
        wishlist.includes(pid)
          ? " Removed from wishlist"
          : " Added to wishlist"
      );
      return;
    }

    const wasWishlisted = wishlist.includes(pid);
    const previous = wishlist;
    setWishlist(wasWishlisted ? wishlist.filter((wid) => wid !== pid) : [...wishlist, pid]);
    try {
      const itemRef = doc(fireDB, "wishlists", user.uid, "items", pid);
      if (wasWishlisted) await deleteDoc(itemRef);
      else await setDoc(itemRef, { addedAt: Date.now() });
      toast(wasWishlisted ? " Removed from wishlist" : " Added to wishlist");
    } catch {
      setWishlist(previous);
      toast.error("Wishlist could not be updated");
    }
  };

  // Sync cart & wishlist with localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <Layout>
      <div className="py-10 bg-[#FAF8F3] min-h-[70vh]">
        {/*  Category Heading */}
        <h1 className="text-center text-3xl font-extrabold text-gray-800 mb-10 first-letter:uppercase">
          {safeCategory || "Unknown"} Products
        </h1>

        {loading && getAllProduct.length === 0 ? (
          <div className="container mx-auto px-4 max-w-7xl"><ProductGridSkeleton count={4} /></div>
        ) : (
          <div className="container mx-auto px-5 max-w-7xl">
            {filterProduct.length > 0 ? (
              <div className={`grid gap-8 justify-center ${filterProduct.length === 1 ? "mx-auto max-w-sm grid-cols-1" : "sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"}`}>
                {filterProduct.map((item, index) => {
                  const { id, title, price, productImageUrl, category } = item;
                  const isInCart = cartItems.some((p) => p.id === item.id);
                  const isWishlisted = wishlist.includes(id.toString());

                  return (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.3 }}
                      className="bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden relative"
                    >
                      {/*  Wishlist Icon */}
                      <div className="absolute top-3 right-3 z-10">
                        <Heart
                          onClick={() => toggleWishlist(id)}
                          className={`cursor-pointer ${
                            isWishlisted
                              ? "fill-red-500 text-red-500"
                              : "text-gray-400"
                          }`}
                          size={24}
                        />
                      </div>

                      <div
                        onClick={() => navigate(`/productinfo/${id}`)}
                        className="relative cursor-pointer"
                      >
                        <img
                          src={productImage(item)} loading="lazy" decoding="async" width="800" height="600"
                          alt={displayTitle(title)}
                          className={`aspect-[4/3] w-full object-cover ${displayTitle(title).toLowerCase().includes("shirt") ? "object-[center_20%]" : "object-center"}`}
                        />
                        <span className="absolute top-3 left-3 bg-accent text-ink text-xs px-2 py-1 rounded-full shadow">
                          {displayCategory(category)}
                        </span>
                      </div>

                      <div className="p-5">
                        <h2 className="text-lg font-semibold text-gray-800 mb-1">
                          {displayTitle(title).length > 25
                            ? displayTitle(title).substring(0, 25) + "..."
                            : displayTitle(title)}
                        </h2>
                        <p className="text-[#8A5F00] font-bold text-lg mb-3">
                          {formatPrice(item)}
                        </p>

                        {isInCart ? (
                          <button
                            onClick={() => deleteCart(item)}
                            className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded-lg transition-all duration-200"
                          >
                            Remove from Cart
                          </button>
                        ) : (
                          <button
                            onClick={() => addCart(item)}
                            className="w-full bg-accent hover:bg-[#D19400] text-ink font-bold py-2 rounded-lg transition-all duration-200"
                          >
                            Add to Cart
                          </button>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <EmptyState title={`No ${categoryname} products yet`} text="This category is empty right now. Browse all products to see what is available today." />
            )}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CategoryPage;
