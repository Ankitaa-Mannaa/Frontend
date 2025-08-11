import { useState, useEffect } from "react";
import { Video, Mail, DollarSign, Search, Settings } from "lucide-react";
import LeadCard from "../components/LeadCard";
import TaskCard from "../components/TaskCard";
import avatar1 from '../assets/avatar1.jpg';
import avatar2 from '../assets/avatar2.jpg';
import avatar3 from '../assets/avatar3.jpg';
import avatar4 from '../assets/avatar4.jpg';
import SkeletonCard from "../components/SkeletonCard";

// Leads
const leads = [
  { name: "Jan Doe", role: "Marketing Director at Microsoft", avatar: avatar1, tags: ["Hot Prospect"], source: ["LinkedIn", "Facebook"] },
  { name: "Darlene Robertson", role: "Finance Manager at Ford", avatar: avatar2, tags: ["High Interest"], source: ["LinkedIn", "Facebook"] },
  { name: "Janah Jude", role: "Web Developer at Binary By", avatar: avatar3, tags: ["Medium Interest"], source: ["Typeform"] },
  { name: "Wade Warren", role: "Operations Manager at Zenith", avatar: avatar4, tags: ["Low Interest"], source: ["Typeform"] },
  { name: "Darlene Robertson", role: "Finance Manager at Ford", avatar: avatar2, tags: ["High Interest"], source: ["LinkedIn", "Facebook"] },
];

const interestFilters = ["All", "Hot Interest", "High Interest", "Medium Interest", "Low Interest"];

// Tasks
const tasks = [
  {
    title: "Google Meet Call",
    time: "March 28, 2025 at 2:30 PM",
    avatar: avatar1,
    name: "Peter Thomas",
    role: "CEO at Modera Ink",
    icon: <Video className="w-6 h-6" />,
    amount: null,
    status: "Call Scheduled",
    tag: "Hot"
  },
  {
    title: "Send Offer",
    time: "March 28, 2025 at 3:00 PM",
    avatar: avatar2,
    name: "John Wilson",
    role: "Brand Manager at Summit",
    icon: <DollarSign className="w-6 h-6" />,
    amount: "20,000",
    status: "Call Scheduled",
    tag: "Due Today"
  },
  {
    title: "Follow-up Call",
    time: "March 28, 2025 at 4:00 PM",
    avatar: avatar3,
    name: "Sarah Connor",
    role: "Sales Lead at TechCorp",
    icon: <Mail className="w-6 h-6" />,
    amount: null,
    status: "Call Scheduled",
    tag: "Completed"
  },
  {
    title: "Send Offer",
    time: "March 28, 2025 at 3:00 PM",
    avatar: avatar4,
    name: "Wade Warren",
    role: "Operations Manager at Zenith",
    icon: <DollarSign className="w-6 h-6" />,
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
        <div className="py-6 px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Leads Section */}
      <section className="mx-auto space-y-4 mb-4">
        <div className="flex items-center flex-wrap gap-6 w-full">
          {/* Title + Count */}
          <div className="flex items-center gap-10 mb-4">
            <h2 className="text-4xl font-Wix Madefor Text text-blue-900 dark:text-white">New Leads</h2>
            <span className="text-2xl text-gray-600 dark:text-gray-300 underline pb--8">
              {filteredLeads.length} 
              <span className="text-sm text-gray-600 dark:text-gray-300">
       Leads
    </span>
            </span>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 items-center">
            {/* Icon Buttons */}
            <div className="flex items-center gap-2 ml-6 mb-4">
                <button className="w-[58px] h-[58px] rounded-full flex items-center justify-center border border-black/10 dark:border-white/30 bg-transparent text-gray-700 dark:text-gray-400">
                  <Search className="w-[25px] h-[25px]" />
                </button>
                <button className="w-[58px] h-[58px] rounded-full flex items-center justify-center border border-black/10 dark:border-white/30 bg-transparent text-gray-700 dark:text-gray-400">
                  <Settings className="w-[25px] h-[25px]" />
                </button>
              </div>

            {/* Interest Filter Pills */}
            <div className="flex items-center gap-2 mb-4">
              {interestFilters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-7 py-4 rounded-full text-sm font-medium border transition-colors ${
                    activeFilter === filter
                      ? "bg-primary text-gray-600 dark:text-gray-400 border-gray-600 dark:border-gray-400"
                      : "bg-transparent text-gray-700 dark:text-gray-400 border-gray-400 dark:border-gray-600"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Lead Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-1 overflow-visible">
          {loading
            ? Array(4).fill().map((_, i) => <SkeletonCard key={i} />)
            : filteredLeads.map((lead, i) => (
              <div key={i} className="overflow-visible">
                <LeadCard {...lead} />
              </div>
            ))}
        </div>
      </section>

              {/* Task Section */}
<section className="w-[1725px] h-[460px] mx-auto space-y-4">
  {/* Title + Filter Pills */}
<div className="flex items-center flex-wrap gap-6 w-full">
  {/* Title and Count */}
  <div className="flex items-center gap-10 mb-4">
    <h2 className="text-4xl font-Wix Madefor Text text-blue-900 dark:text-white">Your Daily Tasks</h2>
    <span className="text-2xl text-gray-600 dark:text-gray-300 underline pb--8">
      {filteredTasks.length} 
       <span className="text-sm text-gray-600 dark:text-gray-300">
       Tasks
    </span>
    </span>
  </div>

  {/* Spacer */}
  <div className="flex items-center gap-2 ml-6 mb-4">
    {/* Icons */}
    <button className="w-[58px] h-[58px] rounded-full flex items-center justify-center border border-black/10 dark:border-white/30 bg-transparent text-gray-700 dark:text-gray-400">
      <Search className="w-[25px] h-[25px]" />
    </button>
    <button className="w-[58px] h-[58px] rounded-full flex items-center justify-center border border-black/10 dark:border-white/30 bg-transparent text-gray-700 dark:text-gray-400">
      <Settings className="w-[25px] h-[25px]" />
    </button>
  </div>

  {/* Filter Pills */}
  <div className="flex items-center gap-2 mb-4">
    {["All", "🔥 Hot", "Due Today", "Overdue", "Completed"].map((label, i) => (
      <button
        key={i}
        onClick={() => setTaskFilter(label.replace("🔥 ", ""))}
        className={`px-7 py-4 rounded-full text-sm font-medium border transition-colors ${
          taskFilter === label.replace("🔥 ", "")
            ? "bg-primary text-gray-600 dark:text-gray-400 border-gray-600 dark:border-gray-400"
            : "bg-transparent text-gray-700 dark:text-gray-400 border-gray-400 dark:border-gray-600"
        }`}
      >
        {label}
      </button>
    ))}
  </div>
</div>

  {/* Task Cards Row */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
            {filteredTasks.map((task, i) => (
              <div key={i}>
                <TaskCard {...task} first={i === 0} />
              </div>
            ))}
          </div>
          </section>
              </div>

    </>
  );
};

export default Dashboard;