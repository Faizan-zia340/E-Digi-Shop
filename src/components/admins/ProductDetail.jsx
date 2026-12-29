import toast from "react-hot-toast";
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { deleteDoc, doc } from "firebase/firestore";
import myContext from "../../context/myContext";
import Loader from "../loader/Loader";
import { fireDB } from "../../firebase/FirebaseConfig";
import { displayCategory, displayPrice, displayTitle, formatPrice, productImage } from "../../utils/productDisplay";

const productDate = (item) => {
  if (item.date) return item.date;
  const seconds = item.time?.seconds;
  if (!seconds) return "Not set";
  return new Date(seconds * 1000).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

const ProductDetail = () => {
  const { loading, setLoading, getAllProduct, getAllProductFunction } = useContext(myContext);
  const navigate = useNavigate();

  const deleteProduct = async (id) => {
    setLoading(true);
    try {
      await deleteDoc(doc(fireDB, "products", id));
      toast.success("Product Deleted successfully");
      getAllProductFunction();
    } catch (error) {
      console.log(error);
      toast.error("Product delete failed");
    } finally {
      setLoading(false);
    }
  };

  const cell = "border-l border-t border-ice px-4 py-3 text-sm text-slate-500 first:border-l-0";
  const headings = ["S.No.", "Image", "Title", "Price", "Category", "Date", "Action", "Action"];

  return (
    <div className="w-full min-w-0 max-w-full">
      <div className="flex items-center justify-between gap-3 py-5">
        <h1 className="text-xl font-bold text-ink">All Products</h1>
        <Link to="/addproduct" className="shrink-0 rounded-lg bg-accent px-5 py-2 font-semibold text-ink">
          Add Product
        </Link>
      </div>
      {loading && <Loader />}
      <div className="mb-5 w-full max-w-full overflow-x-auto rounded-lg border border-ice bg-white">
        <table className="w-full min-w-[760px] border-collapse text-left text-ink">
          <thead>
            <tr>
              {headings.map((heading, index) => (
                <th key={`${heading}-${index}`} scope="col" className="whitespace-nowrap border-l border-ice bg-slate-100 px-4 py-3 text-sm font-bold text-slate-700 first:border-l-0">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(getAllProduct || []).map((item, index) => (
              <tr key={item.id || index}>
                <td className={`${cell} whitespace-nowrap font-semibold text-ink`}>{index + 1}.</td>
                <td className={cell}>
                  <img src={productImage(item)} alt={displayTitle(item.title)} className="h-14 w-14 rounded object-cover" loading="lazy" />
                </td>
                <td className={`${cell} min-w-[170px] font-medium text-ink`}>{displayTitle(item.title)}</td>
                <td className={`${cell} whitespace-nowrap font-semibold text-ink`}>{formatPrice(displayPrice(item))}</td>
                <td className={`${cell} whitespace-nowrap`}>{displayCategory(item.category || "Not set")}</td>
                <td className={`${cell} whitespace-nowrap`}>{productDate(item)}</td>
                <td className={cell}>
                  <button type="button" onClick={() => navigate(`/updateproduct/${item.id}`)} className="font-semibold text-green-600 hover:underline">
                    Edit
                  </button>
                </td>
                <td className={cell}>
                  <button type="button" onClick={() => deleteProduct(item.id)} className="font-semibold text-red-500 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {!getAllProduct?.length && (
              <tr>
                <td colSpan={headings.length} className="px-4 py-8 text-center text-slate-500">No products found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductDetail;
