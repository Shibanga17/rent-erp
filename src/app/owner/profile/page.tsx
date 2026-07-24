'use client';
import { 
  User, 
  Building2, 
  FileText, 
  Download, 
  UploadCloud, 
  Eye, 
  Phone,
  Mail,
  MapPin,
  Edit2
} from 'lucide-react';

export default function OwnerProfilePage() {
  const documents = [
    { id: 1, name: 'PAN_Card.pdf', category: 'Personal ID', relatedTo: 'Owner', size: '1.2 MB', date: 'Jan 10, 2026' },
    { id: 2, name: 'GST_Registration.pdf', category: 'Business', relatedTo: 'Prime Realty', size: '2.1 MB', date: 'Jan 12, 2026' },
    { id: 3, name: 'Trident_Title_Deed.pdf', category: 'Property Deed', relatedTo: 'Trident Hostel', size: '5.8 MB', date: 'Feb 05, 2026' },
    { id: 4, name: 'Sunshine_Registration.pdf', category: 'Property Deed', relatedTo: 'Sunshine Apartments', size: '4.2 MB', date: 'Mar 18, 2026' },
    { id: 5, name: 'Oakwood_Lease_Template.docx', category: 'Template', relatedTo: 'Oakwood Co-living', size: '850 KB', date: 'Apr 02, 2026' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Owner Profile</h2>
        <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-50 transition shadow-sm">
          <Edit2 size={16} /> Edit Details
        </button>
      </div>

      {/* Main Profile Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Header Banner */}
        <div className="h-36 bg-gradient-to-r from-slate-800 to-slate-600"></div>
        
        <div className="px-8 md:px-12 pb-10">
          
          {/* Avatar and Name Row - Fixed Layout */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 -mt-14 mb-10 relative z-10">
            {/* Avatar with nice white border padding */}
            <div className="w-28 h-28 rounded-2xl bg-white p-1.5 shadow-sm border border-slate-100 shrink-0">
              <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl flex items-center justify-center text-4xl font-bold text-white">
                PR
              </div>
            </div>
            
            {/* Text sitting next to avatar - Pushed down below the banner */}
            <div className="sm:pt-16 pb-2">
              <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">Prime Realty</h3>
              <p className="text-slate-500 font-medium mt-1">Property Management & Holdings</p>
            </div>
          </div>

          {/* Details Grid - Cleaned up Typography */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-slate-100 pt-8">
            
            {/* Left Column: Contact Information */}
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2 mb-6">
                <User size={16} /> Contact Information
              </h3>
              
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-1">
                    <User size={14} /> Primary Contact
                  </p>
                  <p className="text-sm font-bold text-slate-900">Rajiv Prime</p>
                </div>
                
                <div>
                  <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-1">
                    <Mail size={14} /> Business Email
                  </p>
                  <p className="text-sm font-bold text-slate-900">admin@primerealty.com</p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-1">
                    <Phone size={14} /> Office Phone
                  </p>
                  <p className="text-sm font-bold text-slate-900">+91 98765 00000</p>
                </div>
              </div>
            </div>

            {/* Right Column: Business Details */}
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2 mb-6">
                <Building2 size={16} /> Business Details
              </h3>
              
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-1">
                    <MapPin size={14} /> Registered Address
                  </p>
                  <p className="text-sm font-bold text-slate-900 leading-relaxed">
                    404 Business Tower, Tech Park Road<br/>
                    City Center, 110001
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-1">
                      <FileText size={14} /> GSTIN
                    </p>
                    <p className="text-sm font-bold text-slate-900">22AAAAA0000A1Z5</p>
                  </div>
                  
                  <div>
                    <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-1">
                      <FileText size={14} /> PAN
                    </p>
                    <p className="text-sm font-bold text-slate-900">ABCDE1234F</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Owner Document Vault Section */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mt-6">
        <div className="p-6 md:px-8 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <FileText className="text-slate-700" size={20} /> Master Document Vault
            </h3>
            <p className="text-sm text-slate-500 mt-1">Manage your business registrations and property title deeds.</p>
          </div>
          <button className="flex items-center justify-center gap-2 bg-[#5b52f6] text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-600 transition shadow-md shadow-indigo-200 shrink-0">
            <UploadCloud size={16} />
            Upload Document
          </button>
        </div>

        <div className="p-2 md:p-4 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="text-slate-400 text-xs uppercase tracking-wider border-b border-slate-100">
                <th className="px-6 py-4 font-semibold">Document Name</th>
                <th className="px-6 py-4 font-semibold">Related To</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Date Added</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-50">
              {documents.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50 transition group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="p-2.5 bg-slate-100 text-slate-600 rounded-xl">
                        <FileText size={18} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{doc.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{doc.size}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-700">
                    {doc.relatedTo}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide uppercase ${
                      doc.category === 'Property Deed' ? 'bg-indigo-50 text-[#5b52f6]' :
                      doc.category === 'Business' ? 'bg-emerald-50 text-emerald-600' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {doc.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500 font-medium">{doc.date}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-slate-400 hover:text-[#5b52f6] hover:bg-indigo-50 rounded-lg transition" title="View Document">
                        <Eye size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-[#5b52f6] hover:bg-indigo-50 rounded-lg transition" title="Download Document">
                        <Download size={18} />
                      </button>
                    </div>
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