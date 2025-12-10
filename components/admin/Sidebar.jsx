"use client";

import { assets } from "@/assets/assets";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus, FileText, Menu, X } from "lucide-react";
import { useState } from "react";

const Sidebar = () => {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    {
      href: "/admin/addBlog",
      label: "Add Blog",
      icon: Plus,
    },
    {
      href: "/admin/blogList",
      label: "Blog List",
      icon: FileText,
    },
  ];

  const isActive = (path) => pathname === path;

  return (
    <>
      {/* Mobile Menu Toggle Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center shadow-lg hover:bg-gray-800 transition-colors"
        aria-label="Toggle menu"
      >
        {isMobileOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 h-screen bg-white border-r-2 border-gray-200 z-40
          transition-transform duration-300 ease-in-out
          ${
            isMobileOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
          w-64 lg:w-72 flex flex-col
        `}
      >
        {/* Logo Section */}
        <div className="border-b-2 border-gray-200 p-6">
          <Link
            href="/admin"
            className="block group"
            onClick={() => setIsMobileOpen(false)}
          >
            <Image
              src={assets.logo}
              alt="Admin Logo"
              className="w-full max-w-[180px] mx-auto group-hover:opacity-80 transition-opacity"
            />
          </Link>
        </div>

        {/* Admin Badge */}
        <div className="px-6 py-4">
          <div className="bg-black text-white px-4 py-2 rounded-full text-center font-bold text-sm">
            Admin Panel
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={`
                  group flex items-center gap-4 px-4 py-4 rounded-xl font-semibold
                  transition-all duration-300 relative overflow-hidden
                  ${
                    active
                      ? "bg-black text-white shadow-lg"
                      : "text-gray-700 hover:bg-gray-100"
                  }
                `}
              >
                {/* Active Indicator */}
                {active && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-white" />
                )}

                {/* Icon */}
                <div
                  className={`
                    w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0
                    transition-all duration-300
                    ${
                      active
                        ? "bg-white/20"
                        : "bg-gray-200 group-hover:bg-black group-hover:text-white"
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                </div>

                {/* Label */}
                <span className="text-base">{item.label}</span>

                {/* Arrow Indicator */}
                {active && (
                  <div className="ml-auto">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="border-t-2 border-gray-200 p-6">
          <div className="bg-gray-100 rounded-xl p-4 text-center">
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-3">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <p className="text-sm font-bold text-black mb-1">
              Content Management
            </p>
            <p className="text-xs text-gray-600">
              Manage your blog posts and articles
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
