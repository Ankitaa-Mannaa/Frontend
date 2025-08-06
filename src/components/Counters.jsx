const Counters = () => {
  return (
    <div className="flex flex-wrap gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
      <div className="flex items-center gap-1">
        <span className="text-xl font-bold text-indigo-500">34</span>
        <span>Deals</span>
      </div>
      <div className="flex items-center gap-1">
        <span className="text-xl font-bold text-green-500">20</span>
        <span>Won</span>
      </div>
      <div className="flex items-center gap-1">
        <span className="text-xl font-bold text-red-500">3</span>
        <span>Lost</span>
      </div>
    </div>
  );
};

export default Counters;
