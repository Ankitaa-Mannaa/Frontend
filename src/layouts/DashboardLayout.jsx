import { useState } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleHover = () => setSidebarOpen(true);
  const handleLeave = () => setSidebarOpen(false);

  return (
    <div className="flex min-h-screen transition-all">
      <Sidebar isOpen={sidebarOpen} onHover={handleHover} onLeave={handleLeave} />
      
      <main
        className={`transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'ml-64' : 'ml-16'} flex-1 bg-light dark:bg-dark`}
      >
        <Header />
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
};

export default DashboardLayout;
