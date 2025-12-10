"use client";

import { useEffect, useState } from "react";
import BlogItem from "../BlogItem/BlogItem";
import axios from "axios";
import { Search, Filter, TrendingUp, Sparkles } from "lucide-react";
import "./BlogList.css";

const BlogList = () => {
  const [menu, setMenu] = useState("All");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { name: "All", icon: Sparkles },
    { name: "Technology", icon: TrendingUp },
    { name: "Startup", icon: Filter },
    { name: "Lifestyle", icon: Search },
  ];

  const fetchData = async () => {
    try {
      const res = await axios.get("/api/blog");
      setData(res.data.blogData);
      setLoading(false);
    } catch (err) {
      setError("Failed to load blog posts.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredData = data
    .filter((item) => (menu === "All" ? true : item.category === menu))
    .filter((item) =>
      searchQuery === ""
        ? true
        : item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const getCategoryStats = () => {
    return categories.map((cat) => ({
      name: cat.name,
      count:
        cat.name === "All"
          ? data.length
          : data.filter((item) => item.category === cat.name).length,
    }));
  };

  return (
    <div className="max-w-7xl mx-auto mt-8 px-4 sm:px-6 lg:px-8">
      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-300 focus:border-black focus:outline-none transition-colors bg-white shadow-sm"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Category Pills with Stats */}
      <div className="flex items-center justify-center gap-3 flex-wrap mb-10">
        {categories.map((category) => {
          const Icon = category.icon;
          const stats = getCategoryStats().find(
            (s) => s.name === category.name
          );
          const isActive = menu === category.name;

          return (
            <button
              key={category.name}
              onClick={() => setMenu(category.name)}
              className={`group relative px-6 py-3 rounded-full transition-all duration-300 font-semibold text-sm flex items-center gap-2 ${
                isActive
                  ? "bg-black text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-100 border-2 border-gray-300 hover:border-gray-400"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{category.name}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                  isActive ? "bg-white/20" : "bg-gray-200"
                }`}
              >
                {stats?.count || 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Results Header */}
      {!loading && !error && (
        <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-black">
              {menu === "All" ? "All Articles" : menu}
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              {filteredData.length}{" "}
              {filteredData.length === 1 ? "article" : "articles"} found
            </p>
          </div>
        </div>
      )}

      {/* Loading State with Skeletons */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-200 rounded-xl aspect-[4/3] mb-4 border-2 border-gray-300"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="text-center py-16 border-2 border-gray-300 rounded-2xl bg-gray-50">
          <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-black mb-2">
            Oops! Something went wrong
          </h3>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={fetchData}
            className="px-6 py-3 bg-black text-white rounded-full font-semibold hover:shadow-lg transition-all hover:scale-105"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Blog Posts Grid */}
      {!loading && !error && filteredData.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredData.map((item) => (
            <BlogItem
              key={item._id}
              id={item._id}
              image={item.image}
              title={item.title}
              category={item.category}
              description={item.description}
            />
          ))}
        </div>
      )}

      {/* No Results State */}
      {!loading && !error && filteredData.length === 0 && (
        <div className="text-center py-16 border-2 border-gray-300 rounded-2xl bg-gray-50">
          <div className="w-24 h-24 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="w-12 h-12 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-black mb-2">
            No articles found
          </h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            {searchQuery
              ? `We couldn't find any articles matching "${searchQuery}". Try a different search term.`
              : `No articles available in the ${menu} category yet. Check back soon!`}
          </p>
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery("");
                setMenu("All");
              }}
              className="px-6 py-3 bg-black text-white rounded-full font-semibold hover:shadow-lg transition-all hover:scale-105"
            >
              Clear Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default BlogList;
