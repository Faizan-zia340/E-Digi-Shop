import { useContext } from "react";
import myContext from "../../context/myContext";
import { formatPrice, displayPrice, displayTitle, productImage } from "../../utils/productDisplay";

const OrderDetail = () => {
  const context = useContext(myContext);
 const { getAllOrder, deleteProduct } = context;

  return (
    <div>
      <div className="py-5">
        <h1 className="text-xl text-ink font-bold">All Orders</h1>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="min-w-[720px] w-full text-left border border-collapse sm:border-separate border-ice text-ink">
          <tbody>
            <tr>
              {[
                "S.No.", "Order Id", "Image", "Title", "Category",
                "Price", "Quantity", "Total Price", "Status", "Name",
                "Address", "Pincode", "Phone Number", "Email", "Date", "Action"
              ].map((heading, idx) => (
                <th key={idx} className="px-4 py-2.5 text-sm whitespace-nowrap font-bold border-l first:border-l-0 border-ice text-slate-700 bg-slate-100">
                  {heading}
                </th>
              ))}
            </tr>

            {[...getAllOrder].sort((a, b) => (b.time?.seconds || 0) - (a.time?.seconds || 0)).map((order, orderIndex) =>
              order.cartItems.map((item, itemIndex) => {
                const { id, title, category, quantity } = item; const price = displayPrice(item);
                return (
                  <tr key={`${orderIndex}-${itemIndex}`} className="text-ink">
                    <td className="px-4 py-2.5 text-sm whitespace-nowrap border-t border-l first:border-l-0 border-ice text-slate-500">{itemIndex + 1}</td>
                    <td className="px-4 py-2.5 text-sm whitespace-nowrap border-t border-l border-ice text-slate-500">{id}</td>
                    <td className="px-4 py-2.5 text-sm whitespace-nowrap border-t border-l border-ice text-slate-500">
                      <img src={productImage(item)} alt={displayTitle(title)} className="w-12 h-12 object-cover rounded" />
                    </td>
                    <td className="px-4 py-2.5 text-sm whitespace-nowrap border-t border-l border-ice text-slate-500 ">{displayTitle(title)}</td>
                    <td className="px-4 py-2.5 text-sm whitespace-nowrap border-t border-l border-ice text-slate-500 capitalize">{category}</td>
                    <td className="px-4 py-2.5 text-sm whitespace-nowrap border-t border-l border-ice text-slate-500">{formatPrice(price)}</td>
                    <td className="px-4 py-2.5 text-sm whitespace-nowrap border-t border-l border-ice text-slate-500">{quantity}</td>
                    <td className="px-4 py-2.5 text-sm whitespace-nowrap border-t border-l border-ice text-slate-500">{formatPrice(price * quantity)}</td>
                    <td className="px-4 py-2.5 text-sm whitespace-nowrap border-t border-l border-ice"><span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold capitalize text-emerald-800">{order.status || "confirmed"}</span></td>
                    <td className="px-4 py-2.5 text-sm whitespace-nowrap border-t border-l border-ice text-slate-500 capitalize">{order.addressInfo.name}</td>
                    <td className="px-4 py-2.5 text-sm whitespace-nowrap border-t border-l border-ice text-slate-500 capitalize">{order.addressInfo.address}</td>
                    <td className="px-4 py-2.5 text-sm whitespace-nowrap border-t border-l border-100 text-slate-500">{order.addressInfo.pincode}</td>
                    <td className="px-4 py-2.5 text-sm whitespace-nowrap border-t border-l border-ice text-slate-500">{order.addressInfo.mobileNumber}</td>
                    <td className="px-4 py-2.5 text-sm whitespace-nowrap border-t border-l border-ice text-slate-500">{order.email}</td>
                    <td className="px-4 py-2.5 text-sm whitespace-nowrap border-t border-l border-ice text-slate-500">{order.date}</td>
                    <td onClick={()=> deleteProduct(order.id)}
                      className="px-4 py-2.5 text-sm whitespace-nowrap border-t border-l border-ice text-red-500 cursor-pointer"
                     
                    >
                      Delete
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderDetail;
