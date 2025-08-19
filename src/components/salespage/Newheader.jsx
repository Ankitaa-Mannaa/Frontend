import { Search, Plus, HelpCircle, Settings, Bell } from 'lucide-react';
import logoImg from '../../assets/Logo light.png';
import dotIcon from '../../assets/4 dots.png';
import avatar1 from '../../assets/avatar1.jpg';
import active from '../../assets/active miguel.png';

const HeaderNew = () => {
  return (
    <header className="w-full bg-white border-b border-gray-200 px-4 pt-5">
      
      {/* Top Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        
        {/* Left section */}
        <div className="flex items-center">
          <img
            src={logoImg}
            alt="Logo"
            className="w-10 h-10 object-contain"
          />
        </div>

        {/* Center - Search */}
        <div className="order-2 w-auto">
          <div className="relative inline-flex">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full h-10 pl-10 pr-20 border border-gray-300 rounded-full bg-white text-base focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-0.5 order-3">
          {[Plus, HelpCircle, Settings, Bell].map((Icon, i) => (
            <button
              key={i}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-100 transition-colors"
            >
              <Icon className="w-4 h-4 text-font" />
            </button>
          ))}
          <img
            src={avatar1}
            alt="Avatar"
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="flex flex-wrap items-center gap-4">
        <img
          src={dotIcon}
          alt="Dot Icon"
          className="w-10 h-10 object-contain"
        />
        <span className="text-font font-semibold text-lg">
          Sales Engagement
        </span>

        <div className="flex flex-wrap items-center gap-20 ml-20">
          <span className="text-font font-medium text-base">Work Queue</span>
         
          <img src={active} alt="active" className="w-[300px] h-[50px] object-cover"/> 
        </div>
      </div>

    </header>
  );
};

export default HeaderNew;
