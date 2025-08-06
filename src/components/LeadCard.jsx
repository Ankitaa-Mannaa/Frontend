import { FiExternalLink } from "react-icons/fi";

const LeadCard = ({
  name = "Jan Doe",
  role = "Marketing Director at Microsoft",
  avatar = "/vite.svg",
  tags = ["Hot Interest"],
  source = ["LinkedIn", "Facebook"],
}) => {
  return (
    <div className="relative bg-white dark:bg-gray-900 p-6 rounded-[2rem] shadow-xl 
                    text-gray-800 dark:text-white flex flex-col justify-between 
                    transition-transform hover:scale-105 duration-300 group h-60">
      
      {/* Top-right circular link button */}
      <button
        onClick={() => alert("Redirecting to profile...")}
        className="absolute top-4 right-4 w-8 h-8 bg-gray-100 dark:bg-gray-700 
                   text-gray-600 dark:text-white rounded-full flex items-center justify-center 
                   hover:bg-blue-600 hover:text-white transition-all"
      >
        <FiExternalLink size={16} />
      </button>

      {/* Avatar and name */}
      <div className="flex items-center gap-4">
        <img src={avatar} alt="avatar" className="w-12 h-12 rounded-full object-cover" />
        <div>
          <h4 className="font-semibold text-xl">{name}</h4>
          <p className="text-sm text-gray-500 dark:text-gray-400">{role}</p>
        </div>
      </div>

      {/* Tags and source */}
      <div className="mt-6 flex flex-col gap-2">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-gray-500 dark:text-gray-400">Source:</span>
          {source.map((src, i) => (
            <span key={i} className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded-full text-xs">
              {src}
            </span>
          ))}
        </div>

        {/* Interest tag (first only) */}
        {tags.length > 0 && (
          <div className="flex items-center gap-2 text-xs mt-2">
            <span className="font-medium">{tags[0]}</span>
            {/* Interest-level dots */}
            <div className="flex gap-1">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-orange-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadCard;
