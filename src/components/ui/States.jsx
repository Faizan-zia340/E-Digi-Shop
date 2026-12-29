import { Link } from "react-router";

export const EmptyState = ({ title, text, actionLabel = "Browse products", actionTo = "/allproduct" }) => (
  <div className="mx-auto max-w-md rounded-2xl border border-ice bg-white px-6 py-12 text-center shadow-sm">
    <h2 className="text-xl font-bold text-ink">{title}</h2>
    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
    <Link to={actionTo} className="mt-5 inline-block rounded-lg bg-accent px-5 py-2.5 font-semibold text-ink hover:bg-[#D19400]">{actionLabel}</Link>
  </div>
);

export const ProductGridSkeleton = ({ count = 8 }) => (
  <div aria-label="Loading products" role="status" className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="aspect-[4/3] w-full animate-pulse bg-[#EEF1F3]" />
        <div className="space-y-3 p-5">
          <div className="mx-auto h-4 w-3/4 animate-pulse rounded bg-[#EEF1F3]" />
          <div className="mx-auto h-5 w-1/2 animate-pulse rounded bg-[#EEF1F3]" />
          <div className="h-10 animate-pulse rounded-lg bg-[#EEF1F3]" />
        </div>
      </div>
    ))}
    <span className="sr-only">Loading products</span>
  </div>
);
