import { useState, useEffect } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import { useTheme } from "../context/ThemeContext";

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme } = useTheme();

  const handleHover = () => setSidebarOpen(true);
  const handleLeave = () => setSidebarOpen(false);

  // Fix theme toggle to work reliably
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div className="flex h-screen overflow-hidden bg-light dark:bg-dark transition-all">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onHover={handleHover}
        onLeave={handleLeave}
      />

      {/* Main content area */}
      <main
        className={`transition-all duration-300 ease-in-out flex flex-col ${
          sidebarOpen ? "ml-72" : "ml-20"
        } w-full`}
      >
        {/* Fixed top section */}
        <div className="px-16 pt-12">
          <TopBar />
        </div>

        <div className="px-6 mt-8 mb-2">
          <Header />
        </div>

        {/* Scrollable content area */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-10">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
