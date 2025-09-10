// Final working Code...............
import React, { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import useApi from "../Hooks/use-api";
import ProductCard from "../components/ProductCard";
import Breadcrumbs from "../components/BreadCrumbs";
import FloatingCart from "../components/FloatingCart";

const ProductList = () => {
  const { data: productData = {}, loading } = useApi("/item/testing?keywords=&role=0&skip=1&limit=50");
  // http://localhost:4002/v1/item/testing?keywords=&brand=ADIDAS&category=Shoes&role=0&skip=1&limit=10


  const { data: categoryData = {}, } = useApi("/category?limit=20&query=&skip=1");

  const { data: brandData = {} } = useApi("/brand?query=&limit=20&skip=1");

  const products = useMemo(() => productData.dataList || [], [productData.dataList]);

  const brand = Array.isArray(brandData.dataList) ? brandData.dataList : [];
  const category = Array.isArray(categoryData.dataList) ? categoryData.dataList : [];
  const [searchParams] = useSearchParams();
  const navbarSearch = searchParams.get("search")?.toLowerCase() || "";

  const [filters, setFilters] = useState({
    brand: "",
    category: "",
    price: "",
    // quantity: "",
  });

  const [appliedFilters, setAppliedFilters] = useState(filters);

 // Apply filters manually
// const handleApplyFilters = () => {
//   setAppliedFilters(filters);
// };

// Apply filters when pressing Enter
const handleKeyDown = (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    setAppliedFilters(filters);
  }
};
  const handleResetFilters = () => {
  const defaultFilters = {
    brand: "",
    category: "",
    price: "",
    
  };
  setFilters(defaultFilters);
  setAppliedFilters(defaultFilters);
};

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // ----------------------- Brand filter ---------------------------------------------
    if (appliedFilters.brand) {

      filtered = filtered.filter((p) =>


        p.service_name?.toLowerCase().includes(appliedFilters.brand.toLowerCase()) ||
        p.brand_description?.toLowerCase().includes(appliedFilters.brand.toLowerCase()) ||
        p.brand_code?.toLowerCase().includes(appliedFilters.brand.toLowerCase())
      );

    }
    // ------------------------- Category filter --------------------------------------------------------------------

    if (appliedFilters.category) {

      filtered = filtered.filter((p) =>
        p.service_name?.toLowerCase().includes(appliedFilters.category.toLowerCase()) ||
        p.category_code?.toLowerCase().includes(appliedFilters.category.toLowerCase()) ||
        p.category_description?.toLowerCase().includes(appliedFilters.category.toLowerCase())
      );
    }
    // --- Price filter (Max Price) ---

    if (appliedFilters.price) {
      filtered = filtered.filter(
        (p) => parseFloat(p.standard_price) <= parseFloat(appliedFilters.price)
      );
    }

    // --- Navbar search ---
    if (navbarSearch) {
      const searchLower = navbarSearch.toLowerCase();
      filtered = filtered.filter(
        (p) =>

          p.service_name?.toLowerCase().includes(searchLower) ||
          p.brand_description?.toLowerCase().includes(searchLower) ||
          p.category_description?.toLowerCase().includes(searchLower)
      );
    }

    return filtered;
  }, [appliedFilters, products, navbarSearch])
  return (
     <div className="flex px-4 py-6 gap-6 max-w-7xl mx-auto">
       <Breadcrumbs />
      {/* Sidebar */}
      <aside className="w-64 bg-white border rounded-lg shadow p-4">
        <h2 className="text-lg font-semibold mb-4 text-amber-700">Filters</h2>

        {/* Brand */}
        {/* <div className="mb-3"> */}
        <label className="block font-medium text-amber-700 mb-1">Brand</label>
        <select
          className="w-full border rounded px-2 py-1 mb-3 text-amber-800"
          value={filters.brand}
          onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
          onKeyDown={handleKeyDown} 
        >
          <option value="">All Brands</option>
          {brand.map((b) => (
            <option key={b.id} value={b.brand_code || ""}>
              {b.brand_description || "Unnamed Brand"}
            </option>
          ))}
        </select>
        {/* </div> */}

        {/* Category */}
        {/* <div className="mb-3"> */}
        <label className="block font-medium text-amber-700 mb-1">Category</label>
        <select
          className="w-full border rounded px-2 py-1 mb-3 text-amber-800"
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
           onKeyDown={handleKeyDown} 
        >
          <option value="">All Categories</option>
          {category.map((c) => (
            <option key={c.id} value={c.category_code || ""}>
              {c.category_description || "Unnamed Category"}
            </option>
          ))}
        </select>
        {/* </div> */}

        {/* Price */}
        <label className="block font-medium text-amber-700">Price(Max & Min)</label>
        <input
          type="number"
          placeholder="Max Price"
          className="w-full border rounded px-2 py-1 mb-3 text-amber-800"
          value={filters.price}
          onChange={(e) => setFilters({ ...filters, price: e.target.value })}
           onKeyDown={handleKeyDown} 
        />
        {/* </div> */}

      
        {/* Apply Button */}
        {/* <button 
          onClick={handleApplyFilters}
          className="w-full bg-gray-700 text-amber-500 py-2 rounded hover:bg-sky-950 transition mb-3"
        >
          Apply Filters
        </button> */}
        
        {/* Reset Filter Button */}
        <button 
          onClick={handleResetFilters}
          className="w-full bg-gray-700 text-amber-500 py-2 rounded hover:bg-sky-950 transition"
        >
          Reset Filters
        </button>
      </aside>
      {/* Products List */}
      <section className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {loading ? (
          <p>Loading...</p>
        ) : filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <ProductCard key={p.id}
              product={p} />

          ))
        ) : (
          <p>No products found</p>

        )}
      </section>
<FloatingCart/>
         </div>
  );
};
export default ProductList;


































































































































































































































   // --- Quantity filter (Max Quantity) ---
    // if (appliedFilters.quantity) {
    //   filtered = filtered.filter(
    //     (p) => parseFloat(p.quantity) <= parseFloat(appliedFilters.quantity)
    //   );
    // }


  {/* Quantity */}
        {/* <div className="mb-3"> */}
        {/* <label className="block font-medium text-amber-700">Quantity (Max)</label>
        <input
          type="number"
          placeholder="Max Qty"
          className="w-full border rounded px-2 py-1 mb-3 text-amber-800"
          value={filters.quantity}
          onChange={(e) => setFilters({ ...filters, quantity: e.target.value })}
        /> */}
        {/* </div> */}

{/* filteredProducts.map((product) => (
            <Link
              to={`/product/${product.id}`}
              key={product.id}
              className="bg-white border rounded-lg shadow hover:shadow-lg transition p-4"
            >
              <img
                src={
                  product.image_url
                    ? `http://localhost:4002/images/${product.image_url}`
                    : "/placeholder.jpg"
                }
                alt={product.service_name}
                className="w-full h-40 object-contain"
              />
              <h3 className="mt-2 font-semibold text-lg text-amber-700">{product.service_name}</h3>
              <p className="text-sm text-gray-500">{product.category_description}</p>
              {/* <p className="text-sm text-gray-500">{product.category_description ?? "No category"}</p> */}
{/* <p className="text-sm text-gray-600">{product.brand_description}</p> */ }

{/* <p className="mt-1 text-amber-700 font-bold">₹{product.standard_price}</p> */ }
{/* <p className="text-xs text-gray-500">Quantity: {product.quantity}</p> */ }
{/* </Link> */ }
{/* )) */ }
{/* )} */ }







