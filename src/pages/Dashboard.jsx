import { useState, useEffect } from "react";
import { Search, Settings, SlidersVertical } from "lucide-react";
import LeadCard from "../components/LeadCard";
import TaskCard from "../components/TaskCard";
import avatar1 from '../assets/avatar1.jpg';
import avatar2 from '../assets/avatar2.jpg';
import avatar3 from '../assets/avatar3.jpg';
import avatar4 from '../assets/avatar4.jpg';
import googleMeetIcon from '../assets/meet icon.png'; 
import moneyicon from '../assets/money icon.png';
import SkeletonCard from "../components/SkeletonCard";

// Leads
const leads = [
  { name: "Jan Doe", role: "Marketing Director at Microsoft", avatar: avatar1, tags: ["🔥 Hot Client"], source: ["LinkedIn", "Facebook"] },
  { name: "Darlene Robertson", role: "Finance Manager at Ford", avatar: avatar2, tags: ["High Interest"], source: ["LinkedIn", "Facebook"] },
  { name: "Janah Jude", role: "Web Developer at Binary By", avatar: avatar3, tags: ["Medium Interest"], source: ["Typeform"] },
  { name: "Wade Warren", role: "Operations Manager at Zenith", avatar: avatar4, tags: ["Low Interest"], source: ["Typeform"] },
  { name: "Jan Doe", role: "Marketing Director at Microsoft", avatar: avatar1, tags: ["🔥 Hot Client"], source: ["LinkedIn", "Facebook"] },
];

const interestFilters = ["All", "🔥 Hot Client", "High Interest", "Medium Interest", "Low Interest"];

// Tasks
const tasks = [
  {
    title: "Google Meet Call",
    time: "March 28, 2025 at 2:30 PM",
    avatar: avatar1,
    name: "Peter Thomas",
    role: "CEO at Modera Ink",
    icon: <img src={googleMeetIcon} alt="Google Meet" className="w-15 h-15" />,
    amount: null,
    status: "Call Scheduled",
    tag: "Hot"
  },
  {
    title: "Send Proposal",
    time: "March 28, 2025 at 3:00 PM",
    avatar: avatar2,
    name: "John Wilson",
    role: "Brand Manager at Summit",
    icon: <img src={moneyicon} alt="Money Icon" className="w-15 h-15" />,
    amount: "20,000",
    status: "Call Scheduled",
    tag: "Due Today"
  },
  {
    title: "Google Meet Call",
    time: "March 28, 2025 at 4:00 PM",
    avatar: avatar3,
    name: "Sarah Connor",
    role: "Sales Lead at TechCorp",
    icon: <img src={googleMeetIcon} alt="Google Meet" className="w-15 h-15" />,
    amount: null,
    status: "Call Scheduled",
    tag: "Completed"
  },
  {
    title: "Send Proposal",
    time: "March 28, 2025 at 3:00 PM",
    avatar: avatar4,
    name: "Wade Warren",
    role: "Operations Manager at Zenith",
    icon: <img src={moneyicon} alt="Money Icon" className="w-15 h-15" />,
    amount: "55,000",
    status: "Call Scheduled",
    tag: "Due Today"
  },
  {
    title: "Send Proposal",
    time: "March 28, 2025 at 3:00 PM",
    avatar: avatar4,
    name: "Wade Warren",
    role: "Operations Manager at Zenith",
    icon: <img src={moneyicon} alt="Money Icon" className="w-15 h-15" />,
    amount: "55,000",
    status: "Call Scheduled",
    tag: "Due Today"
  },
  {
    title: "Send Proposal",
    time: "March 28, 2025 at 3:00 PM",
    avatar: avatar4,
    name: "Wade Warren",
    role: "Operations Manager at Zenith",
    icon: <img src={moneyicon} alt="Money Icon" className="w-15 h-15" />,
    amount: "55,000",
    status: "Call Scheduled",
    tag: "Due Today"
  },
  {
    title: "Send Proposal",
    time: "March 28, 2025 at 3:00 PM",
    avatar: avatar4,
    name: "Wade Warren",
    role: "Operations Manager at Zenith",
    icon: <img src={moneyicon} alt="Money Icon" className="w-15 h-15" />,
    amount: "55,000",
    status: "Call Scheduled",
    tag: "Due Today"
  },
];

