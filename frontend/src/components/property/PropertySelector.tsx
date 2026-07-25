// import { Users, Building2, MapPin, ArrowRight } from 'lucide-react';

// // Define the shape of your property data
// interface Property {
//   id: string;
//   name: string;
//   location: string;
//   tenantCount: number;
// }

// interface PropertySelectorProps {
//   properties: Property[];
//   onSelect: (id: string) => void;
// }

// export default function PropertySelector({ properties, onSelect }: PropertySelectorProps) {
//   return (
//     <div className="animate-in fade-in duration-300">
//       <div className="flex justify-between items-center mb-8">
//         <div>
//           <h2 className="text-2xl font-bold text-slate-800">Tenants by Property</h2>
//           <p className="text-sm text-slate-500 mt-1">Select a property to view its active tenants.</p>
//         </div>
//         <button className="flex items-center gap-2 bg-[#5b52f6] text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-600 transition shadow-md shadow-indigo-200">
//           <Users size={16} /> Add Tenant
//         </button>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {properties.map((prop) => (
//           <div 
//             key={prop.id}
//             onClick={() => onSelect(prop.id)}
//             className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:border-[#5b52f6]/50 hover:shadow-md transition cursor-pointer group"
//           >
//             <div className="flex justify-between items-start mb-4">
//               <div className="w-12 h-12 bg-indigo-50 text-[#5b52f6] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
//                 {prop.id === 'all' ? <Users size={24} /> : <Building2 size={24} />}
//               </div>
//               <span className="flex items-center gap-1 text-[#5b52f6] text-sm font-bold bg-indigo-50 px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
//                 View <ArrowRight size={14} />
//               </span>
//             </div>
//             <h3 className="text-lg font-bold text-slate-900">{prop.name}</h3>
//             <p className="text-sm text-slate-500 mt-1 flex items-center gap-1.5">
//               {prop.id !== 'all' && <MapPin size={14} />} {prop.location}
//             </p>
//             <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
//               <span className="text-sm font-semibold text-slate-600">Total Tenants</span>
//               <span className="text-lg font-extrabold text-slate-900">{prop.tenantCount}</span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import { Users, Building2, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface Property {
  id: string;
  name: string;
  location: string;
  tenantCount: number;
}

interface PropertySelectorProps {
  properties: Property[];
  onSelect: (id: string) => void;
}

export default function PropertySelector({ properties, onSelect }: PropertySelectorProps) {
  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Tenants by Property</h2>
          <p className="text-sm text-slate-500 mt-1">Select a property to view its active tenants.</p>
        </div>
        
        {/* Updated Button to Link */}
        <Link 
          href="/owner/tenants/add" 
          className="flex items-center gap-2 bg-[#5b52f6] text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-600 transition shadow-md shadow-indigo-200"
        >
          <Users size={16} /> Add Tenant
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((prop) => (
          <div 
            key={prop.id}
            onClick={() => onSelect(prop.id)}
            className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:border-[#5b52f6]/50 hover:shadow-md transition cursor-pointer group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-indigo-50 text-[#5b52f6] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                {prop.id === 'all' ? <Users size={24} /> : <Building2 size={24} />}
              </div>
              <span className="flex items-center gap-1 text-[#5b52f6] text-sm font-bold bg-indigo-50 px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                View <ArrowRight size={14} />
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">{prop.name}</h3>
            <p className="text-sm text-slate-500 mt-1 flex items-center gap-1.5">
              {prop.id !== 'all' && <MapPin size={14} />} {prop.location}
            </p>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">Total Tenants</span>
              <span className="text-lg font-extrabold text-slate-900">{prop.tenantCount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}