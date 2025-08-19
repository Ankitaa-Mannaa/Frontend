import { FiCalendar } from "react-icons/fi";
import avatar1 from "../assets/avatar1.jpg";
import avatar2 from "../assets/avatar2.jpg";
import avatar3 from "../assets/avatar3.jpg";
import { Bell, ArrowUpRight } from "lucide-react";
import googleMeetIcon from "../assets/meet icon.png";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useTheme } from "../context/ThemeContext"; 

const TopBar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex items-center gap-4">
      {/* White TopBar */}
      <div className="w-[1450px] bg-font dark:bg-white px-6 rounded-full flex items-center justify-between shadow-lg">
        {/* Left - Schedule + Date */}
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-semibold text-white dark:text-font">Your Schedule</h2>
          <div className="flex items-center gap-2 px-5 py-1 rounded-full text-gray-800 border border-gray-400">
            <div
              className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center"
              style={{ position: "relative", top: "0px", left: "-15px" }}
            >
              <FiCalendar className="text-white" size={22} />
            </div>
            <span className="text-xl text-white dark:text-blue-900 font-medium">March 28</span>
          </div>
        </div>

        {/* Center - ONE big blue pill with inner segments */}
        <div className="flex items-center justify-center">
          <div className="relative w-50 h-[89px] rounded-full pl-4 pr-3 flex items-center gap-4 bg-[#5CB1E2]">
            {/* Left avatars */}
            <div className="flex -space-x-2">
              {[avatar1, avatar2].map((a, i) => (
                <img
                  key={i}
                  src={a}
                  alt=""
                  className="w-12 h-12 rounded-full border-2 border-white/70"
                />
              ))}
            </div>

            {/* 36mm label */}
            <span className="text-white text-l">36 mm</span>

            {/* tiny arrow circle */}
           <div className="w-12 h-12 rounded-full border border-gray-200 bg-transparent text-white dark:text-gray-200 grid place-items-center">
              <ArrowUpRight className="text-xl"/>
            </div>

            {/* divider */}
            <span className="w-px h-7 bg-white/40 mx-1.5" />

            {/* Highlighted time group */}
            <div className="flex items-center gap-3">
              <span className="text-l text-white drop-shadow-sm">2:15 PM</span>
              <div className="h-14 w-40 rounded-full bg-white px-2 flex items-center shadow-md">
                <div
                  className="flex -space-x-2"
                  style={{ position: "relative", left: "-4px", top: "0px" }}
                >
                  {[avatar2, avatar3].map((a, i) => (
                    <img
                      key={i}
                      src={a}
                      alt=""
                      className="w-12 h-12 rounded-full border-2 border-white"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* divider */}
            <span className="w-px h-7 bg-white/40" />

            {/* Blue chip */}
            <div className="w-[200px] h-18 rounded-full bg-white/15 text-white px-10 py-1 flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-full bg-transparent flex items-center justify-center"
                style={{ position: "relative", top: "0px", right: "-105px" }}
              >
                <img src={googleMeetIcon} alt="Google Meet" className="w-15 h-15" />
              </div>
            </div>

            {/* divider */}
            <span className="w-px h-7 bg-white/40" />

            <div className="h-18 rounded-full bg-white/15 text-white px-5 flex items-center gap-3">
              <span className="text-sm font-medium">2:15 PM</span>
              <div className="flex -space-x-2">
                {[avatar1, avatar3].map((a, i) => (
                  <img
                    key={i}
                    src={a}
                    alt=""
                    className="w-12 h-12 rounded-full border-2 border-white/70"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right - dark circle button */}
        <button className="w-14 h-14 rounded-full border border-gray-200 bg-transparent text-white dark:text-font grid place-items-center">
          <ArrowUpRight/>
        </button>
      </div>

      {/* Outside right icons */}
      <div className="flex items-center gap-4"
        style={{ position: "relative", left: "50px" }}>
        <button
          onClick={toggleTheme}
          className="w-14 h-14 flex items-center justify-center rounded-full bg-white dark:bg-gray-700 text-font dark:text-white"
        >
          {theme === "light" ? (
            <MoonIcon className="h-7 w-7" />
          ) : (
            <SunIcon className="h-7 w-7" />
          )}
        </button>

        <button className="w-14 h-14 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center text-font dark:text-white hover:bg-white/30">
          <Bell className="w-7 h-7" />
        </button>

        <img
          src={avatar3}
          alt="avatar3"
          className="w-14 h-14 rounded-full object-cover"
        />
      </div>
    </div>
  );
};

export default TopBar;
