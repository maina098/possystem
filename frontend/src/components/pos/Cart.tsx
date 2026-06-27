import { Search, ChevronDown, Plus, Minus, Edit3, Trash2 } from 'lucide-react';

const cartItems = [
  { id: 1, name: 'Fresh Basil Salad', price: 10.00, quantity: 2 },
  { id: 2, name: 'Fresh Basil Salad', price: 10.00, quantity: 2 },
  { id: 3, name: 'Fresh Basil Salad', price: 10.00, quantity: 2 },
];

const Cart = () => {
  return (
    <div className="w-[360px] bg-white rounded-xl flex flex-col shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] h-[calc(100vh-[88px])] overflow-hidden border border-gray-100">
      <div className="p-4 flex flex-col gap-3 shrink-0">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={14} className="text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-8 pr-3 py-2 bg-white border border-gray-100 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:border-gray-300"
            placeholder="Search in Existing"
          />
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <select className="appearance-none block w-full pl-3 pr-8 py-2 bg-white border border-gray-100 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-gray-300 cursor-pointer">
              <option>Select Dining</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
              <ChevronDown size={14} className="text-gray-400" />
            </div>
          </div>
          <div className="relative flex-1">
            <select className="appearance-none block w-full pl-3 pr-8 py-2 bg-white border border-gray-100 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-gray-300 cursor-pointer">
              <option>Select Table</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
              <ChevronDown size={14} className="text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-3 flex items-center gap-2 shrink-0">
        <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center bg-gray-50">
          <span className="text-sm">👨‍🍳</span>
        </div>
        <h2 className="font-bold text-gray-900 text-lg">Order #20</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-2 space-y-3 bg-[#f8fafc] pt-2">
        {cartItems.map((item, index) => (
          <div key={`${item.id}-${index}`} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-semibold text-[13px] text-gray-800">{item.name}</h3>
              <button className="text-red-400 hover:text-red-500 transition-colors p-1 bg-red-50 rounded-full">
                <Trash2 size={12} />
              </button>
            </div>
            
            <div className="text-[12px] font-semibold text-primary mb-3">
              ${item.price.toFixed(2)} × {item.quantity} = ${(item.price * item.quantity).toFixed(2)}
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button className="w-6 h-6 flex items-center justify-center text-gray-500 bg-gray-50 rounded-md border border-gray-100 hover:bg-gray-100">
                  <Minus size={12} />
                </button>
                <span className="text-sm font-semibold text-gray-800">{item.quantity}</span>
                <button className="w-6 h-6 flex items-center justify-center text-white bg-primary rounded-md shadow-sm hover:bg-primary-hover">
                  <Plus size={12} />
                </button>
              </div>
              <button className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500 hover:text-gray-800 bg-white border border-gray-200 px-2.5 py-1.5 rounded-md transition-colors">
                <Edit3 size={10} /> Add Notes
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-white shrink-0 text-sm border-t border-gray-50 shadow-[0_-4px_10px_-4px_rgba(0,0,0,0.05)]">
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-gray-600 text-[13px]">
            <span>Sub total :</span>
            <span className="font-semibold text-gray-900">1250$</span>
          </div>
          <div className="flex justify-between text-gray-600 text-[13px]">
            <span>Product Discount :</span>
            <span className="font-semibold text-gray-900">240$</span>
          </div>
          <div className="flex justify-between text-gray-600 text-[13px]">
            <span>Extra Discount :</span>
            <span className="font-semibold text-gray-900 flex items-center gap-1">
              <Edit3 size={10} className="text-gray-400" /> 0.00$
            </span>
          </div>
          <div className="flex justify-between text-gray-600 text-[13px]">
            <span>Coupon discount :</span>
            <span className="font-semibold text-gray-900 flex items-center gap-1">
              <Edit3 size={10} className="text-gray-400" /> 0.00$
            </span>
          </div>
          <div className="flex justify-between text-lg font-bold text-gray-900 pt-2">
            <span>Total :</span>
            <span>4500$</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button className="bg-[#0f172a] text-white py-3 rounded-lg text-[13px] font-medium hover:bg-slate-800 transition-colors">
             KOT & Print
          </button>
          <button className="bg-white border border-gray-200 text-gray-700 py-3 rounded-lg text-[13px] font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg> Draft
          </button>
          <button className="bg-primary text-white py-3 rounded-lg text-[13px] font-medium hover:bg-primary-hover transition-colors">
            Bill & Payment
          </button>
          <button className="bg-[#10b981] text-white py-3 rounded-lg text-[13px] font-medium hover:bg-emerald-600 transition-colors">
            Bill & Print
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
