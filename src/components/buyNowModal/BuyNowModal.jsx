import { Button, Dialog, DialogBody } from "@material-tailwind/react";
import { useRef, useState } from "react";
import { botCheck } from "../../utils/security";
import toast from "react-hot-toast";

import { formatPrice } from "../../utils/productDisplay";

const PAYMENT_METHODS = ["Cash on Delivery", "JazzCash", "Easypaisa"];

const BuyNowModal = ({ addressInfo, setAddressInfo, buyNowFunction, total = 0, placing = false }) => {
  const [open, setOpen] = useState(false);
  const [website, setWebsite] = useState("");
  const openedAt = useRef(0);

  const handleOpen = () => { if (!open) openedAt.current = Date.now(); setOpen(!open); };

  const handleBuy = async () => {
    if (placing) return;
    const botMessage = botCheck(openedAt.current, website);
    if (botMessage) return toast.error(botMessage);
    const { name, address, pincode, mobileNumber, paymentMethod } = addressInfo;
    if (!name || !address || !pincode || !mobileNumber || !paymentMethod) {
      toast.error("Please fill all the fields");
      return;
    }
    await buyNowFunction();
    handleOpen();
  };

  return (
    <>
      {/* Trigger Button */}
      <Button
        type="button"
        onClick={handleOpen}
        className="w-full px-4 py-3 text-center text-ink bg-accent rounded-xl hover:opacity-90 transition-all duration-300"
      >
        Buy Now
      </Button>

      {/* Modal */}
      <Dialog open={open} handler={handleOpen} className="bg-[#EEF1F3] rounded-2xl">
        <DialogBody className="p-6">
          <h2 className="text-2xl font-bold text-ink mb-4 text-center">
            Checkout
          </h2>

          {/* Inputs */}
          <div className="space-y-3">
            <input aria-hidden="true" tabIndex={-1} autoComplete="off" className="hidden" value={website} onChange={(e) => setWebsite(e.target.value)} />
            <input
              type="text"
              name="name" maxLength={80}
              value={addressInfo.name}
              onChange={(e) =>
                setAddressInfo({ ...addressInfo, name: e.target.value })
              }
              placeholder="Enter your name"
              className="bg-[#EEF1F3] border border-gray-200 px-3 py-2 w-full rounded-md outline-none text-ink placeholder-gray-400 focus:ring-2 focus:ring-accent"
            />

            <input
              type="text"
              name="address" maxLength={300}
              value={addressInfo.address}
              onChange={(e) =>
                setAddressInfo({ ...addressInfo, address: e.target.value })
              }
              placeholder="Enter your address"
              className="bg-[#EEF1F3] border border-gray-200 px-3 py-2 w-full rounded-md outline-none text-ink placeholder-gray-400 focus:ring-2 focus:ring-accent"
            />

            <input
              type="number"
              name="pincode" maxLength={5}
              value={addressInfo.pincode}
              onChange={(e) =>
                setAddressInfo({ ...addressInfo, pincode: e.target.value })
              }
              placeholder="Enter your pincode"
              className="bg-[#EEF1F3] border border-gray-200 px-3 py-2 w-full rounded-md outline-none text-ink placeholder-gray-400 focus:ring-2 focus:ring-accent"
            />

            <input
              type="text"
              name="mobileNumber" maxLength={11}
              value={addressInfo.mobileNumber}
              onChange={(e) =>
                setAddressInfo({ ...addressInfo, mobileNumber: e.target.value })
              }
              placeholder="Enter your mobile number"
              className="bg-[#EEF1F3] border border-gray-200 px-3 py-2 w-full rounded-md outline-none text-ink placeholder-gray-400 focus:ring-2 focus:ring-accent"
            />
          </div>

          <fieldset className="mt-5">
            <legend className="mb-2 font-semibold text-ink">Payment method</legend>
            <div className="grid gap-2">
              {PAYMENT_METHODS.map((method) => (
                <label key={method} className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 bg-white px-3 py-2">
                  <input type="radio" name="paymentMethod" value={method}
                    checked={addressInfo.paymentMethod === method}
                    onChange={() => setAddressInfo({ ...addressInfo, paymentMethod: method })}
                    className="accent-[#EAA400]" />
                  <span>{method}</span>
                </label>
              ))}
            </div>
            <p className="mt-2 text-sm text-gray-500">
              {addressInfo.paymentMethod === "Cash on Delivery"
                ? "Pay in cash when your order arrives."
                : "We will confirm the payment details with you after the order is placed."}
            </p>
          </fieldset>
          <div className="mt-5 flex justify-between border-t pt-4 font-bold text-ink">
            <span>Order total</span><span>{formatPrice(total)}</span>
          </div>
          {/* Confirm Button */}
          <div className="mt-5">
            <Button
              type="button"
              disabled={placing} onClick={handleBuy}
              className="w-full px-4 py-3 text-ink bg-accent rounded-lg hover:opacity-90 transition-all duration-300"
            >
              {placing ? "Placing order..." : "Place order"}
            </Button>
          </div>
        </DialogBody>
      </Dialog>
    </>
  );
};

export default BuyNowModal;
