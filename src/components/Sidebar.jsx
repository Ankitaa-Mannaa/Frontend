import { Home, BarChart2, Settings } from "lucide-react";

const Sidebar = ({ isOpen, onHover, onLeave }) => {
  return (
    <aside
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-white
        transition-all duration-300 ease-in-out shadow-lg
        ${isOpen ? 'w-72' : 'w-20'} overflow-hidden fixed z-20 flex flex-col justify-center items-center`}
    >
      <nav className="flex flex-col items-center gap-10">
        <SidebarItem icon={<Home className="w-6 h-6" />} label="Dashboard" isOpen={isOpen} />
        <SidebarItem icon={<BarChart2 className="w-6 h-6" />} label="Reports" isOpen={isOpen} />
        <SidebarItem icon={<Settings className="w-6 h-6" />} label="Settings" isOpen={isOpen} />
      </nav>
    </aside>
  );
};

const SidebarItem = ({ icon, label, isOpen }) => (
  <div className="flex items-center justify-center gap-4 group cursor-pointer transition-all">
    <div className="w-14 h-14 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center
                    text-gray-700 dark:text-white group-hover:bg-sky-500 group-hover:text-white transition-colors">
      {icon}
    </div>
    {isOpen && (
      <span className="text-sm font-medium text-gray-800 dark:text-white transition-opacity duration-300">
        {label}
      </span>
    )}
  </div>
);

export default Sidebar;
