"use client";

import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { Mail, Heart, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-black text-white mt-20">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent"></div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-16 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
              BlogHub
              <span className="text-xs bg-white text-black px-2 py-1 rounded-full font-normal">
                {new Date().getFullYear()}
              </span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 max-w-md">
              Discover amazing stories, cutting-edge insights, and creative
              narratives. Join our community of readers and writers today.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Mail className="w-4 h-4" />
              <a
                href="mailto:hello@bloghub.com"
                className="hover:text-white transition-colors"
              >
                ayajuddin2024@gmail.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 relative inline-block">
              Quick Links
              <div className="absolute bottom-0 left-0 w-8 h-0.5 bg-white"></div>
            </h3>
            <nav>
              <ul className="space-y-3">
                <li>
                  <a
                    href="/"
                    className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    → Home
                  </a>
                </li>
                <li>
                  <a
                    href="/about"
                    className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    → About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/blog"
                    className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    → Blog
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    → Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-4 relative inline-block">
              Categories
              <div className="absolute bottom-0 left-0 w-8 h-0.5 bg-white"></div>
            </h3>
            <nav>
              <ul className="space-y-3">
                <li>
                  <a
                    href="/category/technology"
                    className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    → Technology
                  </a>
                </li>
                <li>
                  <a
                    href="/category/startup"
                    className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    → Startup
                  </a>
                </li>
                <li>
                  <a
                    href="/category/lifestyle"
                    className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    → Lifestyle
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright */}
          <div className="text-gray-400 text-sm flex items-center gap-2">
            <span>© {new Date().getFullYear()} BlogHub. Made with</span>
            <Heart className="w-4 h-4 text-white fill-white animate-pulse" />
            <span>All rights reserved.</span>
          </div>

          {/* Social Media Links */}
          <div className="flex items-center gap-4">
            <span className="text-gray-400 text-sm hidden sm:block">
              Follow us:
            </span>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border-2 border-gray-700 flex items-center justify-center hover:border-white hover:bg-white hover:text-black transition-all duration-300 group"
              >
                <FaFacebookF className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-10 h-10 rounded-full border-2 border-gray-700 flex items-center justify-center hover:border-white hover:bg-white hover:text-black transition-all duration-300 group"
              >
                <FaTwitter className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border-2 border-gray-700 flex items-center justify-center hover:border-white hover:bg-white hover:text-black transition-all duration-300 group"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full border-2 border-gray-700 flex items-center justify-center hover:border-white hover:bg-white hover:text-black transition-all duration-300 group"
              >
                <FaGithub className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-4 py-2 border-2 border-gray-700 rounded-full hover:border-white hover:bg-white hover:text-black transition-all duration-300 text-sm font-semibold"
            aria-label="Back to top"
          >
            <span className="hidden sm:inline">Back to Top</span>
            <ArrowUp className="w-4 h-4 group-hover:translate-y-[-2px] transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
