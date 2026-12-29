import { useState, useContext } from "react";
import { getStoredUser, clearStoredSession } from "../../utils/session";
import { signOut } from "firebase/auth";
import { useDispatch } from "react-redux";
import { clearCart } from "../../redux/cartSlice";
import { auth } from "../../firebase/FirebaseConfig";
import Layout from "../../components/layout/Layout";
import { LogOut, Package, Heart, User, LayoutDashboard, ShoppingBag, Wallet, BadgeCheck } from "lucide-react";
import myContext from "../../context/myContext";
import { formatPrice, displayPrice, displayTitle } from "../../utils/productDisplay";
import { useNavigate } from "react-router";

const orderTotal = (o) => (o.cartItems || []).reduce((s, i) => s + displayPrice(i) * (i.quantity || 1), 0);
const orderTime = (o) => o.time?.seconds || (o.date ? Date.parse(o.date) / 1000 : 0);

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const user = getStoredUser();
  const { getAllOrder } = useContext(myContext);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const logout = () => { dispatch(clearCart()); clearStoredSession(); signOut(auth).catch(() => {}); navigate("/login"); };
  const myOrders = getAllOrder.filter((o) => o.userid === user?.uid).sort((a, b) => orderTime(b) - orderTime(a));
  const spent = myOrders.reduce((s, o) => s + orderTotal(o), 0);
  const initial = (user?.name || user?.email || "U").trim().charAt(0).toUpperCase();
  const menu = [["overview", LayoutDashboard, "Overview"], ["orders", Package, "My Orders"], ["profile", User, "Profile Info"]];
  const stats = [[Package, myOrders.length, "Total Orders"], [Wallet, formatPrice(spent), "Total Spent"], [BadgeCheck, "Active", "Account Status"]];
  const orderCard = (order) => (
    <article key={order.id} className="rounded-xl border border-ice bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-semibold text-ink">{(order.cartItems || []).map((i) => displayTitle(i.title)).join(", ") || "Order"}</p>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold capitalize text-emerald-800">{order.status || "confirmed"}</span>
      </div>
      <p className="mt-1 text-sm text-gray-500">{order.date} · {order.addressInfo?.paymentMethod || "Cash on Delivery"}</p>
      <div className="mt-2 flex justify-between text-sm">
        <span className="text-gray-600">{(order.cartItems || []).reduce((s, i) => s + (i.quantity || 1), 0)} item(s)</span>
        <span className="font-bold text-ink">{formatPrice(orderTotal(order))}</span>
      </div>
    </article>
  );
  return (
    <Layout>
      <div className="bg-[#FAF8F3] px-4 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row">
          <aside className="w-full shrink-0 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:w-72">
            <div className="flex items-center gap-3 border-b border-ice pb-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-xl font-bold text-accent">{initial}</span>
              <div className="min-w-0"><p className="truncate font-bold text-ink">{user?.name || "Customer"}</p><p className="truncate text-sm text-gray-500">{user?.email}</p></div>
            </div>
            <ul className="mt-4 space-y-2 font-medium text-gray-700">
              {menu.map(([tab, Icon, label]) => (
                <li key={tab} onClick={() => setActiveTab(tab)} className={`flex cursor-pointer items-center gap-3 rounded-lg p-2.5 ${activeTab === tab ? "bg-accent text-ink" : "hover:bg-[#EEF1F3]"}`}><Icon size={18} /> {label}</li>
              ))}
              <li onClick={() => navigate("/my-wishlist")} className="flex cursor-pointer items-center gap-3 rounded-lg p-2.5 hover:bg-[#EEF1F3]"><Heart size={18} /> My Wishlist</li>
              <li onClick={logout} className="flex cursor-pointer items-center gap-3 rounded-lg p-2.5 text-red-600 hover:bg-red-50"><LogOut size={18} /> Logout</li>
            </ul>
          </aside>
          <main className="min-w-0 flex-1 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            {activeTab === "overview" && (
              <div>
                <h1 className="text-2xl font-bold text-ink">Welcome, {user?.name || "Customer"}</h1>
                <p className="mt-1 text-gray-600">Your orders and account activity in one place.</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {stats.map(([Icon, value, label]) => (
                    <div key={label} className="rounded-xl border border-ice bg-white p-5 shadow-sm">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-[#8A5F00]"><Icon size={20} /></span>
                      <p className="mt-3 text-2xl font-extrabold text-ink">{value}</p><p className="text-sm text-gray-500">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button onClick={() => navigate("/allproduct")} className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 font-semibold text-ink"><ShoppingBag size={18} /> Shop products</button>
                  <button onClick={() => setActiveTab("orders")} className="flex items-center gap-2 rounded-lg border border-ice px-4 py-2.5 font-semibold text-ink"><Package size={18} /> View orders</button>
                  <button onClick={() => navigate("/my-wishlist")} className="flex items-center gap-2 rounded-lg border border-ice px-4 py-2.5 font-semibold text-ink"><Heart size={18} /> Wishlist</button>
                </div>
                <h2 className="mb-3 mt-8 text-lg font-bold text-ink">Recent orders</h2>
                <div className="space-y-3">{myOrders.length ? myOrders.slice(0, 3).map(orderCard) : <div className="rounded-xl bg-[#FAF8F3] p-5"><p className="font-semibold text-ink">No orders yet</p><p className="mt-1 text-sm text-gray-600">When you place an order, it will appear here with its status.</p><button onClick={() => navigate("/allproduct")} className="mt-3 rounded-lg bg-accent px-4 py-2 font-semibold text-ink">Browse products</button></div>}</div>
              </div>
            )}
            {activeTab === "orders" && (
              <div><h2 className="mb-4 text-2xl font-bold text-ink">My Orders</h2>
                <div className="space-y-3">{myOrders.length ? myOrders.map(orderCard) : <div className="rounded-xl bg-[#FAF8F3] p-5"><p className="font-semibold text-ink">You have not placed any orders yet</p><p className="mt-1 text-sm text-gray-600">Browse products and place your first order with Cash on Delivery, JazzCash or Easypaisa.</p><button onClick={() => navigate("/allproduct")} className="mt-3 rounded-lg bg-accent px-4 py-2 font-semibold text-ink">Browse products</button></div>}</div></div>
            )}
            {activeTab === "profile" && (
              <div className="max-w-md">
                <h2 className="mb-4 text-2xl font-bold text-ink">Profile Information</h2>
                <div className="flex items-center gap-4 rounded-xl border border-ice p-5">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ink text-2xl font-bold text-accent">{initial}</span>
                  <div className="min-w-0"><p className="truncate text-lg font-bold text-ink">{user?.name}</p><p className="truncate text-sm text-gray-500">{user?.email}</p></div>
                </div>
                <dl className="mt-4 space-y-3 text-gray-700">
                  <div className="flex justify-between"><dt className="font-semibold text-ink">Role</dt><dd className="capitalize">{user?.role || "user"}</dd></div>
                  <div className="flex justify-between"><dt className="font-semibold text-ink">Joined</dt><dd>{user?.date || "Not available"}</dd></div>
                  <div className="flex justify-between"><dt className="font-semibold text-ink">Status</dt><dd className="font-semibold text-emerald-700">Active</dd></div>
                </dl>
              </div>
            )}
          </main>
        </div>
      </div>
    </Layout>
  );
};
export default UserDashboard;
