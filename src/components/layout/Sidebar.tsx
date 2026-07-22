import Link from 'next/link';

export default function Sidebar() {
  const navItems = [
    { name: 'Dashboard', href: '/' },
    { name: 'Properties', href: '/properties' },
    { name: 'Tenants', href: '/tenants' },
    { name: 'Leases', href: '/leases' },
    { name: 'Billing', href: '/billing' },
    { name: 'Maintenance', href: '/maintenance' },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen shrink-0">
      <div className="h-16 flex items-center px-6 border-b border-slate-800 font-bold text-white text-xl">
        Rent ERP
      </div>
      
      <nav className="flex-1 py-4 flex flex-col gap-1 px-3">
        {navItems.map((item) => (
          <Link 
            key={item.name} 
            href={item.href}
            className="px-3 py-2 rounded-md hover:bg-slate-800 hover:text-white transition-colors"
          >
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800 text-sm text-slate-500">
        Logged in as Owner
      </div>
    </aside>
  );
}