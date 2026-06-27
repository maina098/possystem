import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import ProductGrid from './components/pos/ProductGrid';
import Cart from './components/pos/Cart';
import Dashboard from './components/dashboard/Dashboard';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex h-screen bg-[#f1f5f9] overflow-hidden">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col ml-[260px] overflow-hidden">
        {/* Topbar */}
        <Topbar />

        {/* Dynamic Content */}
        {activeTab === 'dashboard' ? (
          <Dashboard setActiveTab={setActiveTab} />
        ) : activeTab === 'pos' ? (
          <div className="flex-1 flex p-5 overflow-hidden gap-5 bg-gray-50/50">
            <ProductGrid />
            <Cart />
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50/50 p-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Module Under Construction</h2>
              <p className="text-gray-500">The "{activeTab}" module is currently being developed.</p>
              <button 
                onClick={() => setActiveTab('dashboard')}
                className="mt-6 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover font-medium transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
