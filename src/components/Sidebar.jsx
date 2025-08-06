import { useState } from "react";
import { FiHome, FiBarChart2, FiSettings } from "react-icons/fi";

const Sidebar = ({ isOpen, onHover, onLeave }) => {
  return (
    <aside
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-white
        transition-all duration-300 ease-in-out shadow-lg
        ${isOpen ? 'w-64' : 'w-16'} overflow-hidden fixed z-20`}
    >
      <div className="p-4 space-y-6">
        <SidebarItem icon={<FiHome size={20} />} label="Dashboard" isOpen={isOpen} />
        <SidebarItem icon={<FiBarChart2 size={20} />} label="Reports" isOpen={isOpen} />
        <SidebarItem icon={<FiSettings size={20} />} label="Settings" isOpen={isOpen} />
      </div>
    </aside>
  );
};

const SidebarItem = ({ icon, label, isOpen }) => (
  <div className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer transition-all">
    <div>{icon}</div>
    {isOpen && <span className="whitespace-nowrap text-sm">{label}</span>}
  </div>
);

export default Sidebar;
