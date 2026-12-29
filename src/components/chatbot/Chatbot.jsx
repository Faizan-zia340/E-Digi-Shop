import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { rateLimit, rateMessage } from "../../utils/security";

const ANSWERS = [
  [/deliver|shipping|order.*arrive/i, "Delivery is confirmed after your order is placed. Add items to the cart, check out, and keep your mobile number reachable for the delivery call."],
  [/return|refund|damaged|wrong/i, "If an item arrives damaged or different from its listing, keep the packaging and contact the shop to arrange a return."],
  [/pay|cash|jazzcash|easypaisa|card/i, "At checkout you can choose Cash on Delivery, JazzCash or Easypaisa. For JazzCash and Easypaisa, payment details are confirmed with you after the order is placed."],
  [/categor|product|sell|stock/i, "Browse Fashion, Shirt, Jacket, Mobile, Laptop, Shoes, Home and Books from the category section, or open All Products to see everything."],
  [/track|order status|my order/i, "Signed-in customers can see their orders in the user dashboard. Keep your order confirmation until delivery."],
  [/hello|hi|salam/i, "Hello. Ask me about delivery, returns, payment methods or categories."],
];
const QUICK = ["Delivery", "Returns", "Payment methods", "Categories"];
const reply = (text) => (ANSWERS.find(([p]) => p.test(text)) || [null,
  "I can help with delivery, returns, payment methods, categories and order help. Try one of the buttons below."])[1];

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hello, this is the E-Digi Shop help chat. What do you need?" },
  ]);
  const endRef = useRef(null);
  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, open]);
  const send = (text) => {
    const value = text.trim().slice(0, 300);
    if (!value) return;
    const wait = rateLimit("chatbot", 20, 5 * 60 * 1000);
    if (wait) { setMessages((m) => [...m.slice(-39), { from: "bot", text: rateMessage(wait) }]); return; }
    setMessages((m) => [...m.slice(-39), { from: "you", text: value }, { from: "bot", text: reply(value) }]);
    setInput("");
  };
  return (
    <div className="fixed bottom-5 right-5 z-[60]">
      {open && (
        <section aria-label="E-Digi Shop help chat" className="mb-3 flex h-[28rem] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
          <header className="flex items-center justify-between bg-ink px-4 py-3 text-white">
            <div><h2 className="font-semibold">Shop help</h2><p className="text-xs text-amber-200">Delivery, returns and payments</p></div>
            <button type="button" aria-label="Close help chat" onClick={() => setOpen(false)}><X size={20} /></button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto bg-paper p-4" aria-live="polite">
            {messages.map((m, i) => (
              <p key={i} className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${m.from === "you" ? "ml-auto bg-accent text-ink" : "bg-white text-gray-700 shadow-sm"}`}>{m.text}</p>
            ))}
            <div ref={endRef} />
          </div>
          <div className="flex flex-wrap gap-2 border-t p-3">
            {QUICK.map((q) => (
              <button key={q} type="button" onClick={() => send(q)} className="rounded-full border border-accent px-3 py-1 text-xs font-semibold text-[#8A5F00] hover:bg-[#EEF1F3]">{q}</button>
            ))}
          </div>
          <form className="flex gap-2 border-t p-3" onSubmit={(e) => { e.preventDefault(); send(input); }}>
            <label className="sr-only" htmlFor="chat-input">Type your question</label>
            <input id="chat-input" value={input} maxLength={300} onChange={(e) => setInput(e.target.value.slice(0, 300))} placeholder="Type your question"
              className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
            <button type="submit" aria-label="Send message" className="rounded-lg bg-accent px-3 text-ink hover:bg-[#D19400]"><Send size={18} /></button>
          </form>
        </section>
      )}
      <button type="button" aria-label={open ? "Close help chat" : "Open help chat"} aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-ink shadow-xl hover:bg-[#D19400]">
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
};
export default Chatbot;
