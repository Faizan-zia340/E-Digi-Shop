/* eslint-disable react/prop-types */
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearCart } from "../../redux/cartSlice";
import { ArrowLeft, LayoutDashboard, LogOut, Package } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/FirebaseConfig";
import { clearStoredSession, getStoredUser } from "../../utils/session";
import Logo from "../logo/Logo";

const AdminFormShell = ({ title, children }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = getStoredUser();
  const initial = (user?.name || user?.email || "A").trim().charAt(0).toUpperCase();
  const logout = () => {
    dispatch(clearCart()); clearStoredSession();
    signOut(auth).catch(() => {});
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper md:flex-row">
      <aside className="w-full shrink-0 bg-ink p-5 text-white shadow-lg md:w-64">
        <Logo size={40} textClassName="text-xl" /><p className="mt-2 text-sm font-semibold uppercase tracking-wide text-white/70">Admin Panel</p>
        <div className="mb-4 flex items-center gap-3 border-b border-white/20 py-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-bold text-ink">{initial}</span>
          <div className="min-w-0">
            <p className="truncate font-semibold">{user?.name || "Admin"}</p>
            <p className="truncate text-sm text-white/70">{user?.email}</p>
          </div>
        </div>
        <nav className="space-y-2" aria-label="Admin">
          <Link to="/admin-dashboard" className="flex items-center gap-3 rounded-lg p-3 transition hover:bg-white/10">
            <LayoutDashboard size={20} /> Dashboard
          </Link>
          <span className="flex items-center gap-3 rounded-lg bg-accent p-3 font-semibold text-ink">
            <Package size={20} /> Products
          </span>
          <button type="button" onClick={logout} className="flex w-full items-center gap-3 rounded-lg p-3 text-left transition hover:bg-white/10">
            <LogOut size={20} /> Logout
          </button>
        </nav>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto w-full max-w-2xl">
          <Link to="/admin-dashboard" className="mb-5 inline-flex items-center gap-2 font-semibold text-ink hover:underline">
            <ArrowLeft size={18} /> Back to Admin Dashboard
          </Link>
          <section className="w-full rounded-xl border border-ice bg-white px-5 py-6 shadow-md sm:px-8">
            <h1 className="mb-5 text-center text-2xl font-bold text-ink">{title}</h1>
            {children}
          </section>
        </div>
      </main>
    </div>
  );
};

export default AdminFormShell;
