"use client";

import axios from "axios";
import Image from "next/image";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import {
  Upload,
  Image as ImageIcon,
  FileText,
  User,
  Tag,
  Loader2,
  CheckCircle,
} from "lucide-react";
import UploadArea from "../../../public/upload_area.png";
import ProfileIcon from "../../../public/profile_icon.png";

const Page = () => {
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(UploadArea);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    title: "",
    description: "",
    category: "Lifestyle",
    author: "",
    image: null,
    authorImage: ProfileIcon,
  });

  // Handle input changes
  const changeHandler = (e) => {
    setData((prevData) => ({ ...prevData, [e.target.name]: e.target.value }));
  };

  // Handle image upload
  const imageChangeHandler = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setData((prevData) => ({ ...prevData, image: file }));
    }
  };

  // Update image preview
  useEffect(() => {
    if (image) {
      const objectUrl = URL.createObjectURL(image);
      setImagePreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [image]);

  // Handle form submission
  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("category", data.category);
      formData.append("author", data.author);
      formData.append("image", image);
      formData.append("authorImage", data.authorImage);

      const res = await axios.post("/api/blog", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (res.data.success) {
        toast.success(res.data.message);

        setData({
          title: "",
          description: "",
          category: "Lifestyle",
          author: "",
          image: null,
          authorImage: ProfileIcon,
        });
        setImage(null);
        setImagePreview(UploadArea);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error("An error occurred during the submission");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-md shadow-sm border-2 border-gray-200 p-8 mb-6">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-black">
                Create New Blog Post
              </h1>
              <p className="text-gray-600 text-sm mt-1">
                Fill in the details below to publish your article
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={submitHandler}
          className="bg-white rounded-md shadow-sm border-2 border-gray-200 p-8"
        >
          {/* Blog Image Upload */}
          <div className="mb-8">
            <label className="flex items-center gap-2 font-bold text-lg text-black mb-3">
              <ImageIcon className="w-5 h-5" />
              Blog Thumbnail
            </label>
            <p className="text-sm text-gray-600 mb-4">
              Upload a high-quality image for your blog post (Recommended:
              1200x675px)
            </p>

            <label htmlFor="thumbnail" className="cursor-pointer block group">
              <input
                type="file"
                id="thumbnail"
                className="hidden"
                onChange={imageChangeHandler}
                accept="image/*"
                required
              />
              <div className="relative border-2 border-dashed border-gray-300 rounded-xl overflow-hidden hover:border-black transition-colors">
                {image ? (
                  <div className="relative aspect-video">
                    <Image
                      src={imagePreview}
                      alt="Blog Thumbnail Preview"
                      width={800}
                      height={450}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="text-white text-center">
                        <Upload className="w-8 h-8 mx-auto mb-2" />
                        <p className="font-semibold">Click to change image</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="aspect-video flex flex-col items-center justify-center bg-gray-50 group-hover:bg-gray-100 transition-colors">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4 group-hover:bg-black group-hover:scale-110 transition-all">
                      <Upload className="w-8 h-8 text-gray-600 group-hover:text-white" />
                    </div>
                    <p className="font-semibold text-gray-700 mb-1">
                      Click to upload thumbnail
                    </p>
                    <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
                  </div>
                )}
              </div>
            </label>
          </div>

          {/* Blog Title */}
          <div className="mb-6">
            <label
              htmlFor="title"
              className="flex items-center gap-2 font-bold text-lg text-black mb-3"
            >
              <FileText className="w-5 h-5" />
              Blog Title
            </label>
            <input
              type="text"
              name="title"
              id="title"
              placeholder="Enter an engaging title for your blog post"
              className="border-2 border-gray-300 w-full px-4 py-3 rounded-xl focus:border-black focus:outline-none transition-colors text-gray-800"
              value={data.title}
              onChange={changeHandler}
              required
            />
          </div>

          {/* Blog Description */}
          <div className="mb-6">
            <label
              htmlFor="description"
              className="flex items-center gap-2 font-bold text-lg text-black mb-3"
            >
              <FileText className="w-5 h-5" />
              Blog Content
            </label>
            <textarea
              name="description"
              id="description"
              placeholder="Write your blog content here... You can use HTML formatting"
              className="border-2 border-gray-300 w-full px-4 py-3 rounded-xl focus:border-black focus:outline-none transition-colors text-gray-800 min-h-[300px] resize-y"
              value={data.description}
              onChange={changeHandler}
              required
            ></textarea>
            <p className="text-sm text-gray-500 mt-2">
              💡 Tip: You can use HTML tags like &lt;b&gt;, &lt;i&gt;, &lt;p&gt;
              for formatting
            </p>
          </div>

          {/* Category and Author Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Blog Category */}
            <div>
              <label
                htmlFor="category"
                className="flex items-center gap-2 font-bold text-lg text-black mb-3"
              >
                <Tag className="w-5 h-5" />
                Category
              </label>
              <select
                name="category"
                id="category"
                className="border-2 border-gray-300 w-full px-4 py-3 rounded-xl focus:border-black focus:outline-none transition-colors text-gray-800 cursor-pointer"
                value={data.category}
                onChange={changeHandler}
                required
              >
                <option value="Lifestyle">Lifestyle</option>
                <option value="Technology">Technology</option>
                <option value="Startup">Startup</option>
              </select>
            </div>

            {/* Blog Author */}
            <div>
              <label
                htmlFor="author"
                className="flex items-center gap-2 font-bold text-lg text-black mb-3"
              >
                <User className="w-5 h-5" />
                Author Name
              </label>
              <input
                type="text"
                name="author"
                id="author"
                placeholder="Enter author name"
                className="border-2 border-gray-300 w-full px-4 py-3 rounded-xl focus:border-black focus:outline-none transition-colors text-gray-800"
                value={data.author}
                onChange={changeHandler}
                required
              />
            </div>
          </div>

          {/* Divider */}
          <div className="border-t-2 border-gray-200 my-8"></div>

          {/* Submit Button */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              <CheckCircle className="w-4 h-4 inline mr-1" />
              All fields are required
            </p>
            <button
              type="submit"
              className={`group relative px-8 py-4 bg-black text-white font-bold rounded-xl transition-all duration-300 flex items-center gap-2 ${
                loading
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:scale-105 hover:shadow-sm"
              }`}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Publish Blog Post
                </>
              )}
            </button>
          </div>
        </form>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white rounded-xl border-2 border-gray-200 p-4 text-center">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center mx-auto mb-2">
              <ImageIcon className="w-5 h-5 text-white" />
            </div>
            <p className="text-sm font-semibold text-black">High Quality</p>
            <p className="text-xs text-gray-600 mt-1">
              Use clear, professional images
            </p>
          </div>
          <div className="bg-white rounded-xl border-2 border-gray-200 p-4 text-center">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center mx-auto mb-2">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <p className="text-sm font-semibold text-black">Engaging Content</p>
            <p className="text-xs text-gray-600 mt-1">
              Write compelling stories
            </p>
          </div>
          <div className="bg-white rounded-xl border-2 border-gray-200 p-4 text-center">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center mx-auto mb-2">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <p className="text-sm font-semibold text-black">SEO Optimized</p>
            <p className="text-xs text-gray-600 mt-1">Use relevant keywords</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
