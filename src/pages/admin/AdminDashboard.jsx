import { useState, useContext } from "react";
import { getStoredUser } from "../../utils/session";
import myContext from "../../context/myContext";
 import ProductDetail from '../../components/admins/ProductDetail'
import OrderDetail from '../../components/admins/OrderDetail';
import UserDetail from '../../components/admins/UserDetail'
import { LayoutDashboard, Package, ShoppingBag, Users } from "lucide-react";


const AdminDashboard = () => {
  const user = getStoredUser();
  const context = useContext(myContext);
  const { getAllProduct, getAllOrder, getAllUser } = context;

  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-paper">
      {/* Sidebar */}
      <aside className="w-full md:w-64 shrink-0 bg-ink text-white p-5 flex flex-col shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6 border-b border-white/20 pb-3">
          Admin Panel
        </h1>

        <ul className="space-y-3">
          <li
            onClick={() => setActiveTab("dashboard")}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${
              activeTab === "dashboard"
                ? "bg-accent text-ink"
                : "hover:bg-white/10"
            }`}
          >
            <LayoutDashboard size={20} /> Dashboard
          </li>

          <li
            onClick={() => setActiveTab("products")}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${
              activeTab === "products"
                ? "bg-accent text-ink"
                : "hover:bg-white/10"
            }`}
          >
            <Package size={20} /> Products
          </li>

          <li
            onClick={() => setActiveTab("orders")}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${
              activeTab === "orders"
                ? "bg-accent text-ink"
                : "hover:bg-white/10"
            }`}
          >
            <ShoppingBag size={20} /> Orders
          </li>

          <li
            onClick={() => setActiveTab("users")}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${
              activeTab === "users" ? "bg-accent text-ink" : "hover:bg-white/10"
            }`}
          >
            <Users size={20} /> Users
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 sm:p-8">
        {activeTab === "dashboard" && (
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 text-center border border-ice">
              <img
                src="https://cdn-icons-png.flaticon.com/128/2202/2202112.png"
                alt="Admin"
                className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-accent shadow-md"
              />
              <h2 className="text-xl font-bold text-ink">{user?.name}</h2>
              <p className="text-gray-600">{user?.email}</p>
              <p className="text-gray-500 text-sm mt-1">
                Role: <span className="font-medium">{user?.role}</span>
              </p>
            </div>

            {/* Dashboard Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow p-5 text-center border border-ice hover:scale-105 transition">
                <Package size={40} className="mx-auto text-ink mb-3" />
                <h2 className="text-2xl font-bold text-ink">
                  {getAllProduct.length}
                </h2>
                <p className="text-gray-600 font-medium">Total Products</p>
              </div>

              <div className="bg-white rounded-xl shadow p-5 text-center border border-ice hover:scale-105 transition">
                <ShoppingBag size={40} className="mx-auto text-ink mb-3" />
                <h2 className="text-2xl font-bold text-ink">
                  {getAllOrder.length}
                </h2>
                <p className="text-gray-600 font-medium">Total Orders</p>
              </div>

              <div className="bg-white rounded-xl shadow p-5 text-center border border-ice hover:scale-105 transition">
                <Users size={40} className="mx-auto text-ink mb-3" />
                <h2 className="text-2xl font-bold text-ink">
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
