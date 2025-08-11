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
    <div className="flex min-h-screen bg-light dark:bg-dark transition-all">
      <Sidebar isOpen={sidebarOpen} onHover={handleHover} onLeave={handleLeave} />

      <main className={`transition-all duration-300 ease-in-out flex-1 ${sidebarOpen ? "ml-72" : "ml-20"}`}>
        <div className="py-12 px-10 sm:px-6 lg:px-8"
        style= {{position:"relative", left:"29px", top:"-1px" }}>
        <TopBar />
          </div>
        <div 
        style= {{position:"relative", left:"35px", top:"-10px" }}> 
        <Header />
        </div>
        <div className="py-6 px-4 sm:px-6 lg:px-8 space-y-10">
          {children}
        </div>
        
      </main>
    </div>
  );
};

export default DashboardLayout;
