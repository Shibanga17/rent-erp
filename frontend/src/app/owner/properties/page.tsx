'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Building2, Plus, Users, IndianRupee, MapPin } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

// 1. Added images array to the interface
interface Property {
  _id: string;
  title: string;
  propertyType: string;
  city: string;
  monthlyRent: number;
  bedrooms?: number;
  status: string;
  images?: string[]; 
}

export default function PropertiesPage() {
  const { token } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      if (!token) return;
      
      try {
        // FIXED: Changed /property to /property/my so it only fetches the logged-in owner's properties
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/property/my`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setProperties(data);
        } else {
          console.error('Failed to fetch properties');
        }
      } catch (error) {
        console.error('Error connecting to backend:', error);
      } finally {
        loading && setLoading(false);
      }
    };

    fetchProperties();
  }, [token]);

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">My Properties</h2>
          <p className="text-sm text-slate-500 mt-1">Manage your buildings and individual units.</p>
        </div>
        
        <Link 
          href="/owner/properties/add"
          className="flex items-center gap-2 bg-[#5b52f6] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-600 transition shadow-sm"
        >
          <Plus size={18} /> Add Property
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#5b52f6]"></div>
        </div>
      ) : properties.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center shadow-sm">
          <div className="w-16 h-16 bg-indigo-50 text-[#5b52f6] rounded-full flex items-center justify-center mx-auto mb-4">
            <Building2 size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">No properties found</h3>
          <p className="text-slate-500 text-sm max-w-sm mx-auto">
            You haven't added any properties yet. Click the button above to add your first listing.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((prop) => (
            <div key={prop._id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition">
              
              {/* IMAGE SECTION */}
              <div className="h-32 bg-slate-100 relative overflow-hidden">
                
                {/* 2. Check if images exist and render the first one */}
                {prop.images && prop.images.length > 0 ? (
                  <img 
                    src={prop.images[0]} 
                    alt={prop.title} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : null}

                {/* Gradient overlay to make sure white text is always readable */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                
                <span className="absolute top-4 right-4 bg-white/90 backdrop-blur text-slate-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {prop.propertyType}
                </span>
                
                <div className="absolute bottom-4 left-4 text-white z-10">
                  <h3 className="text-xl font-bold drop-shadow-md">{prop.title}</h3>
                  <p className="text-xs font-medium flex items-center gap-1 opacity-90 drop-shadow-md"><MapPin size={12}/> {prop.city}</p>
                </div>
              </div>
              {/* END IMAGE SECTION */}
              
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-1.5"><Users size={14}/> Occupancy</p>
                    <p className="text-sm font-bold text-slate-900">
                      {prop.status === 'Occupied' ? '1 / 1 Units' : '0 / 1 Units'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-1.5"><IndianRupee size={14}/> Monthly Rev</p>
                    <p className="text-sm font-bold text-slate-900 flex items-center">
                      ₹ {prop.monthlyRent.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
                
                <div className="w-full bg-slate-100 rounded-full h-2 mb-4">
                  <div 
                    className={`h-2 rounded-full ${prop.status === 'Occupied' ? 'bg-emerald-500 w-full' : 'bg-slate-300 w-0'}`}
                  ></div>
                </div>
                
                <button className="w-full py-2.5 border border-slate-200 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 transition">
                  Manage Property
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}