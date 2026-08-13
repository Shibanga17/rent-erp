'use client';
import { useState, useEffect } from 'react';
import { 
  Edit, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  FileText, 
  UploadCloud,
  Building2,
  FileDigit,
  MoreVertical
} from 'lucide-react';

export default function OwnerProfilePage() {
  const [ownerData, setOwnerData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Keeping mock documents until we build the Cloudinary upload logic
  const [documents] = useState([
    { id: 1, name: 'PAN_Card.pdf', size: '1.2 MB', relatedTo: 'Owner', category: 'PERSONAL ID', date: 'Jan 10, 2026', color: 'bg-slate-100 text-slate-700' },
    { id: 2, name: 'GST_Registration.pdf', size: '2.1 MB', relatedTo: 'Prime Realty', category: 'BUSINESS', date: 'Jan 12, 2026', color: 'bg-emerald-50 text-emerald-700' },
    { id: 3, name: 'Trident_Title_Deed.pdf', size: '5.8 MB', relatedTo: 'Trident Hostel', category: 'PROPERTY DEED', date: 'Feb 05, 2026', color: 'bg-purple-50 text-purple-700' },
    { id: 4, name: 'Sunshine_Registration.pdf', size: '4.2 MB', relatedTo: 'Sunshine Apartments', category: 'PROPERTY DEED', date: 'Mar 18, 2026', color: 'bg-purple-50 text-purple-700' },
    { id: 5, name: 'Oakwood_Lease_Template.docx', size: '850 KB', relatedTo: 'Oakwood Co-living', category: 'TEMPLATE', date: 'Apr 02, 2026', color: 'bg-slate-100 text-slate-700' },
  ]);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("access_token");
        
        // Ensure this endpoint matches your NestJS routing (e.g., /auth/profile or /users/me)
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) throw new Error("Failed to fetch profile data");
        
        const data = await response.json();
        
        // Dynamically create initials from first and last name
        const firstInitial = data.firstName ? data.firstName.charAt(0).toUpperCase() : '';
        const lastInitial = data.lastName ? data.lastName.charAt(0).toUpperCase() : '';
        
        // Map the backend data to our frontend UI structure
        // Using fallbacks (||) just in case a field is empty in the database
        setOwnerData({
          companyName: data.companyName || 'My Real Estate Portfolio',
          tagline: data.tagline || 'Property Management & Holdings',
          initials: `${firstInitial}${lastInitial}` || 'PR',
          primaryContact: `${data.firstName || ''} ${data.lastName || ''}`.trim() || 'Admin User',
          email: data.email || 'No email provided',
          phone: data.phone || 'No phone provided',
          address: data.address || 'Address not configured',
          gstin: data.gstin || 'Not registered',
          pan: data.pan || 'Not registered'
        });
      } catch (err: any) {
        setError(err.message || "An error occurred");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto flex items-center justify-center h-64">
        <div className="text-slate-500 font-bold text-lg animate-pulse">Loading profile data...</div>
      </div>
    );
  }

  if (error || !ownerData) {
    return (
      <div className="max-w-6xl mx-auto p-4 mb-6 text-sm text-red-600 border border-red-200 bg-red-50 rounded-xl">
        Error loading profile: {error}. Make sure your backend server is running and the endpoint exists!
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">Owner Profile</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 transition shadow-sm">
          <Edit size={16} /> Edit Details
        </button>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Dark Banner */}
        <div className="h-32 bg-[#334155] w-full"></div>
        
        <div className="px-8 pb-8 relative">
          {/* Avatar / Logo */}
          <div className="absolute -top-12 left-8 w-24 h-24 bg-[#0f172a] text-white rounded-2xl flex items-center justify-center text-3xl font-bold border-4 border-white shadow-sm">
            {ownerData.initials}
          </div>
          
          <div className="pt-16">
            <h3 className="text-2xl font-bold text-slate-900">{ownerData.companyName}</h3>
            <p className="text-slate-500 font-medium mt-1">{ownerData.tagline}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-10 pt-8 border-t border-slate-100">
            {/* Contact Information */}
            <div className="space-y-6">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <User size={14} /> Contact Information
              </h4>
              
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                    <User size={14} /> Primary Contact
                  </div>
                  <p className="text-sm font-bold text-slate-900">{ownerData.primaryContact}</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                    <Mail size={14} /> Business Email
                  </div>
                  <p className="text-sm font-bold text-slate-900">{ownerData.email}</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                    <Phone size={14} /> Office Phone
                  </div>
                  <p className="text-sm font-bold text-slate-900">{ownerData.phone}</p>
                </div>
              </div>
            </div>

            {/* Business Details */}
            <div className="space-y-6">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Building2 size={14} /> Business Details
              </h4>
              
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                    <MapPin size={14} /> Registered Address
                  </div>
                  <p className="text-sm font-bold text-slate-900 whitespace-pre-line">{ownerData.address}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                      <FileDigit size={14} /> GSTIN
                    </div>
                    <p className="text-sm font-bold text-slate-900">{ownerData.gstin}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                      <FileDigit size={14} /> PAN
                    </div>
                    <p className="text-sm font-bold text-slate-900">{ownerData.pan}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Master Document Vault Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <FileText className="text-slate-700" size={20} /> Master Document Vault
            </h3>
            <p className="text-sm text-slate-500 mt-1">Manage your business registrations and property title deeds.</p>
          </div>
          <button className="flex items-center justify-center gap-2 px-5 py-2.5 bg-[#5b52f6] text-white rounded-xl text-sm font-bold hover:bg-indigo-600 transition shadow-md shadow-indigo-200">
            <UploadCloud size={18} /> Upload Document
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500 text-xs font-bold tracking-wider uppercase border-b border-slate-100">
                <th className="px-6 py-4">Document Name</th>
                <th className="px-6 py-4">Related To</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Date Added</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-50">
              {documents.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/80 transition group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-100 text-slate-500 rounded-lg">
                        <FileText size={18} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{doc.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{doc.size}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-700">
                    {doc.relatedTo}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider ${doc.color}`}>
                      {doc.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500 font-medium">
                    {doc.date}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-[#5b52f6] hover:bg-indigo-50 rounded-lg transition">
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