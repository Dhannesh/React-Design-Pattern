import axios from "axios";
import { useState, useEffect, useMemo } from "react";
import ProductListPresenter from "./ProductListPresenter";

const ProductListContainer = () => {
  const [products, setProducts] = useState([]);
  const [productCategory, setProductCategory] = useState([]);
  const [cartItems, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    searchTerm: "",
    sortBy: "",
    category: "",
  });
  const [cart, setCart] = useState([]);
  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  const handleAdd2Cart = (item) => {
    setCart((old) => [...old, item]);

    console.log("product added to cart");
  };
  useEffect(() => {
    fetchProductsData();
    fetchProductCategoryData();
    fetchCartItems();
  }, []);
  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (filters.category) {
      result = result.filter((item) => item.category === filters.category);
    }
    if (filters.searchTerm) {
      result = result.filter((item) =>
        item.name.toLowerCase().includes(filters.searchTerm.toLowerCase()),
      );
    }
    switch (filters.sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;

      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [products, filters]);
  const fetchProductsData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/api/products`,
      );
      setProducts(response.data);
    } catch (error) {
      setError("Failed to fetch products data");
    } finally {
      setLoading(false);
    }
  };
  const fetchProductCategoryData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/api/categories`,
      );
      setProductCategory(response.data);
      console.log("category:", response.data);
    } catch (error) {
      setError("Failed to fetch products category data");
    } finally {
      setLoading(false);
    }
  };
  const fetchCartItems = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/api/cart`,
      );
      setCart(response.data);
      console.log("cart:", response.data);
    } catch (error) {
      setError("Failed to fetch products from cart");
    } finally {
      setLoading(false);
    }
  };
  return (
    <ProductListPresenter
      products={filteredProducts}
      categories={productCategory}
      filters={filters}
      onfilterChange={handleFilterChange}
      loading={loading}
      error={error}
      add2Cart={handleAdd2Cart}
    />
  );
};
export default ProductListContainer;
