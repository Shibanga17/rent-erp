import { Building2, Plus, Users, IndianRupee, MapPin } from 'lucide-react';

export default function PropertiesPage() {
  const properties = [
    { id: 1, name: 'Trident', type: 'Hostel', units: 45, occupied: 42, revenue: '₹ 6,30,000', location: 'North Campus' },
    { id: 2, name: 'Sunshine Apartments', type: 'Residential', units: 12, occupied: 12, revenue: '₹ 2,40,000', location: 'Downtown' },
    { id: 3, name: 'Oakwood Co-living', type: 'Shared', units: 20, occupied: 15, revenue: '₹ 1,80,000', location: 'Tech Park Area' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">My Properties</h2>
          <p className="text-sm text-slate-500 mt-1">Manage your buildings and individual units.</p>
        </div>
        <button className="flex items-center gap-2 bg-[#5b52f6] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-600 transition shadow-sm">
          <Plus size={18} /> Add Property
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((prop) => (
          <div key={prop.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition">
            <div className="h-32 bg-slate-100 relative">
              {/* Placeholder for property image */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <span className="absolute top-4 right-4 bg-white/90 backdrop-blur text-slate-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {prop.type}
              </span>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-bold">{prop.name}</h3>
                <p className="text-xs font-medium flex items-center gap-1 opacity-90"><MapPin size={12}/> {prop.location}</p>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-1.5"><Users size={14}/> Occupancy</p>
                  <p className="text-sm font-bold text-slate-900">{prop.occupied} / {prop.units} Units</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-1.5"><IndianRupee size={14}/> Monthly Rev</p>
                  <p className="text-sm font-bold text-slate-900">{prop.revenue}</p>
                </div>
              </div>
              
              <div className="w-full bg-slate-100 rounded-full h-2 mb-4">
                <div 
                  className="bg-emerald-500 h-2 rounded-full" 
                  style={{ width: `${(prop.occupied / prop.units) * 100}%` }}
                ></div>
              </div>
              
              <button className="w-full py-2.5 border border-slate-200 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 transition">
                Manage Property
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}