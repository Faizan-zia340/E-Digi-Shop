import { useNavigate } from "react-router";
import { useState } from "react";
import { BookOpen, Footprints, Home, Laptop, Shirt, ShoppingBag, Smartphone } from "lucide-react";
const category = [
  { name: "Fashion", Icon: ShoppingBag }, { name: "Shirt", Icon: Shirt },
  { name: "Jacket", Icon: Shirt }, { name: "Mobile", Icon: Smartphone },
  { name: "Laptop", Icon: Laptop }, { name: "Shoes", Icon: Footprints },
  { name: "Home", Icon: Home }, { name: "Books", Icon: BookOpen },
];
const CategoryCards = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("");
  const go = (name) => navigate(`/category/${name.toLowerCase()}`);
  return (
    <section id="category" className="w-full bg-paper px-4 py-8 lg:px-0">
      <div className="mx-auto w-full lg:w-11/12">
        <h2 className="mb-4 text-xl font-bold text-ink">Shop by category</h2>
        <div className="mb-4 lg:hidden">
          <label className="sr-only" htmlFor="category-select">Select category</label>
          <select id="category-select" value={selectedCategory}
            onChange={(e) => { setSelectedCategory(e.target.value); if (e.target.value) go(e.target.value); }}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-accent">
            <option value="">Select category</option>
            {category.map(({ name }) => <option key={name} value={name}>{name}</option>)}
          </select>
        </div>
        <div className="hidden gap-3 lg:grid lg:grid-cols-8">
          {category.map(({ name, Icon }) => (
            <button key={name} type="button" onClick={() => go(name)}
              className="flex flex-col items-center rounded-xl border border-gray-200 bg-white p-4 text-gray-700 transition hover:border-accent hover:text-accent">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF1F3] text-accent"><Icon size={24} aria-hidden="true" /></span>
              <span className="mt-2 text-xs font-medium">{name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
export default CategoryCards;
