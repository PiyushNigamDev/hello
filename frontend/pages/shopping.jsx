//  import { useEffect, useRef, useState } from "react";
// import axios from "axios";
// // import { Link, useParams } from "react-router-dom";
// import Navbar from "../Components/Navbar.jsx";
// import Footer from "../Components/Footer.jsx";
// import { API_BASE } from "../Dashboard/auth.js";
// import blackFriday from "../src/assets/black-friday.png";
// import banner2 from "../src/assets/banner2.png";
// import banner3 from "../src/assets/banner3.png";
// import banner4 from "../src/assets/banner4.png";
// import { Link, useParams, useNavigate } from "react-router-dom";
// import MyCart, { FloatingCartButton } from "../Components/MyCart.jsx";
// import {LuChevronLeft, LuChevronRight} from "react-icons/lu";
// // import { useCatalog } from "../src/catalogContext.jsx";
// const STORE_API = `${API_BASE.replace(/\/$/, "")}/catalog`;

// /* ---------- DATA ---------- */
// const slides = [
//   {
 
//   link: "/shop",
//   bgImage: blackFriday,
 
// },
//   {
   
//     link: "/shop?category=fashion",
//       bgImage: banner2,

//    },
//   {
//     tag: "Smart Deals",
//     title: "Best Product In Just Lowest Price",
//     text: "Mobiles, headphones, TVs and smart gadgets with great offers.",
//     cta: "View Deals",
//     link: "/shop?category=electronics",
//       bgImage: banner3,

//     bg: "from-[#061a4a] via-[#0f3fa8] to-[#ff6a00]",
//     icons: ["📱", "🎧", "📺"],
//   },
//   {
//     // tag: "Fresh & Pure",
//     // title: "Amul Milk, Butter & Rice at Best Price",
//     // text: "Daily needs, fresh and safe, delivered fast to your home.",
//     cta: "Order Now",
//     link: "/shop?category=grocery",
//       bgImage: banner4,

//     bg: "from-[#0e8a4f] via-[#1456d6] to-[#2f80ff]",
//     // Put your own product photos in public/images/ with these names
//     images: [
//       { src: "/images/amul-milk.png", alt: "Amul Milk", fallback: "🥛" },
//       { src: "/images/amul-butter.png", alt: "Amul Butter", fallback: "🧈" },
//       { src: "/images/rice.png", alt: "Rice", fallback: "🍚" },
//     ],
//   },
// ];

// // const STORE_API = `${API_BASE}/catalog`;

// const DELAY = 3000;

// /* ---------- PRODUCT IMAGE TILE ---------- */
// function ProductTile({ img, k }) {
//   const [failed, setFailed] = useState(false);
//   const big = k === 1;
//   return (
//     <div
//       className="vnex-float flex flex-col items-center justify-center rounded-3xl bg-white/90 p-2 shadow-2xl ring-2 ring-white/60"
//       style={{
//         animationDelay: `${k * 0.4}s`,
//         height: big ? 190 : 150,
//         width: big ? 170 : 130,
//       }}
//     >
//       {failed ? (
//         <span style={{ fontSize: big ? 80 : 60 }}>{img.fallback}</span>
//       ) : (
//         <img
//           src={img.src}
//           alt={img.alt}
//           loading="lazy"
//           onError={() => setFailed(true)}
//           className="h-full w-full object-contain"
//         />
//       )}
//     </div>
//   );
// }

// /* ---------- BANNER SLIDER ---------- */
// function BannerSlider() {
//   const [index, setIndex] = useState(0);
//   const [paused, setPaused] = useState(false);
//   const touchX = useRef(null);

//   const next = () => setIndex((i) => (i + 1) % slides.length);
//   const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

//   useEffect(() => {
//     if (paused) return;
//     const t = setTimeout(next, DELAY);
//     return () => clearTimeout(t);
//   }, [index, paused]);

//   return (
//     <section
//       className="relative mx-auto w-full max-w-8xl  px-5 pt-4 sm:px-10"
//       onMouseEnter={() => setPaused(true)}
//       onMouseLeave={() => setPaused(false)}
//       onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
//       onTouchEnd={(e) => {
//         if (touchX.current === null) return;
//         const d = e.changedTouches[0].clientX - touchX.current;
//         if (Math.abs(d) > 50) d < 0 ? next() : prev();
//         touchX.current = null;
//       }}
//       aria-roledescription="carousel"
//       aria-label="VNEX Mart offers"
//     >
//       <div className="relative rounded-2xl ring-1 ring-white/40">
//         <div className="overflow-hidden rounded-2xl">
//         {/* track */}
//         <div
//           className="flex transition-transform duration-700 ease-[cubic-bezier(.65,0,.35,1)]"
//               style={{ transform: `translateX(-${index * 100}%)` }}
//         >
//           {slides.map((s, i) => (
//   <div
//     key={s.title}
//     className={`relative h-[160px] w-full shrink-0 bg-gradient-to-br ${s.bg} sm:h-[220px] lg:h-[300px]`}
//     style={{
//       backgroundImage: `url(${s.bgImage})`,
//       backgroundPosition: "center",
//       backgroundSize: "cover",
//     }}
//     aria-hidden={i !== index}
//   />
// ))}
//         </div>
//         </div>

