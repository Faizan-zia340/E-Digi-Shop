import LegalPage from "./LegalPage";

const sections = [
  {
    heading: "What this page covers",
    body: [
      "Cookies are small files a website can ask your browser to keep. Local storage is a similar browser store that this shop uses directly. Both stay on your device and help the shop remember things between pages and visits.",
      "E-Digi Shop does not set advertising or analytics cookies. The storage below is only what the shop needs to work.",
    ],
  },
  {
    heading: "Storage this shop uses",
    points: [
      "Cart: the products in your cart, kept in local storage so your cart is still there when you come back.",
      "Wishlist: the products you saved, kept in local storage and, when you are signed in, with your account.",
      "Try limits: a short record of recent sign in, signup and order tries, kept in local storage to slow down repeated attempts.",
      "Signed in details: basic profile details such as your name and email, kept in local storage so pages can show your account. Firebase Authentication also keeps your sign in state in browser storage so you stay signed in.",
    ],
  },
  {
    heading: "Why it is needed",
    body: [
      "Without this storage your cart would empty when you move between pages, your wishlist would not be saved and you would be signed out on every visit. It is not used to track you on other websites.",
    ],
  },
  {
    heading: "How to control it",
    body: [
      "You can clear cookies and site data for this website in your browser settings at any time. Clearing them removes your cart and wishlist from this device and signs you out. If you block storage for this site, the cart, wishlist and sign in may not work properly.",
    ],
  },
];

const Cookies = () => (
  <LegalPage
    title="Cookies and Browser Storage"
    intro="This page explains what E-Digi Shop stores in your browser, why it is needed and how you can remove it."
    sections={sections}
    contact
    related={[
      { to: "/terms", label: "Terms and Conditions" },
      { to: "/returns", label: "Returns and Refunds" },
      { to: "/privacy-policy", label: "Privacy Policy" },
    ]}
  />
);

export default Cookies;
