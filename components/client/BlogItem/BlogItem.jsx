import { ArrowRight, Clock, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import "./BlogItem.css";

const BlogItem = ({
  id,
  image,
  category,
  title,
  description,
  author = "Admin",
  readTime = "5 min read",
}) => {
  // Strip HTML tags for preview
  const getPlainText = (html) => {
    if (typeof window === "undefined") return html;
    const temp = document.createElement("div");
    temp.innerHTML = html;
    return temp.textContent || temp.innerText || "";
  };

  return (
    <Link href={`/blog/${id}`} className="group block h-full">
      <article className="h-full bg-white rounded-xl overflow-hidden border-2 border-gray-300 hover:border-black transition-all duration-300 hover:shadow-2xl flex flex-col">
        {/* Image Container with Overlay */}
        <div className="relative overflow-hidden aspect-[16/10] bg-gray-100">
          <Image
            src={image}
            alt={title}
            width={500}
            height={312}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />

          {/* Dark Overlay on Hover */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-black text-white shadow-lg">
              {category}
            </span>
          </div>

          {/* Floating Arrow on Hover */}
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <div className="bg-white rounded-full p-3 shadow-xl">
              <ArrowRight className="w-5 h-5 text-black" />
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-5 flex flex-col flex-1">
          {/* Meta Information */}
          <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>{readTime}</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-gray-400"></div>
            <div className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              <span>{author}</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-black mb-2 line-clamp-2 group-hover:underline transition-all duration-300 leading-tight">
            {title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 flex-1 mb-4">
            {getPlainText(description).slice(0, 120)}...
          </p>

          {/* Read More Link */}
          <div className="flex items-center gap-2 text-sm font-semibold text-black group-hover:gap-3 transition-all duration-300">
            <span>Read Full Article</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </div>
        </div>

        {/* Bottom Accent Line */}
        <div className="h-1 bg-black transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
      </article>
    </Link>
  );
};

export default BlogItem;
