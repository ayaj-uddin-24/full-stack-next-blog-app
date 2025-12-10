"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import {
  FileText,
  Plus,
  TrendingUp,
  Eye,
  Calendar,
  User,
  ArrowRight,
  Loader2,
} from "lucide-react";

const Page = () => {
  const [stats, setStats] = useState({
    totalBlogs: 0,
    recentBlogs: [],
    categories: {
      Technology: 0,
      Startup: 0,
      Lifestyle: 0,
    },
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await axios.get("/api/blog");
        const blogs = res.data.blogData;

        // Calculate stats
        const categoryCounts = {
          Technology: blogs.filter((b) => b.category === "Technology").length,
          Startup: blogs.filter((b) => b.category === "Startup").length,
          Lifestyle: blogs.filter((b) => b.category === "Lifestyle").length,
        };

        // Get 5 most recent blogs
        const recent = blogs
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 5);

        setStats({
          totalBlogs: blogs.length,
          recentBlogs: recent,
          categories: categoryCounts,
        });
        setLoading(false);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-black animate-spin mx-auto mb-4" />
          <p className="text-xl font-semibold text-black">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black mb-2">Dashboard</h1>
          <p className="text-gray-600">
            Welcome back! Here's your blog overview.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Blogs */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-6 hover:scale-105 transition-transform">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">
              Total Blogs
            </h3>
            <p className="text-3xl font-bold text-black">{stats.totalBlogs}</p>
          </div>

          {/* Technology */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-6 hover:scale-105 transition-transform">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-sm">Tech</span>
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">
              Technology
            </h3>
            <p className="text-3xl font-bold text-black">
              {stats.categories.Technology}
            </p>
          </div>

          {/* Startup */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-6 hover:scale-105 transition-transform">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gray-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-sm">Start</span>
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">Startup</h3>
            <p className="text-3xl font-bold text-black">
              {stats.categories.Startup}
            </p>
          </div>

          {/* Lifestyle */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-6 hover:scale-105 transition-transform">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gray-400 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-sm">Life</span>
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">
              Lifestyle
            </h3>
            <p className="text-3xl font-bold text-black">
              {stats.categories.Lifestyle}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Add New Blog */}
          <Link
            href="/admin/addBlog"
            className="group bg-black text-white rounded-2xl shadow-lg p-8 hover:scale-105 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                <Plus className="w-8 h-8" />
              </div>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Create New Post</h3>
            <p className="text-gray-300">
              Write and publish a new blog article
            </p>
          </Link>

          {/* View All Blogs */}
          <Link
            href="/admin/blogList"
            className="group bg-white border-2 border-black rounded-2xl shadow-lg p-8 hover:scale-105 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-16 h-16 bg-black rounded-xl flex items-center justify-center">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-black">Manage Posts</h3>
            <p className="text-gray-600">
              View, edit, and delete your blog posts
            </p>
          </Link>
        </div>

        {/* Recent Blogs */}
        <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-black">Recent Posts</h2>
            <Link
              href="/admin/blogList"
              className="text-sm font-semibold text-black hover:underline flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {stats.recentBlogs.length > 0 ? (
            <div className="space-y-4">
              {stats.recentBlogs.map((blog, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl border-2 border-gray-200 hover:border-black transition-colors"
                >
                  {/* Blog Image */}
                  <div className="w-20 h-20 rounded-lg overflow-hidden border-2 border-gray-200 flex-shrink-0">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Blog Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="inline-block px-2 py-1 bg-black text-white text-xs font-bold rounded-full">
                        {blog.category}
                      </span>
                    </div>
                    <h3 className="font-bold text-black mb-1 line-clamp-1">
                      {blog.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{blog.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {new Date(blog.date || Date.now()).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* View Link */}
                  <Link
                    href={`/blog/${blog._id}`}
                    target="_blank"
                    className="flex-shrink-0 w-10 h-10 rounded-lg border-2 border-gray-300 flex items-center justify-center hover:border-black hover:bg-black hover:text-white transition-all"
                  >
                    <Eye className="w-5 h-5" />
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">No blog posts yet</p>
              <Link
                href="/admin/addBlog"
                className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full font-semibold hover:scale-105 transition-transform"
              >
                <Plus className="w-5 h-5" />
                Create Your First Post
              </Link>
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>Last updated: {new Date().toLocaleString()}</p>
        </div>
      </div>

      <style jsx>{`
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default Page;