//         {/* arrows */}
//         <button
//           onClick={prev}
//           aria-label="Previous slide"
//           className="absolute left-0 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center  
//           justify-center rounded-full bg-white/90 text-xl font-medium text-orange-500 transition-all duration-200
//            active:scale-85
//            cursor-pointer  sm:h-10 sm:w-10"
//         >
// <LuChevronLeft size={20} />
//         </button>
//         <button
//           onClick={next}
//           aria-label="Next slide"
//           className="absolute right-0 top-1/2 flex h-9 w-9 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full
//            bg-white/90 text-xl font-medium text-orange-500 transition-all duration-200 active:scale-85
//              cursor-pointer
//              sm:h-10 sm:w-10"
//         >
// <LuChevronRight size={20}/>
//         </button>

//         {/* dots + progress */}
//         <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2">
//           {slides.map((_, i) => (
//             <button
//               key={i}
//               onClick={() => setIndex(i)}
//               aria-label={`Go to slide ${i + 1}`}
//               className={`h-2.5 overflow-hidden rounded-full bg-white/50 transition-all ${
//                 i === index ? "w-10" : "w-2.5"
//               }`}
//             >
//               {i === index && (
//                 <span
//                   key={`${index}-${paused}`}
//                   className="vnex-progress block h-full rounded-full bg-orange-500"
//                   style={{
//                     animationDuration: `${DELAY}ms`,
//                     animationPlayState: paused ? "paused" : "running",
//                   }}
//                 />
//               )}
//             </button>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ---------- CATEGORIES ---------- */
// function Categories() {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let cancelled = false;
//     axios.get(`${STORE_API}/categories`)
//       .then(({ data }) => { if (!cancelled) setCategories(data.data || []); })
//       .catch((requestError) => { if (!cancelled) setError(requestError.response?.data?.message || "Unable to load categories."); })
//       .finally(() => { if (!cancelled) setLoading(false); });
//     return () => { cancelled = true; };
//   }, []);

//   return (   
//     <section className="mx-auto w-full max-w-7xl px-3 py-0 sm:px-6">
//       {loading ? <p className="py-8 text-center text-sm font-semibold text-slate-500">Loading categories...</p> : error ? <p role="alert" className="py-8 text-center text-sm font-semibold text-rose-600">{error}</p> : categories.length === 0 ? <p className="py-8 text-center text-sm text-slate-500">No categories are available right now.</p> : (
//         <div className="mt-2 flex flex-wrap justify-center gap-2">
//           {categories.map((category) => (
//             <Link key={category._id} to={`/shop/category/${category._id}`} className="group relative overflow-hidden 
//             w-[calc((100%-1rem)/3)] rounded-xl bg-white 
//             sm:w-[calc((100%-1.5rem)/4)] md:w-[calc((100%-2rem)/5)] lg:w-[calc((100%-4rem)/9)]
//             p-1 text-center  ring-1 ring-blue-100 transition duration-300 hover:-translate-y-1 
//              hover:shadow-blue-900/15 hover:ring-orange-300 sm:p-1">
//               <span className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-orange-600 to-yellow-500" />
//               <div className="relative w-full aspect-square overflow-hidden rounded bg-blue-50 transition duration-300
//                group-hover:scale-[1.01]">
//   {category.image ? (
//     <img
//       src={category.image}
//       alt={category.title}
//       loading="lazy"
//       className="h-full w-full object-cover"
//     />
//   ) : (
//     <span className="flex h-full w-full items-center justify-center text-xs text-slate-400">
//       No image
//     </span>
//   )}
// </div>


// <h3 className="relative mt-2  text-xs font-medium text-black sm:text-base">{category.title}</h3>
//               {/* <span className="relative mt-2 inline-block rounded-full bg-blue-50 px-2 py-1 text-[9px] font-medium  text-gray-600 transition group-hover:bg-orange-500
//                group-hover:text-white">View category</span> */}
//             </Link>
//           ))}
//         </div>
//       )}
//     </section>
//   );
// }




// // function Categories() {
// //   const { categories, loading, error } = useCatalog();
// // }


// /* ---------- PAGE ---------- */
// export default function VNEXMartHome() {
//   return (
//     <main className="bg-gradient-to-b from-white via-blue-50/60 to-white">
//       <style>{`
//         @keyframes vnexFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-14px) } }
//         @keyframes vnexProgress { from { width: 0% } to { width: 100% } }
//         .vnex-float { animation: vnexFloat 3.2s ease-in-out infinite; }
//         .vnex-progress { animation-name: vnexProgress; animation-timing-function: linear; animation-fill-mode: forwards; }
//         @media (prefers-reduced-motion: reduce) {
//           .vnex-float, .vnex-progress { animation: none; }
//           .vnex-progress { width: 100%; }
//         }
//       `}</style>

