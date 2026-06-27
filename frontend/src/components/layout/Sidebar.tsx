import { 
  LayoutDashboard, 
  ShoppingCart, 
  PackageSearch, 
  TrendingUp, 
  ShoppingBag, 
  FileText, 
  Users, 
  Wrench, 
  Receipt, 
  BarChart4, 
  MapPin, 
  UserCog, 
  ShieldCheck,
  LogOut,
  Hexagon
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar = ({ activeTab, setActiveTab }: SidebarProps) => {
  const NavItem = ({ id, icon: Icon, label }: { id: string, icon: any, label: string }) => {
    const isActive = activeTab === id;
    return (
      <button 
        onClick={() => setActiveTab(id)}
        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
          isActive 
            ? 'bg-gray-100 text-gray-900 font-medium' 
            : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
        }`}
      >
        <Icon size={18} className={isActive ? 'text-gray-900' : 'text-gray-500'} />
        <span>{label}</span>
      </button>
    );
  };

  const SectionHeader = ({ title }: { title: string }) => (
    <div className="px-3 pt-4 pb-1">
      <p className="text-[10px] uppercase text-gray-400 font-semibold tracking-wider">{title}</p>
    </div>
  );

  return (
    <div className="w-[260px] bg-white border-r border-gray-100 h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 flex items-center gap-2">
        <div className="text-primary flex items-center justify-center relative">
          <Hexagon size={28} fill="currentColor" className="text-primary" />
          <span className="absolute text-white font-bold text-xs">R</span>
        </div>
        <span className="text-xl font-bold text-gray-900">RestroBit</span>
      </div>

      <div className="px-6 pb-6 flex items-center gap-3">
        <img 
          src="https://ui-avatars.com/api/?name=Nahid+Zaman&background=f97316&color=fff" 
          alt="Nahid Zaman" 
          className="w-10 h-10 rounded-full"
        />
        <div>
          <h3 className="font-semibold text-sm text-gray-900">Nahid Zaman</h3>
          <p className="text-[11px] text-gray-500">Administrator</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-2 scrollbar-hide">
        <nav className="space-y-0.5 px-3">
          <NavItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavItem id="pos" icon={ShoppingCart} label="Retail & Wholesale" />

          <SectionHeader title="Inventory & Operations" />
          <NavItem id="stock" icon={PackageSearch} label="Stock Management" />
          <NavItem id="purchases" icon={ShoppingBag} label="Purchases" />
          <NavItem id="services" icon={Wrench} label="Service Management" />

          <SectionHeader title="Finance & Reporting" />
          <NavItem id="profit" icon={TrendingUp} label="Profit Analysis" />
          <NavItem id="invoicing" icon={FileText} label="Invoicing" />
          <NavItem id="expenses" icon={Receipt} label="Expenses" />
          <NavItem id="reports" icon={BarChart4} label="Stock Reports" />

          <SectionHeader title="Admin & People" />
          <NavItem id="customers" icon={Users} label="Customer & Supplier" />
          <NavItem id="locations" icon={MapPin} label="Multi location" />
          <NavItem id="users" icon={UserCog} label="User Management" />
          <NavItem id="roles" icon={ShieldCheck} label="Roles" />
        </nav>
      </div>

      <div className="p-4 border-t border-gray-100">
        <button className="flex items-center gap-3 text-gray-500 hover:text-gray-900 w-full px-3 py-2 text-sm font-medium transition-colors">
          <LogOut size={18} className="rotate-180" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
