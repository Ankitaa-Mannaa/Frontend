import { useState } from 'react';
import { Search, Mail, ChevronDown, ArrowUpRight } from 'lucide-react';
import avatar1 from '../../assets/avatar1.jpg';
import avatar2 from '../../assets/avatar2.jpg';
import avatar3 from '../../assets/avatar3.jpg';
import avatar4 from '../../assets/avatar4.jpg';

const SidebarNew = () => {
  const [activeTab, setActiveTab] = useState('cadences');
  const [activeContact, setActiveContact] = useState(null);

  const contacts = [
    { id: 1, name: 'Miguel Braswell', title: 'Administrative Assistant', avatar: avatar1, statusCount: 69 },
    { id: 2, name: 'Andrea Wilcott', title: 'Chief Information Officer', avatar: avatar2, statusCount: 55 },
    { id: 3, name: 'Adrian Newsom', title: 'Head of Partnerships', avatar: avatar3, statusCount: 44 },
    { id: 4, name: 'Alisha Claude', title: 'VP of Marketing', avatar: avatar4, statusCount: 41 },
    { id: 5, name: 'Aaron McCleery', title: 'SVP Marketing', avatar: avatar1, statusCount: 40 }
  ];

  const getStatusColor = (count) => {
    if (count >= 55) return 'bg-orange-500';
    if (count >= 45) return 'bg-red-500';
    return 'bg-red-600';
  };

  return (
    <div className="h-full w-auto bg-transparent flex flex-col pl-3 pt-8">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-3 gap-5">
        <h2 className="text-base lg:text-lg text-font font-semibold">Work Queue</h2>
        <div className="flex items-center space-x-1 text-font">
          <div className="flex items-center justify-center w-10 h-10 border border-gray-400 rounded-full cursor-pointer">
            <Search className="w-4 h-4" />
          </div>
          <div className="flex items-center justify-center w-10 h-10 border border-gray-400 rounded-full cursor-pointer">
            <Mail className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Pills */}
      <div className="flex flex-wrap gap-1 mb-1">
        {['cadences', 'feed', 'list'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 text-xs font-medium rounded-full border transition
              ${activeTab === tab ? 'bg-font text-white border-font' : 'text-font border-gray-400 hover:bg-gray-50 bg-transparent'}`}
          >
            {tab === 'cadences' && 'Cadences'}
            {tab === 'feed' && 'My Feed'}
            {tab === 'list' && 'My List'}
          </button>
        ))}
      </div>

      {/* Event Cadence */}
      <button className="w-full px-5 py-3 text-xs font-medium rounded-full border border-gray-400 text-font hover:bg-gray-50 flex items-center justify-between">
        Event Cadence (10)
        <ChevronDown className="w-4 h-4 text-font" />
      </button>

      {/* Contact List */}
      <div className="flex-1 overflow-y-auto space-y-1 pt-1">
        {contacts.map((contact, index) => (
          <div
            key={contact.id}
            className={`rounded-2xl flex flex-col p-2 shadow-sm 
              ${index === 0 ? 'bg-blue-900 text-white' : 'bg-white text-gray-900 border border-gray-200'}`}
          >
            {/* Top Row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <img src={contact.avatar} alt={contact.name} className="w-9 h-9 rounded-full object-cover" />
                <div>
                  <h3 className={`text-xs font-medium ${index === 0 ? 'text-white' : 'text-gray-900'}`}>
                    {contact.name}
                  </h3>
                  <p className={`text-[9px] ${index === 0 ? 'text-indigo-100' : 'text-gray-500'}`}>
                    {contact.title}
                  </p>
                </div>
              </div>
              <div className="h-9 w-9 border rounded-full border-gray-300 flex items-center justify-center">
                <Mail className={`w-3 h-3 ${index === 0 ? 'text-white' : 'text-font'}`} />
              </div>
            </div>

            {/* Bottom Row */}
            <div className="flex items-center justify-between mt-9">
              <div className="flex items-center space-x-1">
                <span
                  className={`px-2 py-2 text-[10px] font-semibold rounded-full ${index === 0 ? 'text-white bg-white/15' : ' bg-gray-200 text-gray-900'}`}
                >
                  12 Hours Overdue
                </span>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center 
                ${index === 0 ? "bg-blue-500" : getStatusColor(contact.statusCount)}`}>
                  <span className="text-[10px] lg:text-xs font-medium text-white">
                    {contact.statusCount}
                  </span>
                </div>
              </div>
              <div className="h-9 w-9 border rounded-full border-gray-300 flex items-center justify-center">
                <ArrowUpRight className={`w-4 h-4 ${index === 0 ? 'text-white' : 'text-font'}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SidebarNew;
