import Link from 'next/link';
import { Bell, Search, Plus, Users } from 'lucide-react';

export default function OwnerHeader() {
  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
      <h1 className="text-2xl font-bold text-slate-800">Owner Dashboard</h1>
      
      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search properties, tenants..." 
            className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 w-72"
          />
        </div>
        
        {/* NEW: Add Tenant Button (Secondary Style) */}
        <Link 
          href="/owner/tenants/add" 
          className="hidden md:flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition shadow-sm"
        >
          <Users size={16} /> Add Tenant
        </Link>

        {/* EXISTING: Add Property Button (Primary Style) */}
        <Link 
          href="/owner/properties/add" 
          className="hidden md:flex items-center gap-2 bg-[#5b52f6] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-600 transition shadow-sm"
        >
          <Plus size={16} /> Add Property
        </Link>

        <button className="relative p-2 text-slate-400 hover:text-slate-600 transition">
          <Bell size={22} />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>
    </header>
  );
}