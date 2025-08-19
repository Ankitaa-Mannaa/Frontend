import {
  Video,
  Bell,
  ArrowUpRight,
  Mail,
  ChevronDown
} from "lucide-react";

const TaskCard = ({
  title = "Google Meet Call",
  time = "March 28, 2025 at 2:30 PM",
  status = "Call Scheduled",
  avatar = "/vite.svg",
  name = "Peter Thomas",
  role = "CEO at Modera Ink",
  icon = <Video className="w-6 h-6" />,
  amount = null,
  first = false
}) => {
  const cardBg = first
    ? "bg-font dark:bg-white"
    : "bg-white dark:bg-carddark";

  const textColor = first
    ? "text-white dark:text-font"
    : "text-font dark:text-white";

  const subTextColor = first
    ? "text-blue-100 dark:text-gray-500"
    : "text-font dark:text-gray-400";

  return (
    <>
      {/* SVG ClipPath */}
      <svg width="0" height="0">
        <defs>
          <clipPath id="taskCardClip" clipPathUnits="objectBoundingBox">
            <path
              transform="scale(0.00216, 0.00282)"
              d="M 0 44 C 0 19.6995 19.6995 0 44 0 H 277 C 300.126 0 320.864 12 320.864 40.5094 C 320.864 54 331.528 71.7995 355 74 H 418 C 442.301 74 462 93.6995 462 118 V 310 C 462 334.301 442.301 354 418 354 H 44 C 19.6995 354 0 334.301 0 310 V 44 Z"
            />
          </clipPath>
        </defs>
      </svg>

      {/* Task Card Container */}
      <div className="relative h-full w-full">
        {/* Top right Floating Icons */}
        <div className="absolute top-2 right-2 flex gap-1 z-20">
          <button className="w-12 h-12 rounded-full flex items-center justify-center shadow-md border border-black/10 dark:border-white/30 bg-transparent text-gray-700 dark:text-white">
            <Bell className="w-5 h-5" />
          </button>
          <button className="w-12 h-12 rounded-full flex items-center justify-center shadow-md border border-black/10 dark:border-white/30 bg-transparent text-gray-700 dark:text-white">
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>

        {/* Main Clipped Card */}
        <div
          className={`relative w-full h-full p-4 sm:p-6 flex flex-col justify-between 
                overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.35)] 
                transition-transform hover:scale-[1.02] duration-300 ${cardBg} ${textColor}`}
          style={{
            clipPath: "url(#taskCardClip)",
          }}
        >
          {/* User Info */}
          <div className="flex items-center gap-3">
            <img
              src={avatar}
              alt="avatar"
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 ${first ? "border-white dark:border-gray-300" : "border-gray-100 dark:border-gray-800"}`}
            />
            <div>
              <h4 className="font-semibold text-base sm:text-lg">{name}</h4>
              <p className={`text-sm ${subTextColor}`}>{role}</p>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 mt-5">
            <div className="mt-2 flex items-center gap-4 z-10">
              <div
                className={`shrink-0 grid place-items-center w-12 h-12 sm:w-14 sm:h-14 rounded-full border ${first ? "border-white dark:border-gray-400" : "border-black/10 dark:border-white/20"} bg-transparent`}
              >
                {icon}
              </div>

              <div className="min-w-0">
                <h3 className="text-xl sm:text-2xl font-semibold leading-tight">
                  {title}
                </h3>

                {amount ? (
                  <div className="mt-2 flex items-baseline gap-3 text-xs sm:text-sm">
                    <span className={`uppercase tracking-wide ${subTextColor}`}>
                      Amount
                    </span>
                    <span className="font-semibold">${amount}</span>
                  </div>
                ) : (
                  <div
                    className={`mt-2 flex items-center gap-3 text-sm sm:text-base ${first ? "text-blue-100 dark:text-gray-600" : "text-gray-600 dark:text-white/70"}`}
                  >
                    <div className="flex -space-x-2">
                      <img
                        src={avatar}
                        alt="a1"
                        className={`w-6 h-6 rounded-full border ${first ? "border-white dark:border-gray-400" : "border-white/20"}`}
                      />
                      <img
                        src={avatar}
                        alt="a2"
                        className={`w-6 h-6 rounded-full border ${first ? "border-white dark:border-gray-400" : "border-white/20"}`}
                      />
                    </div>
                    <span className="whitespace-nowrap">{time}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="absolute flex items-center justify-between w-full px-4 sm:px-6 z-10 bottom-3 left-0">
            {/* Left side */}
            <div className="flex flex-col gap-1">
              <span className={`text-xs ${subTextColor} leading-none`}>
                Status
              </span>
              <div className="relative">
                <button
                  className={`flex items-center gap-2 border ${first ? "border-white dark:border-gray-400" : "border-black/10 dark:border-white/20"} bg-transparent hover:bg-gray-200 dark:hover:bg-gray-700 pl-10 pr-8 py-2 rounded-full text-sm sm:text-base font-medium ${textColor} transition-colors w-full`}
                >
                  <img
                    src={avatar}
                    alt="status avatar"
                    className={`absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-8 sm:h-8 rounded-full ${first ? "border-white dark:border-gray-400" : ""}`}
                  />
                  <span className="ml-4">{status}</span>
                  <ChevronDown className="w-4 h-4 ml-auto" />
                </button>
              </div>
            </div>

            {/* Right side buttons */}
            <div className="flex gap-1">
              <button
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center 
                ${title === "Send Proposal"
                    ? "bg-purple-600 text-white hover:bg-purple-700"
                    : `border ${first
                        ? "border-white dark:border-gray-400 text-white dark:text-gray-700 hover:bg-white/20 dark:hover:bg-gray-200"
                        : "border-black/10 dark:border-white/30 text-gray-700 dark:text-gray-300 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700"}`
                  } transition-all duration-200`}
              >
                <Mail className="w-5 h-5" />
              </button>
              {title !== "Send Proposal" && (
                <button className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center hover:bg-red-500 text-white bg-red-700">
                  <Video className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TaskCard;
