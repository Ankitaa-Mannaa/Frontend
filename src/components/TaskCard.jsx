import {
  FaVideo,
  FaPhoneAlt,
  FaBell,
  FaEnvelope,
  FaLink
} from "react-icons/fa";

const TaskCard = ({
  title = "Google Meet Call",
  time = "March 28, 2025 at 2:30 PM",
  status = "Call Scheduled",
  avatar = "/vite.svg",
  name = "Peter Thomas",
  role = "CEO at Modera Inc",
  icon = <FaVideo />,
  amount = null
}) => {
  return (
    <div className="relative bg-white dark:bg-gray-900 text-gray-800 dark:text-white p-6 rounded-[2rem] shadow-lg h-64 flex flex-col justify-between transition-transform hover:scale-[1.02] duration-200 overflow-hidden">
      
      {/* TOP-RIGHT cut corner with buttons */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-white dark:bg-gray-900 rounded-bl-[2rem] shadow-inner z-10" />

      <div className="absolute top-2 right-2 z-20 flex gap-2">
        <button className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-700 dark:text-white hover:bg-blue-600 hover:text-white transition-all">
          <FaBell size={13} />
        </button>
        <button className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-700 dark:text-white hover:bg-blue-600 hover:text-white transition-all">
          <FaLink size={13} />
        </button>
      </div>

      {/* TOP - USER INFO */}
      <div className="flex items-center gap-4 z-10">
        <img src={avatar} alt="avatar" className="w-10 h-10 rounded-full object-cover" />
        <div>
          <h4 className="font-semibold text-lg text-black dark:text-white">{name}</h4>
          <p className="text-xs text-gray-500 dark:text-gray-400">{role}</p>
        </div>
      </div>

      {/* TASK INFO */}
      <div className="mt-4">
        <div className="flex items-center gap-3 text-lg font-semibold">
          <div className="text-blue-500 bg-blue-100 dark:bg-blue-800 p-2 rounded-full">
            {icon}
          </div>
          {title}
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{time}</p>
        {amount && (
          <p className="text-sm mt-2">
            <span className="text-gray-500 dark:text-gray-400">Amount:</span>{" "}
            <span className="font-medium">${amount}</span>
          </p>
        )}
      </div>

      {/* STATUS + MESSAGE/VIDEO */}
      <div className="flex items-center justify-between mt-4 z-10">
        {/* Status */}
        <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-white px-3 py-2 rounded-full text-sm">
          <span>{status}</span>
          <span className="text-xs">▼</span>
        </div>

        {/* Message + Video Icons */}
        <div className="flex gap-2">
          <button className="w-9 h-9 rounded-full flex items-center justify-center 
                            bg-purple-100 dark:bg-gray-700 
                            text-purple-700 dark:text-white 
                            hover:bg-purple-600 hover:text-white transition-all">
            <FaEnvelope size={14} />
          </button>
          <button className="w-9 h-9 rounded-full flex items-center justify-center 
                            bg-red-100 dark:bg-gray-700 
                            text-red-600 dark:text-red-400 
                            hover:bg-red-500 hover:text-white transition-all">
            <FaVideo size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
