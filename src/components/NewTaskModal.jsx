import { AiOutlineClose } from "react-icons/ai";

const NewTaskModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="bg-white dark:bg-gray-900 text-gray-800 dark:text-white rounded-lg w-[90%] max-w-md p-6 shadow-lg relative">
        {/* Close Icon */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-red-500"
        >
          <AiOutlineClose size={20} />
        </button>

        <h2 className="text-lg font-bold mb-4">Create New Task</h2>
        
        <form className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Title</label>
            <input type="text" placeholder="e.g., Meet Client" className="w-full px-3 py-2 rounded-md bg-gray-100 dark:bg-gray-800 focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm mb-1">Date & Time</label>
            <input type="datetime-local" className="w-full px-3 py-2 rounded-md bg-gray-100 dark:bg-gray-800 focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm mb-1">Status</label>
            <select className="w-full px-3 py-2 rounded-md bg-gray-100 dark:bg-gray-800 focus:outline-none">
              <option>Call Scheduled</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>
          <button type="submit" className="w-full bg-primary text-white py-2 rounded-md hover:bg-blue-700">Add Task</button>
        </form>
      </div>
    </div>
  );
};

export default NewTaskModal;
