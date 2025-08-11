import { Home, BarChart2, Settings } from "lucide-react";

const Sidebar = ({ isOpen, onHover, onLeave }) => {
  return (
    <aside
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`h-screen bg-light dark:bg-dark text-gray-800 dark:text-white
        transition-all duration-300 ease-in-out
        ${isOpen ? 'w-72' : 'w-28'} overflow-hidden fixed z-20 flex flex-col justify-center items-center`}
    >
      <nav className="flex flex-col items-center gap-3">
        <SidebarItem icon={<Home className="w-6 h-6" />} label="Dashboard" isOpen={isOpen} />
        <SidebarItem icon={<BarChart2 className="w-6 h-6" />} label="Reports" isOpen={isOpen} />
        <SidebarItem icon={<Settings className="w-6 h-6" />} label="Settings" isOpen={isOpen} />
      </nav>
    </aside>
  );
};

const SidebarItem = ({ icon, label, isOpen }) => (
  <div className="flex items-center justify-center gap-2 group cursor-pointer transition-all">
    <div className="w-16 h-16 rounded-full bg-blue-500 dark:bg-gray-500 flex items-center justify-center
                    text-white dark:text-gray-200 group-hover:bg-purple-500 group-hover:text-white transition-colors"
                    style={{ position: "relative", left: "10px", top: "0px" }}>
      {icon}
    </div>
    {isOpen && (
      <span className="text-l font-medium text-gray-800 dark:text-white transition-opacity duration-300">
        {label}
      </span>
    )}
  </div>
);

export default Sidebar;
