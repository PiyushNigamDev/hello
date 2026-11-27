// import { useEffect, useState,useRef  } from "react";
// import { Link, useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import {
//   ShoppingCart,
//   ShieldCheck,
//   Truck,
//   Package,
//   Minus,
//   Plus,
//   CheckCircle,
//   Heart,
//   Share2,
//   ChevronRight,
//   ChevronDown,
//   ChevronUp,
// } from "lucide-react";
// import {
//   LuPlus,
//   LuMinus,
//   LuChevronLeft,
//   LuChevronRight,
// } from "react-icons/lu";
// import Navbar from "../Components/Navbar.jsx";
// import Footer from "../Components/Footer.jsx";
// import MyCart, { FloatingCartButton } from "../Components/MyCart.jsx";
// import { API_BASE } from "../Dashboard/auth.js";
// import Swal from "sweetalert2";
// // import { useNavigate } from "react-router-dom";
// const STORE_API = `${API_BASE}/catalog`;

 


// // const ProductDetail = () => {
// //   const [products, setProducts] = useState([]);
// //   const [product, setProduct] = useState(null);

// //   // 1. Fetch all products
// //   useEffect(() => {
// //     const fetchProducts = async () => {
// //       try {
// //         const res = await axios.get(`${API_BASE}/catalog/products`);
// //         setProducts(res.data.data || []);
// //       } catch (error) {
// //         console.error("Error fetching products:", error);
// //       }
// //     };

// //     fetchProducts();
// //   }, []);

// //   // 2. Find similar products
// //   const similarProducts = products.filter(
// //     (item) =>
// //       String(item.subCategory?._id || item.subCategory) ===
// //         String(product?.subCategory?._id || product?.subCategory) &&
// //       item._id !== product?._id
// //   );




// export default function ShopProductPage() {
//   const { productId } = useParams();

//   const [product, setProduct] = useState(null);
//   const [products, setProducts] = useState([]);
//   const [cartOpen, setCartOpen] = useState(false);
//   const [selectedImage, setSelectedImage] = useState("");
//   const [cart, setCart] = useState(() => {
//     try {
//       const savedCart = JSON.parse(localStorage.getItem("vnexCart") || "{}");
//       if (!savedCart || typeof savedCart !== "object" || Array.isArray(savedCart)) return {};
//       return Object.fromEntries(
//         Object.entries(savedCart).filter(([id, quantity]) =>
//           id !== "undefined" && id !== "null" && Number(quantity) > 0
//         )
//       );
//     } catch {
//       return {};
//     }
//   });
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [liked, setLiked] = useState(false);
//   const [showDetails, setShowDetails] = useState(false);

//   const [expanded, setExpanded] = useState({
//     description: false,
//     specifications: false,
//     productId: false,
//   });

//   useEffect(() => {
//     let cancelled = false;

//     const getProduct = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await axios.get(`${STORE_API}/products`);
//         const products = response.data.data || [];
//         if (!cancelled) setProducts(products);

//         const foundProduct = products.find(
//           (item) => String(item._id) === String(productId)
//         );
// console.log("CURRENT PRODUCT:", foundProduct);
// console.log("CURRENT SUBCATEGORY:", foundProduct?.subCategory);

// console.log(
//   "ALL PRODUCT SUBCATEGORIES:",
//   products.map((item) => ({
//     name: item.pro_Name,
//     subCategory: item.subCategory,
//   }))
// );
//         if (!foundProduct) {
//           throw new Error("Product not found.");
//         }

//         if (!cancelled) {
//           setProduct(foundProduct);
//           setSelectedImage(
//             foundProduct.image || foundProduct.images?.[0] || ""
//           );
//         }
//       } catch (err) {
//         if (!cancelled) {
//           setError(
//             err.response?.data?.message ||
//             err.message ||
//             "Unable to load product."
//           );
//         }
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     };

//     getProduct();

//     return () => {
//       cancelled = true;
//     };
//   }, [productId]);



// // FIND SIMILAR PRODUCTS
// const similarProducts = products.filter((item) => {
//   const currentCategory =
//     product?.category?._id || product?.category;

//   const itemCategory =
//     item.category?._id || item.category;

//   return (
//     String(currentCategory) === String(itemCategory) &&
//     String(item._id) !== String(product?._id)
//   );
// });


// const [sliderScrolled, setSliderScrolled] = useState({});
// const sliderRefs = useRef({});



// const scrollSlider = (id, direction) => {
//   const slider = sliderRefs.current[id];

//   if (!slider) return;

//   slider.scrollBy({
//     left: direction * slider.clientWidth * 0.8,
//     behavior: "smooth",
//   });
// };


// const navigate=useNavigate();

// const handleCheckout = () => {
//     setCartOpen(false);

//   Swal.fire({
//     title: "Login Required!",
//     text: "Please login to your account before checkout.",
//     icon: "warning",
//     showCancelButton: true,
//     confirmButtonText: "Login Now",
//     cancelButtonText: "Cancel",
//     confirmButtonColor: "#f97316",
//     cancelButtonColor: "#64748b",
//   }).then((result) => {
//     if (result.isConfirmed) {
//       setCartOpen(false);
//       navigate("/user/login");
//     }
//   });
// };



// const decreaseQuantity = (product) => {
//   const id = product._id || product.id;

//   setCart((prevCart) => {
//     const currentQuantity = Number(prevCart[id] || 0);

//     if (currentQuantity <= 1) {
//       const updatedCart = { ...prevCart };
//       delete updatedCart[id];
//       return updatedCart;
//     }

//     return {
//       ...prevCart,
//       [id]: currentQuantity - 1,
//     };
//   });
// };






//   const mrp = Number(product?.pro_mrp || 0);
//   const sellingPrice = Number(product?.pro_selling_price || 0);

//   const discount =
//     mrp > sellingPrice
//       ? Math.round(((mrp - sellingPrice) / mrp) * 100)
//       : 0;

//   const images = product
//     ? [...new Set([product.image, ...(product.images || [])].filter(Boolean))]
//     : [];

//   const money = (amount) =>
//     Number(amount || 0).toLocaleString("en-IN");

//   const toggleSection = (section) => {
//     setExpanded((prev) => ({
//       ...prev,
//       [section]: !prev[section],
//     }));
//   };



// const getDiscount = (product) => {
//   const mrp = Number(product.mrp || 0);
//   const price = Number(product.price || 0);

//   if (!mrp || mrp <= price) return 0;

//   return Math.round(((mrp - price) / mrp) * 100);
// };




//   useEffect(() => {
//     localStorage.setItem("vnexCart", JSON.stringify(cart));
//   }, [cart]);

