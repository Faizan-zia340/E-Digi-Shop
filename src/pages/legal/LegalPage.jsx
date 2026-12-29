/* eslint-disable react/prop-types */
import { useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/layout/Layout";

const LegalPage = ({ title, intro, sections, related, contact = false }) => {
  const relatedLinks = Array.isArray(related) ? related : [related];
  useEffect(() => {
    document.title = `${title} | E-Digi Shop`;
    return () => { document.title = "E-Digi Shop | Electronics, Fashion, Books and Essentials"; };
  }, [title]);
  return (
  <Layout>
    <main className="bg-paper px-5 py-14">
      <article className="mx-auto max-w-3xl rounded-2xl border border-ice bg-white px-6 py-10 shadow-sm sm:px-10">
        <span className="block h-1 w-12 rounded bg-accent" aria-hidden="true" />
        <h1 className="mt-5 text-3xl font-extrabold text-ink sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-gray-500">Last updated: 29 December 2026</p>
        <p className="mt-6 leading-relaxed text-gray-700">{intro}</p>

        {sections.map(({ heading, body, points }) => (
          <section key={heading} className="mt-9">
            <h2 className="text-xl font-bold text-ink">{heading}</h2>
            {body?.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-gray-700">
                {paragraph}
              </p>
            ))}
            {points && (
              <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-gray-700">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {contact && (
          <section className="mt-9">
            <h2 className="text-xl font-bold text-ink">Contact us</h2>
            <p className="mt-3 leading-relaxed text-gray-700">
              Email us at{" "}
              <a href="mailto:edigishop@gmail.com" className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-[#8A5F00]">
                edigishop@gmail.com
              </a>{" "}
              or reach us as @edigishop. Please include the name and mobile number used for your order so we can find it quickly.
            </p>
          </section>
        )}

        <nav aria-label="Related pages" className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-ice pt-6 text-sm text-gray-600">
          <span>See also:</span>
          {relatedLinks.map((link) => (
            <Link key={link.to} to={link.to} className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-[#8A5F00]">
              {link.label}
            </Link>
          ))}
        </nav>
      </article>
    </main>
  </Layout>
  );
};

export default LegalPage;
