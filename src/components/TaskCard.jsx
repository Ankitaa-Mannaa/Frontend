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
  role = "CEO at Modera Ink",
  icon = <Video className="w-6 h-6" />,
  amount = null,
  first = false
}) => {
  // Dynamic classes for first card
  // Dynamic classes for first card
const cardBg = first
  ? "bg-blue-900 dark:bg-white"
  : "bg-white dark:bg-carddark";

// Main text color (dark blue in light theme)
const textColor = first
  ? "text-white dark:text-gray-800"
  : "text-blue-900 dark:text-white";

// Sub text color (slightly lighter blue in light theme)
const subTextColor = first
  ? "text-blue-100 dark:text-gray-500"
  : "text-blue-700 dark:text-gray-400";


  const iconBtnBase = "w-[58px] h-[58px] rounded-full flex items-center justify-center transition-colors shadow-md border";
  const iconBtnFirst = first
    ? "border-white/30 text-white dark:border-gray-300 dark:text-gray-700 hover:bg-white/20 dark:hover:bg-gray-100"
    : "border-black/10 dark:border-white/30 text-gray-600 dark:text-white hover:text-white hover:bg-sky-500 dark:hover:bg-sky-500";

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
      <div className="relative w-[425px] h-[330px]">

        {/* Top right Floating Icons */}
        <div className="absolute top-[5px] right-[9px] flex gap-0.5 z-20">
          <button className={`${iconBtnBase} ${iconBtnFirst}`}>
            <Bell className="w-[25px] h-[25px]" />
          </button>
          <button className={`${iconBtnBase} ${iconBtnFirst}`}>
            <ExternalLink className="w-[25px] h-[25px]" />
          </button>
        </div>

        {/* Main Clipped Card */}
        <div
          className={`absolute inset-0 p-6 flex flex-col justify-between overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-transform hover:scale-105 duration-300 ${cardBg} ${textColor}`}
          style={{
            clipPath: "url(#taskCardClip)",
          }}
        >
          {/* User Info */}
          <div
            className="flex items-center gap-3 z-10"
            style={{ top: "-10px", left: "-10px", position: "relative" }}
          >
            <img
              src={avatar}
              alt="avatar"
              className={`w-16 h-16 rounded-full object-cover border-2 ${first ? "border-white dark:border-gray-300" : "border-gray-100 dark:border-gray-800"}`}
            />
            <div>
              <h4 className="font-semibold text-l">{name}</h4>
              <p className={`text-l ${subTextColor}`}>{role}</p>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 mt-6">
            <div className="mt-2 flex items-center gap-4 z-10">
              {/* thin outlined circle icon */}
              <div className={`shrink-0 grid place-items-center w-[59px] h-[59px] rounded-full border ${first ? "border-white dark:border-gray-400" : "border-black/10 dark:border-white/20"} bg-transparent`}>
                {icon}
              </div>

              {/* text block */}
              <div className="min-w-0">
                <h3 className="text-[30px] leading-none tracking-tight">
                  {title}
                </h3>

                {amount ? (
                  <div className="mt-2 flex items-baseline gap-3 text-[13px]">
                    <span className={`uppercase tracking-[0.08em] ${subTextColor}`}>
                      Amount
                    </span>
                    <span className="font-semibold">
                      ${amount}
                    </span>
                  </div>
                ) : (
                  <div className={`mt-2 flex items-center gap-3 text-[15px] ${first ? "text-blue-100 dark:text-gray-600" : "text-gray-600 dark:text-white/70"}`}>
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
          <div
            className="absolute flex items-center justify-between w-full px-6 z-10"
            style={{ bottom: "10px", left: "0" }}
          >
            {/* Left side: label + pill */}
            <div
              className="flex flex-col gap-1"
              style={{ position: "relative", left: "-8px", top: "-6px" }}
            >
              <span
                className={`text-xs ${subTextColor} leading-none`}
                style={{ position: "relative", left: "6px", top: "-6px" }}
              >
                Status
              </span>
              <div className="relative">
                <button
                  className={`flex items-center gap-2 border ${first ? "border-white dark:border-gray-400" : "border-black/10 dark:border-white/20"} bg-transparent hover:bg-gray-200 dark:hover:bg-gray-700 pl-12 pr-9 py-5 rounded-full text-l font-medium ${textColor} transition-colors`}
                  style={{ width: "260px" }}
                >
                  <img
                    src={avatar}
                    alt="status avatar"
                    className={`absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full ${first ? "border-white dark:border-gray-400" : ""}`}
                  />
                  <span style={{ position: "relative", left: "15px" }}>
                    {status}
                  </span>
                  <ChevronDown
                    className="w-4 h-4"
                    style={{ position: "relative", left: "60px" }}
                  />
                </button>
              </div>
            </div>

            {/* bottom Right side buttons */}
            <div className="flex gap-2">
              <button className={`w-[58px] h-[58px] rounded-full flex items-center justify-center border ${first ? "border-white dark:border-gray-400 text-white dark:text-gray-700 hover:bg-white/20 dark:hover:bg-gray-200" : "border-black/10 dark:border-white/30 text-gray-600 dark:text-gray-300 bg-purple-600 hover:text-white"} transition-all duration-200`}>
                <Mail className="w-[23px] h-[23px]" />
              </button>
              <button className={`w-[58px] h-[58px] rounded-full flex items-center justify-center ${first ? "bg-white text-blue-700 hover:bg-gray-200 dark:bg-gray-200 dark:text-gray-800" : "bg-red-500 text-white hover:bg-red-600"} transition-colors`}>
                <Video className="w-[25px] h-[25px]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TaskCard;
