import { Plus, Edit3 } from 'lucide-react';
import googleAdwordsImg from '../../assets/Google Adwords.png';
import xTwitterImg from '../../assets/X-twitter Social Listening.png';
import Dollar from '../../assets/dollar icon.png';

const CampaignCard = () => {
  return (
    <div className="w-full h-full bg-white p-2 rounded-3xl">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center space-x-3">
          <img src={Dollar} alt="Dollar Icon" className="w-10 h-10" />
          <h2 className="text-l font-semibold text-font">Campaign History</h2>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-100 transition">
            <Plus className="w-4 h-4 text-font" />
          </button>
          <button className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-100 transition">
            <Edit3 className="w-4 h-4 text-font" />
          </button>
        </div>
      </div>

      {/* Cards as images - responsive */}
      <div className="flex flex-col md:flex-row gap-5 mt-4 pr-5">
        <img
          src={googleAdwordsImg}
          alt="Google Adwords"
          className="h-auto w-1/2 rounded-2xl shadow-sm object-cover"
          draggable="false"
        />
        <img
          src={xTwitterImg}
          alt="X-twitter Social Listening"
          className="h-auto w-1/2 rounded-2xl shadow-sm object-cover"
          draggable="false"
        />
      </div>
    </div>
  );
};

export default CampaignCard;
