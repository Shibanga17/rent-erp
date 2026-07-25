'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Users, Search, Filter, ArrowLeft } from 'lucide-react';
import PropertySelector from '@/components/property/PropertySelector';

export default function TenantsPage() {
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);

  const properties = [
    { id: 'all', name: 'All Properties', location: 'Overview', tenantCount: 58 },
    { id: 'p1', name: 'Trident', location: 'North Campus', tenantCount: 45 },
    { id: 'p2', name: 'Sunrise Apts', location: 'Downtown', tenantCount: 12 },
    { id: 'p3', name: 'Oakwood Villa', location: 'West End', tenantCount: 1 },
  ];

  const allTenants = [
    { id: 'T-101', name: 'Rahul Sharma', occupation: 'Employed', phone: '+91 98765 43210', email: 'rahul@example.com', propertyId: 'p2', propertyName: 'Sunrise Apts', unit: '4B', status: 'Active' },
    { id: 'T-102', name: 'Priya Patel', occupation: 'Student', phone: '+91 87654 32109', email: 'priya@example.com', propertyId: 'p1', propertyName: 'Trident', unit: '102', status: 'Active' },
    { id: 'T-103', name: 'Aarav Kumar', occupation: 'Student', phone: '+91 99887 76655', email: 'aarav@example.com', propertyId: 'p1', propertyName: 'Trident', unit: '205', status: 'Expiring Soon' },
  ];

  const filteredTenants = selectedPropertyId === 'all' 
    ? allTenants 
    : allTenants.filter(t => t.propertyId === selectedPropertyId);

  const activePropertyName = properties.find(p => p.id === selectedPropertyId)?.name;

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      
      {!selectedPropertyId ? (
        <PropertySelector 
          properties={properties} 
          onSelect={setSelectedPropertyId} 
        />
      ) : (
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
          
          {/* Header for the Table View */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSelectedPropertyId(null)}
                className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition shadow-sm"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">{activePropertyName} Tenants</h2>
                <p className="text-sm text-slate-500 mt-1">Manage all active and past tenants for this property.</p>
              </div>
            </div>
            
            <Link 
              href="/owner/tenants/add" 
              className="flex items-center gap-2 bg-[#5b52f6] text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-600 transition shadow-md shadow-indigo-200"
            >
              <Users size={16} /> Add Tenant
            </Link>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Search by name, unit, or phone..." 
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 shadow-sm"
              />
            </div>
            <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition shadow-sm">
              <Filter size={18} /> Filters
            </button>
          </div>

          {/* Tenants Directory Table */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 text-slate-500 text-sm border-b border-slate-100">
                    <th className="px-6 py-4 font-semibold">Tenant Name</th>
                    <th className="px-6 py-4 font-semibold">Contact Info</th>
                    <th className="px-6 py-4 font-semibold">Property & Unit</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-slate-50">
                  {filteredTenants.map((tenant) => (
                    <tr key={tenant.id} className="hover:bg-slate-50/80 transition group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-indigo-50 text-[#5b52f6] flex items-center justify-center font-bold text-sm">
                            {tenant.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{tenant.name}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{tenant.occupation}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-slate-700">{tenant.phone}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{tenant.email}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-900">{tenant.propertyName}</p>
                        <p className="text-xs text-slate-500 mt-0.5">Unit: {tenant.unit}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide uppercase ${
                          tenant.status === 'Active' ? 'bg-emerald-50 text-emerald-600' :
                          tenant.status === 'Expiring Soon' ? 'bg-amber-50 text-amber-600' :
                          'bg-slate-100 text-slate-600'
                        }`}>
                          {tenant.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-[#5b52f6] font-semibold hover:text-indigo-700 transition">
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}