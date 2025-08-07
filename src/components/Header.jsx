import { useTheme } from "../context/ThemeContext";
import { MoonIcon, SunIcon } from "@heroicons/react/24/solid";
import { Bell } from "lucide-react";

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-[#0f0e26] to-[#0a0a1a] text-white">
      
      {/* Left - Title + Stat */}
      <div className="flex items-center gap-6">
        <h1 className="text-6xl font-bold tracking-wide">WORK AREA</h1>
      
        {/* Stat block */}
        <div className="flex flex-col items-start">
          <span className="text-4xl font-extrabold text-green-400 leading-none">34</span>
          <span className="text-xs text-white uppercase tracking-wide">Deals</span>
        </div>
        <div className="flex flex-col items-start">
          <span className="text-4xl font-extrabold text-red-400 leading-none">20</span>
          <span className="text-xs text-white uppercase tracking-wide">Won</span>
        </div>
        <div className="flex flex-col items-start">
          <span className="text-4xl font-extrabold text-green-400 leading-none">3</span>
          <span className="text-xs text-white uppercase tracking-wide">Lost</span>
        </div>
      </div>

      {/* Right - Toggle, Bell, Avatar */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleTheme}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
        >
          {theme === "light" ? (
            <MoonIcon className="h-5 w-5 text-white" />
          ) : (
            <SunIcon className="h-5 w-5 text-white" />
          )}
        </button>

        <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20">
          <Bell className="w-5 h-5" />
        </button>

        <img
          src="/vite.svg"
          alt="User"
          className="w-10 h-10 rounded-full object-cover border-2 border-white"
        />
      </div>
    </header>
  );
};

export default Header;
