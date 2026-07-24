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
        /* Use the component and pass the state setter as a prop */
        <PropertySelector 
          properties={properties} 
          onSelect={setSelectedPropertyId} 
        />
      ) : (
        /* The Tenants Directory Table remains here */
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
           {/* ... (Keep your existing table code here) ... */}
        </div>
      )}
    </div>
  );
}