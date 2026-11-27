// import { useEffect, useMemo, useRef, useState } from "react";
// import axios from "axios";
// import { MdSearch } from "react-icons/md";
// import { FaPlus, FaMinus } from "react-icons/fa";
// import { LuHeart, LuPlus, LuMinus,LuArrowLeft, LuArrowRight,LuChevronLeft, LuChevronRight , LuCheck } from "react-icons/lu";
// import Navbar from "../Components/Navbar";
// import Footer from "../Components/Footer";
// import RegisterForm from "../Components/RegisterForm";
// import VNEXMartHome from "./shopping";
// import { API_BASE } from "../Dashboard/auth.js";
// import { useNavigate } from "react-router-dom";
// import MyCart, { FloatingCartButton } from "../Components/MyCart.jsx";
// import { useCatalog } from "../src/catalogContext.jsx";


// // Formats prices in Indian currency.
// const money = (value) =>
//   `₹${Number(value || 0).toLocaleString("en-IN")}`;

// // Calculates discount safely, including products with no MRP.
// const getDiscount = (product) => {
//   const mrp = Number(product.mrp || 0);
//   const price = Number(product.price || 0);

//   if (mrp <= 0 || mrp <= price) return 0;

//   return Math.round(((mrp - price) / mrp) * 100);
// };

// function ProductImage({ product, className = "" }) {
//   if (product.image) {
//     return (
//       <img
//         src={product.image}
//         alt={product.name}
//         loading="lazy"
//         className={`h-full w-full object-contain ${className}`}
//       />
//     );
//   }

//   return (
//     <span
//       className={`flex h-full w-full items-center justify-center text-6xl ${className}`}
//       aria-label="Product image unavailable"
//     >
//       🛍️
//     </span>
//   );
// }

// function ProductCard({ product, quantity, liked, onAdd, onDec, onLike }) {
//   return (
//     <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-lg shadow-blue-900/5 transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl">
//       <div className="relative flex h-56 items-center justify-center bg-gradient-to-br from-blue-50 via-white to-white sm:h-64">
//         <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/60 blur-xl" />

//         <ProductImage
//           product={product}
//           className="relative p-3 transition duration-500 group-hover:scale-105 sm:p-4"
//         />

//         {getDiscount(product) > 0 && (
//           <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-2.5 py-1 text-xs font-extrabold text-white shadow-md">
//             {getDiscount(product)}% OFF
//           </span>
//         )}

//         <button
//           type="button"
//           onClick={onLike}
//           aria-label={
//             liked
//               ? `Remove ${product.name} from wishlist`
//               : `Add ${product.name} to wishlist`
//           }
//           aria-pressed={liked}
//           className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl shadow-md transition hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200"
//         >
//           <span className={liked ? "text-red-500" : "text-slate-300"}>
//             <LuHeart />
//           </span>
//         </button>
//       </div>

//       <div className="flex flex-1 flex-col p-4 sm:p-5">
//         <p className="text-xs font-bold uppercase tracking-wider text-orange-500">
//           {product.category}
//         </p>

//         <h3 className="mt-1 line-clamp-2 text-base font-bold leading-snug text-blue-950">
//           {product.name}
//         </h3>

//         {product.subCategory && (
//           <p className="mt-1 text-xs text-slate-500">
//             {product.subCategory}
//           </p>
//         )}

//         <div className="mt-3 grid grid-cols-3 gap-1 whitespace-nowrap text-[10px] font-semibold text-slate-600 sm:text-xs">
//           <span>MRP: {money(product.mrp)}</span>
//           <span>DP: {money(product.price)}</span>
//           <span>BV: {money(Math.max(0, product.mrp - product.price))}</span>
//         </div>

//         <div className="mt-auto pt-4">
//           {quantity === 0 ? (
//             <button
//               type="button"
//               onClick={onAdd}
//               className="inline-flex min-h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-full
//                bg-gradient-to-r from-orange-400 to-amber-400 px-5 py-2 text-sm font-bold text-white shadow-lg 
//                shadow-orange-500/30 transition hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus-visible:ring-4
//                 focus-visible:ring-orange-300"
//             >
//               <span aria-hidden="true">🛒</span>
//               Add Cart
//             </button>
//           ) : (
//             <div className="flex items-center justify-between rounded-full bg-blue-100 p-1 text-blue-900 ring-1 ring-orange-200">
//               <button
//                 type="button"
//                 onClick={onDec}
//                 aria-label={`Remove one ${product.name}`}
//                 className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm shadow-sm transition hover:bg-orange-100"
//               >
//                 <FaMinus size={10} />
//               </button>

//               <span className="min-w-6 text-center text-sm font-bold" aria-live="polite">
//                 {quantity}
//               </span>

//               <button
//                 type="button"
//                 onClick={onAdd}
//                 aria-label={`Add one more ${product.name}`}
//                 className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm shadow-sm transition hover:bg-orange-100"
//               >
//                 <FaPlus size={10} />
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </article>
//   );
// }

// export default function Shop() {
//   const [isRegisterOpen, setIsRegisterOpen] = useState(false);
//   const [query, setQuery] = useState("");
//   const [sort, setSort] = useState("featured");

//   const [cart, setCart] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("vnexCart") || "{}");
//     } catch {
//       return {};
//     }
//   });
//   const [wish, setWish] = useState([]);
//   const [cartOpen, setCartOpen] = useState(false);
//   const sliderRefs = useRef({});
//   const [sliderScrolled, setSliderScrolled] = useState({});

//   useEffect(() => {
//     localStorage.setItem("vnexCart", JSON.stringify(cart));
//   }, [cart]);

