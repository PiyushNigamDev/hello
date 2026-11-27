import { ShoppingCart } from "lucide-react";
import { LuShoppingBag } from "react-icons/lu";
import { LuBike } from "react-icons/lu";
import { FaMotorcycle } from "react-icons/fa";
import { LuListChecks } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import Swal from "sweetalert2";
// import LoginForm from "./LoginForm";


const defaultGetId = (item) => String(item?.id ?? item?._id ?? "");
const defaultGetName = (item) => item?.pro_Name ?? item?.name ?? "Product";
const defaultGetImage = (item) => item?.image || item?.images?.[0] || "";
const defaultGetQuantity = (item) => item?.pro_quantity ?? item?.quantity ?? "";
const defaultGetPrice = (item) => item?.pro_selling_price ?? item?.price ?? 0;
const defaultGetMrp = (item) => item?.pro_mrp ?? item?.mrp ?? 0;

// const [showLogin, setShowLogin] = useState(false);




const money = (amount) => `₹${Number(amount || 0).toLocaleString("en-IN")}`;

export function FloatingCartButton({ count, total, onClick }) {
  if (!count || !total) return null;
    const [showLogin, setShowLogin] = useState(false);


const handleCheckout = async () => {
  // Close the cart sidebar
  onClose?.();

  const result = await Swal.fire({
    title: "Login Required!",
    text: "Please login to continue with checkout.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Login Now",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#f97316",
    cancelButtonColor: "#64748b",
  });

  if (result.isConfirmed) {
    setShowLogin(true);
  }
};





  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open cart, ${count} items`}
      className="fixed bottom-5 right-5 z-40 flex cursor-pointer items-center gap-3 rounded-full bg-blue-700 px-5 py-3.5 text-sm font-bold text-white shadow-2xl shadow-blue-900/40 transition hover:-translate-y-1 hover:bg-blue-600"
    >
      <ShoppingCart size={21} />
      <span>{money(total)}</span>
      <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full
       bg-orange-500 px-1.5 text-xs font-black text-white ring-2 ring-white">
        {count}
      </span>
    </button>
  );
}

export default function MyCart({
  open,
  onClose,
  items = [],
  cart = {},
  onAdd,
  onDec,
  onCheckout,
  
  getId = defaultGetId,
  getName = defaultGetName,
  getImage = defaultGetImage,
  getQuantity = defaultGetQuantity,
  getPrice = defaultGetPrice,
  getMrp = defaultGetMrp,
}) {
  const navigate = useNavigate();

  const [showLogin, setShowLogin] = useState(false);

  const handleCheckout = async () => {
    onClose?.();


    const result = await Swal.fire({
      title: "Login Required!",
      text: "Please login to continue with checkout.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Login Now",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#f97316",
      cancelButtonColor: "#64748b",
    });

    if (result.isConfirmed) {
      setShowLogin(true);
            navigate("/user/login");

    }
  };
  
  const cartItems = items.filter((item) => {
    const id = getId(item);
    return id && (Number(cart[id]) > 0 || Number(item.cartQuantity) > 0);
  });

  const total = cartItems.reduce((sum, item) => {
    const id = getId(item);
    const quantity = Number(cart[id] ?? item.cartQuantity ?? 0);
    return sum + Number(getPrice(item) || 0) * quantity;
  }, 0);
  const mrpTotal = cartItems.reduce((sum, item) => {
    const id = getId(item);
    const quantity = Number(cart[id] ?? item.cartQuantity ?? 0);
    return sum + Number(getMrp(item) || 0) * quantity;
  }, 0);
  const savings = cartItems.reduce((sum, item) => {
    const id = getId(item);
    const quantity = Number(cart[id] ?? item.cartQuantity ?? 0);
    return sum + Math.max(0, Number(getMrp(item) || 0) - Number(getPrice(item) || 0)) * quantity;
  }, 0);
  const deliveryCharge = total < 100 ? 25 : 0;
  const grandTotal = total + deliveryCharge;

  return (
    <div
      className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
      inert={!open}
    >
      <button
        type="button"
        aria-label="Close cart"
        onClick={onClose}
        className={`absolute inset-0 bg-blue-950/60 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        role="dialog"
        aria-modal={open}
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 motion-reduce:transition-none ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between bg-blue-500 px-5 py-4 text-white">
          <h2 className="text-lg font-bold">My <span className="text-orange-400">Cart</span></h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 text-lg"
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingCart size={42} className="text-blue-200" />
            <p className="mt-3 text-lg font-extrabold text-blue-950">Your cart is empty</p>
            <button type="button" onClick={onClose} className="mt-4 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-bold text-white">
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-1 overflow-y-auto bg-blue-50 p-4">
              {cartItems.map((item) => {
                const id = getId(item);
                const quantity = Number(cart[id] ?? item.cartQuantity ?? 0);
                const name = getName(item);
                const price = Number(getPrice(item) || 0);
                const mrp = Number(getMrp(item) || 0);

                return (
                  <div key={id}   onClick={() => navigate(`/shop/product/${getId(item)}` )}
 className="flex items-center gap-3 rounded-xl bg-white p-3 shadow">
                    {getImage(item) ? (
                      <img src={getImage(item)} alt={name} className="h-20 w-20 shrink-0 rounded-lg bg-blue-50 object-contain p-1" />
                    ) : (
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-3xl">
                        🛒</div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-sm font-medium text-blue-950">{name}</p>
                      {getQuantity(item) && <p className="line-clamp-2 text-xs font-light text-blue-950">{getQuantity(item)}</p>}
                      <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
                        <p className="text-sm font-medium text-orange-500">{money(price * quantity)}</p>
                        {mrp > price && <del className="text-xs text-slate-400">{money(mrp * quantity)}</del>}
                      </div>
                    </div>
                    <div onClick={(event) => event.stopPropagation()} className="flex shrink-0 items-center rounded border border-blue-200 bg-blue-400">
                      <button type="button" onClick={() => onDec(item)} aria-label={`Decrease quantity of ${name}`} className="flex h-8 w-8 cursor-pointer items-center justify-center text-white">−</button>
                      <span className="min-w-6 text-center text-sm font-bold text-white">{quantity}</span>
                      <button type="button" onClick={() => onAdd(item)} aria-label={`Increase quantity of ${name}`} className="flex h-8 w-8 cursor-pointer items-center justify-center text-white">+</button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-blue-100 p-4">
              <h3 className="mb-3 text-base font-bold text-blue-950">Bill details</h3>
              <div className="space-y-2 text-sm  text-gray-600">
                <div className="flex justify-between">
                  
                  <span className="flex gap-1"> <LuListChecks size={18} /> Items total</span>
                  <span className="flex items-center gap-2">
                    {mrpTotal > total && <del className="text-xs text-slate-400">{money(mrpTotal)}</del>}
                    <span>{money(total)}</span>
                  </span>
                </div>
                <div className="flex justify-between"><span className="flex gap-1"><FaMotorcycle size={20} />Delivery charge</span><span>{deliveryCharge === 0 ? "Free" : money(deliveryCharge)}</span></div>
                <div className="flex justify-between"><span className="flex gap-1"> <LuShoppingBag size={18} />Handling charge</span><span className="font-medium text-green-600">Free</span></div>
              </div>
              <div className="mt-2 flex justify-between border-t border-blue-100 pt-3 text-base font-medium text-blue-950">
                <span>Grand total</span><span>{money(grandTotal)}</span>
              </div>
              {total > 100 && (
                <p className="mb-3 rounded-xl bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
                  Congratulations! Your order is above Rs. 100 and delivery is free.
                </p>
              )}
              <span className="mt-2 mb-3 inline-block rounded bg-blue-100 p-1 text-[9px] font-semibold text-blue-600">Saved {money(savings)}</span>
              <button
  type="button"
  onClick={handleCheckout}
  className="mt-1 flex w-full items-center justify-between rounded-2xl
  bg-orange-500 px-5 py-3.5 text-sm font-bold text-white
  cursor-pointer hover:bg-orange-600 transition-all duration-200 active:scale-90"
>
  <span>Proceed to checkout</span>
  <ArrowRight size={20} />
</button>
            </div>
          </>
        )}
      </aside>
      
    </div>
    
  );
}

