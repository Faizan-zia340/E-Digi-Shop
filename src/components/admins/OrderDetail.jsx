import { useContext } from "react";
import myContext from "../../context/myContext";
import { formatPrice, displayPrice, displayTitle, displayCategory, productImage } from "../../utils/productDisplay";

const OrderDetail = () => {
  const { getAllOrder, deleteProduct } = useContext(myContext);
  const rows = [...(getAllOrder || [])]
    .sort((a, b) => (b.time?.seconds || 0) - (a.time?.seconds || 0))
    .flatMap((order) => (order.cartItems || []).map((item) => ({ order, item })));
  const cell = "border-l border-t border-ice px-3 py-2.5 text-sm text-slate-500 first:border-l-0";
  const headings = ["S.No.", "Order Id", "Image", "Title", "Category", "Price", "Quantity", "Total Price", "Status", "Name", "Address", "Pincode", "Phone Number", "Email", "Date", "Action"];

  return (
    <div className="w-full min-w-0 max-w-full">
      <div className="py-5">
        <h1 className="text-xl font-bold text-ink">All Orders</h1>
      </div>
      <div className="w-full max-w-full overflow-x-auto rounded-lg border border-ice bg-white">
        <table className="w-full min-w-[1080px] border-collapse text-left text-ink">
          <thead>
            <tr>
              {headings.map((heading) => (
                <th key={heading} scope="col" className="whitespace-nowrap border-l border-ice bg-slate-100 px-3 py-2.5 text-sm font-bold text-slate-700 first:border-l-0">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ order, item }, index) => {
              const price = displayPrice(item);
              const quantity = Number(item.quantity || 1);
              return (
                <tr key={`${order.id || "order"}-${item.id || "item"}-${index}`}>
                  <td className={`${cell} whitespace-nowrap font-semibold text-ink`}>{index + 1}</td>
                  <td className={`${cell} max-w-[150px] break-all`}>{order.id || item.id || "Not set"}</td>
                  <td className={cell}>
                    <img src={productImage(item)} alt={displayTitle(item.title)} className="h-12 w-12 rounded object-cover" loading="lazy" />
                  </td>
                  <td className={`${cell} min-w-[140px] font-medium text-ink`}>{displayTitle(item.title)}</td>
                  <td className={`${cell} whitespace-nowrap`}>{displayCategory(item.category || "Not set")}</td>
                  <td className={`${cell} whitespace-nowrap`}>{formatPrice(price)}</td>
                  <td className={`${cell} whitespace-nowrap`}>{quantity}</td>
                  <td className={`${cell} whitespace-nowrap font-semibold text-ink`}>{formatPrice(price * quantity)}</td>
                  <td className={`${cell} whitespace-nowrap`}>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold capitalize text-emerald-800">
                      {order.status || "confirmed"}
                    </span>
                  </td>
                  <td className={`${cell} min-w-[110px] capitalize`}>{order.addressInfo?.name || "Not set"}</td>
                  <td className={`${cell} min-w-[170px] capitalize`}>{order.addressInfo?.address || "Not set"}</td>
                  <td className={`${cell} whitespace-nowrap`}>{order.addressInfo?.pincode || "Not set"}</td>
                  <td className={`${cell} whitespace-nowrap`}>{order.addressInfo?.mobileNumber || "Not set"}</td>
                  <td className={`${cell} max-w-[190px] break-all`}>{order.email || "Not set"}</td>
                  <td className={`${cell} whitespace-nowrap`}>{order.date || "Not set"}</td>
                  <td className={cell}>
                    <button type="button" onClick={() => deleteProduct(order.id)} className="font-semibold text-red-500 hover:underline">
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
            {!rows.length && (
              <tr>
                <td colSpan={headings.length} className="px-4 py-8 text-center text-slate-500">No orders found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};


export default OrderDetail;