//   // All catalog data comes from the backend API.
// // Get catalog data from CatalogContext
// const {
//   categories: catalogCategories,
//   subCategories: catalogSubCategories,
//   products: catalogProducts,
//   loading,
//   error: catalogError,
// } = useCatalog();

// const [selectedSubCategories, setSelectedSubCategories] = useState({});


// const addToCart = (product) => {
//   const id = product.id || product._id;

//   setCart((prev) => ({
//     ...prev,
//     [id]: (prev[id] || 0) + 1,
//   }));
// };

// const decreaseQuantity = (product) => {
//   const id = product.id || product._id;

//   setCart((prev) => {
//     const currentQuantity = prev[id] || 0;

//     if (currentQuantity <= 1) {
//       const updatedCart = { ...prev };
//       delete updatedCart[id];
//       return updatedCart;
//     }

//     return {
//       ...prev,
//       [id]: currentQuantity - 1,
//     };
//   });
// };





//  const navigate=useNavigate(); 
//   // useEffect(() => {
//   //   let isMounted = true;

//   //   const fetchStoreCatalog = async () => {
//   //     setLoading(true);
//   //     setCatalogError("");

//   //     try {
//   //       const baseURL = API_BASE.replace(/\/$/, "");

//   //       const [categoryResponse, subCategoryResponse, productResponse] =
//   //         await Promise.all([
//   //           axios.get(`${baseURL}/catalog/categories`),
//   //           axios.get(`${baseURL}/catalog/subcategories`),
//   //           axios.get(`${baseURL}/catalog/products`),
//   //         ]);

//   //       if (!isMounted) return; 

//   //       setCatalogCategories(categoryResponse.data?.data || []);
//   //       setCatalogSubCategories(subCategoryResponse.data?.data || []);
//   //       setCatalogProducts(productResponse.data?.data || []);
//   //     } catch (error) {
//   //       console.error("Store catalog fetching error:", error);

//   //       if (isMounted) {
//   //         setCatalogError(
//   //           error.response?.data?.message ||
//   //             "Unable to load products. Please try again."
//   //         );
//   //       }
//   //     } finally {
//   //       if (isMounted) setLoading(false);
//   //     }
//   //   };

//   //   fetchStoreCatalog();

//   //   return () => {
//   //     isMounted = false;
//   //   };
//   // }, []);

//   // Convert MongoDB product documents into the fields used by the UI.
//   const normalizedCatalogProducts = useMemo(() => {
//     return catalogProducts.map((item) => ({
//       id: String(item._id),
//       name: item.pro_Name || "Product",
//       category: item.category?.title || "",
//       categoryId: String(item.category?._id || ""),
//       subCategory: item.subCategory?.title || "",
//       subCategoryId: String(item.subCategory?._id || ""),
//       price: Number(item.pro_selling_price || 0),
//       mrp: Number(item.pro_mrp || 0),
//       quantity: item.pro_quantity || "",
//       image: item.image || item.images?.[0] || "",
//     }));
//   }, [catalogProducts]);

//   // Build one section for every active category, including empty categories.
//   const productSliderSections = useMemo(() => {
//     const searchText = query.trim().toLowerCase();

//     return catalogCategories.map((categoryItem) => {
//       const categoryId = String(categoryItem._id);

//       const subCategories = catalogSubCategories.filter(
//         (subCategory) =>
//           String(
//             subCategory.category?._id || subCategory.category || ""
//           ) === categoryId
//       );

//       let categoryProducts = normalizedCatalogProducts.filter(
//         (product) => product.categoryId === categoryId
//       );

//       if (searchText) {
//         categoryProducts = categoryProducts.filter((product) => {
//           const searchableText = [
//             product.name,
//             product.category,
//             product.subCategory,
//           ]
//             .join(" ")
//             .toLowerCase();

//           return searchableText.includes(searchText);
//         });
//       }

//       const selectedSubCategory =
//         selectedSubCategories[categoryId] || "All";

//       if (selectedSubCategory !== "All") {
//         categoryProducts = categoryProducts.filter(
//           (product) => product.subCategoryId === selectedSubCategory
//         );
//       }

//       // Sort a copied array so the original normalized data is not changed.
//       categoryProducts = [...categoryProducts];

//       if (sort === "low") {
//         categoryProducts.sort((a, b) => a.price - b.price);
//       } else if (sort === "high") {
//         categoryProducts.sort((a, b) => b.price - a.price);
//       } else if (sort === "az") {
//         categoryProducts.sort((a, b) => a.name.localeCompare(b.name));
//       } else if (sort === "off") {
//         categoryProducts.sort(
//           (a, b) => getDiscount(b) - getDiscount(a)
//         );
//       }

//       return {
//         id: categoryId,
//         title: categoryItem.title || "Category",
//         subCategories,
//         products: categoryProducts,
//         selectedSubCategory,
//       };
//     });
//   }, [
//     catalogCategories,
//     catalogSubCategories,
//     normalizedCatalogProducts,
//     selectedSubCategories,
//     query,
//     sort,
//   ]);

//   const add = (productId) => {
//     setCart((currentCart) => ({
//       ...currentCart,
//       [productId]: (currentCart[productId] || 0) + 1,
//     }));
//   };

//   const dec = (productId) => {
//     setCart((currentCart) => {
//       const nextCart = { ...currentCart };
//       const nextQuantity = (nextCart[productId] || 0) - 1;

//       if (nextQuantity <= 0) {
//         delete nextCart[productId];
//       } else {
//         nextCart[productId] = nextQuantity;
//       }