// <>

//       </>
//       <BannerSlider />
//       <Categories />
//     </main>
    
//   );
// }

// export function ShopCategoryPage() {
//   const { categoryId } = useParams();
//   const navigate = useNavigate();
//   const [categories, setCategories] = useState([]);
//   const [subCategories, setSubCategories] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [selectedSubCategory, setSelectedSubCategory] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");



//   // const {
//   //   categories,
//   //   subCategories,
//   //   products,
//   //   loading,
//   //   error,
//   // } = useCatalog();

//   // const [selectedSubCategory, setSelectedSubCategory] = useState("");




//   const [cartOpen, setCartOpen] = useState(false);
//   const [cart, setCart] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("vnexCart") || "{}");
//     } catch {
//       return {};
//     }
//   });

//   useEffect(() => {
//     localStorage.setItem("vnexCart", JSON.stringify(cart));
//   }, [cart]);

//   const addToCart = (product) => {
//     const id = getId(product);
//     setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }));
//   };

//   const decreaseCart = (product) => {
//     const id = getId(product);
//     setCart((current) => {
//       const next = { ...current };
//       if ((next[id] || 0) <= 1) delete next[id];
//       else next[id] -= 1;
//       return next;
//     });
//   };

//   useEffect(() => {
//     let cancelled = false;
//     setLoading(true);
//     setError("");
//     Promise.all([
//       axios.get(`${STORE_API}/categories`),
//       axios.get(`${STORE_API}/subcategories`),
//       axios.get(`${STORE_API}/products`),
//     ])
//       .then(([categoryResponse, subCategoryResponse, productResponse]) => {
//         if (cancelled) return;
//         setCategories(categoryResponse.data.data || []);
//         setSubCategories(subCategoryResponse.data.data || []);
//         setProducts(productResponse.data.data || []);
//       })
//       .catch((requestError) => {
//         if (!cancelled) setError(requestError.response?.data?.message || "Unable to load this category.");
//       })
//       .finally(() => { if (!cancelled) setLoading(false); });
//     return () => { cancelled = true; };
//   }, []);

//   useEffect(() => setSelectedSubCategory(""), [categoryId]);

//   const getId = (value) => String(typeof value === "object" ? value?._id || "" : value || "");
//   const category = categories.find((item) => getId(item) === categoryId);
//   const categorySubCategories = subCategories.filter((item) => getId(item.category) === categoryId);
//   const categoryProducts = products.filter((item) =>
//     getId(item.category) === categoryId && (!selectedSubCategory || getId(item.subCategory) === selectedSubCategory)
//   );
//   const cartItems = products.filter((product) => cart[getId(product)]);
//   const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
//   const cartTotal = cartItems.reduce(
//     (total, product) => total + Number(product.pro_selling_price || 0) * (cart[getId(product)] || 0),
//     0
//   );
//   const mrpTotal = cartItems.reduce(
//     (total, product) => total + Number(product.pro_mrp || 0) * (cart[getId(product)] || 0),
//     0
//   );
//   const deliveryCharge = cartTotal < 100 ? 25 : 0;
//   const grandTotal = cartTotal + deliveryCharge;
//   const savings = cartItems.reduce(
//     (total, product) => total + Math.max(0, Number(product.pro_mrp || 0) - Number(product.pro_selling_price || 0)) * (cart[getId(product)] || 0),
//     0
//   );

