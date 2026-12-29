import LegalPage from "./LegalPage";

const sections = [
  {
    heading: "Information we collect",
    points: [
      "Account details: your name and email address when you create an account. Your password is handled by Firebase Authentication. E-Digi Shop does not store your password.",
      "Order details: your name, email address, delivery address, pincode and mobile number, the items you ordered and the order total.",
      "Payment method selection: the option you choose at checkout, such as Cash on Delivery, JazzCash or Easypaisa.",
      "Wishlist items you save while signed in.",
    ],
  },
  {
    heading: "How we use it",
    points: [
      "To create and secure your account and let you sign in.",
      "To process your order, arrange delivery and contact you about that order.",
      "To confirm payment details with you after an order is placed, where that applies.",
      "To keep your cart and wishlist available and to protect the shop from misuse.",
    ],
  },
  {
    heading: "Payments",
    body: [
      "Checkout only records the payment method you select. This website does not take card payments and does not ask for or store card numbers, bank details or wallet PINs. If you select JazzCash or Easypaisa, the payment details are confirmed with you after the order is placed. Never share a wallet PIN or one time code with anyone claiming to be from E-Digi Shop.",
    ],
  },
  {
    heading: "Where information is stored",
    body: [
      "Account, order and wishlist records are stored using Firebase Authentication and Cloud Firestore, which are Google services. Your cart, wishlist and basic signed in profile details are also kept in your browser local storage so the shop works between visits. Our Cookies page explains that storage in plain words.",
    ],
  },
  {
    heading: "Sharing",
    body: [
      "We do not sell your personal information. It is shared only with the services needed to run the shop, such as Firebase for accounts and order records, and where we are required to share it by law. Some product and banner photos are loaded from Unsplash, so your browser contacts Unsplash to fetch those images.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "You can sign out at any time. Clearing this site data in your browser removes the cart, wishlist and signed in details stored on your device. If you want your account or order details corrected or removed, contact E-Digi Shop through the channel you used to place your order and tell us the email address on the account.",
    ],
  },
  {
    heading: "Security",
    body: [
      "Access to account and order records is limited by database access rules, and passwords are managed by Firebase Authentication. No online service can promise complete security, so use a password you do not use elsewhere.",
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      "If what we collect or how we use it changes, this page will be updated and the date at the top will change with it.",
    ],
  },
];

const PrivacyPolicy = () => (
  <LegalPage
    title="Privacy Policy"
    intro="This page explains, in plain words, what information E-Digi Shop collects when you create an account or place an order, why we need it and where it is stored."
    sections={sections}
    contact
    related={[
      { to: "/terms", label: "Terms and Conditions" },
      { to: "/returns", label: "Returns and Refunds" },
      { to: "/cookies", label: "Cookies and Browser Storage" },
    ]}
  />
);

export default PrivacyPolicy;
