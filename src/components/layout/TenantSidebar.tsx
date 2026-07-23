'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, FileText, CreditCard, Wrench, User } from 'lucide-react';

export default function TenantSidebar() {
  const pathname = usePathname();

    const menuItems = [
    { name: 'Dashboard', href: '/tenants', icon: Home },
    { name: 'My Lease', href: '/tenants/lease', icon: FileText },
    { name: 'Payments', href: '/tenants/payments', icon: CreditCard },
    { name: 'Maintenance', href: '/tenants/maintenance', icon: Wrench },
    { name: 'Profile', href: '/tenants/profile', icon: User },
  ];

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
          <div className="w-9 h-9 rounded-full bg-indigo-100 text-[#5b52f6] flex items-center justify-center font-bold text-sm">
            S
          </div>
          <div className="flex flex-col text-left">
            <span className="text-sm font-semibold text-slate-900">Shibanga</span>
            <span className="text-xs text-slate-500">Tenant</span>
          </div>
        </div>
      </div>
    </aside>
  );
}