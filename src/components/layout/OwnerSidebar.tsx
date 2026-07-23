'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Building2, Users, IndianRupee, Wrench, User, Home } from 'lucide-react'; // Added User

export default function OwnerSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', href: '/owner', icon: LayoutDashboard },
    { name: 'Properties', href: '/owner/properties', icon: Building2 },
    { name: 'Tenants', href: '/owner/tenants', icon: Users },
    { name: 'Financials', href: '/owner/financials', icon: IndianRupee },
    { name: 'Maintenance', href: '/owner/maintenance', icon: Wrench },
    { name: 'Profile', href: '/owner/profile', icon: User }, // Changed from Settings
  ];

  // ... rest of the sidebar code remains exactly the same

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between shrink-0 h-full">
      <div>
        <div className="h-20 flex items-center px-8 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#5b52f6] rounded-lg flex items-center justify-center text-white shadow-sm">
              <Home size={18} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">RentERP</span>
          </div>
        </div>

        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-[#5b52f6]/10 text-[#5b52f6]' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <item.icon size={20} className={isActive ? "text-[#5b52f6]" : "text-slate-400"} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-slate-50 rounded-xl transition">
          <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
            PR
          </div>
          <div className="flex flex-col text-left">
            <span className="text-sm font-semibold text-slate-900">Prime Realty</span>
            <span className="text-xs text-slate-500">Property Owner</span>
          </div>
        </div>
      </div>
    </aside>
  );
}