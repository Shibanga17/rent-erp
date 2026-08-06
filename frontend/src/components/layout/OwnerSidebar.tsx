'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutGrid, 
  Building2, 
  Users, 
  IndianRupee, 
  Wrench, 
  User, 
  Home 
} from 'lucide-react';

import { useAuth } from "@/context/AuthContext";

export default function OwnerSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const router = useRouter();
  const menuItems = [
    { name: 'Overview', href: '/owner', icon: LayoutGrid },
    { name: 'Properties', href: '/owner/properties', icon: Building2 },
    { name: 'Tenants', href: '/owner/tenants', icon: Users },
    { name: 'Financials', href: '/owner/financials', icon: IndianRupee },
    { name: 'Maintenance', href: '/owner/maintenance', icon: Wrench },
    { name: 'Profile & Documents', href: '/owner/profile', icon: User },
  ];

const handleLogout = () => {
  logout();
  router.push("/");
};

  return (
    <aside className="w-72 bg-[#0b0f19] text-slate-400 flex flex-col h-screen shrink-0 border-r border-white/5 relative z-20">
      
      {/* Top Logo Area */}
      <div className="h-24 flex items-center px-8 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.4)]">
            <Home size={20} className="text-white" />
          </div>
          <nav>
          
          <Link href="/"className="text-xl font-extrabold text-white tracking-wide">RentERP</Link>
          </nav>        
        </div>
      </div>

      {/* Navigation Links with Scrollbar Hidden */}
      <nav className="flex-1 pl-4 py-4 space-y-2 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {menuItems.map((item) => {
          // Keep active state true for sub-routes as well (like /owner/properties/add)
          const isActive = pathname === item.href || (item.href !== '/owner' && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3.5 pl-4 py-3.5 text-sm font-medium transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-violet-600 to-white text-slate-900 rounded-l-xl relative z-10 -mr-px'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 rounded-xl mr-4'
              }`}
            >
              <Icon 
                size={18} 
                className={isActive ? 'text-slate-900' : 'text-slate-400'} 
              />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Profile / Sign Out */}
<div className="p-4 mt-auto">
    <div className="border-t border-white/10 pt-4">

        <div className="flex items-center gap-3 px-2 mb-5">

            <div className="w-10 h-10 rounded-full bg-violet-600 flex items-center justify-center text-white font-bold">

                {user?.name?.charAt(0).toUpperCase() ?? "U"}

            </div>

            <div>

                <p className="text-white font-semibold">

                    {user?.name}

                </p>

                <p className="text-xs text-slate-400">

                    {user?.role}

                </p>

            </div>

        </div>

        <button
            onClick={handleLogout}
            className="w-full rounded-lg bg-white/5 py-2 hover:bg-white/10 transition"
        >
            Sign Out
        </button>

    </div>
</div>
    </aside>
  );
}