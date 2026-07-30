"use client";

import { Bell, Search } from 'lucide-react';

import { useAuth } from '@/context/AuthContext';

export default function TenantHeader() {

    const { user } = useAuth();

    const firstName =
    user?.name?.split(" ")[0] ?? "Owner";

  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
                  <div>
                <h1 className="text-2xl font-bold text-slate-800">
                    Welcome back, {firstName}
                </h1>

                <p className="text-sm text-slate-500">
                    {user?.email}
                </p>
            </div>
      
      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search..." 
            className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 w-64"
          />
        </div>
        <button className="relative p-2 text-slate-400 hover:text-slate-600 transition">
          <Bell size={22} />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>
    </header>
  );
}