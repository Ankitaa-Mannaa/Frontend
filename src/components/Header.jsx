import { useState } from "react";
import NewTaskModal from "../components/NewTaskModal";
import workspaceLight from '../assets/work light.png';
import workspaceDark from '../assets/work dark.png';
import { Plus } from 'lucide-react'
// Stats Images
import lostLight from '../assets/3 lost light.png';
import wonLight from '../assets/20 won light.png';
import dealsLight from '../assets/34 deal light.png';
import lostDark from '../assets/3 lost dark.png';
import wonDark from '../assets/20 won dark.png';
import dealsDark from '../assets/34 deal dark.png';

const Header = () => {
  const [showModal, setShowModal] = useState(false);

  return (
<header className="flex items-center justify-start gap-8 px-9 py-2 bg-light dark:bg-dark text-black dark:text-white">
  
  {/* Logo */}
  <img src={workspaceDark} alt="Workspace" className="block dark:hidden h-[80px]" />
  <img src={workspaceLight} alt="Workspace" className="hidden dark:block h-[80px]" />

  {/* New Task Button */}
  <button
    onClick={() => setShowModal(true)}
    className="flex items-center gap-3 bg-font dark:bg-white px-2 pr-4 py-2 rounded-full shadow-lg"
  >
    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/20 dark:bg-gray-200">
      <Plus className="text-white dark:text-gray-500 text-3xl"/>
    </div>
    <span className="text-white dark:text-gray-700 text-l font-medium">New Task</span>
  </button>

  {/* Stats */}
  <div className="flex items-center ml-20"
    style={{ position: "relative", left: "500px", top: "0px" }}>
    <div>
      <img src={dealsLight} alt="Deals" className="block dark:hidden h-[70px]" />
      <img src={dealsDark} alt="Deals" className="hidden dark:block h-[70px]" />
    </div>
    <div>
      <img src={wonLight} alt="Won" className="block dark:hidden h-[70px]" />
      <img src={wonDark} alt="Won" className="hidden dark:block h-[70px]" />
    </div>
    <div>
      <img src={lostLight} alt="Lost" className="block dark:hidden h-[70px]" />
      <img src={lostDark} alt="Lost" className="hidden dark:block h-[70px]" />
    </div>
  </div>

  <NewTaskModal isOpen={showModal} onClose={() => setShowModal(false)} />
</header>

  );
};

export default Header;
