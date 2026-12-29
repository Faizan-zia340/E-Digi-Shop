import LegalPage from "./LegalPage";

const sections = [
  {
    heading: "About these terms",
    body: [
      "These terms apply when you browse E-Digi Shop, create an account or place an order. By placing an order you agree to these terms, our Privacy Policy and our Returns and Refunds page.",
      "Please read them before you order. If anything is unclear, contact us before placing your order and we will explain it in plain words.",
    ],
  },
  {
    heading: "Products and prices",
    body: [
      "We try to show product names, photos and details accurately. Colours and sizes can look slightly different on different screens, so please check the product details before you order.",
      "Prices are checked against the Pakistan market and can change as market prices change. A price shown on the website can therefore change before your order is confirmed. The final price is the price confirmed with you when your order is confirmed. If the price has changed, we will tell you before confirming the order and you can choose not to go ahead.",
      "If a product is shown at a clearly wrong price because of a typing or system error, we may cancel that order before dispatch. If you have already paid for a cancelled order, the amount you paid will be refunded under our Returns and Refunds page.",
    ],
  },
  {
    heading: "Placing an order and order confirmation",
    body: [
      "Placing an order on the website sends us your order request. Your order is confirmed only after we have checked the product, the final price and your delivery details and confirmed the order with you.",
      "Please give a correct name, delivery address, pincode and mobile number, and keep that mobile number reachable after you order. We are not responsible for a failed or delayed delivery caused by wrong or incomplete details given at checkout.",
      "If a product is out of stock, the price has changed or we cannot deliver to your address, we will tell you and the order will not be confirmed. If you have already paid, the amount you paid will be refunded.",
    ],
  },
  {
    heading: "Payment",
    points: [
      "Cash on Delivery: you pay in cash when your order arrives.",
      "JazzCash and Easypaisa: choosing one of these at checkout only records your payment choice. This website does not run a payment gateway and does not take the payment itself. We confirm the payment details with you after the order is placed, so please do not send payment until those details have been confirmed with you.",
      "This website does not ask for or store card numbers, bank details or wallet PINs. Never share a wallet PIN or a one time code with anyone claiming to be from E-Digi Shop.",
    ],
  },
  {
    heading: "Delivery",
    body: [
      "Delivery details are confirmed with you after your order is placed. Any delivery time we give is an estimate and can change because of courier delays, weather or other matters outside our control. If there is a delay, we will try to keep you informed.",
      "Please check your parcel when it arrives. If the item is damaged or is not the item you ordered, follow the steps on our Returns and Refunds page.",
    ],
  },
  {
    heading: "Your account",
    points: [
      "Give accurate details when you create your account and keep them up to date.",
      "Keep your password private. You are responsible for orders and activity made through your account.",
      "Tell us straight away if you think someone else has used your account.",
      "Do not place fake orders, misuse the website or try to interfere with how the shop works. We may close an account that is used in that way.",
    ],
  },
  {
    heading: "Returns and refunds",
    body: [
      "Our Returns and Refunds page explains the time window, the steps to follow, which items cannot be returned and how refunds are paid. Please read it before you send anything back, and contact us first so we can give you the return instructions.",
    ],
  },
  {
    heading: "Our responsibility",
    body: [
      "Nothing in these terms takes away any right you have under the law that applies to your order. We are not responsible for loss caused by matters outside our reasonable control, such as courier network failures or a wrong delivery address given at checkout.",
    ],
  },
  {
    heading: "Changes to these terms",
    body: [
      "We may update these terms when how the shop works changes. The updated terms will be shown on this page with a new date at the top. The terms that apply to your order are the terms shown when your order was confirmed.",
    ],
  },
];

const Terms = () => (
  <LegalPage
    title="Terms and Conditions"
    intro="These terms explain how ordering, prices, payment and delivery work at E-Digi Shop, and what we ask of you when you use the shop."
    sections={sections}
    contact
    related={[
      { to: "/returns", label: "Returns and Refunds" },
      { to: "/privacy-policy", label: "Privacy Policy" },
      { to: "/cookies", label: "Cookies and Browser Storage" },
    ]}
  />
);

export default Terms;
