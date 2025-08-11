import { useState } from "react";
import NewTaskModal from "../components/NewTaskModal";

const Header = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <header className="flex justify-between items-center px-9 py-7 bg-light dark:bg-dark text-black dark:text-white">
      
      {/* Left - Title + Stat */}
      <div className="flex items-center gap-8">
        <h1 className="text-6xl tracking-widest dark:text-white text-blue-900">WORK AREA</h1>


        {/* new task Button */}
        <div>
          <div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-3 bg-white dark:bg-white px-5 py-2 rounded-full shadow-lg hover:bg-gray-100 transition-all duration-300"
        >
          {/* Left circular + icon */}
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-200"
            style={{ position: "relative", left: "-10px", top: "0px" }}>
              <span className="text-gray-500 text-5xl"
              style={{ position: "relative", left: "0px", top: "-5px" }}
              >+</span>
          </div>

          {/* Right text */}
          <span className="text-gray-700 text-l font-medium">New Task</span>
        </button>
      </div>
      </div>

      {/* Modal */}
      <NewTaskModal isOpen={showModal} onClose={() => setShowModal(false)} />
      

        {/* Stat block */}
        <div className="flex items-center gap-20"
          style={{ position: "relative", left: "60px", top: "0px" }}>
        <div className="flex flex items-center gap-2 items-start">
          <span className="text-6xl dark:text-white text-blue-900">34</span>
          <span className="text-2xl text-gray-400"
          style={{ position: "relative", left: "-5px", top: "18px" }}>
          Deals</span>
        </div>
        <div className="flex flex items-center gap-2 items-start">
          <span className="text-6xl dark:text-white text-blue-900">20</span>
          <span className="text-2xl text-gray-400"
          style={{ position: "relative", left: "-5px", top: "18px" }}>
          Won</span>
        </div>
        <div className="flex flex items-center gap-2 items-start">
          <span className="text-6xl dark:text-white text-blue-900">3</span>
          <span className="text-2xl text-gray-400"
          style={{ position: "relative", left: "-5px", top: "18px" }}>
          Lost</span>
        </div>
        </div>
      </div>

    </header>
  );
};

export default Header;
