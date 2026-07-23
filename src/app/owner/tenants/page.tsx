import { Users, Search, Filter, MoreVertical } from 'lucide-react';

export default function TenantsPage() {
  const tenants = [
    { id: 'T-101', name: 'Aarav Patel', property: 'Trident', unit: 'Room 101', leaseEnd: 'Dec 31, 2026', status: 'Active' },
    { id: 'T-102', name: 'Rohan Sharma', property: 'Trident', unit: 'Room 102', leaseEnd: 'Nov 30, 2026', status: 'Active' },
    { id: 'T-204', name: 'Priya Singh', property: 'Sunshine Apts', unit: 'Flat 4B', leaseEnd: 'Aug 15, 2026', status: 'Expiring Soon' },
    { id: 'T-301', name: 'Amit Kumar', property: 'Oakwood', unit: 'Room 5', leaseEnd: 'Jul 01, 2026', status: 'Past' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Tenants Directory</h2>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition shadow-sm">
            <Filter size={16} /> Filter
          </button>
          <button className="flex items-center gap-2 bg-[#5b52f6] text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-indigo-600 transition shadow-sm">
            <Users size={16} /> Add Tenant
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search by name, property, or unit..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-slate-400 text-xs uppercase tracking-wider border-b border-slate-100">
                <th className="px-6 py-4 font-semibold">Tenant Name</th>
                <th className="px-6 py-4 font-semibold">Property & Unit</th>
                <th className="px-6 py-4 font-semibold">Lease End</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-50">
              {tenants.map((tenant) => (
                <tr key={tenant.id} className="hover:bg-slate-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-50 text-[#5b52f6] flex items-center justify-center font-bold text-xs">
                        {tenant.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{tenant.name}</p>
                        <p className="text-xs text-slate-500">{tenant.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-900">{tenant.property}</p>
                    <p className="text-xs text-slate-500">{tenant.unit}</p>
                  </td>
                  <td className="px-6 py-4 text-slate-600 font-medium">{tenant.leaseEnd}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-lg text-xs font-bold tracking-wide uppercase ${
                      tenant.status === 'Active' ? 'bg-emerald-100 text-emerald-700' :
                      tenant.status === 'Expiring Soon' ? 'bg-amber-100 text-amber-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {tenant.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-[#5b52f6] p-1 rounded transition">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}