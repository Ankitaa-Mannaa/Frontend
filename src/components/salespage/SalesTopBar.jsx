import progress from '../../assets/progress.png';
import avatar1 from '../../assets/avatar1.jpg';
import { Building2 } from 'lucide-react';

const ProgressBar = () => {
  return (
    <div className="w-full bg-transparent p-5">
      {/* Contact Information Section */}
     <div className="flex items-center gap-[70px] mb-7 pl-2">
  {/* Left: Avatar + Contact */}
  <div className="flex items-center space-x-4">
    <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
      <img src={avatar1} alt="Profile" className="w-full h-full object-cover" />
    </div>
    <div>
      <p className="text-xs text-gray-500 mb-1">Contact</p>
      <p className="text-sm font-semibold text-font">Miguel Braswell</p>
    </div>
  </div>

  {/* Right: Icon + Company */}
  <div className="flex items-center space-x-4">
    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 border border-gray-200">
      <Building2 className="w-4 h-4 text-font" />
    </div>
    <div>
      <p className="text-xs text-gray-500 mb-1">Company</p>
      <p className="text-sm font-semibold text-font">Omincy Canada Ltd</p>
    </div>
  </div>
</div>



      {/* Progress Bar Section */}
      <div className="w-full">
        <img src={progress} 
             alt="Progress Bar" 
             className="w-full h-auto" />
      </div>
    </div>
  );
};

export default ProgressBar;