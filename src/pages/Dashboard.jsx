import { useState, useEffect } from "react";
import { Video, Mail, DollarSign, Search, Settings } from "lucide-react";
import LeadCard from "../components/LeadCard";
import TaskCard from "../components/TaskCard";
import TopBar from "../components/TopBar";
import avatar1 from '../assets/avatar1.jpg';
import avatar2 from '../assets/avatar2.jpg';
import avatar3 from '../assets/avatar3.jpg';
import avatar4 from '../assets/avatar4.jpg';
import NewTaskModal from "../components/NewTaskModal";
import SkeletonCard from "../components/SkeletonCard";

// Leads
const leads = [
  { name: "Jan Doe", role: "Marketing Director at Microsoft", avatar: avatar1, tags: ["Hot Prospect"], source: ["LinkedIn", "Facebook"] },
  { name: "Darlene Robertson", role: "Finance Manager at Ford", avatar: avatar2, tags: ["High Interest"], source: ["LinkedIn", "Facebook"] },
  { name: "Janah Jude", role: "Web Developer at Binary By", avatar: avatar3, tags: ["Medium Interest"], source: ["Typeform"] },
  { name: "Wade Warren", role: "Operations Manager at Zenith", avatar: avatar4, tags: ["Low Interest"], source: ["Typeform"] },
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
    icon: <Video className="w-5 h-5" />,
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
    icon: <DollarSign className="w-5 h-5" />,
    amount: "20,000",
    status: "In Progress",
    tag: "Due Today"
  },
  {
    title: "Follow-up Call",
    time: "March 28, 2025 at 4:00 PM",
    avatar: avatar3,
    name: "Sarah Connor",
    role: "Sales Lead at TechCorp",
    icon: <Mail className="w-5 h-5" />,
    amount: null,
    status: "Completed",
    tag: "Completed"
  },
  {
    title: "Send Offer",
    time: "March 28, 2025 at 3:00 PM",
    avatar: avatar4,
    name: "Wade Warren",
    role: "Operations Manager at Zenith",
    icon: <DollarSign className="w-5 h-5" />,
    amount: "55,000",
    status: "in Progress",
    tag: "Due Today"
  },
];

const Dashboard = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [taskFilter, setTaskFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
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
        <TopBar />

        {/* Leads Section */}
      <section className="mb-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 gap-4">
          {/* Title + Count */}
          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">New Leads</h2>
            <span className="text-xl text-gray-600 dark:text-gray-300 border-b-2 border-black dark:border-white pb-1">
              {filteredLeads.length} Leads
            </span>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 items-center">
            {/* Icon Buttons */}
            <div className="flex gap-2">
              <button className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-white hover:bg-blue-600 hover:text-white transition-all">
                <Search size={16} />
              </button>
              <button className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-white hover:bg-blue-600 hover:text-white transition-all">
                <Settings size={16} />
              </button>
            </div>

            {/* Interest Filter Pills */}
            <div className="flex gap-2">
              {interestFilters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-1 rounded-full text-sm font-medium border transition-colors ${
                    activeFilter === filter
                      ? "bg-primary text-white border-primary"
                      : "bg-white dark:bg-dark text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Lead Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {loading
            ? Array(4).fill().map((_, i) => <SkeletonCard key={i} />)
            : filteredLeads.map((lead, i) => <LeadCard key={i} {...lead} />)}
        </div>
      </section>

        {/* Task Section */}
        <section>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 gap-4">
            {/* Title + Count */}
            <div className="flex items-center gap-4">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Your Daily Tasks</h2>
              <span className="text-xl text-gray-600 dark:text-gray-300 border-b-2 border-black dark:border-white pb-1">
                {filteredTasks.length} Tasks
              </span>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 items-center">
              {/* Icon Filters */}
              <div className="flex gap-2">
                <button className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-white hover:bg-blue-600 hover:text-white transition-all">
                  <Search size={16} />
                </button>
                <button className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-white hover:bg-blue-600 hover:text-white transition-all">
                  <Settings size={16} />
                </button>
              </div>

              {/* Task Filter Pills */}
              <div className="flex gap-2">
                {["All", "Hot", "Due Today", "Overdue", "Completed"].map((label) => (
                  <button
                    key={label}
                    onClick={() => setTaskFilter(label)}
                    className={`px-4 py-1 rounded-full text-sm font-medium border transition-colors ${
                      taskFilter === label
                        ? "bg-primary text-white border-primary"
                        : "bg-white dark:bg-dark text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600"
                    }`}
                  >
                    {label === "Hot" ? "🔥 Hot" : label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Task Cards */}
            <div className="py-6 min-h-screen bg-light dark:bg-dark">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredTasks.map((task, i) => (
                <TaskCard key={i} {...task} />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Floating Button */}
      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-6 right-6 bg-sky-500 hover:bg-sky-600 
                  text-white text-3xl w-14 h-14 flex items-center justify-center 
                  rounded-full shadow-2xl transition-all duration-300 ease-in-out z-50"
      >
        +
      </button>

      {/* Modal */}
      <NewTaskModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  );
};

export default Dashboard;
