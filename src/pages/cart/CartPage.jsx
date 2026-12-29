import { formatPrice, displayTitle, displayCategory, displayPrice, productImage } from "../../utils/productDisplay";
import { getStoredUser } from "../../utils/session";
import { useDispatch, useSelector } from "react-redux";
import Layout from "../../components/layout/Layout";
import { Trash } from "lucide-react";
import {
  clearCart,
  decrementQuantity,
  deleteFromCart,
  incrementQuantity,
} from "../../redux/cartSlice";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { Timestamp, addDoc, collection } from "firebase/firestore";
import { auth, fireDB } from "../../firebase/FirebaseConfig";
import { fetchProfile } from "../../protectedRoute/AuthGuard";
import { cleanText, rateLimit, rateMessage, validId } from "../../utils/security";
import BuyNowModal from "../../components/buyNowModal/BuyNowModal";
import { Navigate, useNavigate } from "react-router";
import { motion } from "framer-motion";
import { EmptyState } from "../../components/ui/States";

const CartPage = () => {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const deleteCart = (item) => {
    dispatch(deleteFromCart(item));
    toast(" Removed from cart");
  };

  const handleIncrement = (id) => dispatch(incrementQuantity(id));
  const handleDecrement = (id) => dispatch(decrementQuantity(id));

  const cartItemTotal = cartItems.reduce((a, b) => a + b.quantity, 0);
  const cartTotal = cartItems.reduce((a, b) => a + displayPrice(b) * b.quantity, 0);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const user = getStoredUser();

  const [placing, setPlacing] = useState(false);
  const [addressInfo, setAddressInfo] = useState({
    name: "",
    address: "",
    pincode: "",
    mobileNumber: "",
    paymentMethod: "Cash on Delivery",
    time: Timestamp.now(),
    date: new Date().toLocaleString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }),
  });

  const buyNowFunction = async () => {
    if (placing) return;
    if (!addressInfo.name || !addressInfo.address || !addressInfo.pincode || !addressInfo.mobileNumber) return toast.error("All fields are required");
    if (!cartItems.length || cartItems.length > 20 || cartItems.some((i) => !validId(i.id) || i.quantity < 1 || i.quantity > 5)) return toast.error("Cart limit is 20 products and 5 of each product.");
    if (!/^\d{5}$/.test(String(addressInfo.pincode).trim()) || !/^03\d{9}$/.test(String(addressInfo.mobileNumber).replace(/\s/g, ""))) return toast.error("Enter a valid pincode and mobile number.");
    const wait = rateLimit("order", 5, 60 * 60 * 1000);
    if (wait) return toast.error(rateMessage(wait));
    const current = auth.currentUser;
    if (!current) return toast.error("Please login again before placing an order.");
    await current.reload();
    const profile = await fetchProfile(current.uid);
    if (profile?.emailVerificationRequired && !current.emailVerified) return toast.error("Verify your email before placing an order.");
    setPlacing(true);

    const safeAddress = { ...addressInfo, name: cleanText(addressInfo.name, 80), address: cleanText(addressInfo.address, 300), pincode: String(addressInfo.pincode).trim(), mobileNumber: String(addressInfo.mobileNumber).replace(/\s/g, "") };
    const orderInfo = {
      cartItems: cartItems.map((i) => ({ id: i.id, title: cleanText(i.title, 120), category: cleanText(i.category, 40), price: Number(i.price) || 0, quantity: Math.min(5, Math.max(1, i.quantity || 1)) })),
      addressInfo: safeAddress,
      email: current.email,
      userid: current.uid,
      status: "confirmed",
      time: Timestamp.now(),
      date: new Date().toLocaleString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
    };

    try {
      const orderRef = collection(fireDB, "order");
      await addDoc(orderRef, orderInfo);
      setAddressInfo({
        name: "",
        address: "",
        pincode: "",
        mobileNumber: "",
        paymentMethod: "Cash on Delivery",
      });
      dispatch(clearCart());
      localStorage.setItem("cart", "[]");
      toast.success("Order placed successfully");
      navigate(profile?.role === "admin" ? "/admin-dashboard" : "/user-dashboard");
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    } finally { setPlacing(false); }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-[#FAF8F3] py-10">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.h1
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center text-4xl font-extrabold text-gray-800 mb-10"
          >
            Your Shopping Cart 
          </motion.h1>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-12 gap-10"
          >
            {/*  Cart Items */}
            <section className="lg:col-span-8 bg-white rounded-2xl shadow-lg p-6">
              {cartItems.length > 0 ? (
                <ul className="space-y-6">
                  {cartItems.map((item, index) => {
                    const { id, title, price, productImageUrl, quantity, category } = item;
                    return (
                     <motion.li
  key={index}
  whileHover={{ scale: 1.02 }}
  transition={{ duration: 0.3 }}
  className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-[#EEF1F3] rounded-xl shadow-sm p-4 gap-4"
>
  {/* Product info */}
  <div className="flex items-center gap-4">
    <img
      src={productImage(item)} loading="lazy" decoding="async" width="192" height="192"
      alt={displayTitle(title)}
      className="aspect-square w-20 sm:w-24 rounded-lg object-cover border border-gray-200"
    />
    <div>
      <h3 className="font-semibold text-gray-800 text-base sm:text-lg">{displayTitle(title)}</h3>
      <p className="text-sm text-gray-500">{displayCategory(category)}</p>
      <p className="font-bold text-[#8A5F00] mt-1">{formatPrice(item)}</p>
    </div>
  </div>

  {/* Quantity & Remove Buttons */}
  <div className="flex items-center justify-center sm:justify-end gap-3 flex-wrap">
    <button
      onClick={() => handleDecrement(id)}
      className="w-8 h-8 sm:w-7 sm:h-7 rounded-full bg-accent hover:bg-[#D19400] text-gray-700 font-bold"
    >
      -
    </button>
    <input
      type="text"
      className="w-10 text-center border border-gray-200 rounded-md"
      value={quantity}
      readOnly
    />
    <button
      disabled={quantity >= 5} onClick={() => handleIncrement(id)}
      className="w-8 h-8 sm:w-7 sm:h-7 rounded-full bg-accent hover:bg-[#D19400] text-gray-700 font-bold"
    >
      +
    </button>

    <button
      onClick={() => deleteCart(item)}
      className="flex items-center gap-1 text-red-500 hover:text-red-600 text-sm sm:text-base"
    >
      <Trash size={16} /> <span>Remove</span>
    </button>
  </div>
</motion.li>

                    );
                  })}
                </ul>
              ) : (
                <EmptyState title="Your cart is empty" text="Add a product first, then come back here to place your order." />
              )}
            </section>

            {/*  Summary Section */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-4 bg-white rounded-2xl shadow-xl p-6"
            >
              <h2 className="text-xl font-bold text-gray-800 border-b pb-3 mb-4">
                Price Details
              </h2>
              <dl className="space-y-3 text-gray-700">
                <div className="flex justify-between">
                  <dt>Items ({cartItemTotal})</dt>
                  <dd>{formatPrice(cartTotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Delivery</dt>
                  <dd className="text-green-600 font-semibold">Free</dd>
                </div>
                <div className="flex justify-between border-t pt-3 font-bold text-gray-900">
                  <dt>Total</dt>
                  <dd>{formatPrice(cartTotal)}</dd>
                </div>
              </dl>

              <div className="mt-6">
                {user ? (
                  <BuyNowModal
                    addressInfo={addressInfo}
                    setAddressInfo={setAddressInfo}
                    buyNowFunction={buyNowFunction} placing={placing}
                    total={cartTotal}
                  />
                ) : (
                  <Navigate to="/login" />
                )}
              </div>
            </motion.section>
          </motion.form>
        </div>
      </div>
    </Layout>
  );
};

export default CartPage;