//   const normalizedCart = Object.entries(cart).reduce((items, [id, quantity]) => {
//     const count = Number(quantity) || 0;
//     if (count > 0) items[String(id)] = count;
//     return items;
//   }, {});
//   const cartQuantity = Number(normalizedCart[String(product?._id)] || 0);
//   const cartItems = Object.entries(normalizedCart)
//     .map(([id, quantity]) => {
//       const item = products.find((entry) => String(entry._id) === id)
//         || (String(product?._id) === id ? product : null);
//       return item ? { ...item, cartQuantity: quantity } : null;
//     })
//     .filter(Boolean);
//   const cartCount = cartItems.reduce((total, item) => total + item.cartQuantity, 0);
//   const cartTotal = cartItems.reduce(
//     (total, item) => total + Number(item.pro_selling_price || 0) * item.cartQuantity,
//     0
//   );
//   const mrpTotal = cartItems.reduce(
//     (total, item) => total + Number(item.pro_mrp || 0) * item.cartQuantity,
//     0
//   );
//   const deliveryCharge = cartTotal < 100 ? 25 : 0;
//   const grandTotal = cartTotal + deliveryCharge;
//   const savings = cartItems.reduce(
//     (total, item) => total + Math.max(0, Number(item.pro_mrp || 0) - Number(item.pro_selling_price || 0)) * item.cartQuantity,
//     0
//   );
//   const addToCart = (item = product) => {
//     const id = String(item._id ?? item.id);
//     setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }));
//   };
//   const decreaseCart = (item = product) => {
//     const id = String(item._id ?? item.id);
//     setCart((current) => {
//       const next = { ...current };
//       if ((next[id] || 0) <= 1) delete next[id];
//       else next[id] -= 1;
//       return next;
//     });
//   };

//   const SectionToggle = ({ section, children }) => (
//     <button
//       type="button"
//       onClick={() => toggleSection(section)}
//       className="flex w-full items-center justify-between gap-3 py-3 text-left"
//     >
//       <span className="font-black text-blue-950">{children}</span>
//       <span className="flex items-center gap-1 text-xs font-bold text-orange-600">
//         {expanded[section] ? "View Less" : "View More"}
//         {expanded[section] ? (
//           <ChevronUp size={17} />
//         ) : (
//           <ChevronDown size={17} />
//         )}
//       </span>
//     </button>
//   );

//   if (loading) {
//     return (
//       <>
//         <Navbar />
//         <div className="flex min-h-[60vh] items-center justify-center">
//           <div className="text-center">
//             <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-orange-500" />
//             <p className="mt-3 text-sm font-bold text-blue-900">
//               Loading product...
//             </p>
//           </div>
//         </div>
//         <Footer />
//       </>
//     );
//   }

//   if (error || !product) {
//     return (
//       <>
//         <Navbar />
//         <div className="flex min-h-[55vh] flex-col items-center justify-center px-4 text-center">
//           <Package size={50} className="text-slate-300" />
//           <h2 className="mt-3 text-xl font-black text-blue-950">
//             Product Not Found
//           </h2>
//           <p className="mt-2 text-sm text-slate-500">{error}</p>
//           <Link
//             to="/shop"
//             className="mt-5 rounded-xl bg-blue-900 px-5 py-3 text-sm font-bold text-white"
//           >
//             Back to Shop
//           </Link>
//         </div>
//         <Footer />
//       </>
//     );
//   }

//   return (
//     <>
//       <Navbar />

//       <main className="min-h-screen bg-[#f5f7fc]">
//         {/* BREADCRUMB */}
//         <div className="border-b border-blue-100 bg-white">
//           <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-xs font-semibold text-slate-500">
//             <Link to="/" className="hover:text-orange-500">Home</Link>
//             <ChevronRight size={14} />
//             <Link to="/shop" className="hover:text-orange-500">Shop</Link>
//             <ChevronRight size={14} />
//             <span className="truncate font-bold text-blue-900">
//               {product.pro_Name}
//             </span>
//           </div>
//         </div>

//         <div className="mx-auto max-w-7xl px-3 py-4 sm:px-5">

// <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
//             {/* LEFT SIDE - INDEPENDENT SCROLL */}
// <section className="min-w-0 space-y-2 lg:sticky lg:top-3 lg:max-h-[calc(100vh-1.5rem)] lg:overflow-y-auto lg:overscroll-contain 
// lg:pr-2 scrollbar-hide">              {/* IMAGE GALLERY */}
//               <div className="rounded-2xl border border-blue-100 bg-white p-3 shadow-sm">

//                 <div className="relative flex h-[300px] items-center justify-center overflow-hidden rounded-xl
//                  bg-gradient-to-br from-blue-50 via-white to-orange-50 p-5 sm:h-[360px]">

//                   {discount > 0 && (
//                      <span className="absolute left-2 top-2  rounded-full bg-orange-500 px-2 py-1 text-[9px] font-bold
//            text-white shadow-sm">
//             {getDiscount(product)}% OFF
//           </span>
//       )}

//                   <button
//                     type="button"
//                     onClick={() => setLiked(!liked)}
//                     aria-label="Add to wishlist"
//                     className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow"
//                   >
//                     <Heart
//                       size={19}
//                       className={
//                         liked
//                           ? "fill-red-500 text-red-500"
//                           : "text-slate-500"
//                       }
//                     />
//                   </button>

//                   {selectedImage ? (
//                     <img
//                       src={selectedImage}
//                       alt={product.pro_Name}
//                       className="h-full w-full object-contain transition duration-300 hover:scale-105"
//                     />
//                   ) : (
//                     <Package size={85} className="text-blue-200" />
//                   )}
//                 </div>

//                 {/* THUMBNAILS */}
//                 <div className="mt-3 flex flex-wrap gap-2">
//                   {images.map((image, index) => (
//                     <button
//                       key={index}
//                       type="button"
//                       onClick={() => setSelectedImage(image)}
//                       className={`h-16 w-16 overflow-hidden rounded-lg border-2 bg-white p-1 ${
//                         selectedImage === image
//                           ? "border-orange-500"
//                           : "border-slate-200 hover:border-blue-400"
//                       }`}
//                     >
//                       <img
//                         src={image}
//                         alt={`Product ${index + 1}`}
//                         className="h-full w-full object-contain"
//                       />
//                     </button>
//                   ))}
//                 </div>

//                 <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
//                   <span className="text-[10px] font-black tracking-wider text-slate-400">
//                     VNEX MART PRODUCT
//                   </span>

//                   <button
//                     type="button"
//                     onClick={() => {
//                       if (navigator.share) {
//                         navigator.share({
//                           title: product.pro_Name,
//                           url: window.location.href,
//                         });
//                       } else {
//                         navigator.clipboard.writeText(window.location.href);
//                         alert("Product link copied!");
//                       }
//                     }}
//                     className="flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-orange-500"
//                   >
//                     <Share2 size={15} />
//                     Share
//                   </button>
//                 </div>
//               </div>

