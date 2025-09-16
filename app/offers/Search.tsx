import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, X, Star } from "lucide-react";
import { FilterOptions, SortOption } from "@/types/script";
import { categories, difficulties, technologies } from "./ScriptData";

interface SearchAndFilterProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filters: FilterOptions;
  setFilters: (filters: FilterOptions) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  totalResults: number;
}

export const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
  searchTerm,
  setSearchTerm,
  filters,
  setFilters,
  sortBy,
  setSortBy,
  totalResults,
}) => {
  const [showFilters, setShowFilters] = useState(false);

  const sortOptions = [
    { value: "popular", label: "🔥 Most Popular" },
    { value: "newest", label: "✨ Newest First" },
    { value: "price-low", label: "💰 Price: Low to High" },
    { value: "price-high", label: "💸 Price: High to Low" },
    { value: "rating", label: "⭐ Highest Rated" },
    { value: "discount", label: "🏷️ Best Deals" },
  ];

  const clearFilters = () => {
    setFilters({
      category: "All",
      technology: "All",
      priceRange: [0, 10000],
      difficulty: "All",
      rating: 0,
    });
    setSearchTerm("");
  };

  const hasActiveFilters =
    searchTerm !== "" ||
    filters.category !== "All" ||
    filters.technology !== "All" ||
    filters.difficulty !== "All" ||
    filters.rating > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 10000;

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
      {/* Search Bar */}
      <div className="relative mb-6">
        <Search
          className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
          size={20}
        />
        <input
          type="text"
          placeholder="Search premium offers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg"
        />
      </div>

      {/* Filter Toggle & Sort */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-semibold hover:from-purple-600 hover:to-indigo-600 transition-all">
            <Filter size={18} />
            Advanced Filters
            {hasActiveFilters && (
              <span className="bg-yellow-400 text-gray-900 w-6 h-6 rounded-full text-sm flex items-center justify-center font-bold">
                !
              </span>
            )}
          </motion.button>

          {hasActiveFilters && (
            <motion.button
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={clearFilters}
              className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-600 rounded-xl hover:bg-red-200 transition-colors">
              <X size={16} />
              Clear All
            </motion.button>
          )}
        </div>

        <div className="flex items-center gap-4">
          <span className="text-gray-600 font-medium">
            {totalResults} items found
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
            {sortOptions.map((option) => (
              <option
                key={option.value}
                value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-gray-100 pt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category
              </label>
              <select
                value={filters.category}
                onChange={(e) =>
                  setFilters({ ...filters, category: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500">
                {categories.map((category) => (
                  <option
                    key={category}
                    value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Technology Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Technology
              </label>
              <select
                value={filters.technology}
                onChange={(e) =>
                  setFilters({ ...filters, technology: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500">
                {technologies.map((tech) => (
                  <option
                    key={tech}
                    value={tech}>
                    {tech}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Difficulty
              </label>
              <select
                value={filters.difficulty}
                onChange={(e) =>
                  setFilters({ ...filters, difficulty: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500">
                {difficulties.map((diff) => (
                  <option
                    key={diff}
                    value={diff}>
                    {diff}
                  </option>
                ))}
              </select>
            </div>

            {/* Rating Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Minimum Rating
              </label>
              <div className="flex items-center gap-2">
                {[0, 4, 4.5, 4.8].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => setFilters({ ...filters, rating })}
                    className={`flex items-center gap-1 px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      filters.rating === rating
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}>
                    <Star
                      size={14}
                      className="fill-current"
                    />
                    {rating === 0 ? "Any" : rating}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="md:col-span-2 lg:col-span-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Price Range: ৳{filters.priceRange[0]} - ৳{filters.priceRange[1]}
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="0"
                  max="10000"
                  step="500"
                  value={filters.priceRange[0]}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      priceRange: [
                        parseInt(e.target.value),
                        filters.priceRange[1],
                      ],
                    })
                  }
                  className="flex-1 accent-indigo-600"
                />
                <input
                  type="range"
                  min="0"
                  max="10000"
                  step="500"
                  value={filters.priceRange[1]}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      priceRange: [
                        filters.priceRange[0],
                        parseInt(e.target.value),
                      ],
                    })
                  }
                  className="flex-1 accent-indigo-600"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
