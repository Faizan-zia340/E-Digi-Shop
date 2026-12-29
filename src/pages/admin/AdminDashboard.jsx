import { useState, useContext } from "react";
import { clearStoredSession, getStoredUser } from "../../utils/session";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { useDispatch } from "react-redux";
import { clearCart } from "../../redux/cartSlice";
import { auth } from "../../firebase/FirebaseConfig";
import myContext from "../../context/myContext";
 import ProductDetail from '../../components/admins/ProductDetail'
import OrderDetail from '../../components/admins/OrderDetail';
import UserDetail from '../../components/admins/UserDetail'
import { LayoutDashboard, Package, ShoppingBag, Users, Wallet, LogOut } from "lucide-react";
import { formatPrice, displayPrice, displayTitle } from "../../utils/productDisplay";
import Logo from "../../components/logo/Logo";


const AdminDashboard = () => {
  const user = getStoredUser();
  const context = useContext(myContext);
  const { getAllProduct, getAllOrder, getAllUser } = context;

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState("dashboard");
  const logout = () => { dispatch(clearCart()); clearStoredSession(); signOut(auth).catch(() => {}); navigate("/login"); };
  const initial = (user?.name || user?.email || "A").trim().charAt(0).toUpperCase();
  const revenue = getAllOrder.reduce((s, o) => s + (o.cartItems || []).reduce((a, i) => a + displayPrice(i) * (i.quantity || 1), 0), 0);
  const recent = [...getAllOrder].sort((a, b) => (b.time?.seconds || 0) - (a.time?.seconds || 0)).slice(0, 5);
  const stats = [[Package, getAllProduct.length, "Total Products"], [ShoppingBag, getAllOrder.length, "Total Orders"], [Users, getAllUser.length, "Total Users"], [Wallet, formatPrice(revenue), "Total Revenue"]];

  return (
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-hidden bg-paper md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 shrink-0 bg-ink text-white p-5 flex flex-col shadow-lg">
        <div className="mb-4"><Logo size={40} textClassName="text-xl" /><p className="mt-2 text-sm font-semibold uppercase tracking-wide text-white/70">Admin Panel</p></div>
        <div className="flex items-center gap-3 border-b border-white/20 pb-4 mb-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-bold text-ink">{initial}</span>
          <div className="min-w-0"><p className="truncate font-semibold">{user?.name || "Admin"}</p><p className="truncate text-sm text-white/70">{user?.email}</p></div>
        </div>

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
          <li>
            <button type="button" onClick={logout} className="flex w-full items-center gap-3 rounded-lg p-3 text-left transition hover:bg-white/10">
              <LogOut size={20} /> Logout
            </button>
          </li>
        </ul>
        <Link to="/" className="mt-6 inline-block text-sm font-semibold text-white/80 hover:text-white hover:underline">Back to Shop</Link>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 max-w-full flex-1 overflow-x-hidden p-4 sm:p-8">
        {activeTab === "dashboard" && (
          <div className="mx-auto max-w-7xl">
            <h2 className="text-2xl font-bold text-ink">Welcome, {user?.name || "Admin"}</h2>
            <p className="mt-1 text-gray-600">Store activity at a glance.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map(([Icon, value, label]) => (
                <div key={label} className="rounded-xl border border-ice bg-white p-5 shadow-sm">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-[#8A5F00]"><Icon size={20} /></span>
                  <p className="mt-3 text-2xl font-extrabold text-ink">{value}</p>
                  <p className="text-sm text-gray-500">{label}</p>
                </div>
              ))}
            </div>
            <h3 className="mb-3 mt-8 text-lg font-bold text-ink">Recent orders</h3>
            <div className="space-y-3">
              {recent.length ? recent.map((order) => (
                <article key={order.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-ice bg-white p-4 shadow-sm">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-ink">{(order.cartItems || []).map((i) => displayTitle(i.title)).join(", ") || "Order"}</p>
                    <p className="text-sm text-gray-500">{order.addressInfo?.name || order.email} · {order.date} · {order.addressInfo?.paymentMethod || "Cash on Delivery"}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold capitalize text-emerald-800">{order.status || "confirmed"}</span>
                    <span className="font-bold text-ink">{formatPrice((order.cartItems || []).reduce((a, i) => a + displayPrice(i) * (i.quantity || 1), 0))}</span>
                  </div>
                </article>
              )) : <p className="rounded-xl bg-white p-4 text-gray-500">No orders yet.</p>}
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
