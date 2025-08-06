import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const SkeletonCard = () => (
  <div className="p-4 bg-white dark:bg-gray-900 rounded-xl shadow animate-pulse">
    <div className="flex items-center gap-3">
      <Skeleton circle height={40} width={40} />
      <div className="flex-1">
        <Skeleton height={10} width="80%" />
        <Skeleton height={8} width="60%" />
      </div>
    </div>
    <div className="mt-4 flex gap-2">
      <Skeleton height={20} width={50} />
      <Skeleton height={20} width={60} />
    </div>
  </div>
);

export default SkeletonCard;
