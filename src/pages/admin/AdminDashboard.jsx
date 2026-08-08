import { useState, useContext } from "react";
import myContext from "../../context/myContext";
 import ProductDetail from '../../components/admins/ProductDetail'
import OrderDetail from '../../components/admins/OrderDetail';
import UserDetail from '../../components/admins/UserDetail'
import { LayoutDashboard, Package, ShoppingBag, Users } from "lucide-react";


const AdminDashboard = () => {
  const user = JSON.parse(localStorage.getItem("users"));
  const context = useContext(myContext);
  const { getAllProduct, getAllOrder, getAllUser } = context;

  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="flex min-h-screen bg-purple-50">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-violet-600 to-purple-700 text-white p-5 flex flex-col shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6 border-b border-violet-400 pb-3">
          Admin Panel
        </h1>

        <ul className="space-y-3">
          <li
            onClick={() => setActiveTab("dashboard")}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${
              activeTab === "dashboard"
                ? "bg-violet-500"
                : "hover:bg-violet-400/40"
            }`}
          >
            <LayoutDashboard size={20} /> Dashboard
          </li>

          <li
            onClick={() => setActiveTab("products")}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${
              activeTab === "products"
                ? "bg-violet-500"
                : "hover:bg-violet-400/40"
            }`}
          >
            <Package size={20} /> Products
          </li>

          <li
            onClick={() => setActiveTab("orders")}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${
              activeTab === "orders"
                ? "bg-violet-500"
                : "hover:bg-violet-400/40"
            }`}
          >
            <ShoppingBag size={20} /> Orders
          </li>

          <li
            onClick={() => setActiveTab("users")}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${
              activeTab === "users" ? "bg-violet-500" : "hover:bg-violet-400/40"
            }`}
          >
            <Users size={20} /> Users
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {activeTab === "dashboard" && (
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 text-center border border-violet-100">
              <img
                src="https://cdn-icons-png.flaticon.com/128/2202/2202112.png"
                alt="Admin"
                className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-violet-300 shadow-md"
              />
              <h2 className="text-xl font-bold text-violet-600">{user?.name}</h2>
              <p className="text-gray-600">{user?.email}</p>
              <p className="text-gray-500 text-sm mt-1">
                Role: <span className="font-medium">{user?.role}</span>
              </p>
            </div>

            {/* Dashboard Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-r from-violet-100 to-purple-100 rounded-xl shadow p-5 text-center border border-violet-200 hover:scale-105 transition">
                <Package size={40} className="mx-auto text-violet-600 mb-3" />
                <h2 className="text-2xl font-bold text-violet-600">
                  {getAllProduct.length}
                </h2>
                <p className="text-gray-600 font-medium">Total Products</p>
              </div>

              <div className="bg-gradient-to-r from-violet-100 to-purple-100 rounded-xl shadow p-5 text-center border border-violet-200 hover:scale-105 transition">
                <ShoppingBag size={40} className="mx-auto text-violet-600 mb-3" />
                <h2 className="text-2xl font-bold text-violet-600">
                  {getAllOrder.length}
                </h2>
                <p className="text-gray-600 font-medium">Total Orders</p>
              </div>

              <div className="bg-gradient-to-r from-violet-100 to-purple-100 rounded-xl shadow p-5 text-center border border-violet-200 hover:scale-105 transition">
                <Users size={40} className="mx-auto text-violet-600 mb-3" />
                <h2 className="text-2xl font-bold text-violet-600">
                  {getAllUser.length}
                </h2>
                <p className="text-gray-600 font-medium">Total Users</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "products" && <ProductDetail />}
        {activeTab === "orders" && <OrderDetail />}
        {activeTab === "users" && <UserDetail />}
      </main>
    </div>
  );
};

export default AdminDashboard;
