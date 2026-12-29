import { formatPrice, displayTitle, productImage } from "../../utils/productDisplay";
import { safeParse } from "../../utils/session";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import myContext from "../../context/myContext";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { addToCart, deleteFromCart } from "../../redux/cartSlice";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { fireDB } from "../../firebase/FirebaseConfig";
import { doc, setDoc, deleteDoc } from "firebase/firestore";

const HomePageProductCard = () => {
  const navigate = useNavigate();
  const context = useContext(myContext);
  const { getAllProduct, user } = context;

  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  //  Wishlist State
  const [wishlist, setWishlist] = useState(
    safeParse("wishlist", [])
  );

  //  Add / Remove Cart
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
    const pid = id.toString();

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

    // Logged-in user (Firebase)
    const itemRef = doc(fireDB, "wishlists", user.uid, "items", pid);
    if (wishlist.includes(pid)) {
      await deleteDoc(itemRef);
      setWishlist(wishlist.filter((wid) => wid !== pid));
      toast(" Removed from wishlist");
    } else {
      await setDoc(itemRef, { addedAt: Date.now() });
      setWishlist([...wishlist, pid]);
      toast(" Added to wishlist");
    }
  };

  // Sync cart with localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <div className="py-12 bg-[#FAF8F3]">
      <h1 className="text-center mb-10 text-3xl lg:text-4xl font-extrabold text-ink tracking-wide">
        Bestselling Products
      </h1>

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        >
          {Array.isArray(getAllProduct) &&
            getAllProduct.slice(0, 8).map((item, index) => {
              const { id, title, price, productImageUrl } = item;
              const isInCart = cartItems.some((p) => p.id === id);
              const isWishlisted = wishlist.includes(id.toString());

              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                  className="relative bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl"
                >
                  {/*  Wishlist Icon */}
                  <div className="absolute top-3 right-3 z-20">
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

                  {/* Product Image */}
                  <div className="relative group">
                    <img
                      onClick={() => navigate(`/productinfo/${id}`)}
                      src={productImage(item)} loading="lazy"
                      alt={displayTitle(title)}
                      className="w-full h-64 object-cover rounded-2xl transition-transform duration-700 group-hover:scale-110 cursor-pointer"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-500 flex flex-col justify-center items-center gap-3">
                      {isInCart ? (
                        <button
                          onClick={() => deleteCart(item)}
                          className="bg-red-500 hover:bg-red-600 text-white font-semibold w-40 py-2 px-4 text-center rounded-full transition-all shadow-md"
                        >
                          Remove from Cart
                        </button>
                      ) : (
                        <button
                          onClick={() => addCart(item)}
                          className="bg-accent hover:bg-[#D19400] text-ink font-semibold w-40 py-2 px-4 text-center rounded-full transition-all shadow-md"
                        >
                          Add to Cart
                        </button>
                      )}

                      <button
                        onClick={() => navigate(`/productinfo/${id}`)}
                        className="bg-white text-ink font-semibold w-40 py-2 px-4 text-center rounded-full shadow-md hover:bg-[#EEF1F3] transition-all"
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
      </div>
    </div>
  );
};

export default HomePageProductCard;
