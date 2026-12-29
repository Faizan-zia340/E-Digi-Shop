import LegalPage from "./LegalPage";

const sections = [
  {
    heading: "Our return window",
    body: [
      "As our shop policy, please contact us within 7 days of delivery if your item arrived damaged, faulty or different from the item you ordered. Please keep the packaging until the matter is settled, as photos of the item and packaging help us check what happened.",
      "If you change your mind, you can also ask to return an unused item within 7 days of delivery, as long as it is in its original condition with its packaging, tags and accessories.",
    ],
  },
  {
    heading: "How to start a return",
    points: [
      "Contact us first using the contact details at the bottom of this page. Please do not send an item back before we confirm the return instructions.",
      "Tell us the name, email address and mobile number used for the order, the product name and the reason for the return.",
      "For a damaged, faulty or wrong item, send clear photos of the item, the damage or fault, and the outer packaging with its label.",
      "Once we confirm the return, pack the item safely with everything that came with it and send it using the instructions we give you.",
      "We check the item when it reaches us. If the return is approved, we will offer a replacement where stock is available or a refund where it is not.",
    ],
  },
  {
    heading: "Damaged, faulty or wrong items",
    body: [
      "If we sent the wrong item, or your item arrived damaged or faulty, tell us within the return window above. Once we have checked the photos and, where needed, the returned item, we will replace it where stock is available or refund the amount you paid for that item.",
      "Where the fault is ours, we will arrange the return or agree the reasonable return delivery cost with you before you send the item back.",
    ],
  },
  {
    heading: "Change of mind returns",
    body: [
      "For a change of mind return, the item must be unused and in its original condition. You pay the cost of sending it back to us, and any delivery charge you already paid is not refunded. If the item comes back used, damaged or incomplete, we may refuse the return or reduce the refund to reflect its condition, and we will tell you why.",
    ],
  },
  {
    heading: "Items that cannot be returned",
    points: [
      "Opened personal care or hygiene items, where such items are sold, for health and safety reasons.",
      "Items that have been used, washed or damaged after delivery, unless they arrived faulty.",
      "Items returned without their main parts or accessories, where those parts were supplied with the item.",
    ],
  },
  {
    heading: "How refunds are paid",
    points: [
      "Refunds are paid after the return is approved. Where possible, we refund through the original payment method.",
      "JazzCash and Easypaisa payments are refunded to the same wallet used for the order.",
      "Cash on Delivery orders are refunded by bank transfer to the account details you give us for the refund. We will never ask for your bank password, wallet PIN or a one time code.",
      "We process an approved refund within five to seven working days. Your bank or wallet provider may take longer to show the amount after we have sent it.",
    ],
  },
  {
    heading: "Cancelled orders",
    body: [
      "If you ask to cancel before your order is dispatched and you have already paid, we will refund the amount you paid through the original payment method where possible. If the order has already been dispatched, please follow the return steps on this page after it arrives.",
    ],
  },
];

const Returns = () => (
  <LegalPage
    title="Returns and Refunds"
    intro="This page explains how to return an item to E-Digi Shop, the time window that applies and how refunds are paid."
    sections={sections}
    contact
    related={[
      { to: "/terms", label: "Terms and Conditions" },
      { to: "/privacy-policy", label: "Privacy Policy" },
      { to: "/cookies", label: "Cookies and Browser Storage" },
    ]}
  />
);

export default Returns;