const Dashboard = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [taskFilter, setTaskFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const filteredLeads = activeFilter === "All"
    ? leads
    : leads.filter((lead) => lead.tags.includes(activeFilter));

  const filteredTasks = taskFilter === "All"
    ? tasks
    : tasks.filter((task) => task.tag === taskFilter);

  return (
    <>
        <div className="py-6 px-2 sm:px-6 lg:px-8 space-y-10"
          style={{ position: "relative", top: "-20px", left: "0px" }}>

        {/* Leads Section */}
      <section className="mx-auto space-y-2 mb-2">
        <div className="flex items-center flex-wrap gap-6 w-full">
          {/* Title + Count */}
          <div className="flex items-center gap-10 mb-4">
            <h2 className="text-3xl font-Wix Madefor Text text-font dark:text-white">New Leads</h2>
            <span className="text-2xl text-font dark:text-gray-300 underline underline-offset-4">
    {filteredLeads.length} <span className="text-sm">Leads</span>
  </span>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 items-center">
            {/* Icon Buttons */}
            <div className="flex items-center gap-2 ml-6 mb-4">
                <button className="w-12 h-12 rounded-full flex items-center justify-center border border-gray-400 dark:border-white/30 bg-transparent text-font dark:text-gray-400">
                  <Search className="w-5 h-5" />
                </button>
                <button className="w-12 h-12 rounded-full flex items-center justify-center border border-gray-400 dark:border-white/30 bg-transparent text-font dark:text-gray-400">
                  <SlidersVertical className="w-5 h-5"/>
                </button>
              </div>

            {/* Interest Filter Pills */}
            <div className="flex items-center gap-2 mb-4">
              {interestFilters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-5 py-3 rounded-full text-sm font-medium border transition-colors ${
                    activeFilter === filter
                      ? "bg-white text-font dark:text-gray-700"
                      : "bg-transparent text-font dark:text-gray-400 border-gray-400 dark:border-gray-600 hover:bg-white"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Lead Cards */} 
<div className="w-full overflow-x-auto overflow-y-hidden">
  <div className="flex gap-4 min-w-max">
    {loading
      ? Array(4).fill().map((_, i) => <SkeletonCard key={i} />)
      : filteredLeads.map((lead, i) => (
          <div key={i} className="flex-shrink-0">
            <LeadCard {...lead} />
          </div>
        ))}
  </div>
</div>

      </section>

              {/* Task Section */}
<section className="mx-auto space-y-4">
  {/* Title + Filter Pills */}
<div className="flex items-center flex-wrap gap-3 w-full">
  {/* Title and Count */}
  <div className="flex items-center gap-10 mb-4">
  <h2 className="text-3xl font-Wix Madefor Text text-font dark:text-white">
    Your Daily Tasks
  </h2>
  <span className="text-2xl text-font dark:text-gray-300 underline underline-offset-4">
    {filteredTasks.length} <span className="text-sm">Tasks</span>
  </span>
</div>

    {/* Icons */}
    <div className="flex items-center gap-2 ml-6 mb-4">
                <button className="w-12 h-12 rounded-full flex items-center justify-center border border-gray-400 dark:border-white/30 bg-transparent text-font dark:text-gray-400">
                  <Search className="w-5 h-5" />
                </button>
                <button className="w-12 h-12 rounded-full flex items-center justify-center border border-gray-400 dark:border-white/30 bg-transparent text-font dark:text-gray-400">
                  <SlidersVertical className="w-5 h-5"/>
                </button>
              </div>
  

  {/* Filter Pills */}
  <div className="flex items-center gap-2 mb-4">
    {["All", "🔥 Hot", "Due Today", "Overdue", "Completed"].map((label, i) => (
      <button
        key={i}
        onClick={() => setTaskFilter(label.replace("🔥 ", ""))}
        className={`px-5 py-3 rounded-full text-sm font-medium border transition-colors ${
          taskFilter === label.replace("🔥 ", "")
            ? "bg-white text-font dark:text-gray-700"
            : "bg-transparent text-font dark:text-gray-400 border-gray-400 dark:border-gray-600 hover:bg-white"
        }`}
      >
        {label}
      </button>
    ))}
  </div>
</div>

{/* Task Cards */}
<div className="w-full overflow-x-auto overflow-y-hidden">
  <div className="flex gap-4 min-w-max h-[320px]">
    {filteredTasks.map((task, i) => (
      <div
        key={i}
        className="flex-shrink-0 w-[360px] h-[295px]"
      >
        <TaskCard {...task} first={i === 0} />
      </div>
    ))}
  </div>
</div>


          </section>
              </div>

    </>
  );
};

export default Dashboard;