//               {/* DESCRIPTION */}
              
// {/* PRODUCT DETAILS - SINGLE CARD */}
// <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">

//   {/* CARD HEADER */}
//   <div className="flex items-center justify-between px-4 py-2">
//     <div>
//       <h3 className="text-sm font-semibold text-gray-700">
//         Product Details
//       </h3>
//       <p className="mt-1 text-xs text-slate-500">
//         Description, specifications and product information
//       </p>
//     </div>

//     <button
//       type="button"
//       onClick={() => setShowDetails(!showDetails)}
//       className="shrink-0 rounded-lg flex cursor-pointer bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800 transition hover:bg-blue-100"
//     >
//       {showDetails ? "View Less " : "View More  "}
//       {showDetails ? (
//     <ChevronUp size={16} />
//   ) : (
//     <ChevronDown size={16} />
//   )}
//     </button>
//   </div>

//   {/* ALL DETAILS */}
//   {showDetails && (
//     <div className="space-y-5 border-t border-slate-100 p-4">

//       {/* DESCRIPTION */}
//       <div>
//         <h4 className="mb-2 text-sm font-semibold text-gray-700">
//           Product Description
//         </h4>

//         <p className="whitespace-pre-line text-sm leading-6 text-slate-600">
//           {product.pro_description || "No description available."}
//         </p>
//       </div>

//       {/* SPECIFICATIONS */}
//       <div className="border-t border-slate-100 pt-4">
//         <h4 className="mb-3 text-sm font-semibold text-gray-700">
//           Product Specifications
//         </h4>

//         {product.specifications &&
//         Object.entries(product.specifications).length > 0 ? (
//           <div className="space-y-2">
//             {Object.entries(product.specifications).map(
//               ([key, value]) => (
//                 <div
//                   key={key}
//                   className="flex justify-between gap-4 rounded-lg bg-slate-50 px-3 py-2"
//                 >
//                   <span className="text-sm capitalize text-slate-500">
//                     {key}
//                   </span>

//                   <span className="text-right text-sm font-medium text-slate-700">
//                     {value}
//                   </span>
//                 </div>
//               )
//             )}
//           </div>
//         ) : (
//           <p className="text-sm text-slate-500">
//             No specifications available.
//           </p>
//         )}
//       </div>

//       {/* PRODUCT INFORMATION */}
//       <div className="border-t border-slate-100 pt-4">
//         <h4 className="mb-3 text-sm font-semibold text-gray-700">
//           Product Information
//         </h4>

//         <div className="space-y-2">

//           <div className="flex justify-between gap-4">
//             <span className="text-sm text-slate-500">Product ID</span>
//             <span className="text-sm font-medium text-slate-700">
//               {product.productID || "—"}
//             </span>
//           </div>

//           <div className="flex justify-between gap-4">
//             <span className="text-sm text-slate-500">SKU</span>
//             <span className="text-sm font-medium text-slate-700">
//               {product.sku || "—"}
//             </span>
//           </div>

//           <div className="flex justify-between gap-4">
//             <span className="text-sm text-slate-500">Brand</span>
//             <span className="text-sm font-medium text-slate-700">
//               {product.brand?.brandName || "—"}
//             </span>
//           </div>

//         </div>
//       </div>

//     </div>
//   )}

// </div>


//             </section>

//             <div className="min-w-0 lg:sticky lg:top-3 lg:self-start">
//             {/* RIGHT SIDE - STICKY PRODUCT DETAILS */}
//             <section className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:p-6">

//               <div className="flex items-center justify-between gap-3">
//                 <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-black uppercase tracking-wider
//                  text-blue-800">
//                   {product.brand?.brandName || "VNEX MART"}
//                 </span>

//                 <span className="flex items-center gap-1 text-xs font-bold text-green-700">
//                   <CheckCircle size={15} />
//                   Product Details
//                 </span>
//               </div>

//               <h1 className="mt-4 text-2xl font-black leading-tight text-blue-950 sm:text-3xl">
//                 {product.pro_Name}
//               </h1>

//               {product.sku && (
//                 <p className="mt-2 text-xs text-slate-400">
//                   SKU: {product.sku}
//                 </p>
//               )}

//               {/* PRICE */}
//               <div className="mt-5 rounded-xl bg-gradient-to-r from-blue-50 to-orange-50 p-4">
//                 <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
//                   Special Price
//                 </p>

//                 <div className="mt-1 flex flex-wrap items-center gap-3">
//                   <span className="text-xl font-black text-orange-500">
//                     ₹{money(sellingPrice)}
//                   </span>

//                   {mrp > sellingPrice && (
//                     <span className="text-base font-semibold text-slate-400 line-through">
//                       ₹{money(mrp)}
//                     </span>
//                   )}
//                 </div>

//                 {discount > 0 && (
//                   <p className="mt-1 text-xs font-bold text-green-700">
//                     Save ₹{money(mrp - sellingPrice)} ({discount}% off)
//                   </p>
//                 )}
//               </div>

//               {/* QUANTITY */}
           
// {/* PRODUCT QUANTITY + ADD TO CART */}
// <div className="mt-4 flex items-center justify-between gap-3">
//   {/* PRODUCT QUANTITY */}
//   <div className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2">
//     <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
//       Quantity
//     </p>
//     <p className="mt-1 text-sm font-black text-blue-950">
//       {product.pro_quantity || "—"}
//     </p>
//   </div>

//   {/* ADD TO CART */}
//   {cartQuantity === 0 ? (
//     <button
//       type="button"
//       onClick={() => addToCart(product)}
//       className="ml-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 
//       px-3 py-3 cursor-pointer text-sm font-black text-white shadow-md transition hover:from-blue-900
//        hover:to-blue-700 active:scale-95"
//     >
//       <ShoppingCart size={18} />
//       Add to Cart
//     </button>
//   ) : (
//     <div className="ml-auto flex items-center overflow-hidden rounded-xl border border-orange-400 bg-white text-sm font-bold">
//       <button type="button" onClick={() => decreaseCart(product)} aria-label="Decrease quantity" className="flex h-11 w-10
//       items-center justify-center text-orange-500 hover:bg-orange-50 cursor-pointer rounded-xl">
//         <Minus size={16} />
//       </button>
//       <span className="min-w-8 text-center text-blue-950" aria-live="polite">{cartQuantity}</span>
//       <button type="button" onClick={() => addToCart(product)} aria-label="Increase quantity" className="flex h-11 w-10
//       items-center justify-center text-orange-500 hover:bg-orange-50 cursor-pointer rounded-xl">
//         <Plus size={16} />
//       </button>
//     </div>
//   )}
// </div>

