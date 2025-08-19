import { User, Mail, ArrowUpRight } from 'lucide-react';
import leadScore from '../../assets/92 leads.png';
import behaveScore from '../../assets/55 behaviour.png';
import Dollar from '../../assets/dollar icon.png';

const EinsteinScoring = () => {
  return (
    <div className="w-full bg-white rounded-3xl p-2">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center space-x-3">
          <img src={Dollar} alt="Dollar Icon" className="w-10 h-10" />
          <h2 className="text-l font-semibold text-font">Einstein Scoring</h2>
        </div>
        <button className="w-10 h-10 flex items-center justify-center border border-gray-300 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {/* Scoring Cards */}
      <div className="grid grid-cols-2 p-2 gap-4">
        
        {/* Lead Score Card */}
        <div className="bg-gray-100 rounded-3xl p-6 flex items-center justify-start gap-5">
          {/* Chart */}
          <img src={leadScore} alt="Lead Score Chart" className="w-52 h-52 object-contain" />
          
          {/* Content */}
          <div className="flex flex-col items-start">
            <h3 className="text-base font-medium text-font mb-2">Top Positives</h3>

            <div className="space-y-2 mb-3">
              {/* Product Interest */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200">
                  <User className="w-4 h-4 text-font" />
                </div>
                <div>
                  <span className="text-xs text-gray-500">Product Interest</span>
                  <span className="text-sm font-medium text-font block">Service</span>
                </div>
              </div>

              {/* Engagement Grade */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200">
                  <User className="w-4 h-4 text-font" />
                </div>
                <div>
                  <span className="text-xs text-gray-500">Engagement Grade</span>
                  <span className="text-sm font-medium text-font block">85</span>
                </div>
              </div>

              {/* Lead Source */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200">
                  <Mail className="w-4 h-4 text-font" />
                </div>
                <div>
                  <span className="text-xs text-gray-500">Lead Source</span>
                  <span className="text-sm font-medium text-font block">Cold Call</span>
                </div>
              </div>
            </div>

            <button className="w-[150px] bg-font hover:bg-indigo-800 text-white text-sm font-medium py-2.5 px-4 rounded-full transition-colors">
              Send email
            </button>
          </div>
        </div>

        {/* Behavior Score Card */}
        <div className="bg-gray-100 rounded-3xl p-5 flex items-center justify-start gap-6">
          {/* Chart */}
          <img src={behaveScore} alt="Behavior Score Chart" className="w-56 h-56 object-contain" />
          
          {/* Content */}
          <div className="flex flex-col items-start">
            <h3 className="text-base font-medium text-font mb-2">Top Positives</h3>

            <div className="space-y-2 mb-4">
              {/* Company */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200">
                  <User className="w-4 h-4 text-font" />
                </div>
                <div>
                  <span className="text-xs text-gray-500">Company is</span>
                  <span className="text-sm font-medium text-font block">Valid</span>
                </div>
              </div>

              {/* Engagement Grade */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200">
                  <User className="w-4 h-4 text-font" />
                </div>
                <div>
                  <span className="text-xs text-gray-500">Engagement Grade</span>
                  <span className="text-sm font-medium text-font block">48</span>
                </div>
              </div>

              {/* Lead Source */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200">
                  <Mail className="w-4 h-4 text-font" />
                </div>
                <div>
                  <span className="text-xs text-gray-500">Lead Source</span>
                  <span className="text-sm font-medium text-font block">Specified</span>
                </div>
              </div>
            </div>

            <button className="w-[150px] bg-font hover:bg-indigo-800 text-white text-sm font-medium py-2.5 px-4 rounded-full transition-colors">
              Send email
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EinsteinScoring;
