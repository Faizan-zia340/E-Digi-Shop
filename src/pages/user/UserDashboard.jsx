import { useState, useContext } from "react";
import { getStoredUser, clearStoredUser } from "../../utils/session";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/FirebaseConfig";
import Layout from "../../components/layout/Layout";
import { LogOut, Package, Heart, User, LayoutDashboard } from "lucide-react";
import myContext from "../../context/myContext";
import Loader from "../../components/loader/Loader";

import { useNavigate } from "react-router";

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const user = getStoredUser();
  const { loading, getAllOrder } = useContext(myContext);
  const navigate = useNavigate();

  const logout = () => {
    clearStoredUser(); signOut(auth).catch(() => {});
    navigate("/login");
  };

  //  Filter orders for current user
  const myOrders = getAllOrder.filter((o) => o.userid === user?.uid);

  return (
    <Layout>
      <div className="min-h-screen bg-[#FAF8F3] py-10 px-4 lg:px-10 flex flex-col md:flex-row gap-6">
        
        {/* ===== Sidebar ===== */}
        <aside className="w-full md:w-1/4 bg-white rounded-2xl shadow-lg border border-gray-200 p-5">
          <h2 className="text-xl font-extrabold text-ink text-center mb-6">
            My Dashboard
          </h2>
          <ul className="space-y-3 font-medium text-gray-700">
            <li
              onClick={() => setActiveTab("overview")}
              className={`flex items-center gap-3 cursor-pointer p-2 rounded-lg ${
                activeTab === "overview"
                  ? "bg-accent text-ink"
                  : "hover:bg-[#EEF1F3]"
              }`}
            >
              <LayoutDashboard size={18} /> Overview
            </li>

            <li
              onClick={() => setActiveTab("orders")}
              className={`flex items-center gap-3 cursor-pointer p-2 rounded-lg ${
                activeTab === "orders"
                  ? "bg-accent text-ink"
                  : "hover:bg-[#EEF1F3]"
              }`}
            >
              <Package size={18} /> My Orders
            </li>

        
            <li
              onClick={() => setActiveTab("profile")}
              className={`flex items-center gap-3 cursor-pointer p-2 rounded-lg ${
                activeTab === "profile"
                  ? "bg-accent text-ink"
                  : "hover:bg-[#EEF1F3]"
              }`}
            >
              <User size={18} /> Profile Info
            </li>

            <li
              onClick={logout}
              className="flex items-center gap-3 cursor-pointer p-2 rounded-lg hover:bg-red-100 text-red-600"
            >
              <LogOut size={18} /> Logout
            </li>
          </ul>
        </aside>

        {/* ===== Main Content ===== */}
        <main className="flex-1 min-w-0 bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          {/* Overview */}
{activeTab === "overview" && (
  <div>
    <h1 className="text-2xl font-bold text-ink mb-4">
      Welcome, {user?.name}! 
    </h1>
    <p className="text-gray-600">
      Here's a quick overview of your recent activity in E-Digi Shop.
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-6">
      {/* Total Orders */}
      <div className="p-5 bg-accent text-ink rounded-xl shadow-md text-center">
        <h2 className="text-3xl font-extrabold">{myOrders.length}</h2>
        <p className="text-sm mt-1">Total Orders</p>
      </div>

      {/* Total Spent */}
      <div className="p-5 bg-accent text-ink rounded-xl shadow-md text-center">
        <h2 className="text-3xl font-extrabold">
          Rs:&nbsp;
          {myOrders.reduce(
            (sum, o) =>
              sum + o.cartItems.reduce((s, i) => s + i.price * i.quantity, 0),
            0
          )}
        </h2>
        <p className="text-sm mt-1">Total Spent</p>
      </div>

      {/* Account Status */}
      <div className="p-5 bg-accent text-ink rounded-xl shadow-md text-center">
        <h2 className="text-3xl font-extrabold">Active</h2>
        <p className="text-sm mt-1">Account Status</p>
      </div>
    </div>
  </div>
)}

         

          {/* Orders */}
        
          {activeTab === "orders" && (
  <div className="space-y-6">
    {/* Header */}
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-3xl font-bold text-ink">My Orders </h2>
      <button
        onClick={() => setActiveTab("overview")}
        className="text-[#8A5F00] hover:text-ink font-medium flex items-center gap-1 transition-all"
      >
        ← Back
      </button>
    </div>

    {/* Orders List */}
    <div className="bg-[#FAF8F3] rounded-2xl p-6 border border-gray-200 shadow-sm">
      {myOrders.length === 0 ? (
        <p className="text-gray-500 text-center">You haven’t placed any orders yet.</p>
      ) : (
        <div className="space-y-4">
          {myOrders.map((order, idx) => (
            <div
              key={idx}
              className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all"
            >
              <p className="font-semibold text-gray-800">
                Order ID: <span className="text-ink">#{order.id}</span>
              </p>
              <p className="text-gray-600 text-sm mt-1">
                Date: {order.date}. Status:{" "}
                <span className="text-green-600 font-semibold">{order.status}</span>
              </p>
              <div className="flex justify-between items-center mt-2">
                <p className="text-gray-700">
                  Total Items:{" "}
                  <span className="font-semibold">{order.cartItems.length}</span>
                </p>
                <p className="text-ink font-bold">
                  Rs : {" "}
                  {order.cartItems.reduce(
                    (sum, i) => sum + i.price * i.quantity,
                    0
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
)}


          {/* Profile */}
                   {activeTab === "profile" && (
  <div className="space-y-6">
    {/* Header */}
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-3xl font-bold text-ink">
        Profile Information 
      </h2>
      <button
        onClick={() => setActiveTab("overview")}
        className="text-[#8A5F00] hover:text-ink font-medium flex items-center gap-1 transition-all"
      >
        ← Back
      </button>
    </div>

    {/* Profile Card */}
    <div className="bg-[#FAF8F3] rounded-2xl p-6 border border-gray-200 shadow-sm max-w-md mx-auto">
      {/* Avatar */}
      <div className="flex flex-col items-center mb-5">
        <img
          src="https://cdn-icons-png.flaticon.com/128/2202/2202112.png"
          alt="User Avatar"
          className="w-24 h-24 rounded-full border-4 border-gray-200 shadow-md"
        />
        <h3 className="mt-3 text-xl font-bold text-gray-800">{user?.name}</h3>
        <p className="text-sm text-gray-500">{user?.email}</p>
      </div>

      {/* Info Section */}
      <div className="space-y-3 text-gray-700">
        <p className="flex justify-between">
          <span className="font-semibold text-ink">Role:</span>
          <span>{user?.role || "User"}</span>
        </p>
        <p className="flex justify-between">
          <span className="font-semibold text-ink">Joined:</span>
          <span>{user?.date || "N/A"}</span>
        </p>
        <p className="flex justify-between">
          <span className="font-semibold text-ink">Status:</span>
          <span className="text-green-600 font-semibold">Active</span>
        </p>
      </div>
    </div>
  </div>
)}

        </main>
      </div>
    </Layout>
  );
};

export default UserDashboard;