//               {/* TRUST INFORMATION */}
// <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 lg:grid-cols-3">
//                     <div className="flex items-center gap-3 text-sm text-slate-600">
//                   <Truck size={19} className="text-blue-700" />
//                   Delivery information
//                 </div>

//                 <div className="flex items-center gap-3 text-sm text-slate-600">
//                   <ShieldCheck size={19} className="text-blue-700" />
//                   Secure shopping
//                 </div>

//                 <div className="flex items-center gap-3 text-sm text-slate-600">
//                   <Package size={19} className="text-blue-700" />
//                   Quality product
//                 </div>
//               </div>

// {/* WHY SHOP FROM VNEX MART */}
// <div className="mt-4 border-t border-slate-100 pt-5">

//   <h3 className="mb-4 text-sm  font-medium  tracking-wide text-gray-600">
//     Why Shop From VNEX MART?
//   </h3>

// <div className="grid grid-cols-2 gap-4">
//     <div className="flex items-center gap-3">
//       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50">
//         <ShieldCheck size={21} className="text-blue-700" />
//       </div>
//       <div>
//         <p className="text-sm font-medium text-gray-600">
//           Trusted Shopping
//         </p>
//         <p className="text-xs text-slate-500">
//           A convenient and reliable shopping experience.
//         </p>
//       </div>
//     </div>

//     <div className="flex items-center gap-3">
//       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50">
//         <Package size={21} className="text-orange-600" />
//       </div>
//       <div>
//         <p className="text-sm font-medium text-gray-600">
//           Quality Products
//         </p>
//         <p className="text-xs text-slate-500">
//           Explore products across multiple categories.
//         </p>
//       </div>
//     </div>

//     <div className="flex items-center gap-3">
//       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50">
//         <Truck size={21} className="text-green-600" />
//       </div>
//       <div>
//         <p className="text-sm font-medium text-gray-600">
//           Shopping Convenience
//         </p>
//         <p className="text-xs text-slate-500">
//           Discover and shop your favourite products in one place.
//         </p>
//       </div>
//     </div>

//   </div>
// </div>



 


//             </section>

//             </div>

 
            
//           </div>
// {similarProducts.length > 0 && (
// <section className="relative mt-8 w-full min-w-0 border-t border-gray-200 pt-6">
//     {/* Heading */}
//     <div className="mb-4 flex items-center justify-between gap-3">
//       <div>
//         <h2 className="text-lg font-medium text-blue-950 sm:text-md">
//           Similar Products
//         </h2>
//         {/* <p className="mt-1 text-xs text-slate-500 sm:text-xs">
//           Explore more products from this category
//         </p> */}
//       </div>
//     </div>

//     {/* Horizontal Slider */}
//     <div className="group relative">

//       <div
//         ref={(element) => {
//           sliderRefs.current["similar-products"] = element;
//         }}
//         onScroll={(event) => {
//           const hasScrolled = event.currentTarget.scrollLeft > 1;

//           setSliderScrolled((previous) =>
//             previous["similar-products"] === hasScrolled
//               ? previous
//               : {
//                   ...previous,
//                   "similar-products": hasScrolled,
//                 }
//           );
//         }}
//         className="flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-5 sm:gap-4"
//       >
//         {similarProducts.map((item) => {

//           // Convert database product into your existing cart format
//           const cardProduct = {
//             id: item._id,
//             name: item.pro_Name,
//             image: item.image || item.images?.[0] || "",
//             quantity: item.pro_quantity || item.quantity || "",
//             price: Number(
//               item.pro_selling_price ??
//               item.pro_price ??
//               item.price ??
//               0
//             ),
//             mrp: Number(
//               item.pro_mrp ??
//               item.pro_MRP ??
//               item.mrp ??
//               0
//             ),
//           };

//           const quantity = cart[cardProduct.id] || 0;
//           const discount = getDiscount(cardProduct);

//           return (
//             <article
//               key={cardProduct.id}
//               onClick={() =>
//                 navigate(`/shop/product/${cardProduct.id}`)
//               }
//               className="w-40 shrink-0 snap-start cursor-pointer
//                 overflow-hidden rounded-xl bg-white shadow-sm
//                 ring-1 ring-blue-100 transition hover:shadow-md
//                 sm:w-48"
//             >

//               {/* Product Image */}
//               <div className="relative flex h-32 items-center
//                 justify-center bg-white p-2 sm:h-36">

//                 {discount > 0 && (
//                   <span className="absolute left-2 top-2 z-10
//                     rounded-full bg-orange-500 px-2 py-1
//                     text-[10px] font-extrabold text-white shadow-sm">
//                     {discount}% OFF
//                   </span>
//                 )}

//                 <img
//                   src={cardProduct.image}
//                   alt={cardProduct.name}
//                   loading="lazy"
//                   className="h-full w-full object-contain"
//                 />
//               </div>

//               {/* Product Information */}
//               <div className="px-2.5 pb-2.5 sm:px-3 sm:pb-3">

//                 {/* Name and Quantity */}
//                 <p className="line-clamp-2 min-h-8 text-xs
//                   font-medium leading-4 text-blue-950 sm:text-sm">
//                   {cardProduct.name}
//                 </p>

//                 <span className="flex text-[10px] font-medium
//                   text-gray-400">
//                   {cardProduct.quantity}
//                 </span>

//                 {/* Price and Cart Controls */}
//                 <div className="mt-1.5 flex items-end
//                   justify-between gap-1">

//                   <div className="min-w-0">
//                     <p className="text-sm font-medium
//                       text-orange-500 sm:text-base">
//                       ₹{cardProduct.price.toLocaleString("en-IN")}
//                     </p>

//                     {cardProduct.mrp > cardProduct.price && (
//                       <p className="text-[10px] text-slate-500
//                         line-through sm:text-xs">
//                         ₹{cardProduct.mrp.toLocaleString("en-IN")}
//                       </p>
//                     )}
//                   </div>

//                   {/* Cart Buttons */}
//                   <div
//                     className="shrink-0"
//                     onClick={(e) => e.stopPropagation()}
//                   >
//                     {quantity === 0 ? (
//                       <button
//                         type="button"
//       onClick={(event) => { event.stopPropagation(); addToCart(cardProduct);  }}
//                         className="flex h-7 items-center gap-1
//                           rounded-md border border-orange-500
//                           px-2 text-xs font-semibold text-orange-500
//                           transition-all duration-150
//                           hover:bg-orange-500 hover:text-white
//                           active:scale-90 cursor-pointer"
//                       >
//                         <LuPlus size={13} />
//                         Add
//                       </button>
//                     ) : (
//                       <div className="flex h-7 items-center
//                         overflow-hidden rounded-md border
//                         border-orange-500">

