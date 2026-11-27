
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import axios from "axios";
import { API_BASE } from "../Dashboard/auth.js";

// Create catalog context
const CatalogContext = createContext(null);

// Backend catalog API URL
const STORE_API = `${API_BASE.replace(/\/$/, "")}/catalog`;

// Provider component
export function CatalogProvider({ children }) {
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const requestRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    // Fetch all catalog data together
    if (!requestRef.current) {
      requestRef.current = Promise.all([
        axios.get(`${STORE_API}/categories`),
        axios.get(`${STORE_API}/subcategories`),
        axios.get(`${STORE_API}/products`),
      ]);
    }

    requestRef.current
      .then(([categoryRes, subCategoryRes, productRes]) => {
        if (cancelled) return;

        setCategories(categoryRes.data.data || []);
        setSubCategories(subCategoryRes.data.data || []);
        setProducts(productRes.data.data || []);
      })
      .catch((err) => {
        if (cancelled) return;

        console.error("Catalog loading error:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load store data."
        );
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Share catalog data with child components
  return (
    <CatalogContext.Provider
      value={{
        categories,
        subCategories,
        products,
        loading,
        error,
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
}

// Custom hook to access catalog data
export function useCatalog() {
  const context = useContext(CatalogContext);

  if (!context) {
    throw new Error(
      "useCatalog must be used inside CatalogProvider"
    );
  }

  return context;
}