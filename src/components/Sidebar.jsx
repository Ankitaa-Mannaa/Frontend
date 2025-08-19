import menuLight from '../assets/Menu light.png';
import menuDark from '../assets/Menu dark.png';
import logoLight from '../assets/Logo light.png';
import logoDark from '../assets/Logo dark.png';
import { ArrowLeftIcon } from 'lucide-react';

const Sidebar = () => {
  return (
    <aside
      className="h-screen w-auto bg-light dark:bg-dark text-gray-800 dark:text-white
        fixed z-20 flex flex-col items-center p-8"
    >
      {/* Top Section (Logo + Arrow) */}
      <div className="flex flex-col items-center pt-10 gap-16">
        {/* Logo */}
        <img src={logoLight} alt="Logo" className="block dark:hidden w-14 h-14" />
        <img src={logoDark} alt="Logo" className="hidden dark:block w-14 h-14" />

        {/* Arrow Button */}
        <div className="w-14 h-14 rounded-full flex items-center justify-center
                        bg-white dark:bg-gray-700">
          <ArrowLeftIcon className="w-5 h-5 text-black dark:text-gray-300" />
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex flex-col items-center flex-grow justify-center">
        <SidebarItem
          lightIcon={menuLight}
          darkIcon={menuDark}
          label="Menu"
        />
      </nav>
    </aside>
  );
};

const SidebarItem = ({ lightIcon, darkIcon, label }) => (
  <div className="flex flex-col items-center gap-2 cursor-pointer transition-all">
    {/* Icon */}
    <div className="w-auto h-full rounded-full flex items-center justify-center">
      <img src={lightIcon} alt={label} className="block dark:hidden w-[60px] h-full" />
      <img src={darkIcon} alt={label} className="hidden dark:block w-auto h-full" />
    </div>
    {/* Label */}
    <span className="text-sm font-medium text-gray-800 dark:text-white">
      {label}
    </span>
  </div>
);

export default Sidebar;
