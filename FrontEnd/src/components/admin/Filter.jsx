import React from "react";

const Filter = ({ filterState, onFilterChange, categories = [] }) => {
  // Handle category change
  const handleCategoryChange = (e) => {
    onFilterChange({ ...filterState, category: e.target.value });
  };

  // Handle price range change
  const handlePriceChange = (minOrMax, value) => {
    const newPriceRange = [...filterState.priceRange];
    newPriceRange[minOrMax] = Number(value);
    onFilterChange({ ...filterState, priceRange: newPriceRange });
  };

  // Handle live filter change using a dropdown
  const handleLiveFilterChange = (e) => {
    onFilterChange({ ...filterState, liveFilter: e.target.value });
  };

  return (
    <div className="p-6 bg-white rounded-lg">
      <h3 className="text-2xl font-bold mb-4">Filters</h3>

      {/* Category Filter */}
      <div className="mb-4">
        <label htmlFor="category" className="block text-sm font-medium text-gray-700">
          Category:
        </label>
        <select
          id="category"
          value={filterState.category}
          onChange={handleCategoryChange}
          className="w-full p-2 border rounded"
        >
          <option value="">All</option>
          {categories.map((category) => (
            <option key={category._id} value={category.title}>
              {category.title}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range Filter */}
      <div className="mb-4">
        <label htmlFor="priceRange" className="block text-sm font-medium text-gray-700">
          Price Range:
        </label>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filterState.priceRange[0]}
            onChange={(e) => handlePriceChange(0, e.target.value)}
            className="w-full p-2 border rounded"
          />
          <input
            type="number"
            placeholder="Max"
            value={filterState.priceRange[1]}
            onChange={(e) => handlePriceChange(1, e.target.value)}
            className="w-full p-2 border rounded"
          />
        </div>
      </div>

      {/* Live Products Filter Dropdown */}
      <div className="mb-4">
        <label htmlFor="liveFilter" className="block text-sm font-medium text-gray-700">
          Live Products Filter:
        </label>
        <select
          id="liveFilter"
          value={filterState.liveFilter}
          onChange={handleLiveFilterChange}
          className="w-full p-2 border rounded"
        >
          <option value="all">All</option>
          <option value="closed-false">Open</option>
          <option value="closed-true">Closed</option>
          <option value="soldout-false">Available</option>
          <option value="soldout-true">Sold Out</option>
          <option value="closed-soldout-true">Closed &amp; Sold Out</option>
          <option value="closed-soldout-false">Open &amp; Available</option>
        </select>
      </div>
    </div>
  );
};

export default Filter;
