import Link from 'next/link';
import { Users, Search, Filter } from 'lucide-react';

export default function TenantsPage() {
  // Mock data updated to match your reference image
  const tenants = [
    { 
      id: 'T-101', 
      name: 'Rahul Sharma', 
      occupation: 'Employed',
      phone: '+91 98765 43210',
      email: 'rahul@example.com',
      property: 'Sunrise Apts', 
      unit: '4B', 
      status: 'Active' 
    },
    { 
      id: 'T-102', 
      name: 'Priya Patel', 
      occupation: 'Student',
      phone: '+91 87654 32109',
      email: 'priya@example.com',
      property: 'Trident', 
      unit: '102', 
      status: 'Active' 
    },
    { 
      id: 'T-103', 
      name: 'Aarav Kumar', 
      occupation: 'Student',
      phone: '+91 99887 76655',
      email: 'aarav@example.com',
      property: 'Trident', 
      unit: '205', 
      status: 'Expiring Soon' 
    },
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
              placeholder="Search by name, contact, or property..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-slate-400 text-xs uppercase tracking-wider border-b border-slate-100">
                <th className="px-6 py-4 font-semibold">Tenant</th>
                <th className="px-6 py-4 font-semibold">Contact</th>
                <th className="px-6 py-4 font-semibold">Property Assigned</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-50">
              {tenants.map((tenant) => (
                <tr key={tenant.id} className="hover:bg-slate-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      {/* Avatar Circle */}
                      <div className="w-10 h-10 rounded-full bg-indigo-50 text-[#5b52f6] flex items-center justify-center font-bold text-sm">
                        {tenant.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{tenant.name}</p>
                        <p className="text-xs text-slate-500 font-medium">{tenant.occupation}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-900">{tenant.phone}</p>
                    <p className="text-xs text-slate-500 font-medium">{tenant.email}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-900">{tenant.property} ({tenant.unit})</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 w-max ${
                      tenant.status === 'Active' ? 'bg-emerald-100 text-emerald-700' :
                      tenant.status === 'Expiring Soon' ? 'bg-amber-100 text-amber-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {tenant.status === 'Active' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>}
                      {tenant.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link 
                      href={`/owner/tenants/${tenant.id}`}
                      className="text-[#5b52f6] font-bold hover:text-indigo-800 transition"
                    >
                      View Profile
                    </Link>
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