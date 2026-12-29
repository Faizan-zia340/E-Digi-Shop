import { CreditCard, RotateCcw, Truck } from "lucide-react";
const points = [
  { Icon: Truck, title: "Delivery across Pakistan", text: "Orders are packed after confirmation and sent to the address you give at checkout." },
  { Icon: CreditCard, title: "Pay your way", text: "Choose cash on delivery, JazzCash or Easypaisa when you place your order." },
  { Icon: RotateCcw, title: "Easy returns", text: "If an item arrives damaged or different from its listing, contact us to arrange a return." },
];
const Testimonial = () => (
  <section className="bg-paper py-12"><div className="container mx-auto px-5">
    <h2 className="mb-8 text-center text-3xl font-bold text-ink">Shopping with E-Digi Shop</h2>
    <div className="grid gap-5 md:grid-cols-3">
      {points.map(({ Icon, title, text }) => (
        <article key={title} className="rounded-2xl border border-gray-200 bg-white p-6">
          <Icon className="mb-4 text-accent" size={30} aria-hidden="true" />
          <h3 className="mb-2 font-semibold text-ink">{title}</h3>
          <p className="leading-relaxed text-gray-600">{text}</p>
        </article>))}
    </div></div></section>
);
export default Testimonial;
