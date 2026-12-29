
import { Link } from "react-router-dom";
import { Info } from "lucide-react";
import Logo from "../logo/Logo";

const Footer = () => {
  return (
    <footer className="bg-ink text-white overflow-hidden body-font shadow-inner transition-all duration-300">
      <div className="container max-w-7xl px-5 py-6 mx-auto flex flex-wrap gap-4 flex-col sm:flex-row items-center justify-between">
        
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center mb-4 sm:mb-0 hover:scale-105 transition-transform duration-300"
        >
<Logo size={40} textClassName="text-2xl" />
        </Link>

        {/* Copyright */}
        <p className="text-sm text-gray-100 text-center sm:text-left">
          © 2026 E-Digi Shop,
          <Link
            to="/"
            className="text-gray-200 hover:text-white hover:underline transition-all duration-300 ml-1"
          >
            @edigishop
          </Link>
        </p>

        {/* Legal links */}
        <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
          <Link to="/terms" className="text-gray-200 transition hover:text-accent hover:underline">
            Terms
          </Link>
          <Link to="/returns" className="text-gray-200 transition hover:text-accent hover:underline">
            Returns
          </Link>
          <Link to="/privacy-policy" className="text-gray-200 transition hover:text-accent hover:underline">
            Privacy Policy
          </Link>
          <Link to="/cookies" className="text-gray-200 transition hover:text-accent hover:underline">
            Cookies
          </Link>
        </nav>

        {/* Social Media Icons */}
        <div className="flex shrink-0 items-center gap-4 mt-4 sm:mt-0 justify-center sm:justify-end text-white">
          {/* Facebook */}
          <a
            href="#"
            aria-label="Facebook"
            className="hover:text-[#8A5F00] transform hover:scale-110 transition-all duration-300"
          >
            <svg
              fill="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              className="w-5 h-5"
              viewBox="0 0 24 24"
            >
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
            </svg>
          </a>

          {/* Twitter */}
          <a
            href="#"
            aria-label="Twitter"
            className="hover:text-[#8A5F00] transform hover:scale-110 transition-all duration-300"
          >
            <svg
              fill="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              className="w-5 h-5"
              viewBox="0 0 24 24"
            >
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0012 8.47v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="#"
            aria-label="Instagram"
            className="hover:text-[#8A5F00] transform hover:scale-110 transition-all duration-300"
          >
            <svg
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              className="w-5 h-5"
              viewBox="0 0 24 24"
            >
              <rect width={20} height={20} x={2} y={2} rx={5} ry={5} />
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="#"
            aria-label="LinkedIn"
            className="hover:text-[#8A5F00] transform hover:scale-110 transition-all duration-300"
          >
            <svg
              fill="currentColor"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={0}
              className="w-5 h-5"
              viewBox="0 0 24 24"
            >
              <path
                stroke="none"
                d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
              />
              <circle cx={4} cy={4} r={2} stroke="none" />
            </svg>
          </a>
        </div>
      </div>
      <p className="mx-auto flex max-w-3xl items-start justify-center gap-2 px-5 pb-6 text-center text-xs leading-relaxed text-gray-300">
        <Info size={14} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
        <span>Prices are checked against the Pakistan market and can change. Please confirm the final price when you place your order.</span>
      </p>
    </footer>
  );
};

export default Footer;
