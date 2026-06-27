import { Search, Plus, QrCode, FileText, LayoutList, ChevronDown } from 'lucide-react';

const products = [
  { id: 1, name: 'Shrimp Basil Salad', price: 10.00, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=150&h=150&fit=crop', category: 'Salads' },
  { id: 2, name: 'Onion Rings', price: 10.00, image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=150&h=150&fit=crop', category: 'Snacks', added: true },
  { id: 3, name: 'Smoked Bacon', price: 10.00, image: 'https://images.unsplash.com/photo-1528607929212-2636ec44253e?w=150&h=150&fit=crop', category: 'Meat' },
  { id: 4, name: 'Fresh Tomatoes', price: 10.00, image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=150&h=150&fit=crop', category: 'Vegetables' },
  { id: 5, name: 'Chicken Burger', price: 10.00, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=150&h=150&fit=crop', category: 'Burgers' },
  { id: 6, name: 'Red Onion Rings', price: 10.00, image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=150&h=150&fit=crop', category: 'Snacks' },
  { id: 7, name: 'Beef Burger', price: 10.00, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=150&h=150&fit=crop', category: 'Burgers' },
  { id: 8, name: 'Grilled Burger', price: 10.00, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=150&h=150&fit=crop', category: 'Burgers' },
  { id: 9, name: 'Chicken Burger', price: 10.00, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=150&h=150&fit=crop', category: 'Burgers' },
  { id: 10, name: 'Vegetable Pizza', price: 10.00, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=150&h=150&fit=crop', category: 'Pizza' },
  { id: 11, name: 'Fish & Chips', price: 10.00, image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=150&h=150&fit=crop', category: 'Seafood' },
];

const categories = ['Show All', 'Rice', 'Beverages', 'Salads', 'Soup', 'Pizza'];

const ProductGrid = () => {
  return (
    <div className="flex-1 flex flex-col min-w-0 pr-6">
      <div className="flex items-center justify-between mb-6 mt-2">
        <div>
          <h1 className="text-[22px] font-bold text-gray-900 leading-tight">Point of Sale (POS)</h1>
          <div className="text-xs text-gray-500 mt-1">Dashboard &gt; <span className="text-gray-900 font-medium">Pos</span></div>
        </div>
        <div className="flex gap-2">
          <button className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-primary-hover transition-colors">
            <Plus size={16} /> New
          </button>
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-gray-50 transition-colors">
            <QrCode size={16} className="text-gray-400" /> QR Menu Orders
          </button>
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-gray-50 transition-colors">
            <FileText size={16} className="text-gray-400" /> Draft List
          </button>
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-gray-50 transition-colors">
            <LayoutList size={16} className="text-gray-400" /> Table Order
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl flex flex-col flex-1 overflow-hidden min-h-0 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)]">
        <div className="p-4 flex items-center gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-9 pr-3 py-2 bg-white border border-gray-100 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:border-gray-300"
              placeholder="Search in products"
            />
          </div>
          <div className="relative w-36">
            <select className="appearance-none block w-full pl-3 pr-8 py-2 bg-white border border-gray-100 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-gray-300 cursor-pointer">
              <option>All Category</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
              <ChevronDown size={16} className="text-gray-400" />
            </div>
          </div>
          <div className="relative w-36">
            <select className="appearance-none block w-full pl-3 pr-8 py-2 bg-white border border-gray-100 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-gray-300 cursor-pointer">
              <option>Select Brand</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
              <ChevronDown size={16} className="text-gray-400" />
            </div>
          </div>
        </div>

        <div className="px-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category, index) => (
            <button
              key={category}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                index === 0
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-white text-gray-500 hover:text-gray-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4 bg-[#f8fafc]">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-[16px] p-4 flex flex-col items-center text-center cursor-pointer shadow-[0_2px_8px_-4px_rgba(0,0,0,0.1)] hover:shadow-[0_4px_12px_-4px_rgba(0,0,0,0.15)] transition-all group relative border border-gray-50"
              >
                <div className="w-24 h-24 mb-4 rounded-full overflow-hidden shrink-0 group-hover:scale-105 transition-transform duration-300">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-[13px] font-semibold text-gray-800 leading-tight mb-1">{product.name}</h3>
                <div className="flex w-full items-center justify-center mt-1 relative">
                  <p className="text-red-500 font-semibold text-sm">${product.price.toFixed(2)}</p>
                  
                  {product.added && (
                     <div className="absolute right-0 w-5 h-5 bg-primary text-white rounded-full flex items-center justify-center shadow-sm">
                       <Plus size={12} strokeWidth={3} />
                     </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductGrid;