//   return (
//     <>
//       <Navbar />
//       <main className="min-h-[70vh] bg-gradient-to-b from-white via-blue-50/40 to-white px-4 py-1 sm:px-6 lg:px-8">
//         <div className="mx-auto max-w-7xl">
//           <Link to="/shop" className="text-xs  text-gray-500 hover:text-orange-600">
//           ← Back to shopping</Link>
//           {loading ? <p className="py-16 text-center font-semibold text-slate-500">Loading category...</p> : error ? <p role="alert" className="py-16 text-center font-semibold text-rose-600">{error}</p> : !category ? <p className="py-16 text-center font-semibold text-slate-500">Category not found.</p> : <>
//             <header className="mt-1 flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-blue-100 sm:p-4">
//               <img src={category.image} alt={category.title} className="h-12 w-12 rounded-xl object-cover sm:h-16 sm:w-16" />
//               <h1 className="text-xl uppercase font-bold text-blue-950 sm:text-2xl">{category.title}</h1>
//             </header>
//             <div className="mt-2 grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
//               <aside className="h-fit rounded-2xl bg-white p-4 shadow-sm ring-1 ring-blue-100">
//                 {/* <h2 className="mb-2 text-xs font-medium text-blue-950">Subcategory</h2> */}
//                 <button type="button" onClick={() => setSelectedSubCategory("")} className={`mb-2 w-full rounded-xl px-3 py-2 text-left text-sm font-medium ${selectedSubCategory ? "text-slate-600 hover:bg-blue-50" : "bg-blue-50 text-blue-800"}`}>All products</button>
//                 <div className="space-y-2">
//                   {categorySubCategories.map((item) => <button key={item._id} type="button" onClick={() => setSelectedSubCategory(item._id)} className={`flex w-full items-center gap-3 rounded-xl p-2 text-left text-sm font-semibold transition ${selectedSubCategory === item._id ? "bg-orange-50 text-orange-700 ring-1 ring-orange-200" : "text-slate-700 hover:bg-blue-50"}`}>
//                     <img src={item.image} alt="" className="h-12 w-12 shrink-0 rounded-lg object-cover" />
//                     <span className="line-clamp-2">{item.title}</span>
//                   </button>)}
//                   {categorySubCategories.length === 0 && <p className="py-4 text-sm text-slate-500">No subcategories available.</p>}
//                 </div>
//               </aside>
//               <section>
//                 {/* <h2 className="mb-2 text-xs font-medium text-blue-950">Available products 
//                   <span className="text-sm font-semibold text-slate-500">({categoryProducts.length})</span></h2> */}
//                 {categoryProducts.length === 0 ? <div className="rounded-2xl border border-dashed cursor-pointer
//                  border-blue-200 bg-white px-5 py-10 text-center text-slate-500">No available products in this category.</div> : <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 sm:gap-4">
//                   {categoryProducts.map((product) => {
//                     const quantity = cart[getId(product)] || 0;
//                     const mrp = Number(product.pro_mrp || 0);
//                     const sellingPrice = Number(product.pro_selling_price || 0);
//                     const discount = mrp > sellingPrice && mrp > 0
//                       ? Math.round(((mrp - sellingPrice) / mrp) * 100)
//                       : 0;
//                     return (
//                       <article
//                         key={getId(product)}
//                         onClick={() => navigate(`/shop/product/${getId(product)}`)}
//                         className="cursor-pointer overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-blue-100 transition hover:shadow-md"
//                       >
//                         <div className="relative flex h-32 items-center justify-center bg-white p-2 sm:h-36">
//                           {discount > 0 && (
//                             <span className="absolute left-2 top-2 rounded-full bg-orange-500 px-2 py-1 text-[10px] font-extrabold text-white shadow-sm">
//                               {discount}% OFF
//                             </span>
//                           )}
//                           <img
//                             src={product.image || product.images?.[0]}
//                             alt={product.pro_Name}
//                             loading="lazy"
//                             className="h-full w-full object-contain"
//                           />
//                         </div>

//                         <div className="px-2.5 pb-2.5 sm:px-3 sm:pb-3">
//                           <p className="line-clamp-2 min-h-8 text-xs font-medium leading-4 text-blue-950 sm:text-sm">
//                             {product.pro_Name}
//                             <span className="flex text-[10px] font-medium text-gray-400">
//                               {product.pro_quantity}
//                             </span>
//                           </p>

//                           <div className="mt-1.5 flex items-end justify-between gap-1">
//                             <div>
//                               <p className="text-sm font-medium text-orange-500 sm:text-base">
//                                 ₹{Number(product.pro_selling_price || 0).toLocaleString("en-IN")}
//                               </p>
//                               {product.pro_mrp > product.pro_selling_price && (
//                                 <p className="text-[10px] text-slate-500 line-through sm:text-xs">
//                                   ₹{Number(product.pro_mrp).toLocaleString("en-IN")}
//                                 </p>
//                               )}
//                             </div>

//                             {quantity === 0 ? (
//                               <button
//                                 type="button"
//                                 onClick={(event) => {
//                                   event.stopPropagation();
//                                   addToCart(product);
//                                 }}
//                                 className="min-h-8 shrink-0 rounded-lg border border-orange-400 bg-white px-2.5 text-[11px] font-bold text-orange-500 transition hover:bg-orange-100 active:scale-95"
//                               >
//                              <span className="font-bold">+</span>     Add
//                               </button>
//                             ) : (
//                               <div
//                                 onClick={(event) => event.stopPropagation()}
//                                 className="flex shrink-0 items-center cursor-pointer overflow-hidden rounded-lg border border-orange-400 bg-white text-xs font-bold"
//                               >
//                                 <button
//                                   type="button"
//                                   aria-label={`Decrease quantity of ${product.pro_Name}`}
//                                   onClick={() => decreaseCart(product)}
//                                   className="flex h-8 w-7 items-center cursor-pointer font-bold justify-center text-orange-500 hover:bg-orange-50"
//                                 >
//                                   −
//                                 </button>
//                                 <span className="min-w-6 text-center text-blue-950" aria-live="polite">{quantity}</span>
//                                 <button
//                                   type="button"
//                                   aria-label={`Increase quantity of ${product.pro_Name}`}
//                                   onClick={() => addToCart(product)}
//                                   className="flex h-8 w-7 items-center cursor-pointer font-bold justify-center text-orange-500 hover:bg-orange-50"
//                                 >
//                                   +
//                                 </button>
//                               </div>
//                             )}
//                           </div>
//                         </div>
//                       </article>
//                     );
//                   })}
//                 </div>}
//               </section>
//             </div>
//           </>}
//         </div>
//       </main>

