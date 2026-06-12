import React from "react";

const SortFilterControls = ({ filters, categories, onfilterChange }) => {
  return (
    <div className="sort-filter-controls">
      <div className="control-group search-input">
        <label htmlFor="searchTerm">Search Product</label>
        <input
          id="searchTerm"
          type="text"
          placeholder="Search products..."
          value={filters.searchTerm}
          onChange={(e) => onfilterChange("searchTerm", e.target.value)}
        />
      </div>

      <div className="control-group">
        <label htmlFor="sortBy">Sort By</label>
        <select
          id="sortBy"
          value={filters.sortBy}
          onChange={(e) => onfilterChange("sortBy", e.target.value)}
        >
          <option value="">Select</option>
          <option value="name">Name (A-Z)</option>
          <option value="price-low">Price (Low → High)</option>
          <option value="price-high">Price (High → Low)</option>
          <option value="rating">Rating</option>
        </select>
      </div>
      <div className="control-group">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={filters.category}
          onChange={(e) => onfilterChange("category", e.target.value)}
        >
          <option value="">All Categories</option>

          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default SortFilterControls;
