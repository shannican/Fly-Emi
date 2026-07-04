import { FaPlane } from "react-icons/fa";

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px]">
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-4 border-teal-500/20 border-t-teal-500 animate-spin" />
        <FaPlane className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-teal-400 text-xl animate-pulse" />
      </div>
      <p className="mt-4 text-gray-400 text-sm">Loading flights...</p>
    </div>
  );
};

export default Loader;