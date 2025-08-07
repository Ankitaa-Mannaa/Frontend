import React from "react";
import {
  Video,
  Bell,
  ExternalLink,
  Mail,
  ChevronDown
} from "lucide-react";

const TaskCard = ({
  title = "Google Meet Call",
  time = "March 28, 2025 at 2:30 PM",
  status = "Call Scheduled",
  avatar = "/vite.svg",
  name = "Peter Thomas",
  role = "CEO at Modera Inc",
  icon = <Video className="w-6 h-6" />,
  amount = null
}) => {
  return (
    <div className="relative w-full max-w-md mx-auto min-h-[290px]">
      {/* Main card with cutout */}
      <div 
        className="relative bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-2xl w-full h-[290px] flex flex-col justify-between transition-transform hover:scale-[1.05] duration-200 overflow-hidden"
        style={{
          clipPath: 'polygon(0% 0%, 72% 0%, 72% 25%, 100% 25%, 100% 100%, 0% 100%)'
        }}
      >
        {/* User Info */}
        <div className="flex items-center gap-3 z-10">
          <img
            src={avatar}
            alt="avatar"
            className="w-14 h-14 rounded-full object-cover border-2 border-gray-100 dark:border-gray-800"
          />
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white text-base">{name}</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">{role}</p>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 mt-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="text-green-600 bg-green-100 dark:bg-green-800 p-3 rounded-full">
              {icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-1">
            <span>{time}</span>
          </div>

          {amount && (
            <p className="text-sm mt-1 text-gray-700 dark:text-gray-300">
              <span className="inline-flex items-center gap-1 font-medium">
                Amount: <span className="text-black dark:text-white">${amount}</span>
              </span>
            </p>
          )}
        </div>

        {/* Footer section */}
        <div className="flex items-center justify-between mt-auto z-10">
          {/* Status button */}
          <button className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 px-4 py-2 rounded-full text-sm font-medium text-gray-700 dark:text-white transition-colors">
            <span>{status}</span>
            <ChevronDown className="w-4 h-4" />
          </button>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button className="w-11 h-11 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 hover:bg-purple-600 text-gray-600 dark:text-white hover:text-white transition-colors">
              <Mail className="w-5 h-5" />
            </button>
            <button className="w-11 h-11 rounded-full flex items-center justify-center bg-red-500 hover:bg-red-600 text-white transition-colors">
              <Video className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Top-right action icons positioned outside the clipped area */}
      <div className="absolute top-3 right-3 z-30 flex gap-2">
        <button className="w-11 h-11 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 dark:text-white hover:text-white hover:bg-sky-500 transition-colors">
          <Bell className="w-5 h-5" />
        </button>
        <button className="w-11 h-11 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 dark:text-white hover:text-white hover:bg-sky-500 transition-colors">
          <ExternalLink className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};


export default TaskCard;