//       <FloatingCartButton count={cartCount} total={cartTotal} onClick={() => setCartOpen(true)} />
//       <MyCart
//         open={cartOpen}
//         onClose={() => setCartOpen(false)}
//         items={cartItems}
//         cart={cart}
//         onAdd={addToCart}
//         onDec={decreaseCart}
//         onCheckout={() => setCartOpen(false)}
//         getId={getId}
//       />

//       <Footer />
//     </>
//   );
// }




















 import { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import { Link, useParams, useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar.jsx";
import Footer from "../Components/Footer.jsx";
// import { API_BASE } from "../Dashboard/auth.js";
import blackFriday from "../src/assets/black-friday.png";
import banner2 from "../src/assets/banner2.png";
import banner3 from "../src/assets/banner3.png";
import banner4 from "../src/assets/banner4.png";
import { Link, useParams, useNavigate } from "react-router-dom";
import MyCart, { FloatingCartButton } from "../Components/MyCart.jsx";
import {LuChevronLeft, LuChevronRight} from "react-icons/lu";
import { useCatalog } from "../src/catalogContext.jsx";
// const STORE_API = `${API_BASE.replace(/\/$/, "")}/catalog`;

/* ---------- DATA ---------- */
const slides = [
  {
 
  link: "/shop",
  bgImage: blackFriday,
 
},
  {
   
    link: "/shop?category=fashion",
      bgImage: banner2,

   },
  {
    tag: "Smart Deals",
    title: "Best Product In Just Lowest Price",
    text: "Mobiles, headphones, TVs and smart gadgets with great offers.",
    cta: "View Deals",
    link: "/shop?category=electronics",
      bgImage: banner3,

    bg: "from-[#061a4a] via-[#0f3fa8] to-[#ff6a00]",
    icons: ["📱", "🎧", "📺"],
  },
  {
    // tag: "Fresh & Pure",
    // title: "Amul Milk, Butter & Rice at Best Price",
    // text: "Daily needs, fresh and safe, delivered fast to your home.",
    cta: "Order Now",
    link: "/shop?category=grocery",
      bgImage: banner4,

    bg: "from-[#0e8a4f] via-[#1456d6] to-[#2f80ff]",
    // Put your own product photos in public/images/ with these names
    images: [
      { src: "/images/amul-milk.png", alt: "Amul Milk", fallback: "🥛" },
      { src: "/images/amul-butter.png", alt: "Amul Butter", fallback: "🧈" },
      { src: "/images/rice.png", alt: "Rice", fallback: "🍚" },
    ],
  },
];

// const STORE_API = `${API_BASE}/catalog`;

const DELAY = 3000;

/* ---------- PRODUCT IMAGE TILE ---------- */
function ProductTile({ img, k }) {
  const [failed, setFailed] = useState(false);
  const big = k === 1;
  return (
    <div
      className="vnex-float flex flex-col items-center justify-center rounded-3xl bg-white/90 p-2 shadow-2xl ring-2 ring-white/60"
      style={{
        animationDelay: `${k * 0.4}s`,
        height: big ? 190 : 150,
        width: big ? 170 : 130,
      }}
    >
      {failed ? (
        <span style={{ fontSize: big ? 80 : 60 }}>{img.fallback}</span>
      ) : (
        <img
          src={img.src}
          alt={img.alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      )}
    </div>
  );
}

/* ---------- BANNER SLIDER ---------- */
function BannerSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(next, DELAY);
    return () => clearTimeout(t);
  }, [index, paused]);

  return (
    <section
      className="relative mx-auto w-full max-w-8xl  px-5 pt-4 sm:px-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const d = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(d) > 50) d < 0 ? next() : prev();
        touchX.current = null;
      }}
      aria-roledescription="carousel"
      aria-label="VNEX Mart offers"
    >
      <div className="relative rounded-2xl ring-1 ring-white/40">
        <div className="overflow-hidden rounded-2xl">
        {/* track */}
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(.65,0,.35,1)]"
              style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((s, i) => (
  <div
    key={s.title}
    className={`relative h-[160px] w-full shrink-0 bg-gradient-to-br ${s.bg} sm:h-[220px] lg:h-[300px]`}
    style={{
      backgroundImage: `url(${s.bgImage})`,
      backgroundPosition: "center",
      backgroundSize: "cover",
    }}
    aria-hidden={i !== index}
  />
))}
        </div>
        </div>

        {/* arrows */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-0 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center  
          justify-center rounded-full bg-white/90 text-xl font-medium text-orange-500 transition-all duration-200
           active:scale-85
           cursor-pointer  sm:h-10 sm:w-10"
        >
<LuChevronLeft size={20} />
        </button>
        <button
          onClick={next}
          aria-label="Next slide"
          className="absolute right-0 top-1/2 flex h-9 w-9 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full
           bg-white/90 text-xl font-medium text-orange-500 transition-all duration-200 active:scale-85
             cursor-pointer
             sm:h-10 sm:w-10"
        >
<LuChevronRight size={20}/>
        </button>

        {/* dots + progress */}
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2.5 overflow-hidden rounded-full bg-white/50 transition-all ${
                i === index ? "w-10" : "w-2.5"
              }`}
            >
              {i === index && (
                <span
                  key={`${index}-${paused}`}
                  className="vnex-progress block h-full rounded-full bg-orange-500"
                  style={{
                    animationDuration: `${DELAY}ms`,
                    animationPlayState: paused ? "paused" : "running",
                  }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CATEGORIES ---------- */
// function Categories() {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let cancelled = false;
//     axios.get(`${STORE_API}/categories`)
//       .then(({ data }) => { if (!cancelled) setCategories(data.data || []); })
//       .catch((requestError) => { if (!cancelled) setError(requestError.response?.data?.message || "Unable to load categories."); })
//       .finally(() => { if (!cancelled) setLoading(false); });
//     return () => { cancelled = true; };
//   }, []);

//   return (   
//     <section className="mx-auto w-full max-w-7xl px-3 py-0 sm:px-6">
//       {loading ? <p className="py-8 text-center text-sm font-semibold text-slate-500">Loading categories...</p> : error ? <p role="alert" className="py-8 text-center text-sm font-semibold text-rose-600">{error}</p> : categories.length === 0 ? <p className="py-8 text-center text-sm text-slate-500">No categories are available right now.</p> : (
//         <div className="mt-2 flex flex-wrap justify-center gap-2">
//           {categories.map((category) => (
//             <Link key={category._id} to={`/shop/category/${category._id}`} className="group relative overflow-hidden 
//             w-[calc((100%-1rem)/3)] rounded-xl bg-white 
//             sm:w-[calc((100%-1.5rem)/4)] md:w-[calc((100%-2rem)/5)] lg:w-[calc((100%-4rem)/9)]
//             p-1 text-center  ring-1 ring-blue-100 transition duration-300 hover:-translate-y-1 
//              hover:shadow-blue-900/15 hover:ring-orange-300 sm:p-1">
//               <span className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-orange-600 to-yellow-500" />
//               <div className="relative w-full aspect-square overflow-hidden rounded bg-blue-50 transition duration-300
//                group-hover:scale-[1.01]">
//   {category.image ? (
//     <img
//       src={category.image}
//       alt={category.title}
//       loading="lazy"
//       className="h-full w-full object-cover"
//     />
//   ) : (
//     <span className="flex h-full w-full items-center justify-center text-xs text-slate-400">
//       No image
//     </span>
//   )}
// </div>


// <h3 className="relative mt-2  text-xs font-medium text-black sm:text-base">{category.title}</h3>
//               {/* <span className="relative mt-2 inline-block rounded-full bg-blue-50 px-2 py-1 text-[9px] font-medium  text-gray-600 transition group-hover:bg-orange-500
//                group-hover:text-white">View category</span> */}
//             </Link>
//           ))}
//         </div>
//       )}
//     </section>
//   );
// }




// function Categories() {
//   const { categories, loading, error } = useCatalog();
// }
function Categories() {
  const { categories, loading, error } = useCatalog();

  return (
    <section className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-6">
      {loading ? (
        <p className="py-8 text-center">Loading categories...</p>
      ) : error ? (
        <p className="py-8 text-center text-red-500">{error}</p>
      ) : categories.length === 0 ? (
        <p className="py-8 text-center">No categories available.</p>
      ) : (
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <Link
              key={category._id}
              to={`/shop/category/${category._id}`}
              className="w-[calc((100%-1rem)/3)] rounded-xl bg-white p-1 text-center sm:w-[calc((100%-1.5rem)/4)] md:w-[calc((100%-2rem)/5)] lg:w-[calc((100%-4rem)/9)]"
            >
              <div className="aspect-square overflow-hidden rounded bg-blue-50">
                {category.image ? (
                  <img
                    src={category.image}
                    alt={category.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span>No image</span>
                )}
              </div>
              <h3 className="mt-2 text-xs font-medium sm:text-base">
                {category.title}
              </h3>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

/* ---------- PAGE ---------- */
export default function VNEXMartHome() {
  return (
    <main className="bg-gradient-to-b from-white via-blue-50/60 to-white">
      <style>{`
        @keyframes vnexFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-14px) } }
        @keyframes vnexProgress { from { width: 0% } to { width: 100% } }
        .vnex-float { animation: vnexFloat 3.2s ease-in-out infinite; }
        .vnex-progress { animation-name: vnexProgress; animation-timing-function: linear; animation-fill-mode: forwards; }
        @media (prefers-reduced-motion: reduce) {
          .vnex-float, .vnex-progress { animation: none; }
          .vnex-progress { width: 100%; }
        }
      `}</style>

<>

      </>
      <BannerSlider />
      <Categories />
    </main>
    
  );
}

export function ShopCategoryPage() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  // const [categories, setCategories] = useState([]);
  // const [subCategories, setSubCategories] = useState([]);
  // const [products, setProducts] = useState([]);
  // const [selectedSubCategory, setSelectedSubCategory] = useState("");
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState("");



  const {
    categories,
    subCategories,
    products,
    loading,
    error,
  } = useCatalog();

  const [selectedSubCategory, setSelectedSubCategory] = useState("");




  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("vnexCart") || "{}");
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("vnexCart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const id = getId(product);
    setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }));
  };

  const decreaseCart = (product) => {
    const id = getId(product);
    setCart((current) => {
      const next = { ...current };
      if ((next[id] || 0) <= 1) delete next[id];
      else next[id] -= 1;
      return next;
    });
  };

  // useEffect(() => {
  //   let cancelled = false;
  //   setLoading(true);
  //   setError("");
  //   Promise.all([
  //     axios.get(`${STORE_API}/categories`),
  //     axios.get(`${STORE_API}/subcategories`),
  //     axios.get(`${STORE_API}/products`),
  //   ])
  //     .then(([categoryResponse, subCategoryResponse, productResponse]) => {
  //       if (cancelled) return;
  //       setCategories(categoryResponse.data.data || []);
  //       setSubCategories(subCategoryResponse.data.data || []);
  //       setProducts(productResponse.data.data || []);
  //     })
  //     .catch((requestError) => {
  //       if (!cancelled) setError(requestError.response?.data?.message || "Unable to load this category.");
  //     })
  //     .finally(() => { if (!cancelled) setLoading(false); });
  //   return () => { cancelled = true; };
  // }, []);

  useEffect(() => setSelectedSubCategory(""), [categoryId]);

  const getId = (value) => String(typeof value === "object" ? value?._id || "" : value || "");
  const category = categories.find((item) => getId(item) === categoryId);
  const categorySubCategories = subCategories.filter((item) => getId(item.category) === categoryId);
  const categoryProducts = products.filter((item) =>
    getId(item.category) === categoryId && (!selectedSubCategory || getId(item.subCategory) === selectedSubCategory)
  );
  const cartItems = products.filter((product) => cart[getId(product)]);
  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  const cartTotal = cartItems.reduce(
    (total, product) => total + Number(product.pro_selling_price || 0) * (cart[getId(product)] || 0),
    0
  );
  const mrpTotal = cartItems.reduce(
    (total, product) => total + Number(product.pro_mrp || 0) * (cart[getId(product)] || 0),
    0
  );
  const deliveryCharge = cartTotal < 100 ? 25 : 0;
  const grandTotal = cartTotal + deliveryCharge;
  const savings = cartItems.reduce(
    (total, product) => total + Math.max(0, Number(product.pro_mrp || 0) - Number(product.pro_selling_price || 0)) * (cart[getId(product)] || 0),
    0
  );

  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] bg-gradient-to-b from-white via-blue-50/40 to-white px-4 py-1 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Link to="/shop" className="text-xs  text-gray-500 hover:text-orange-600">
          ← Back to shopping</Link>
          {loading ? <p className="py-16 text-center font-semibold text-slate-500">Loading category...</p> : error ? <p role="alert" className="py-16 text-center font-semibold text-rose-600">{error}</p> : !category ? <p className="py-16 text-center font-semibold text-slate-500">Category not found.</p> : <>
            <header className="mt-1 flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-blue-100 sm:p-4">
              <img src={category.image} alt={category.title} className="h-12 w-12 rounded-xl object-cover sm:h-16 sm:w-16" />
              <h1 className="text-xl uppercase font-bold text-blue-950 sm:text-2xl">{category.title}</h1>
            </header>
            <div className="mt-2 grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
              <aside className="h-fit rounded-2xl bg-white p-4 shadow-sm ring-1 ring-blue-100">
                {/* <h2 className="mb-2 text-xs font-medium text-blue-950">Subcategory</h2> */}
                <button type="button" onClick={() => setSelectedSubCategory("")} className={`mb-2 w-full cursor-pointer rounded-xl px-3 py-2 
                  text-left text-sm font-medium ${selectedSubCategory ? "text-slate-600 hover:bg-blue-50" : "bg-blue-50 text-blue-800"}`}>
                  All products</button>
                <div className="space-y-2">
                  {categorySubCategories.map((item) => <button key={item._id} type="button" onClick={() => setSelectedSubCategory(item._id)} 
                  className={`flex w-full items-center gap-3 rounded-xl p-2 cursor-pointer text-left text-sm font-semibold transition ${selectedSubCategory === item._id ? "bg-orange-50 text-orange-700 ring-1 ring-orange-200" : "text-slate-700 hover:bg-blue-50"}`}>
                    <img src={item.image} alt="" className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                    <span className="line-clamp-2">{item.title}</span>
                  </button>)}
                  {categorySubCategories.length === 0 && <p className="py-4 text-sm text-slate-500">No subcategories available.</p>}
                </div>
              </aside>
              <section>
                {/* <h2 className="mb-2 text-xs font-medium text-blue-950">Available products 
                  <span className="text-sm font-semibold text-slate-500">({categoryProducts.length})</span></h2> */}
                {categoryProducts.length === 0 ? <div className="rounded-2xl border border-dashed cursor-pointer
                 border-blue-200 bg-white px-5 py-10 text-center text-slate-500">No available products in this category.</div> : <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 sm:gap-4">
                  {categoryProducts.map((product) => {
                    const quantity = cart[getId(product)] || 0;
                    const mrp = Number(product.pro_mrp || 0);
                    const sellingPrice = Number(product.pro_selling_price || 0);
                    const discount = mrp > sellingPrice && mrp > 0
                      ? Math.round(((mrp - sellingPrice) / mrp) * 100)
                      : 0;
                    return (
                      <article
                        key={getId(product)}
                        onClick={() => navigate(`/shop/product/${getId(product)}`)}
                        className="cursor-pointer overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-blue-100 transition hover:shadow-md"
                      >
                        <div className="relative flex h-32 items-center justify-center bg-white p-2 sm:h-36">
                          {discount > 0 && (
                            <span className="absolute left-2 top-2 rounded-full bg-orange-500 px-2 py-1 text-[10px] font-extrabold text-white shadow-sm">
                              {discount}% OFF
                            </span>
                          )}
                          <img
                            src={product.image || product.images?.[0]}
                            alt={product.pro_Name}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </div>

                        <div className="px-2.5 pb-2.5 sm:px-3 sm:pb-3">
                          <p className="line-clamp-2 min-h-8 text-xs font-medium leading-4 text-blue-950 sm:text-sm">
                            {product.pro_Name}
                            <span className="flex text-[10px] font-medium text-gray-400">
                              {product.pro_quantity}
                            </span>
                          </p>

                          <div className="mt-1.5 flex items-end justify-between gap-1">
                            <div>
                              <p className="text-sm font-medium text-orange-500 sm:text-base">
                                ₹{Number(product.pro_selling_price || 0).toLocaleString("en-IN")}
                              </p>
                              {product.pro_mrp > product.pro_selling_price && (
                                <p className="text-[10px] text-slate-500 line-through sm:text-xs">
                                  ₹{Number(product.pro_mrp).toLocaleString("en-IN")}
                                </p>
                              )}
                            </div>

                            {quantity === 0 ? (
                              <button
                                type="button"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  addToCart(product);
                                }}
                                className="min-h-8 shrink-0 rounded-lg cursor-pointer border border-orange-400
                                 bg-white px-2.5 text-[11px] font-bold text-orange-500 transition-all
                                  hover:bg-orange-500 hover:text-white duration-150 active:scale-90"
                              >
                             <span className="font-bold">+</span>     Add
                              </button>
                            ) : (
                              <div
                                onClick={(event) => event.stopPropagation()}
                                className="flex shrink-0 items-center cursor-pointer overflow-hidden rounded-lg border border-orange-400 bg-white text-xs font-bold"
                              >
                                <button
                                  type="button"
                                  aria-label={`Decrease quantity of ${product.pro_Name}`}
                                  onClick={() => decreaseCart(product)}
                                  className="flex h-8 w-7 items-center cursor-pointer font-bold justify-center text-orange-500 hover:bg-orange-50"
                                >
                                  −
                                </button>
                                <span className="min-w-6 text-center text-blue-950" aria-live="polite">{quantity}</span>
                                <button
                                  type="button"
                                  aria-label={`Increase quantity of ${product.pro_Name}`}
                                  onClick={() => addToCart(product)}
                                  className="flex h-8 w-7 items-center cursor-pointer font-bold justify-center text-orange-500 hover:bg-orange-50"
                                >
                                  +
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>}
              </section>
            </div>
          </>}
        </div>
      </main>

      <FloatingCartButton count={cartCount} total={cartTotal} onClick={() => setCartOpen(true)} />
      <MyCart
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        cart={cart}
        onAdd={addToCart}
        onDec={decreaseCart}
        onCheckout={() => setCartOpen(false)}
        getId={getId}
      />

      <Footer />
    </>
  );
}