//       return nextCart;
//     });
//   };

//   const toggleWish = (productId) => {
//     setWish((currentWish) =>
//       currentWish.includes(productId)
//         ? currentWish.filter((id) => id !== productId)
//         : [...currentWish, productId]
//     );
//   };

//   // Cart items are also taken from the MongoDB product list.
//   const cartItems = useMemo(
//     () =>
//       normalizedCatalogProducts.filter(
//         (product) => cart[product.id] > 0
//       ),
//     [normalizedCatalogProducts, cart]
//   );

//   const count = Object.values(cart).reduce(
//     (sum, quantity) => sum + quantity,
//     0
//   );

//   const total = cartItems.reduce(
//     (sum, product) => sum + product.price * cart[product.id],
//     0
//   );

//   const handleCheckout = () => {
//     // Connect your checkout page or order API here.
//     setCartOpen(false);
//   };

//   const scrollSlider = (sectionId, direction) => {
//     const slider = sliderRefs.current[sectionId];
//     if (!slider) return;

//     slider.scrollBy({
//       left: direction * Math.max(220, slider.clientWidth * 0.8),
//       behavior: "smooth",
//     });
//   };

//   const totalVisibleProducts = productSliderSections.reduce(
//     (sum, section) => sum + section.products.length,
//     0
//   );

//   return (
//     <>
//       <Navbar onSignUp={() => setIsRegisterOpen(true)} />

//       <main className="bg-gradient-to-b from-white via-blue-50/40 to-white">
//         <VNEXMartHome />

//         {/* Dynamic catalog controls */}
//         <section className="px-4 pt-6 sm:px-6 lg:px-8">
//           <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//             <div className="relative w-full sm:max-w-sm">
//               <MdSearch
//                 size={22}
//                 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
//               />
//               <input
//                 type="search"
//                 value={query}
//                 onChange={(event) => setQuery(event.target.value)}
//                 placeholder="Search products..."
//                 aria-label="Search products"
//                 className="w-auto rounded-full border border-blue-200 bg-white py-1
//                  pl-12 pr-4 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
//               />
//             </div>

//             <div className="flex items-center gap-3">
//               <label
//                 htmlFor="shop-sort"
//                 className="text-sm font-medium text-gray-500"
//               >
//                 Sort by
//               </label>
//               <select
//                 id="shop-sort"
//                 value={sort}
//                 onChange={(event) => setSort(event.target.value)}
//                 className="rounded-full border border-blue-200 bg-white px-4 py-1 text-sm font-semibold text-gray-500 
//                cursor-pointer outline-none focus:border-orange-400"
//               >
//                 <option value="featured">Featured</option>
//                 <option value="low">Price: Low to High</option>
//                 <option value="high">Price: High to Low</option>
//                 <option value="off">Biggest Discount</option>
//                 <option value="az">Name: A to Z</option>
//               </select>
//             </div>
//           </div>

//           {!loading && !catalogError && (
//             <p className="mx-auto mt-3 max-w-6xl text-xs font-medium text-slate-600">
//               Available{" "}
//               <span className="font-extrabold text-gray-500">
//                 {totalVisibleProducts}
//               </span>{" "}
//               {totalVisibleProducts === 1 ? "product" : "products"}
//             </p>
//           )}
//         </section>

//         {/* Dynamic category-wise product sliders */}
//         <section className="px-4 pb-10 pt-3 sm:px-6 lg:px-8">
//           <div className="mx-auto max-w-6xl">
//             {loading ? (
//               <div className="py-16 text-center">
//                 <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-orange-500" />
//                 <p className="mt-4 font-semibold text-slate-600">
//                   Loading categories and products...
//                 </p>
//               </div>
//             ) : catalogError ? (
//               <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
//                 <p className="font-semibold text-red-700">{catalogError}</p>
//                 <button
//                   type="button"
//                   onClick={() => window.location.reload()}
//                   className="mt-4 rounded-full bg-blue-700 px-5 py-2 text-sm font-bold text-white"
//                 >
//                   Try again
//                 </button>
//               </div>
//             ) : catalogCategories.length === 0 ? (
//               <div className="py-16 text-center">
//                 <h2 className="text-xl font-bold text-blue-900">
//                   No active categories available
//                 </h2>
//               </div>
//             ) : (
//               <>
//                 {productSliderSections.map((section) => (
//                   <div key={section.id} className="mb-12">
//                     <div className="mb-4 flex items-center justify-between gap-3">
//                       <h2 className="text-xl font-black text-blue-950 sm:text-2xl">
//                         {section.title}
//                       </h2>
//                       <button
//                         type="button"
//                         onClick={() => navigate(`/shop/category/${section.id}`)}
//                         className="shrink-0 text-sm font-semibold cursor-pointer
//                          text-orange-600 transition hover:text-orange-700 
//                       tracking-wider   "
//                       >
//                         see all
//                       </button>
//                     </div>

//                     {/* Subcategory filters for this category only */}
//                     <div className="mb-5 flex gap-2 overflow-x-auto pb-2 ">
//                       <button
//                         type="button"
//                         onClick={() =>
//                           setSelectedSubCategories((previous) => ({
//                             ...previous,
//                             [section.id]: "All",
//                           }))
//                         }
//                         className={`shrink-0 rounded-full border px-2 py-2 text-xs
//                            font-semibold transition cursor-pointer ${
//                           section.selectedSubCategory === "All"
//                             ? "border-orange-500 bg-blue-400  text-white"
//                             : "border-blue-200 bg-white text-gray-600 hover:border-orange-300 "
//                         }`}
//                       >
//                         All
//                       </button>

