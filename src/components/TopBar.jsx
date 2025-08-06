import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FiCalendar } from "react-icons/fi";
import avatar1 from "../assets/avatar1.jpg";
import avatar2 from "../assets/avatar2.jpg";
import avatar3 from "../assets/avatar3.jpg";

const timeSlots = ["2:00 PM", "2:15 PM", "2:30 PM", "2:45 PM", "3:00 PM", "3:15 PM", "3:30 PM"];
const avatars = [avatar1, avatar2, avatar3];

const TopBar = () => {
  return (
    <div className="w-full px-4 sm:px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 bg-white dark:bg-gray-900 rounded-md shadow-sm mb-6">
      
      {/* Left - Schedule Title + Date */}
      <div className="flex items-center gap-4">
        <h1 className="font-semibold text-gray-800 dark:text-white text-lg">Your Schedule</h1>
        <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-md text-sm text-gray-700 dark:text-gray-200">
          <FiCalendar />
          <span>March 28</span>
        </div>
      </div>

      {/* Center - Time Scroll */}
      <div className="flex items-center gap-3 overflow-x-auto flex-1 justify-center">
        <FaChevronLeft className="text-gray-400 cursor-pointer" />
        {timeSlots.map((slot, idx) => (
          <div
            key={idx}
            className="bg-blue-100 dark:bg-blue-800 px-4 py-2 rounded-full text-sm text-blue-600 dark:text-white whitespace-nowrap"
          >
            {slot}
          </div>
        ))}
        <FaChevronRight className="text-gray-400 cursor-pointer" />
      </div>

      {/* Right - Avatar Stack */}
      <div className="flex -space-x-3">
        {avatars.map((avatar, i) => (
          <img
            key={i}
            src={avatar}
            alt={`User ${i + 1}`}
            className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-900"
          />
        ))}

        {/* Optional: Add user avatar */}
        <div className="w-8 h-8 flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-white rounded-full border-2 border-white dark:border-gray-900 text-sm font-bold">
          +
        </div>
      </div>
    </div>
  );
};

export default TopBar;