//                         <button
//                           type="button"
//                           onClick={() =>
//                             decreaseCart(cardProduct)
//                           }
//                           className="flex h-full w-7 items-center
//                             justify-center text-orange-600"
//                         >
//                           <LuMinus size={13} />
//                         </button>

//                         <span className="min-w-6 text-center
//                           text-xs font-semibold">
//                           {quantity}
//                         </span>

//                         <button
//                           type="button"
//                           onClick={() => addToCart(cardProduct)}
//                           className="flex h-full w-7 items-center
//                             justify-center text-orange-600"
//                         >
//                           <LuPlus size={13} />
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </article>
//           );
//         })}
//       </div>

//       {/* Left Arrow */}
//       {sliderScrolled["similar-products"] && (
//         <button
//           type="button"
//           onClick={() => scrollSlider("similar-products", -1)}
//           aria-label="Scroll similar products left"
//           className="absolute left-0 top-1/2 z-10 flex h-9
//             w-9 -translate-x-1/3 -translate-y-1/2
//             items-center justify-center rounded-full bg-white
//             text-gray-500 shadow-lg ring-1 ring-blue-100
//             transition hover:bg-gray-400 hover:text-white
//             active:scale-95   cursor-pointer"
//         >
//           <LuChevronLeft size={22} />
//         </button>
//       )}

//       {/* Right Arrow */}
//       <button
//         type="button"
//         onClick={() => scrollSlider("similar-products", 1)}
//         aria-label="Scroll similar products right"
//         className="absolute right-0 top-1/2 z-10 flex h-9
//           w-9 translate-x-1/3 -translate-y-1/2
//           items-center justify-center rounded-full bg-white
//           text-gray-500 shadow-lg ring-1 ring-blue-100
//           transition hover:bg-gray-400 hover:text-white
//           active:scale-95 cursor-pointer"
//       >
//         <LuChevronRight size={22} />
//       </button>

//     </div>
//   </section>
// )}


//         </div>
//       </main>

//       <FloatingCartButton count={cartCount} total={cartTotal} onClick={() => setCartOpen(true)} />
//       {cartOpen && (
//       <MyCart
//   open={cartOpen}
//   onClose={() => setCartOpen(false)}
//   items={products}
//   cart={cart}
//   onAdd={addToCart}
//   onDec={decreaseQuantity}
//   onCheckout={handleCheckout}
// />
//       )}






//       <Footer />
//     </>
//   );
// }




























import { useEffect, useState,useRef  } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
import {
  ShoppingCart,
  ShieldCheck,
  Truck,
  Package,
  Minus,
  Plus,
  CheckCircle,
  Heart,
  Share2,
  ChevronRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  LuPlus,
  LuMinus,
  LuChevronLeft,
  LuChevronRight,
} from "react-icons/lu";
import Navbar from "../Components/Navbar.jsx";
import Footer from "../Components/Footer.jsx";
import MyCart, { FloatingCartButton } from "../Components/MyCart.jsx";
// import { API_BASE } from "../Dashboard/auth.js";
import Swal from "sweetalert2";
// import { useNavigate } from "react-router-dom";
import { useCatalog } from "../src/catalogContext.jsx";
// const STORE_API = `${API_BASE}/catalog`;

 


// const ProductDetail = () => {
//   const [products, setProducts] = useState([]);
//   const [product, setProduct] = useState(null);

//   // 1. Fetch all products
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const res = await axios.get(`${API_BASE}/catalog/products`);
//         setProducts(res.data.data || []);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };

//     fetchProducts();
//   }, []);

//   // 2. Find similar products
//   const similarProducts = products.filter(
//     (item) =>
//       String(item.subCategory?._id || item.subCategory) ===
//         String(product?.subCategory?._id || product?.subCategory) &&
//       item._id !== product?._id
//   );




export default function ShopProductPage() {
  const { productId } = useParams();

  // const [product, setProduct] = useState(null);
  // const [products, setProducts] = useState([]);


  const { products, loading: catalogLoading, error: catalogError } = useCatalog();

const product = products.find(
  (item) => String(item._id) === String(productId)
);


  const [cartOpen, setCartOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem("vnexCart") || "{}");
      if (!savedCart || typeof savedCart !== "object" || Array.isArray(savedCart)) return {};
      return Object.fromEntries(
        Object.entries(savedCart).filter(([id, quantity]) =>
          id !== "undefined" && id !== "null" && Number(quantity) > 0
        )
      );
    } catch {
      return {};
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [liked, setLiked] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const [expanded, setExpanded] = useState({
    description: false,
    specifications: false,
    productId: false,
  });

//   useEffect(() => {



//     let cancelled = false;

//     const getProduct = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await axios.get(`${STORE_API}/products`);
//         const products = response.data.data || [];
//         if (!cancelled) setProducts(products);

//         const foundProduct = products.find(
//           (item) => String(item._id) === String(productId)
//         );
// console.log("CURRENT PRODUCT:", foundProduct);
// console.log("CURRENT SUBCATEGORY:", foundProduct?.subCategory);

// console.log(
//   "ALL PRODUCT SUBCATEGORIES:",
//   products.map((item) => ({
//     name: item.pro_Name,
//     subCategory: item.subCategory,
//   }))
// );
//         if (!foundProduct) {
//           throw new Error("Product not found.");
//         }

//         if (!cancelled) {
//           setProduct(foundProduct);
//           setSelectedImage(
//             foundProduct.image || foundProduct.images?.[0] || ""
//           );
//         }
//       } catch (err) {
//         if (!cancelled) {
//           setError(
//             err.response?.data?.message ||
//             err.message ||
//             "Unable to load product."
//           );
//         }
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     };

//     getProduct();

//     return () => {
//       cancelled = true;
//     };
//   }, [productId]);



// FIND SIMILAR PRODUCTS



useEffect(() => {
  if (!catalogLoading && product) {
    setSelectedImage(product.image || product.images?.[0] || "");
  }
}, [product, catalogLoading]);


const similarProducts = products.filter((item) => {
  const currentCategory =
    product?.category?._id || product?.category;

  const itemCategory =
    item.category?._id || item.category;

  return (
    String(currentCategory) === String(itemCategory) &&
    String(item._id) !== String(product?._id)
  );
});


const [sliderScrolled, setSliderScrolled] = useState({});
const sliderRefs = useRef({});



const scrollSlider = (id, direction) => {
  const slider = sliderRefs.current[id];

  if (!slider) return;

  slider.scrollBy({
    left: direction * slider.clientWidth * 0.8,
    behavior: "smooth",
  });
};


const navigate=useNavigate();

const handleCheckout = () => {
    setCartOpen(false);

  Swal.fire({
    title: "Login Required!",
    text: "Please login to your account before checkout.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Login Now",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#f97316",
    cancelButtonColor: "#64748b",
  }).then((result) => {
    if (result.isConfirmed) {
      setCartOpen(false);
      navigate("/user/login");
    }
  });
};