//                       {section.subCategories.map((subCategory) => (
//                         <button
//                           key={subCategory._id}
//                           type="button"
//                           onClick={() =>
//                             setSelectedSubCategories((previous) => ({
//                               ...previous,
//                               [section.id]: String(subCategory._id),
//                             }))
//                           }
//                           className={`shrink-0 rounded-full border px-2 py-2   text-xs font-semibold transition cursor-pointer ${
//                             section.selectedSubCategory ===
//                             String(subCategory._id)
//                               ? "border-orange-500 bg-blue-400 text-white"
//                               : "border-blue-200 bg-white text-gray-600 hover:border-orange-300"
//                           }`}
//                         >
//                           {subCategory.title}
//                         </button>
//                       ))}
//                     </div>

//                     {/* Products belonging to this category */}
//                     {section.products.length === 0 ? (
//                       <div className="rounded-2xl border border-dashed border-blue-200 bg-white p-8 text-center">
//                         <p className="font-semibold text-slate-500">
//                           {query.trim()
//                             ? "No matching products found in this category."
//                             : "No products available in this category."}
//                         </p>
//                       </div>
//                     ) : (
//                       <div className="group relative">
//                         <div
//                           ref={(element) => {
//                             sliderRefs.current[section.id] = element;
//                           }}
//                           onScroll={(event) => {
//                             const hasScrolled = event.currentTarget.scrollLeft > 1;
//                             setSliderScrolled((previous) =>
//                               previous[section.id] === hasScrolled
//                                 ? previous
//                                 : { ...previous, [section.id]: hasScrolled }
//                             );
//                           }}
//                           className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-5"
//                         >
//                        {section.products.map((product) => {
//   const quantity = cart[product.id] || 0;

//   return (
//     <article
//       key={product.id}
//       onClick={() => navigate(`/shop/product/${product.id}`)}
//       className="w-40 shrink-0 cursor-pointer overflow-hidden rounded-xl
//        bg-white shadow-sm ring-1 ring-blue-100 transition hover:shadow-md sm:w-48"
//     >
//       {/* Product image */}
//       <div className="relative flex h-32 items-center justify-center bg-white p-2 sm:h-36">
//         {getDiscount(product) > 0 && (
//           <span className="absolute left-2 top-2 rounded-full bg-orange-500 px-2 py-1 text-[9px] font-bold
//            text-white shadow-sm">
//             {getDiscount(product)}% OFF
//           </span>
//         )}
//         <img
//           src={product.image}
//           alt={product.name}
//           loading="lazy"
//           className="h-full w-full object-contain"
//         />
//       </div>

//       <div className="px-2.5 pb-2.5 sm:px-3 sm:pb-3">

//         {/* Product name and quantity */}
//         <p className="line-clamp-2 min-h-8 text-xs font-medium leading-4 text-blue-950 sm:text-sm">
//           {product.name}
//           <span className="flex text-[10px] font-medium text-gray-400">
//             {product.quantity}
//           </span>
//         </p>

//         {/* Price and cart controls */}
//         <div className="mt-1.5 flex items-end justify-between gap-1">
//           <div>
//             <p className="text-sm font-medium text-orange-500 sm:text-base">
//               ₹{Number(product.price || 0).toLocaleString("en-IN")}
//             </p>

//             {product.mrp > product.price && (
//               <p className="text-[10px] text-slate-500 line-through sm:text-xs">
//                 ₹{Number(product.mrp).toLocaleString("en-IN")}
//               </p>
//             )}
//           </div>

//           <div onClick={(e) => e.stopPropagation()}>
//             {quantity === 0 ? (
//               <button
//                 onClick={() => addToCart(product)}
//                 className="flex h-7 items-center gap-1 rounded-md border border-orange-500 px-2 text-xs font-semibold
//                  text-orange-500 hover:bg-orange-500 hover:text-white cursor-pointer transition-all
//                   duration-150 active:scale-90"
//               >
//                 <LuPlus size={13} />
//                 Add
//               </button>
//             ) : (
//               <div className="flex h-7 items-center overflow-hidden rounded-md border border-orange-500">
//                 <button
//                   onClick={() => decreaseQuantity(product)}
//                   className="flex h-full w-7 items-center justify-center text-orange-600 cursor-pointer"
//                 >
//                   <LuMinus size={13} />
//                 </button>

//                 <span className="min-w-6 text-center text-xs font-semibold">
//                   {quantity}
//                 </span>

//                 <button
//                   onClick={() => addToCart(product)}
//                   className="flex h-full w-7 items-center justify-center text-orange-600 cursor-pointer"
//                 >
//                   <LuPlus size={13} />
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </article>
//   );
// })}
//                         </div>
//                         {sliderScrolled[section.id] && (
//                           <button
//                             type="button"
//                             onClick={() => scrollSlider(section.id, -1)}
//                             aria-label={`Scroll ${section.title} products left`}
//                             className="absolute left-0 top-1/2 z-10 flex h-9
//                              w-9 -translate-x-1/3 -translate-y-1/2 items-center 
//                              justify-center rounded-full bg-white text-xl font-light
//                               text-gray-400 shadow-lg ring-1 cursor-pointer ring-blue-100 
//                              hover:bg-gray-400 hover:text-white transition-all duration-150 active:scale-95"
//                           >
//       <LuChevronLeft size={22} />  {/* < (Less than) */}
//                           </button>
//                         )}
//                         <button
//                           type="button"
//                           onClick={() => scrollSlider(section.id, 1)}
//                           aria-label={`Scroll ${section.title} products right`}
//                           className="absolute right-0 top-1/2 z-10 flex h-9 
//                           w-9 translate-x-1/3 -translate-y-1/2 items-center 
//                           justify-center rounded-full bg-white text-xl cursor-pointer font-light
//                            text-gray-400 shadow-lg ring-1 ring-blue-100 transition-all duration-150 active:scale-90
//                             hover:bg-gray-400 hover:text-white"
//                         >
//       <LuChevronRight size={22} /> {/* > (Greater than) */}
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 ))}
//               </>
//             )}
//           </div>
//         </section>

