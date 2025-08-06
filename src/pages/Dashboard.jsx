import { useState, useEffect } from "react";
import { FaVideo, FaEnvelope, FaMoneyBillWave } from "react-icons/fa";
import { FiSearch, FiSettings } from "react-icons/fi";
import Counters from "../components/Counters";
import LeadCard from "../components/LeadCard";
import TaskCard from "../components/TaskCard";
import TopBar from "../components/TopBar";
import avatar1 from '../assets/avatar1.jpg';
import avatar2 from '../assets/avatar2.jpg';
import avatar3 from '../assets/avatar3.jpg';
import avatar4 from '../assets/avatar4.jpg';
import NewTaskModal from "../components/NewTaskModal";
import SkeletonCard from "../components/SkeletonCard"; 

const leads = [
  { name: "Jan Doe", role: "Marketing Director at Microsoft", avatar: avatar1, tags: ["Hot Prospect"], source: ["LinkedIn", "Facebook"] },
  { name: "Darlene Robertson", role: "Finance Manager at Ford", avatar: avatar2, tags: ["High Interest"], source: ["LinkedIn", "Facebook"] },
  { name: "Janah Jude", role: "Web Developer at Binary By", avatar: avatar3, tags: ["Medium Interest"], source: ["Typeform"] },
  { name: "Wade Warren", role: "Operations Manager at Zenith", avatar: avatar4, tags: ["Low Interest"], source: ["Typeform"] },
];

const interestFilters = ["All", "Hot Interest", "High Interest", "Medium Interest", "Low Interest"];

const Dashboard = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const filteredLeads = activeFilter === "All"
    ? leads
    : leads.filter((lead) => lead.tags.includes(activeFilter));

  return (
    <>
      <div className="px-6 py-4">
        <TopBar />

        {/* Counters */}
        <section className="mb-8">
          <Counters />
        </section>

        {/* New Leads with Filter */}
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">New Leads</h2>

          {/* Filter Tabs */}
          <div className="flex gap-2 mb-4 flex-wrap">
            {interestFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1 rounded-full text-sm border transition-colors
                  ${activeFilter === filter
                    ? "bg-primary text-white border-primary"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600"}`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {loading
              ? Array(4).fill().map((_, i) => <SkeletonCard key={i} />)
              : filteredLeads.map((lead, i) => <LeadCard key={i} {...lead} />)}
          </div>
        </section>

        {/* Task Cards */}
        <section>
          {/* Task Header with count and filters */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 gap-4">
            {/* Left: Title and task count */}
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white">Your Daily Tasks</h2>
              <span className="text-sm text-gray-600 dark:text-gray-300 border-b-2 border-white pb-1">
                16 Tasks
              </span>
            </div>

            {/* Right: Filters */}
            <div className="flex flex-wrap gap-2 items-center">
              {/* Icon filters */}
              <div className="flex gap-2">
                <button className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-white hover:bg-blue-600 hover:text-white transition-all">
                  <FiSearch size={16} />
                </button>
                <button className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-white hover:bg-blue-600 hover:text-white transition-all">
                  <FiSettings size={16} />
                </button>
              </div>

              {/* Filter pills */}
              <div className="flex gap-2">
                <button className="px-4 py-1 rounded-full text-sm font-medium bg-white dark:bg-white text-black shadow">
                  All
                </button>
                <button className="px-4 py-1 rounded-full text-sm border dark:border-gray-600 text-gray-500 dark:text-gray-300">
                  🔥 Hot
                </button>
                <button className="px-4 py-1 rounded-full text-sm border dark:border-gray-600 text-gray-500 dark:text-gray-300">
                  Due Today
                </button>
                <button className="px-4 py-1 rounded-full text-sm border dark:border-gray-600 text-gray-500 dark:text-gray-300">
                  Overdue
                </button>
                <button className="px-4 py-1 rounded-full text-sm border dark:border-gray-600 text-gray-500 dark:text-gray-300">
                  Completed
                </button>
              </div>
            </div>
          </div>
          <div className="px-6 py-6 min-h-screen bg-light dark:bg-dark">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[13rem]">
            <TaskCard
              title="Google Meet Call"
              time="March 28, 2025 at 2:30 PM"
              avatar={avatar1}
              name="Peter Thomas"
              role="CEO at Modera Ink"
              icon={<FaVideo />}
            />
            <TaskCard
              title="Send Offer"
              time="March 28, 2025 at 3:00 PM"
              avatar={avatar2}
              name="John Wilson"
              role="Brand Manager at Summit"
              icon={<FaMoneyBillWave />}
              amount="20,000"
            />
            <TaskCard 
              title="Follow-up Call" 
              time="March 28, 2025 at 4:00 PM" 
              avatar={avatar3}
              name="Sarah Connor" 
              role="Sales Lead at TechCorp"
              icon={<FaEnvelope />}
            />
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
