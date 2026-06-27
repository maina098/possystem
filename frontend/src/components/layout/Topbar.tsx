import { Search, Sun, User } from 'lucide-react';

const Topbar = () => {
  return (
    <div className="h-16 bg-white border-b border-border flex items-center justify-between px-6 sticky top-0 z-10 w-full">
      <div className="flex-1">
        <div className="relative w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary bg-gray-50/50"
            placeholder="Search (Ctrl+/)"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full hover:bg-gray-100">
          <Sun size={20} />
        </button>
        <button className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center border border-gray-300">
          <User size={18} className="text-gray-500" />
        </button>
      </div>
    </div>
  );
};

export default Topbar;