//         <section className="px-4 pb-12 sm:px-6 sm:pb-14 lg:px-8">
//           <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 overflow-hidden 
//           rounded-3xl bg-blue-500 p-5 text-center text-white shadow shadow-orange-500/30 sm:flex-row sm:items-center 
//           sm:gap-6 sm:p-10 sm:text-left">
//             <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/20 blur-2xl" />

//             <div className="relative w-full sm:w-auto">
//               <h2 className="text-xl font-black  leading-tight sm:text-3xl">
//                 Cannot find what you need?
//               </h2>
//               <p className="mt-2 text-sm text-orange-50 sm:text-base">
//                 Tell us and our team will be happy to help you.
//               </p>
//             </div>

//             <a
//               href="/contactus"
//               className="relative inline-flex  
//               items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-bold
//                text-blue-500 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50 sm:w-auto"
//             >
//               Contact us <span aria-hidden="true">→</span>
//             </a>
//           </div>
//         </section>
//       </main>

//       <FloatingCartButton
//         count={count}
//         total={total}
//         onClick={() => setCartOpen(true)}
//       />

//       <MyCart
//         open={cartOpen}
//         onClose={() => setCartOpen(false)}
//         items={cartItems}
//         cart={cart}
//         onAdd={(item) => add(item.id)}
//         onDec={(item) => dec(item.id)}
//         onCheckout={handleCheckout}
//       />

//       <Footer />

//       {isRegisterOpen && (
//         <RegisterForm onClose={() => setIsRegisterOpen(false)} />
//       )}
//     </>
//   );
// }

















import { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import { MdSearch } from "react-icons/md";
import { FaPlus, FaMinus } from "react-icons/fa";
import { LuHeart, LuPlus, LuMinus,LuArrowLeft, LuArrowRight,LuChevronLeft, LuChevronRight , LuCheck } from "react-icons/lu";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import RegisterForm from "../Components/RegisterForm";
import VNEXMartHome from "./shopping";
import { API_BASE } from "../Dashboard/auth.js";
import { useNavigate } from "react-router-dom";
import MyCart, { FloatingCartButton } from "../Components/MyCart.jsx";
import { useCatalog } from "../src/catalogContext.jsx";


// Formats prices in Indian currency.
const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

// Calculates discount safely, including products with no MRP.
const getDiscount = (product) => {
  const mrp = Number(product.mrp || 0);
  const price = Number(product.price || 0);

  if (mrp <= 0 || mrp <= price) return 0;

  return Math.round(((mrp - price) / mrp) * 100);
};

function ProductImage({ product, className = "" }) {
  if (product.image) {
    return (
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        className={`h-full w-full object-contain ${className}`}
      />
    );
  }

  return (
    <span
      className={`flex h-full w-full items-center justify-center text-6xl ${className}`}
      aria-label="Product image unavailable"
    >
      🛍️
    </span>
  );
}

function ProductCard({ product, quantity, liked, onAdd, onDec, onLike }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-lg shadow-blue-900/5 transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl">
      <div className="relative flex h-56 items-center justify-center bg-gradient-to-br from-blue-50 via-white to-white sm:h-64">
        <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/60 blur-xl" />

        <ProductImage
          product={product}
          className="relative p-3 transition duration-500 group-hover:scale-105 sm:p-4"
        />

        {getDiscount(product) > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-2.5 py-1 text-xs font-extrabold text-white shadow-md">
            {getDiscount(product)}% OFF
          </span>
        )}

        <button
          type="button"
          onClick={onLike}
          aria-label={
            liked
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={liked}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl shadow-md transition hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200"
        >
          <span className={liked ? "text-red-500" : "text-slate-300"}>
            <LuHeart />
          </span>
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-orange-500">
          {product.category}
        </p>

        <h3 className="mt-1 line-clamp-2 text-base font-bold leading-snug text-blue-950">
          {product.name}
        </h3>

        {product.subCategory && (
          <p className="mt-1 text-xs text-slate-500">
            {product.subCategory}
          </p>
        )}

        <div className="mt-3 grid grid-cols-3 gap-1 whitespace-nowrap text-[10px] font-semibold text-slate-600 sm:text-xs">
          <span>MRP: {money(product.mrp)}</span>
          <span>DP: {money(product.price)}</span>
          <span>BV: {money(Math.max(0, product.mrp - product.price))}</span>
        </div>

        <div className="mt-auto pt-4">
          {quantity === 0 ? (
            <button
              type="button"
              onClick={onAdd}
              className="inline-flex min-h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-full
               bg-gradient-to-r from-orange-400 to-amber-400 px-5 py-2 text-sm font-bold text-white shadow-lg 
               shadow-orange-500/30 transition hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus-visible:ring-4
                focus-visible:ring-orange-300"
            >
              <span aria-hidden="true">🛒</span>
              Add Cart
            </button>
          ) : (
            <div className="flex items-center justify-between rounded-full bg-blue-100 p-1 text-blue-900 ring-1 ring-orange-200">
              <button
                type="button"
                onClick={onDec}
                aria-label={`Remove one ${product.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm shadow-sm transition hover:bg-orange-100"
              >
                <FaMinus size={10} />
              </button>

              <span className="min-w-6 text-center text-sm font-bold" aria-live="polite">
                {quantity}
              </span>

              <button
                type="button"
                onClick={onAdd}
                aria-label={`Add one more ${product.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm shadow-sm transition hover:bg-orange-100"
              >
                <FaPlus size={10} />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Shop() {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("vnexCart") || "{}");
    } catch {
      return {};
    }
  });
  const [wish, setWish] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const sliderRefs = useRef({});
  const [sliderScrolled, setSliderScrolled] = useState({});

  useEffect(() => {
    localStorage.setItem("vnexCart", JSON.stringify(cart));
  }, [cart]);

  // All catalog data comes from the backend API.
// Get catalog data from CatalogContext
const {
  categories: catalogCategories,
  subCategories: catalogSubCategories,
  products: catalogProducts,
  loading,
  error: catalogError,
} = useCatalog();

const [selectedSubCategories, setSelectedSubCategories] = useState({});


const addToCart = (product) => {
  const id = product.id || product._id;

  setCart((prev) => ({
    ...prev,
    [id]: (prev[id] || 0) + 1,
  }));
};

const decreaseQuantity = (product) => {
  const id = product.id || product._id;

  setCart((prev) => {
    const currentQuantity = prev[id] || 0;

    if (currentQuantity <= 1) {
      const updatedCart = { ...prev };
      delete updatedCart[id];
      return updatedCart;
    }

    return {
      ...prev,
      [id]: currentQuantity - 1,
    };
  });
};





 const navigate=useNavigate(); 
  // useEffect(() => {
  //   let isMounted = true;

  //   const fetchStoreCatalog = async () => {
  //     setLoading(true);
  //     setCatalogError("");

  //     try {
  //       const baseURL = API_BASE.replace(/\/$/, "");

  //       const [categoryResponse, subCategoryResponse, productResponse] =
  //         await Promise.all([
  //           axios.get(`${baseURL}/catalog/categories`),
  //           axios.get(`${baseURL}/catalog/subcategories`),
  //           axios.get(`${baseURL}/catalog/products`),
  //         ]);

  //       if (!isMounted) return; 

  //       setCatalogCategories(categoryResponse.data?.data || []);
  //       setCatalogSubCategories(subCategoryResponse.data?.data || []);
  //       setCatalogProducts(productResponse.data?.data || []);
  //     } catch (error) {
  //       console.error("Store catalog fetching error:", error);

  //       if (isMounted) {
  //         setCatalogError(
  //           error.response?.data?.message ||
  //             "Unable to load products. Please try again."
  //         );
  //       }
  //     } finally {
  //       if (isMounted) setLoading(false);
  //     }
  //   };

  //   fetchStoreCatalog();

  //   return () => {
  //     isMounted = false;
  //   };
  // }, []);

  // Convert MongoDB product documents into the fields used by the UI.
  const normalizedCatalogProducts = useMemo(() => {
    return catalogProducts.map((item) => ({
      id: String(item._id),
      name: item.pro_Name || "Product",
      category: item.category?.title || "",
      categoryId: String(item.category?._id || ""),
      subCategory: item.subCategory?.title || "",
      subCategoryId: String(item.subCategory?._id || ""),
      price: Number(item.pro_selling_price || 0),
      mrp: Number(item.pro_mrp || 0),
      quantity: item.pro_quantity || "",
      image: item.image || item.images?.[0] || "",
    }));
  }, [catalogProducts]);

  // Build one section for every active category, including empty categories.
  const productSliderSections = useMemo(() => {
    const searchText = query.trim().toLowerCase();

    return catalogCategories.map((categoryItem) => {
      const categoryId = String(categoryItem._id);

      const subCategories = catalogSubCategories.filter(
        (subCategory) =>
          String(
            subCategory.category?._id || subCategory.category || ""
          ) === categoryId
      );

      let categoryProducts = normalizedCatalogProducts.filter(
        (product) => product.categoryId === categoryId
      );

      if (searchText) {
        categoryProducts = categoryProducts.filter((product) => {
          const searchableText = [
            product.name,
            product.category,
            product.subCategory,
          ]
            .join(" ")
            .toLowerCase();

          return searchableText.includes(searchText);
        });
      }

      const selectedSubCategory =
        selectedSubCategories[categoryId] || "All";

      if (selectedSubCategory !== "All") {
        categoryProducts = categoryProducts.filter(
          (product) => product.subCategoryId === selectedSubCategory
        );
      }

      // Sort a copied array so the original normalized data is not changed.
      categoryProducts = [...categoryProducts];

      if (sort === "low") {
        categoryProducts.sort((a, b) => a.price - b.price);
      } else if (sort === "high") {
        categoryProducts.sort((a, b) => b.price - a.price);
      } else if (sort === "az") {
        categoryProducts.sort((a, b) => a.name.localeCompare(b.name));
      } else if (sort === "off") {
        categoryProducts.sort(
          (a, b) => getDiscount(b) - getDiscount(a)
        );
      }

      return {
        id: categoryId,
        title: categoryItem.title || "Category",
        subCategories,
        products: categoryProducts,
        selectedSubCategory,
      };
    });
  }, [
    catalogCategories,
    catalogSubCategories,
    normalizedCatalogProducts,
    selectedSubCategories,
    query,
    sort,
  ]);

  const add = (productId) => {
    setCart((currentCart) => ({
      ...currentCart,
      [productId]: (currentCart[productId] || 0) + 1,
    }));
  };

  const dec = (productId) => {
    setCart((currentCart) => {
      const nextCart = { ...currentCart };
      const nextQuantity = (nextCart[productId] || 0) - 1;

      if (nextQuantity <= 0) {
        delete nextCart[productId];
      } else {
        nextCart[productId] = nextQuantity;
      }

      return nextCart;
    });
  };

  const toggleWish = (productId) => {
    setWish((currentWish) =>
      currentWish.includes(productId)
        ? currentWish.filter((id) => id !== productId)
        : [...currentWish, productId]
    );
  };

  // Cart items are also taken from the MongoDB product list.
  const cartItems = useMemo(
    () =>
      normalizedCatalogProducts.filter(
        (product) => cart[product.id] > 0
      ),
    [normalizedCatalogProducts, cart]
  );

  const count = Object.values(cart).reduce(
    (sum, quantity) => sum + quantity,
    0
  );

  const total = cartItems.reduce(
    (sum, product) => sum + product.price * cart[product.id],
    0
  );

  const handleCheckout = () => {
    // Connect your checkout page or order API here.
    setCartOpen(false);
  };

  const scrollSlider = (sectionId, direction) => {
    const slider = sliderRefs.current[sectionId];
    if (!slider) return;

    slider.scrollBy({
      left: direction * Math.max(220, slider.clientWidth * 0.8),
      behavior: "smooth",
    });
  };

  const totalVisibleProducts = productSliderSections.reduce(
    (sum, section) => sum + section.products.length,
    0
  );

  return (
    <>
      <Navbar onSignUp={() => setIsRegisterOpen(true)} />

      <main className="bg-gradient-to-b from-white via-blue-50/40 to-white">
      
        <VNEXMartHome />

        {/* Dynamic catalog controls */}
        <section className="px-4 pt-6 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <MdSearch
                size={22}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
                className="w-auto rounded-full border border-blue-200 bg-white py-1
                 pl-12 pr-4 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <div className="flex items-center gap-3">
              <label
                htmlFor="shop-sort"
                className="text-sm font-medium text-gray-500"
              >
                Sort by
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="rounded-full border border-blue-200 bg-white px-4 py-1 text-sm font-semibold text-gray-500 
               cursor-pointer outline-none focus:border-orange-400"
              >
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="off">Biggest Discount</option>
                <option value="az">Name: A to Z</option>
              </select>
            </div>
          </div>

          {!loading && !catalogError && (
            <p className="mx-auto mt-3 max-w-6xl text-xs font-medium text-slate-600">
              Available{" "}
              <span className="font-extrabold text-gray-500">
                {totalVisibleProducts}
              </span>{" "}
              {totalVisibleProducts === 1 ? "product" : "products"}
            </p>
          )}
        </section>

        {/* Dynamic category-wise product sliders */}
        <section className="px-4 pb-10 pt-3 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            {loading ? (
              <div className="py-16 text-center">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-orange-500" />
                <p className="mt-4 font-semibold text-slate-600">
                  Loading categories and products...
                </p>
              </div>
            ) : catalogError ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
                <p className="font-semibold text-red-700">{catalogError}</p>
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-4 rounded-full bg-blue-700 px-5 py-2 text-sm font-bold text-white"
                >
                  Try again
                </button>
              </div>
            ) : catalogCategories.length === 0 ? (
              <div className="py-16 text-center">
                <h2 className="text-xl font-bold text-blue-900">
                  No active categories available
                </h2>
              </div>
            ) : (
              <>
                {productSliderSections.map((section) => (
                  <div key={section.id} className="mb-12">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h2 className="text-xl font-black text-blue-950 sm:text-2xl">
                        {section.title}
                      </h2>
                      <button
                        type="button"
                        onClick={() => navigate(`/shop/category/${section.id}`)}
                        className="shrink-0 text-sm font-semibold cursor-pointer
                         text-orange-600 transition hover:text-orange-700 
                      tracking-wider   "
                      >
                        see all
                      </button>
                    </div>

                    {/* Subcategory filters for this category only */}
                    <div className="mb-5 flex gap-2 overflow-x-auto pb-2 ">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedSubCategories((previous) => ({
                            ...previous,
                            [section.id]: "All",
                          }))
                        }
                        className={`shrink-0 rounded-full border px-2 py-2 text-xs
                           font-semibold transition cursor-pointer ${
                          section.selectedSubCategory === "All"
                            ? "border-orange-500 bg-blue-400  text-white"
                            : "border-blue-200 bg-white text-gray-600 hover:border-orange-300 "
                        }`}
                      >
                        All
                      </button>

                      {section.subCategories.map((subCategory) => (
                        <button
                          key={subCategory._id}
                          type="button"
                          onClick={() =>
                            setSelectedSubCategories((previous) => ({
                              ...previous,
                              [section.id]: String(subCategory._id),
                            }))
                          }
                          className={`shrink-0 rounded-full border px-2 py-2   text-xs font-semibold transition cursor-pointer ${
                            section.selectedSubCategory ===
                            String(subCategory._id)
                              ? "border-orange-500 bg-blue-400 text-white"
                              : "border-blue-200 bg-white text-gray-600 hover:border-orange-300"
                          }`}
                        >
                          {subCategory.title}
                        </button>
                      ))}
                    </div>

                    {/* Products belonging to this category */}
                    {section.products.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-blue-200 bg-white p-8 text-center">
                        <p className="font-semibold text-slate-500">
                          {query.trim()
                            ? "No matching products found in this category."
                            : "No products available in this category."}
                        </p>
                      </div>
                    ) : (
                      <div className="group relative">
                        <div
                          ref={(element) => {
                            sliderRefs.current[section.id] = element;
                          }}
                          onScroll={(event) => {
                            const hasScrolled = event.currentTarget.scrollLeft > 1;
                            setSliderScrolled((previous) =>
                              previous[section.id] === hasScrolled
                                ? previous
                                : { ...previous, [section.id]: hasScrolled }
                            );
                          }}
                          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-5"
                        >
                       {section.products.map((product) => {
  const quantity = cart[product.id] || 0;

  return (
    <article
      key={product.id}
      onClick={() => navigate(`/shop/product/${product.id}`)}
      className="w-40 shrink-0 cursor-pointer overflow-hidden rounded-xl
       bg-white shadow-sm ring-1 ring-blue-100 transition hover:shadow-md sm:w-48"
    >
      {/* Product image */}
      <div className="relative flex h-32 items-center justify-center bg-white p-2 sm:h-36">
        {getDiscount(product) > 0 && (
          <span className="absolute left-2 top-2 rounded-full bg-orange-500 px-2 py-1 text-[9px] font-bold
           text-white shadow-sm">
            {getDiscount(product)}% OFF
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>

      <div className="px-2.5 pb-2.5 sm:px-3 sm:pb-3">

        {/* Product name and quantity */}
        <p className="line-clamp-2 min-h-8 text-xs font-medium leading-4 text-blue-950 sm:text-sm">
          {product.name}
          <span className="flex text-[10px] font-medium text-gray-400">
            {product.quantity}
          </span>
        </p>

        {/* Price and cart controls */}
        <div className="mt-1.5 flex items-end justify-between gap-1">
          <div>
            <p className="text-sm font-medium text-orange-500 sm:text-base">
              ₹{Number(product.price || 0).toLocaleString("en-IN")}
            </p>

            {product.mrp > product.price && (
              <p className="text-[10px] text-slate-500 line-through sm:text-xs">
                ₹{Number(product.mrp).toLocaleString("en-IN")}
              </p>
            )}
          </div>

          <div onClick={(e) => e.stopPropagation()}>
            {quantity === 0 ? (
              <button
                onClick={() => addToCart(product)}
                className="flex h-7 items-center gap-1 rounded-md border border-orange-500 px-2 text-xs font-semibold
                 text-orange-500 hover:bg-orange-500 hover:text-white cursor-pointer transition-all
                  duration-150 active:scale-90"
              >
                <LuPlus size={13} />
                Add
              </button>
            ) : (
              <div className="flex h-7 items-center overflow-hidden rounded-md border border-orange-500">
                <button
                  onClick={() => decreaseQuantity(product)}
                  className="flex h-full w-7 items-center justify-center text-orange-600 cursor-pointer"
                >
                  <LuMinus size={13} />
                </button>

                <span className="min-w-6 text-center text-xs font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() => addToCart(product)}
                  className="flex h-full w-7 items-center justify-center text-orange-600 cursor-pointer"
                >
                  <LuPlus size={13} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
})}
                        </div>
                        {sliderScrolled[section.id] && (
                          <button
                            type="button"
                            onClick={() => scrollSlider(section.id, -1)}
                            aria-label={`Scroll ${section.title} products left`}
                            className="absolute left-0 top-1/2 z-10 flex h-9
                             w-9 -translate-x-1/3 -translate-y-1/2 items-center 
                             justify-center rounded-full bg-white text-xl font-light
                              text-gray-400 shadow-lg ring-1 cursor-pointer ring-blue-100 
                             hover:bg-gray-400 hover:text-white transition-all duration-150 active:scale-95"
                          >
      <LuChevronLeft size={22} />  {/* < (Less than) */}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => scrollSlider(section.id, 1)}
                          aria-label={`Scroll ${section.title} products right`}
                          className="absolute right-0 top-1/2 z-10 flex h-9 
                          w-9 translate-x-1/3 -translate-y-1/2 items-center 
                          justify-center rounded-full bg-white text-xl cursor-pointer font-light
                           text-gray-400 shadow-lg ring-1 ring-blue-100 transition-all duration-150 active:scale-90
                            hover:bg-gray-400 hover:text-white"
                        >
      <LuChevronRight size={22} /> {/* > (Greater than) */}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </>
            )}
          </div>
        </section>

        <section className="px-4 pb-12 sm:px-6 sm:pb-14 lg:px-8">
          <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 overflow-hidden 
          rounded-3xl bg-sky-500 p-5 text-center text-white shadow shadow-orange-500/30 sm:flex-row sm:items-center 
          sm:gap-6 sm:p-10 sm:text-left">
            <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/20 blur-2xl" />

            <div className="relative w-full sm:w-auto">
              <h2 className="text-xl font-black  leading-tight sm:text-3xl">
                Cannot find what you need?
              </h2>
              <p className="mt-2 text-sm text-orange-50 sm:text-base">
                Tell us and our team will be happy to help you.
              </p>
            </div>

            <a
              href="/contactus"
              className="relative inline-flex  
              items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-bold
               text-sky-600 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50 sm:w-auto"
            >
              Contact us <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
      </main>

      <FloatingCartButton
        count={count}
        total={total}
        onClick={() => setCartOpen(true)}
      />

      <MyCart
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        cart={cart}
        onAdd={(item) => add(item.id)}
        onDec={(item) => dec(item.id)}
        onCheckout={handleCheckout}
      />

      <Footer />

      {isRegisterOpen && (
        <RegisterForm onClose={() => setIsRegisterOpen(false)} />
      )}
    </>
  );
}

