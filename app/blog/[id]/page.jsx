"use client";

import { assets } from "@/assets/assets";
import Footer from "@/components/client/Footer";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { Clock, Calendar, ArrowLeft, Share2, User } from "lucide-react";
import "../style.css";
import { useParams } from "next/navigation";

const Page = () => {
  const params = useParams();
  const [blogData, setBlogData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axios.get("/api/blog");
        const fetchedData = res.data.blogData.find(
          (blog) => blog._id === params.id
        );
        setBlogData(fetchedData || null);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching blog:", error);
        setLoading(false);
      }
    };

    fetchBlog();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        {/* Navbar Skeleton */}
        <div className="bg-white border-b-2 border-gray-200 py-5 px-6 sm:px-16 md:px-24 flex items-center justify-between">
          <div className="w-40 h-10 bg-gray-200 rounded animate-pulse"></div>
          <div className="w-32 h-10 bg-gray-200 rounded-full animate-pulse"></div>
        </div>

        {/* Content Skeleton */}
        <div className="container mx-auto p-6 md:p-16 flex-grow">
          <div className="max-w-4xl mx-auto">
            <div className="h-12 bg-gray-200 rounded w-3/4 mx-auto mb-6 animate-pulse"></div>
            <div className="h-6 bg-gray-200 rounded w-1/2 mx-auto mb-8 animate-pulse"></div>
            <div className="aspect-video bg-gray-200 rounded-xl mb-8 animate-pulse"></div>
            <div className="space-y-4">
              <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-4/6 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!blogData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-6xl">📄</span>
          </div>
          <h2 className="text-3xl font-bold text-black mb-4">Blog not found</h2>
          <p className="text-gray-600 mb-8">
            The article you're looking for doesn't exist.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full font-semibold hover:scale-105 transition-transform"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white min-h-screen flex flex-col">
        {/* Navbar Section */}
        <nav className="bg-white border-b-2 border-gray-200 py-5 px-6 sm:px-16 md:px-24 flex items-center justify-between sticky top-0 z-50 shadow-sm">
          <Link href="/" className="flex items-center gap-2 group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <Image
              src={assets.logo}
              width={170}
              height={50}
              alt="Navbar logo"
              className="hover:opacity-80 transition-opacity"
            />
          </Link>
          <button className="border-2 border-black px-6 py-2 rounded-full hover:bg-black hover:text-white transition-all duration-300 font-semibold">
            Get Started
          </button>
        </nav>

        {/* Blog Content Section */}
        <article className="container mx-auto p-6 md:p-16 flex-grow">
          <div className="max-w-4xl mx-auto">
            {/* Category Badge */}
            <div className="flex justify-center mb-6">
              <span className="inline-block px-4 py-2 bg-black text-white text-sm font-bold rounded-full">
                {blogData.category || "Article"}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-center text-black mb-8 leading-tight">
              {blogData.title}
            </h1>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center justify-center gap-6 mb-8 text-gray-600">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span className="font-medium text-black">
                  {blogData.author || "Admin"}
                </span>
              </div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>
                  {new Date(blogData.date || Date.now()).toLocaleDateString(
                    "en-US",
                    {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    }
                  )}
                </span>
              </div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>5 min read</span>
              </div>
            </div>

            {/* Featured Image */}
            <div className="relative mb-12 rounded-2xl overflow-hidden border-2 border-gray-200 shadow-2xl group">
              <Image
                src={blogData.image}
                width={1200}
                height={675}
                alt={blogData.title}
                className="w-full object-cover aspect-video group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>

            {/* Blog Content */}
            <div className="prose prose-lg max-w-none mb-12">
              <div
                className="blog-content text-gray-800 text-lg leading-relaxed space-y-6"
                dangerouslySetInnerHTML={{ __html: blogData.description }}
              />
            </div>

            {/* Divider */}
            <div className="border-t-2 border-gray-200 my-12"></div>

            {/* Share Section */}
            <div className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                    <Share2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-black">
                      Share this article
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Help others discover this content
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={`https://facebook.com/sharer/sharer.php?u=${
                      typeof window !== "undefined" ? window.location.href : ""
                    }`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-black hover:bg-black hover:text-white transition-all duration-300 group"
                    aria-label="Share on Facebook"
                  >
                    <FaFacebookF className="w-5 h-5" />
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${
                      typeof window !== "undefined" ? window.location.href : ""
                    }&text=${blogData.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-black hover:bg-black hover:text-white transition-all duration-300 group"
                    aria-label="Share on Twitter"
                  >
                    <FaTwitter className="w-5 h-5" />
                  </a>
                  <a
                    href={`https://linkedin.com/sharing/share-offsite/?url=${
                      typeof window !== "undefined" ? window.location.href : ""
                    }`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-black hover:bg-black hover:text-white transition-all duration-300 group"
                    aria-label="Share on LinkedIn"
                  >
                    <FaLinkedinIn className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Back to Blog Button */}
            <div className="mt-12 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white rounded-full font-bold hover:scale-105 transition-transform duration-300 shadow-lg"
              >
                <ArrowLeft className="w-5 h-5" />
                Back to All Articles
              </Link>
            </div>
          </div>
        </article>

        {/* Footer Section */}
        <Footer />
      </div>
    </>
  );
};

export default Page;
