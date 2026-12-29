import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, LayoutGrid } from "lucide-react";
import Layout from "../../components/layout/Layout";

const NoPage = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = "404 Page Not Found | E-Digi Shop";
    return () => { document.title = "E-Digi Shop | Electronics, Fashion, Books and Essentials"; };
  }, []);

  return (
    <Layout>
      <main className="bg-paper px-5 py-20">
        <div className="mx-auto max-w-2xl rounded-2xl border border-ice bg-white px-6 py-14 text-center shadow-sm sm:px-10">
          <span className="mx-auto block h-1 w-12 rounded bg-accent" aria-hidden="true" />
          <p className="mt-6 text-6xl font-extrabold tracking-tight text-ink sm:text-7xl">404</p>
          <h1 className="mt-4 text-2xl font-bold text-ink sm:text-3xl">Page not found</h1>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-gray-600">
            The page you are looking for does not exist or may have moved.
          </p>
          <p className="mt-3 break-all text-sm text-gray-400">{pathname}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-ink shadow-sm transition hover:bg-[#D19400]"
            >
              <Home size={18} aria-hidden="true" />
              Go to home
            </Link>
            <Link
              to="/allproduct"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ice bg-white px-6 py-3 font-semibold text-ink transition hover:bg-paper"
            >
              <LayoutGrid size={18} aria-hidden="true" />
              Browse products
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default NoPage;
