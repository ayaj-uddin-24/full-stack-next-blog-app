"use client";

import axios from "axios";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  Trash2,
  Search,
  FileText,
  User,
  Calendar,
  Loader2,
  AlertCircle,
} from "lucide-react";

const Page = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch blog data
  const fetchData = async () => {
    try {
      const res = await axios.get("/api/blog");
      setData(res.data.blogData);
      setFilteredData(res.data.blogData);
      setLoading(false);
    } catch (error) {
      toast.error("Error fetching blogs");
      setLoading(false);
    }
  };

  // Fetch data on mount
  useEffect(() => {
    fetchData();
  }, []);

  // Handle search
  useEffect(() => {
    if (searchQuery === "") {
      setFilteredData(data);
    } else {
      const filtered = data.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredData(filtered);
    }
  }, [searchQuery, data]);

  // Handle delete function
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this blog post?")) {
      setDeleting(id);
      try {
        const res = await axios.delete(`/api/blog`, {
          params: {
            id: id,
          },
        });
        if (res.data.success) {
          toast.success(res.data.message);
          fetchData();
        } else {
          toast.error(res.data.message);
        }
      } catch (error) {
        toast.error("Error deleting the blog");
      } finally {
        setDeleting(null);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-6 sm:p-8 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-black">Blog Posts</h1>
                <p className="text-gray-600 text-sm mt-1">
                  Manage all your published articles
                </p>
              </div>
            </div>
            <div className="bg-black text-white px-4 py-2 rounded-full font-bold text-sm">
              {filteredData.length}{" "}
              {filteredData.length === 1 ? "Post" : "Posts"}
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-4 sm:p-6 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by title, author, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:border-black focus:outline-none transition-colors"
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

        {/* Loading State */}
        {loading ? (
          <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-12">
            <div className="flex flex-col items-center justify-center">
              <Loader2 className="w-12 h-12 text-black animate-spin mb-4" />
              <p className="text-xl font-semibold text-black">
                Loading blogs...
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden lg:block bg-white rounded-2xl shadow-lg border-2 border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100 border-b-2 border-gray-200">
                    <tr>
                      <th className="text-left p-4 font-bold text-black">
                        Thumbnail
                      </th>
                      <th className="text-left p-4 font-bold text-black">
                        Title & Category
                      </th>
                      <th className="text-left p-4 font-bold text-black">
                        Author
                      </th>
                      <th className="text-left p-4 font-bold text-black">
                        Date
                      </th>
                      <th className="text-left p-4 font-bold text-black">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.length > 0 ? (
                      filteredData.map((item, index) => (
                        <tr
                          key={index}
                          className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                        >
                          <td className="p-4">
                            <div className="w-24 h-16 rounded-lg overflow-hidden border-2 border-gray-200">
                              <Image
                                src={item.image}
                                alt={item.title}
                                width={96}
                                height={64}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="max-w-md">
                              <h3 className="font-bold text-black mb-1 line-clamp-2">
                                {item.title}
                              </h3>
                              <span className="inline-block px-2 py-1 bg-black text-white text-xs font-bold rounded-full">
                                {item.category}
                              </span>
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4 text-gray-400" />
                              <span className="font-medium text-gray-700">
                                {item.author}
                              </span>
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2 text-gray-600 text-sm">
                              <Calendar className="w-4 h-4" />
                              {new Date(
                                item.date || Date.now()
                              ).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </div>
                          </td>
                          <td className="p-4">
                            <button
                              onClick={() => handleDelete(item._id)}
                              className={`group flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
                                deleting === item._id
                                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                  : "bg-black text-white hover:bg-gray-800 hover:scale-105"
                              }`}
                              disabled={deleting === item._id}
                            >
                              {deleting === item._id ? (
                                <>
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                  Deleting...
                                </>
                              ) : (
                                <>
                                  <Trash2 className="w-4 h-4" />
                                  Delete
                                </>
                              )}
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="p-12 text-center">
                          <div className="flex flex-col items-center">
                            <AlertCircle className="w-12 h-12 text-gray-400 mb-4" />
                            <p className="text-xl font-semibold text-black mb-2">
                              No blogs found
                            </p>
                            <p className="text-gray-600">
                              {searchQuery
                                ? `No results for "${searchQuery}"`
                                : "Start by creating your first blog post"}
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Card View */}
            <div className="lg:hidden space-y-4">
              {filteredData.length > 0 ? (
                filteredData.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 overflow-hidden"
                  >
                    <div className="flex gap-4 p-4">
                      <div className="w-24 h-24 rounded-lg overflow-hidden border-2 border-gray-200 flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={96}
                          height={96}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="inline-block px-2 py-1 bg-black text-white text-xs font-bold rounded-full mb-2">
                          {item.category}
                        </span>
                        <h3 className="font-bold text-black mb-2 line-clamp-2">
                          {item.title}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                          <User className="w-4 h-4" />
                          <span>{item.author}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {new Date(
                              item.date || Date.now()
                            ).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="border-t-2 border-gray-200 p-4">
                      <button
                        onClick={() => handleDelete(item._id)}
                        className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold transition-all ${
                          deleting === item._id
                            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                            : "bg-black text-white hover:bg-gray-800"
                        }`}
                        disabled={deleting === item._id}
                      >
                        {deleting === item._id ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Deleting...
                          </>
                        ) : (
                          <>
                            <Trash2 className="w-5 h-5" />
                            Delete Post
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-12 text-center">
                  <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-xl font-semibold text-black mb-2">
                    No blogs found
                  </p>
                  <p className="text-gray-600">
                    {searchQuery
                      ? `No results for "${searchQuery}"`
                      : "Start by creating your first blog post"}
                  </p>
                </div>
              )}
            </div>
          </>
        )}

        {/* Stats Footer */}
        {!loading && filteredData.length > 0 && (
          <div className="mt-6 bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Showing{" "}
                <span className="font-bold text-black">
                  {filteredData.length}
                </span>{" "}
                of <span className="font-bold text-black">{data.length}</span>{" "}
                total posts
              </div>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-sm font-semibold text-black hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default Page;
