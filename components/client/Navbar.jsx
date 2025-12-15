import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between py-4 border-b border-gray-200 px-4 sm:px-8 md:px-16">
      <Link href={"/"} className="flex items-center gap-2 group cursor-pointer">
        <div className="w-10 h-10 bg-black rounded-md flex items-center justify-center ">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <span className="text-2xl font-bold text-black">BlogHub</span>
      </Link>

      <button className="group relative px-6 py-2.5 rounded-full bg-black text-white font-medium overflow-hidden border-2 border-black">
        <span className="relative z-10 flex items-center gap-2">
          Get Started
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </span>
      </button>
    </nav>
  );
};

export default Navbar;
