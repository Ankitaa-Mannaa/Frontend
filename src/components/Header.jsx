import { useTheme } from '../context/ThemeContext';
import { SunIcon, MoonIcon } from "@heroicons/react/24/solid";

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex justify-between items-center py-4 px-6 bg-white dark:bg-gray-900 shadow-md">
      <h1 className="text-xl font-semibold text-gray-800 dark:text-white">Dashboard</h1>
      
      {/* Icon Toggle Button */}
      <button
        onClick={toggleTheme}
        className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-white hover:scale-105 transition"
      >
        {theme === "light" ? (
          <MoonIcon className="h-5 w-5" />
        ) : (
          <SunIcon className="h-5 w-5" />
        )}
      </button>
    </header>
  );
};

export default Header;
