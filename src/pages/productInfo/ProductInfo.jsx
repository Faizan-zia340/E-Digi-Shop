
import { formatPrice, displayTitle, productImage, normalizeProduct, LOCAL_PRODUCTS, displayDescription } from "../../utils/productDisplay";
import { useContext, useEffect, useState } from "react";
import Layout from "../../components/layout/Layout";
import myContext from "../../context/myContext";
import { useParams } from "react-router";
import { fireDB } from "../../firebase/FirebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { validId } from "../../utils/security";
import { ProductGridSkeleton } from "../../components/ui/States";
import Loader from "../../components/loader/Loader";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, deleteFromCart } from "../../redux/cartSlice";
import toast from "react-hot-toast";
import { Info } from "lucide-react";

const ProductInfo = () => {
  const context = useContext(myContext);
  const { loading, setLoading } = context;

  const [product, setProduct] = useState("");
  const { id } = useParams();

  const getProductData = async () => {
    setLoading(true);
    try {
      if (!validId(id)) { setProduct(""); setLoading(false); return; }
      const local = LOCAL_PRODUCTS.find((x) => x.id === id);
      if (local) { setProduct(local); setLoading(false); return; }
      const productTemp = await getDoc(doc(fireDB, "products", id));
      setProduct(normalizeProduct({ ...productTemp.data(), id: productTemp.id }));
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const addCart = (item) => {
    dispatch(addToCart(item));
    toast.success("Added to Cart");
  };

  const deleteCart = (item) => {
    dispatch(deleteFromCart(item));
    toast.success("Removed from Cart");
  };

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    getProductData();
  }, []);

  return (
    <Layout>
      <section className="py-5 lg:py-16 bg-paper">
        {loading ? (
          <div className="mx-auto max-w-6xl px-4"><ProductGridSkeleton count={4} /></div>
        ) : (
          <div className="max-w-6xl px-4 mx-auto">
            <div className="flex flex-wrap mb-24 -mx-4">
              {/* Left: Product Image */}
              <div className="w-full px-4 mb-8 md:w-1/2 md:mb-0">
                <img
                  className="aspect-[4/3] w-full object-cover rounded-xl shadow-lg" width="1200" height="900" decoding="async"
                  src={productImage(product)} loading="eager" fetchPriority="high"
                  alt={displayTitle(product?.title)}
                />
              </div>

              {/* Right: Product Details */}
              <div className="w-full px-4 md:w-1/2">
                <div className="lg:pl-20">
                  <h2 className="max-w-xl mb-6 text-2xl font-semibold leading-loose text-gray-800">
                    {displayTitle(product?.title)}
                  </h2>

                  {/* Price */}
                  <p className="inline-block text-2xl font-semibold text-gray-700 mb-4">
                    {formatPrice(product)}
                  </p>
                  <p className="mb-6 flex items-start gap-2 text-xs leading-relaxed text-gray-500">
                    <Info size={14} className="mt-0.5 shrink-0 text-[#8A5F00]" aria-hidden="true" />
                    <span>Prices are checked against the Pakistan market and can change. Please confirm the final price when you place your order.</span>
                  </p>

                  {/* Description */}
                  <div className="mb-6">
                    <h2 className="mb-2 text-lg font-bold text-gray-700">
                      Description:
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                      {displayDescription(product?.description)}
                    </p>
                  </div>

                  {/* Add/Delete Cart Buttons */}
                  <div className="mb-6">
                    {cartItems.some((p) => p.id === product.id) ? (
                      <button
                        onClick={() => deleteCart(product)}
                        className="w-full px-4 py-3 text-white bg-red-600 hover:bg-red-700 rounded-xl font-semibold transition-all duration-200 shadow-md"
                      >
                        Remove From Cart
                      </button>
                    ) : (
                      <button
                        onClick={() => addCart(product)}
                        className="w-full px-4 py-3 text-ink bg-accent hover:bg-[#D19400] rounded-xl font-semibold transition-all duration-200 shadow-md"
                      >
                        Add To Cart
                      </button>
                    )}
                  </div>

                  {/* Buy Now Button */}
                  <button className="w-full px-4 py-3 text-ink bg-accent hover:bg-[#D19400] rounded-xl font-semibold transition-all duration-300 shadow-lg">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </Layout>
  );
};

export default ProductInfo;
