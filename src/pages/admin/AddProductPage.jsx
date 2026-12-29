import { Timestamp, addDoc, collection } from "firebase/firestore";
import { useContext, useState } from "react";
import myContext from "../../context/myContext";
import toast from "react-hot-toast";
import { fireDB } from "../../firebase/FirebaseConfig";
import { useNavigate } from "react-router";
import Loader from "../../components/loader/Loader";
import AdminFormShell from "../../components/admins/AdminFormShell";

const categoryList = [
  { name: "fashion" },
  { name: "shirt" },
  { name: "jacket" },
  { name: "mobile" },
  { name: "laptop" },
  { name: "shoes" },
  { name: "home" },
  { name: "books" },
];

const AddProductPage = () => {
  const context = useContext(myContext);
  const { loading, setLoading } = context;

  const navigate = useNavigate();

  const [product, setProduct] = useState({
    title: "",
    price: "",
    productImageUrl: "",
    category: "",
    description: "",
    quantity: 1,
  });

  const addProductFunction = async () => {
    if (
      product.title === "" ||
      product.price === "" ||
      product.productImageUrl === "" ||
      product.category === "" ||
      product.description === ""
    ) {
      return toast.error("All fields are required");
    }

    setLoading(true);
    try {
      const productRef = collection(fireDB, "products");

      await addDoc(productRef, {
        ...product,
        time: Timestamp.now(),
        date: new Date().toLocaleString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
      });

      toast.success("Product added successfully");
      navigate("/admin-dashboard");
    } catch (error) {
      console.error(error);
      toast.error("Add product failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminFormShell title="Add Product">
      {loading && <Loader />}

        {/* Title */}
        <div className="mb-3">
          <input
            type="text"
            name="title"
            value={product.title}
            onChange={(e) =>
              setProduct({ ...product, title: e.target.value })
            }
            placeholder="Product Title"
            className="bg-paper border text-ink border-ice px-2 py-2 w-full max-w-full rounded-md outline-none placeholder-gray-400"
          />
        </div>

        {/* Price */}
        <div className="mb-3">
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={(e) =>
              setProduct({ ...product, price: e.target.value })
            }
            placeholder="Product Price"
            className="bg-paper border text-ink border-ice px-2 py-2 w-full max-w-full rounded-md outline-none placeholder-gray-400"
          />
        </div>

        {/* Image URL */}
        <div className="mb-3">
          <input
            type="text"
            name="productImageUrl"
            value={product.productImageUrl}
            onChange={(e) =>
              setProduct({ ...product, productImageUrl: e.target.value })
            }
            placeholder="Product Image URL"
            className="bg-paper border text-ink border-ice px-2 py-2 w-full max-w-full rounded-md outline-none placeholder-gray-400"
          />
        </div>

        {/* Category */}
        <div className="mb-3">
          <select
            value={product.category}
            onChange={(e) =>
              setProduct({ ...product, category: e.target.value })
            }
            className="w-full px-1 py-2 text-ink bg-paper border border-ice rounded-md outline-none"
          >
            <option disabled value="">
              Select Product Category
            </option>
            {categoryList.map((value, index) => (
              <option key={index} value={value.name}>
                {value.name.charAt(0).toUpperCase() + value.name.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div className="mb-3">
          <textarea
            value={product.description}
            onChange={(e) =>
              setProduct({ ...product, description: e.target.value })
            }
            name="description"
            placeholder="Product Description"
            rows="5"
            className="w-full px-2 py-1 text-ink bg-paper border border-ice rounded-md outline-none placeholder-gray-400"
          />
        </div>

        {/* Button */}
        <div className="mb-3">
          <button
            onClick={addProductFunction}
            type="button"
            className="bg-accent hover:bg-[#D19400] w-full text-ink text-center py-2 font-bold rounded-md"
          >
            Add Product
          </button>
        </div>
    </AdminFormShell>
  );
};

export default AddProductPage;
