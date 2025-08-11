import { FiExternalLink } from "react-icons/fi";

const LeadCard = ({
  name = "Jan Doe",
  role = "Marketing Director at Microsoft",
  avatar = "/vite.svg",
  tags = ["Hot Interest"],
  source = ["LinkedIn", "Facebook"],
}) => {
  return (
    <>
      {/* ClipPath */}
      <svg width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id="leadCardClip" clipPathUnits="objectBoundingBox">
            {/* 343 x 283 -> normalized scale */}
            <path
              transform="scale(0.0029154519, 0.0035335689)"
              d="M0 40C0 17.9086 17.9086 0 40 0H234C253.364 0 269.158 15.2888 269.967 34.4538L270 34.5C270 48.4089 279.661 71.0591 303.397 72H307C326.882 72 343 88.1177 343 108V243C343 265.091 325.091 283 303 283H40C17.9086 283 0 265.091 0 243V40Z"
            />
          </clipPath>
        </defs>
      </svg>

      {/* main card */}
      <div className="relative w-[332px] h-[275px] overflow-visible">
        {/* Top-right circular link button - moved outside clipped area */}
        <button
          onClick={() => alert("Redirecting to profile...")}
          className="w-[58px] h-[58px] border border-black/10 dark:border-white/30 bg-transparent rounded-full flex items-center justify-center text-gray-600 dark:text-white hover:text-white hover:bg-sky-500 dark:hover:bg-sky-500 transition-colors shadow-md absolute top-[8px] right-[7px]"
        >
          <FiExternalLink className="w-[25px] h-[25px]" />
        </button>

        {/* Fill the wrapper exactly to keep all cards same height */}
        <div
          className="absolute inset-0 bg-white dark:bg-carddark p-6 rounded-[2rem] shadow-xl
                     text-blue-900 dark:text-white flex flex-col justify-between overflow-hidden
                     transition-transform hover:scale-105 duration-300"
          style={{ clipPath: "url(#leadCardClip)" }}
        >
          {/* Avatar and name */}
          <div className="flex flex-col items-start mt-4">
            <img
              src={avatar}
              alt="avatar"
              className="w-16 h-16 rounded-full object-cover mb-3"
              style={{ top: "-20px", left: "-7px", position: "relative" }}
            />
            <div
              className="min-w-0"
              style={{ top: "-10px", left: "0px", position: "relative" }}
            >
              <h4 className="text-3xl truncate">{name}</h4>
              <p className="text-l text-blue-700 dark:text-gray-400 line-clamp-2">
                {role}
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-auto">
            <div className="flex justify-between items-end">
              {/* Left side - Source */}
              <div style={{ top: "5px", left: "3px", position: "relative" }}>
                <p className="text-blue-700 dark:text-gray-400 text-sm mb-2">
                  Source
                </p>
                <div
                  className="flex gap-1"
                  style={{ top: "-1px", left: "-5px", position: "relative" }}
                >
                  {source.map((src, i) => (
                    <span
                      key={i}
                      className="bg-gray-700 text-white px-4 py-2 rounded-full text-xs"
                    >
                      {src}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right side - Tag and colored dots in pill */}
              {tags.length > 0 && (
                <div className="text-right">
                  <div
                    className="flex items-center gap-2 mb-2 justify-end"
                    style={{
                      top: "10px",
                      left: "-10px",
                      position: "relative",
                    }}
                  >
                    <span className="text-blue-700 dark:text-gray-400 text-sm">
                      {tags[0]}
                    </span>
                  </div>

                  {/* Pill container for the dots */}
                  <div
                    className="inline-flex items-center gap-0.5 px-2 py-2 rounded-full border border-black/10 dark:border-white/20 bg-transparent justify-end"
                    style={{ top: "5px", left: "5px", position: "relative" }}
                  >
                    <span className="w-4 h-4 rounded-full bg-red-300" />
                    <span className="w-4 h-4 rounded-full bg-orange-300" />
                    <span className="w-4 h-4 rounded-full bg-yellow-300" />
                    <span className="w-4 h-4 rounded-full bg-green-300" />
                    <span className="w-4 h-4 rounded-full bg-gray-800" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LeadCard;