const decreaseQuantity = (product) => {
  const id = product._id || product.id;

  setCart((prevCart) => {
    const currentQuantity = Number(prevCart[id] || 0);

    if (currentQuantity <= 1) {
      const updatedCart = { ...prevCart };
      delete updatedCart[id];
      return updatedCart;
    }

    return {
      ...prevCart,
      [id]: currentQuantity - 1,
    };
  });
};






  const mrp = Number(product?.pro_mrp || 0);
  const sellingPrice = Number(product?.pro_selling_price || 0);

  const discount =
    mrp > sellingPrice
      ? Math.round(((mrp - sellingPrice) / mrp) * 100)
      : 0;

  const images = product
    ? [...new Set([product.image, ...(product.images || [])].filter(Boolean))]
    : [];

  const money = (amount) =>
    Number(amount || 0).toLocaleString("en-IN");

  const toggleSection = (section) => {
    setExpanded((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };



const getDiscount = (product) => {
  const mrp = Number(product.mrp || 0);
  const price = Number(product.price || 0);

  if (!mrp || mrp <= price) return 0;

  return Math.round(((mrp - price) / mrp) * 100);
};




  useEffect(() => {
    localStorage.setItem("vnexCart", JSON.stringify(cart));
  }, [cart]);

  const normalizedCart = Object.entries(cart).reduce((items, [id, quantity]) => {
    const count = Number(quantity) || 0;
    if (count > 0) items[String(id)] = count;
    return items;
  }, {});
  const cartQuantity = Number(normalizedCart[String(product?._id)] || 0);
  const cartItems = Object.entries(normalizedCart)
    .map(([id, quantity]) => {
      const item = products.find((entry) => String(entry._id) === id)
        || (String(product?._id) === id ? product : null);
      return item ? { ...item, cartQuantity: quantity } : null;
    })
    .filter(Boolean);
  const cartCount = cartItems.reduce((total, item) => total + item.cartQuantity, 0);
  const cartTotal = cartItems.reduce(
    (total, item) => total + Number(item.pro_selling_price || 0) * item.cartQuantity,
    0
  );
  const mrpTotal = cartItems.reduce(
    (total, item) => total + Number(item.pro_mrp || 0) * item.cartQuantity,
    0
  );
  const deliveryCharge = cartTotal < 100 ? 25 : 0;
  const grandTotal = cartTotal + deliveryCharge;
  const savings = cartItems.reduce(
    (total, item) => total + Math.max(0, Number(item.pro_mrp || 0) - Number(item.pro_selling_price || 0)) * item.cartQuantity,
    0
  );
  const addToCart = (item = product) => {
    const id = String(item._id ?? item.id);
    setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }));
  };
  const decreaseCart = (item = product) => {
    const id = String(item._id ?? item.id);
    setCart((current) => {
      const next = { ...current };
      if ((next[id] || 0) <= 1) delete next[id];
      else next[id] -= 1;
      return next;
    });
  };

  const SectionToggle = ({ section, children }) => (
    <button
      type="button"
      onClick={() => toggleSection(section)}
      className="flex w-full items-center justify-between gap-3 py-3 text-left"
    >
      <span className="font-black text-blue-950">{children}</span>
      <span className="flex items-center gap-1 text-xs font-bold text-orange-600">
        {expanded[section] ? "View Less" : "View More"}
        {expanded[section] ? (
          <ChevronUp size={17} />
        ) : (
          <ChevronDown size={17} />
        )}
      </span>
    </button>
  );

  if (catalogLoading) {
    return (
      <>
        <Navbar />
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-orange-500" />
            <p className="mt-3 text-sm font-bold text-blue-900">
              Loading product...
            </p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

if (catalogError || (!catalogLoading && !product)) {
      return (
      <>
        <Navbar />
        <div className="flex min-h-[55vh] flex-col items-center justify-center px-4 text-center">
          <Package size={50} className="text-slate-300" />
         <p className="mt-2 text-sm text-slate-500">
  {catalogError || "Product not found."}
</p>
          <p className="mt-2 text-sm text-slate-500">{error}</p>
          <Link
            to="/shop"
            className="mt-5 rounded-xl bg-blue-900 px-5 py-3 text-sm font-bold text-white"
          >
            Back to Shop
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f5f7fc]">
        {/* BREADCRUMB */}
        <div className="border-b border-blue-100 bg-white">
          <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-xs font-semibold text-slate-500">
            <Link to="/" className="hover:text-orange-500">Home</Link>
            <ChevronRight size={14} />
            <Link to="/shop" className="hover:text-orange-500">Shop</Link>
            <ChevronRight size={14} />
            <span className="truncate font-bold text-blue-900">
              {product.pro_Name}
            </span>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-3 py-4 sm:px-5">

<div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            {/* LEFT SIDE - INDEPENDENT SCROLL */}
<section className="min-w-0 space-y-2 lg:sticky lg:top-3 lg:max-h-[calc(100vh-1.5rem)] lg:overflow-y-auto lg:overscroll-contain 
lg:pr-2 scrollbar-hide">              {/* IMAGE GALLERY */}
              <div className="rounded-2xl border border-blue-100 bg-white p-3 shadow-sm">

                <div className="relative flex h-[300px] items-center justify-center overflow-hidden rounded-xl
                 bg-gradient-to-br from-blue-50 via-white to-orange-50 p-5 sm:h-[360px]">

                  {discount > 0 && (
                     <span className="absolute left-2 top-2  rounded-full bg-orange-500 px-2 py-1 text-[9px] font-bold
           text-white shadow-sm">
            {getDiscount(product)}% OFF
          </span>
      )}

                  <button
                    type="button"
                    onClick={() => setLiked(!liked)}
                    aria-label="Add to wishlist"
                    className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow"
                  >
                    <Heart
                      size={19}
                      className={
                        liked
                          ? "fill-red-500 text-red-500"
                          : "text-slate-500"
                      }
                    />
                  </button>

                  {selectedImage ? (
                    <img
                      src={selectedImage}
                      alt={product.pro_Name}
                      className="h-full w-full object-contain transition duration-300 hover:scale-105"
                    />
                  ) : (
                    <Package size={85} className="text-blue-200" />
                  )}
                </div>

                {/* THUMBNAILS */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {images.map((image, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setSelectedImage(image)}
                      className={`h-16 w-16 overflow-hidden rounded-lg border-2 bg-white p-1 ${
                        selectedImage === image
                          ? "border-orange-500"
                          : "border-slate-200 hover:border-blue-400"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`Product ${index + 1}`}
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-[10px] font-black tracking-wider text-slate-400">
                    VNEX MART PRODUCT
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: product.pro_Name,
                          url: window.location.href,
                        });
                      } else {
                        navigator.clipboard.writeText(window.location.href);
                        alert("Product link copied!");
                      }
                    }}
                    className="flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-orange-500"
                  >
                    <Share2 size={15} />
                    Share
                  </button>
                </div>
              </div>

              {/* DESCRIPTION */}
              
{/* PRODUCT DETAILS - SINGLE CARD */}
<div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">

  {/* CARD HEADER */}
  <div className="flex items-center justify-between px-4 py-2">
    <div>
      <h3 className="text-sm font-semibold text-gray-700">
        Product Details
      </h3>
      <p className="mt-1 text-xs text-slate-500">
        Description, specifications and product information
      </p>
    </div>

    <button
      type="button"
      onClick={() => setShowDetails(!showDetails)}
      className="shrink-0 rounded-lg flex cursor-pointer bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800 transition hover:bg-blue-100"
    >
      {showDetails ? "View Less " : "View More  "}
      {showDetails ? (
    <ChevronUp size={16} />
  ) : (
    <ChevronDown size={16} />
  )}
    </button>
  </div>

  {/* ALL DETAILS */}
  {showDetails && (
    <div className="space-y-5 border-t border-slate-100 p-4">

      {/* DESCRIPTION */}
      <div>
        <h4 className="mb-2 text-sm font-semibold text-gray-700">
          Product Description
        </h4>

        <p className="whitespace-pre-line text-sm leading-6 text-slate-600">
          {product.pro_description || "No description available."}
        </p>
      </div>

      {/* SPECIFICATIONS */}
      <div className="border-t border-slate-100 pt-4">
        <h4 className="mb-3 text-sm font-semibold text-gray-700">
          Product Specifications
        </h4>

        {product.specifications &&
        Object.entries(product.specifications).length > 0 ? (
          <div className="space-y-2">
            {Object.entries(product.specifications).map(
              ([key, value]) => (
                <div
                  key={key}
                  className="flex justify-between gap-4 rounded-lg bg-slate-50 px-3 py-2"
                >
                  <span className="text-sm capitalize text-slate-500">
                    {key}
                  </span>

                  <span className="text-right text-sm font-medium text-slate-700">
                    {value}
                  </span>
                </div>
              )
            )}
          </div>
        ) : (
          <p className="text-sm text-slate-500">
            No specifications available.
          </p>
        )}
      </div>

      {/* PRODUCT INFORMATION */}
      <div className="border-t border-slate-100 pt-4">
        <h4 className="mb-3 text-sm font-semibold text-gray-700">
          Product Information
        </h4>

        <div className="space-y-2">

          <div className="flex justify-between gap-4">
            <span className="text-sm text-slate-500">Product ID</span>
            <span className="text-sm font-medium text-slate-700">
              {product.productID || "—"}
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-sm text-slate-500">SKU</span>
            <span className="text-sm font-medium text-slate-700">
              {product.sku || "—"}
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-sm text-slate-500">Brand</span>
            <span className="text-sm font-medium text-slate-700">
              {product.brand?.brandName || "—"}
            </span>
          </div>

        </div>
      </div>

    </div>
  )}

</div>


            </section>

            <div className="min-w-0 lg:sticky lg:top-3 lg:self-start">
            {/* RIGHT SIDE - STICKY PRODUCT DETAILS */}
            <section className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:p-6">

              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-black uppercase tracking-wider
                 text-blue-800">
                  {product.brand?.brandName || "VNEX MART"}
                </span>

                <span className="flex items-center gap-1 text-xs font-bold text-green-700">
                  <CheckCircle size={15} />
                  Product Details
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-black leading-tight text-blue-950 sm:text-3xl">
                {product.pro_Name}
              </h1>

              {product.sku && (
                <p className="mt-2 text-xs text-slate-400">
                  SKU: {product.sku}
                </p>
              )}

              {/* PRICE */}
              <div className="mt-5 rounded-xl bg-gradient-to-r from-blue-50 to-orange-50 p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Special Price
                </p>

                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <span className="text-xl font-black text-orange-500">
                    ₹{money(sellingPrice)}
                  </span>

                  {mrp > sellingPrice && (
                    <span className="text-base font-semibold text-slate-400 line-through">
                      ₹{money(mrp)}
                    </span>
                  )}
                </div>

                {discount > 0 && (
                  <p className="mt-1 text-xs font-bold text-green-700">
                    Save ₹{money(mrp - sellingPrice)} ({discount}% off)
                  </p>
                )}
              </div>

              {/* QUANTITY */}
           
{/* PRODUCT QUANTITY + ADD TO CART */}
<div className="mt-4 flex items-center justify-between gap-3">
  {/* PRODUCT QUANTITY */}
  <div className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2">
    <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
      Quantity
    </p>
    <p className="mt-1 text-sm font-black text-blue-950">
      {product.pro_quantity || "—"}
    </p>
  </div>

  {/* ADD TO CART */}
  {cartQuantity === 0 ? (
    <button
      type="button"
      onClick={() => addToCart(product)}
      className="ml-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 
      px-3 py-3 cursor-pointer text-sm font-black text-white shadow-md transition hover:from-blue-900
       hover:to-blue-700 active:scale-95"
    >
      <ShoppingCart size={18} />
      Add to Cart
    </button>
  ) : (
    <div className="ml-auto flex items-center overflow-hidden rounded-xl border border-orange-400 bg-white text-sm font-bold">
      <button type="button" onClick={() => decreaseCart(product)} aria-label="Decrease quantity" className="flex h-11 w-10
      items-center justify-center text-orange-500 hover:bg-orange-50 cursor-pointer rounded-xl">
        <Minus size={16} />
      </button>
      <span className="min-w-8 text-center text-blue-950" aria-live="polite">{cartQuantity}</span>
      <button type="button" onClick={() => addToCart(product)} aria-label="Increase quantity" className="flex h-11 w-10
      items-center justify-center text-orange-500 hover:bg-orange-50 cursor-pointer rounded-xl">
        <Plus size={16} />
      </button>
    </div>
  )}
</div>

              {/* TRUST INFORMATION */}
<div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 lg:grid-cols-3">
                    <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Truck size={19} className="text-blue-700" />
                  Delivery information
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <ShieldCheck size={19} className="text-blue-700" />
                  Secure shopping
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Package size={19} className="text-blue-700" />
                  Quality product
                </div>
              </div>

{/* WHY SHOP FROM VNEX MART */}
<div className="mt-4 border-t border-slate-100 pt-5">

  <h3 className="mb-4 text-sm  font-medium  tracking-wide text-gray-600">
    Why Shop From VNEX MART?
  </h3>

<div className="grid grid-cols-2 gap-4">
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50">
        <ShieldCheck size={21} className="text-blue-700" />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-600">
          Trusted Shopping
        </p>
        <p className="text-xs text-slate-500">
          A convenient and reliable shopping experience.
        </p>
      </div>
    </div>

    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50">
        <Package size={21} className="text-orange-600" />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-600">
          Quality Products
        </p>
        <p className="text-xs text-slate-500">
          Explore products across multiple categories.
        </p>
      </div>
    </div>

    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50">
        <Truck size={21} className="text-green-600" />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-600">
          Shopping Convenience
        </p>
        <p className="text-xs text-slate-500">
          Discover and shop your favourite products in one place.
        </p>
      </div>
    </div>

  </div>
</div>



 


            </section>

            </div>

 
            
          </div>
{similarProducts.length > 0 && (
<section className="relative mt-8 w-full min-w-0 border-t border-gray-200 pt-6">
    {/* Heading */}
    <div className="mb-4 flex items-center justify-between gap-3">
      <div>
        <h2 className="text-lg font-medium text-blue-950 sm:text-md">
          Similar Products
        </h2>
        {/* <p className="mt-1 text-xs text-slate-500 sm:text-xs">
          Explore more products from this category
        </p> */}
      </div>
    </div>

    {/* Horizontal Slider */}
    <div className="group relative">

      <div
        ref={(element) => {
          sliderRefs.current["similar-products"] = element;
        }}
        onScroll={(event) => {
          const hasScrolled = event.currentTarget.scrollLeft > 1;

          setSliderScrolled((previous) =>
            previous["similar-products"] === hasScrolled
              ? previous
              : {
                  ...previous,
                  "similar-products": hasScrolled,
                }
          );
        }}
        className="flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-5 sm:gap-4"
      >
        {similarProducts.map((item) => {

          // Convert database product into your existing cart format
          const cardProduct = {
            id: item._id,
            name: item.pro_Name,
            image: item.image || item.images?.[0] || "",
            quantity: item.pro_quantity || item.quantity || "",
            price: Number(
              item.pro_selling_price ??
              item.pro_price ??
              item.price ??
              0
            ),
            mrp: Number(
              item.pro_mrp ??
              item.pro_MRP ??
              item.mrp ??
              0
            ),
          };

          const quantity = cart[cardProduct.id] || 0;
          const discount = getDiscount(cardProduct);

          return (
            <article
              key={cardProduct.id}
              onClick={() =>
                navigate(`/shop/product/${cardProduct.id}`)
              }
              className="w-40 shrink-0 snap-start cursor-pointer
                overflow-hidden rounded-xl bg-white shadow-sm
                ring-1 ring-blue-100 transition hover:shadow-md
                sm:w-48"
            >

              {/* Product Image */}
              <div className="relative flex h-32 items-center
                justify-center bg-white p-2 sm:h-36">

                {discount > 0 && (
                  <span className="absolute left-2 top-2 z-10
                    rounded-full bg-orange-500 px-2 py-1
                    text-[10px] font-extrabold text-white shadow-sm">
                    {discount}% OFF
                  </span>
                )}

                <img
                  src={cardProduct.image}
                  alt={cardProduct.name}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Product Information */}
              <div className="px-2.5 pb-2.5 sm:px-3 sm:pb-3">

                {/* Name and Quantity */}
                <p className="line-clamp-2 min-h-8 text-xs
                  font-medium leading-4 text-blue-950 sm:text-sm">
                  {cardProduct.name}
                </p>

                <span className="flex text-[10px] font-medium
                  text-gray-400">
                  {cardProduct.quantity}
                </span>

                {/* Price and Cart Controls */}
                <div className="mt-1.5 flex items-end
                  justify-between gap-1">

                  <div className="min-w-0">
                    <p className="text-sm font-medium
                      text-orange-500 sm:text-base">
                      ₹{cardProduct.price.toLocaleString("en-IN")}
                    </p>

                    {cardProduct.mrp > cardProduct.price && (
                      <p className="text-[10px] text-slate-500
                        line-through sm:text-xs">
                        ₹{cardProduct.mrp.toLocaleString("en-IN")}
                      </p>
                    )}
                  </div>

                  {/* Cart Buttons */}
                  <div
                    className="shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {quantity === 0 ? (
                      <button
                        type="button"
      onClick={(event) => { event.stopPropagation(); addToCart(cardProduct);  }}
                        className="flex h-7 items-center gap-1
                          rounded-md border border-orange-500
                          px-2 text-xs font-semibold text-orange-500
                          transition-all duration-150
                          hover:bg-orange-500 hover:text-white
                          active:scale-90 cursor-pointer"
                      >
                        <LuPlus size={13} />
                        Add
                      </button>
                    ) : (
                      <div className="flex h-7 items-center
                        overflow-hidden rounded-md border
                        border-orange-500">

                        <button
                          type="button"
                          onClick={() =>
                            decreaseCart(cardProduct)
                          }
                          className="flex h-full w-7 items-center
                            justify-center text-orange-600"
                        >
                          <LuMinus size={13} />
                        </button>

                        <span className="min-w-6 text-center
                          text-xs font-semibold">
                          {quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() => addToCart(cardProduct)}
                          className="flex h-full w-7 items-center
                            justify-center text-orange-600"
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

      {/* Left Arrow */}
      {sliderScrolled["similar-products"] && (
        <button
          type="button"
          onClick={() => scrollSlider("similar-products", -1)}
          aria-label="Scroll similar products left"
          className="absolute left-0 top-1/2 z-10 flex h-9
            w-9 -translate-x-1/3 -translate-y-1/2
            items-center justify-center rounded-full bg-white
            text-gray-500 shadow-lg ring-1 ring-blue-100
            transition hover:bg-gray-400 hover:text-white
            active:scale-95   cursor-pointer"
        >
          <LuChevronLeft size={22} />
        </button>
      )}

      {/* Right Arrow */}
      <button
        type="button"
        onClick={() => scrollSlider("similar-products", 1)}
        aria-label="Scroll similar products right"
        className="absolute right-0 top-1/2 z-10 flex h-9
          w-9 translate-x-1/3 -translate-y-1/2
          items-center justify-center rounded-full bg-white
          text-gray-500 shadow-lg ring-1 ring-blue-100
          transition hover:bg-gray-400 hover:text-white
          active:scale-95 cursor-pointer"
      >
        <LuChevronRight size={22} />
      </button>

    </div>
  </section>
)}


        </div>
      </main>

      <FloatingCartButton count={cartCount} total={cartTotal} onClick={() => setCartOpen(true)} />
      {cartOpen && (
      <MyCart
  open={cartOpen}
  onClose={() => setCartOpen(false)}
  items={products}
  cart={cart}
  onAdd={addToCart}
  onDec={decreaseQuantity}
  onCheckout={handleCheckout}
/>
      )}






      <Footer />
    </>
  );
}








