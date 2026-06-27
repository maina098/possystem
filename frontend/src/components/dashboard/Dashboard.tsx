import { 
  PackageSearch, 
  TrendingUp, 
  Receipt, 
  MapPin, 
  ArrowUpRight,
  ArrowDownRight,
  ShoppingCart,
  ShoppingBag,
  FileText,
  Users,
  Wrench,
  BarChart4,
  UserCog,
  ShieldCheck
} from 'lucide-react';

const Dashboard = ({ setActiveTab }: { setActiveTab: (tab: string) => void }) => {
  const metrics = [
    { title: 'Total Stock Value', value: '$45,231.89', change: '+12.5%', isUp: true, icon: PackageSearch, color: 'bg-blue-50 text-blue-600' },
    { title: 'Today\'s Profit', value: '$1,245.00', change: '+8.2%', isUp: true, icon: TrendingUp, color: 'bg-green-50 text-green-600' },
    { title: 'Monthly Expenses', value: '$8,234.50', change: '-2.4%', isUp: false, icon: Receipt, color: 'bg-red-50 text-red-600' },
    { title: 'Active Locations', value: '4', change: '0%', isUp: true, icon: MapPin, color: 'bg-purple-50 text-purple-600' },
  ];

  const quickLinks = [
    { id: 'pos', title: 'Retail & Wholesale', description: 'Access the main point of sale register.', icon: ShoppingCart },
    { id: 'stock', title: 'Stock Management', description: 'Manage inventory levels and transfers.', icon: PackageSearch },
    { id: 'profit', title: 'Profit Analysis', description: 'Deep dive into margins and revenue.', icon: TrendingUp },
    { id: 'purchases', title: 'Purchases', description: 'Manage supplier purchase orders.', icon: ShoppingBag },
    { id: 'invoicing', title: 'Invoicing', description: 'Create and manage customer invoices.', icon: FileText },
    { id: 'customers', title: 'Customer & Supplier', description: 'Manage your contacts database.', icon: Users },
    { id: 'services', title: 'Service Management', description: 'Track repairs and services.', icon: Wrench },
    { id: 'reports', title: 'Stock Reports', description: 'Generate comprehensive inventory reports.', icon: BarChart4 },
    { id: 'expenses', title: 'Expenses', description: 'Track business operating costs.', icon: Receipt },
    { id: 'locations', title: 'Multi location', description: 'Manage multiple store branches.', icon: MapPin },
    { id: 'users', title: 'User Management', description: 'Manage staff accounts and access.', icon: UserCog },
    { id: 'roles', title: 'Roles', description: 'Configure role-based permissions.', icon: ShieldCheck },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 leading-tight">System Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Overview and quick access to all system modules.</p>
      </div>

      {/* Metrics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-5 border border-gray-100 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)]">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${metric.color}`}>
                  <Icon size={20} />
                </div>
                <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${metric.isUp ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  {metric.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {metric.change}
                </div>
              </div>
              <h3 className="text-gray-500 text-sm font-medium">{metric.title}</h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
            </div>
          )
        })}
      </div>

      {/* Feature Grid */}
      <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Modules</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {quickLinks.map((link) => {
          const Icon = link.icon;
          return (
            <button 
              key={link.id}
              onClick={() => setActiveTab(link.id)}
              className="bg-white p-5 rounded-xl border border-gray-100 shadow-[0_2px_8px_-4px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-gray-200 transition-all text-left group flex flex-col gap-3"
            >
              <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-600 group-hover:bg-primary-light group-hover:text-primary transition-colors">
                <Icon size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm mb-1 group-hover:text-primary transition-colors">{link.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{link.description}</p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  );
};

export default Dashboard;
