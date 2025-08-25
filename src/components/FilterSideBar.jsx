// // src/components/FilterSidebar.jsx
// import React from "react";

// const FilterSidebar = ({ filters, onFilterChange }) => {
//   const handlePriceChange = (min, max) => {
//     onFilterChange({ priceRange: [min, max] });
//   };

//   const handleCategoryChange = (category) => {
//     const updated = filters.categories.includes(category)
//       ? filters.categories.filter((c) => c !== category)
//       : [...filters.categories, category];
//     onFilterChange({ categories: updated });
//   };

//   const handleBrandChange = (brand) => {
//     const updated = filters.brands.includes(brand)
//       ? filters.brands.filter((b) => b !== brand)
//       : [...filters.brands, brand];
//     onFilterChange({ brands: updated });
//   };

//   return (
//     <div className="bg-white p-4 rounded shadow">
//       <h3 className="font-bold mb-4">Filters</h3>

//       {/* Search */}
//       <input
//         type="text"
//         value={filters.keywords}
//         onChange={(e) => onFilterChange({ keywords: e.target.value })}
//         placeholder="Search products..."
//         className="w-full p-2 border rounded mb-4"
//       />

//       {/* Price */}
//       <h4 className="font-semibold mb-2">Price</h4>
//       <input
//         type="number"
//         value={filters.priceRange[0]}
//         onChange={(e) => handlePriceChange(Number(e.target.value), filters.priceRange[1])}
//         className="w-full p-1 border rounded mb-2"
//         placeholder="Min"
//       />
//       <input
//         type="number"
//         value={filters.priceRange[1]}
//         onChange={(e) => handlePriceChange(filters.priceRange[0], Number(e.target.value))}
//         className="w-full p-1 border rounded mb-4"
//         placeholder="Max"
//       />

//       {/* Categories */}
//       <h4 className="font-semibold mb-2">Categories</h4>
//       {["Shoes", "Bags", "Clothing"].map((cat) => (
//         <label key={cat} className="block">
//           <input
//             type="checkbox"
//             checked={filters.categories.includes(cat)}
//             onChange={() => handleCategoryChange(cat)}
//           />{" "}
//           {cat}
//         </label>
//       ))}

//       {/* Brands */}
//       <h4 className="font-semibold mt-4 mb-2">Brands</h4>
//       {["Nike", "Puma", "Adidas"].map((brand) => (
//         <label key={brand} className="block">
//           <input
//             type="checkbox"
//             checked={filters.brands.includes(brand)}
//             onChange={() => handleBrandChange(brand)}
//           />{" "}
//           {brand}
//         </label>
//       ))}
//     </div>
//   );
// };

// export default FilterSidebar;
