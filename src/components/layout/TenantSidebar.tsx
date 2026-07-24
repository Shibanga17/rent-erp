'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutGrid, 
  Building, 
  Calculator, 
  Settings, 
  User, 
  Home 
} from 'lucide-react';

export default function TenantSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Overview', href: '/tenants', icon: LayoutGrid },
    { name: 'My Lease & Property', href: '/tenants/lease', icon: Building },
    { name: 'Bills & Payments', href: '/tenants/payments', icon: Calculator },
    { name: 'Maintenance Helpdesk', href: '/tenants/maintenance', icon: Settings },
    { name: 'Profile & Documents', href: '/tenants/profile', icon: User },
  ];

  return (
    <aside className="w-72 bg-[#0b0f19] text-slate-400 flex flex-col h-screen shrink-0 border-r border-white/5 relative z-20">
      
      {/* Top Logo Area */}
      <div className="h-24 flex items-center px-8 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.4)]">
            <Home size={20} className="text-white" />
          </div>
          <span className="text-xl font-extrabold text-white tracking-wide">RentERP</span>
        </div>
      </div>

      {/* Navigation Links with Scrollbar Hidden */}
      <nav className="flex-1 pl-4 py-4 space-y-2 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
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
        <div className="border-t border-white/10 pt-4 px-2">
          <button className="w-full flex items-center gap-3 py-2 text-slate-400 hover:text-white transition group">
            <div className="w-8 h-8 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-xs font-bold text-white group-hover:border-white/30 transition">
              N
            </div>
            <span className="text-sm font-medium">Sign out</span>
          </button>
        </div>
      </div>
    </aside>
  );
}