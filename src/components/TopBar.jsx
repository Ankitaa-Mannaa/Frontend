import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FiCalendar } from "react-icons/fi";
import avatar1 from "../assets/avatar1.jpg";
import avatar2 from "../assets/avatar2.jpg";
import avatar3 from "../assets/avatar3.jpg";

const timeSlots = [
  { time: "2:00 PM", avatars: [avatar1] },
  { time: "2:15 PM", avatars: [avatar1, avatar2] },
  { time: "2:30 PM", avatars: [avatar2] },
  { time: "2:45 PM", avatars: [] },
  { time: "3:00 PM", avatars: [avatar3] },
  { time: "3:15 PM", avatars: [avatar1] },
  { time: "3:30 PM", avatars: [] },
];

const TopBar = () => {
  return (
    <div className="w-full bg-white dark:bg-[#0f0e26] px-6 py-4 rounded-full flex items-center justify-between shadow-lg overflow-x-auto gap-4">
      
      {/* Left - Schedule + Date */}
      <div className="flex items-center gap-3">
        <h2 className="text-2xl font-medium text-gray-900 dark:text-white">
          Your Schedule
        </h2>
        <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-full text-2xl text-gray-800 dark:text-white">
          <FiCalendar className="text-gray-500 dark:text-gray-300" />
          <span>March 28</span>
        </div>
      </div>

      {/* Center - Scrollable Time Slots */}
      <div className="flex-1 flex items-center gap-3 overflow-x-auto scrollbar-hide px-4">
        <button className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center">
          <FaChevronLeft size={12} />
        </button>

        {timeSlots.map(({ time, avatars }, i) => (
          <div
            key={i}
            className="bg-blue-500 text-l text-white px-6 py-2 rounded-full flex items-center gap-3 shadow-md"
          >
            <span>{time}</span>
            <div className="flex -space-x-2">
              {avatars.map((a, j) => (
                <img
                  key={j}
                  src={a}
                  alt="avatar"
                  className="w-6 h-6 rounded-full border-2 border-white"
                />
              ))}
            </div>
          </div>
        ))}

        <button className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center">
          <FaChevronRight size={12} />
        </button>
      </div>

      {/* Right - Final Button */}
      <button className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center">
        <span className="text-xl">↗</span>
      </button>
    </div>
  );
};

export default TopBar;
