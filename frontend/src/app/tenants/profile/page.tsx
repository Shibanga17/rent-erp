'use client';
import { 
  User, 
  Shield, 
  FileText, 
  Download, 
  UploadCloud, 
  Eye, 
  Droplet, 
  Calendar, 
  Briefcase,
  Phone,
  Mail
} from 'lucide-react';

export default function ProfilePage() {
  const documents = [
    { id: 1, name: 'Aadhaar Card.pdf', type: 'Identity', size: '2.4 MB', date: 'Jan 1, 2026' },
    { id: 2, name: 'University_ID.jpeg', type: 'Identity', size: '1.1 MB', date: 'Jan 1, 2026' },
    { id: 3, name: 'Signed_Lease_Agreement.pdf', type: 'Legal', size: '4.8 MB', date: 'Jan 2, 2026' },
    { id: 4, name: 'Police_Verification.pdf', type: 'Background', size: '3.2 MB', date: 'Jan 15, 2026' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">My Profile</h2>
        <button className="bg-white border border-slate-200 text-slate-700 px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-50 transition shadow-sm">
          Edit Profile
        </button>
      </div>

      {/* Main Profile Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Header Banner */}
        <div className="h-36 bg-gradient-to-r from-[#5b52f6] to-indigo-400"></div>
        
        <div className="px-8 pb-10 relative">
          
          {/* Profile Picture & Name - UPDATED ALIGNMENT */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-6 -mt-14 mb-10">
            <div className="relative">
              <div className="w-28 h-28 rounded-2xl bg-white p-1.5 shadow-sm border border-slate-100">
                <div className="w-full h-full bg-gradient-to-br from-indigo-50 to-indigo-100/50 rounded-xl flex items-center justify-center text-5xl font-bold text-[#5b52f6]">
                  S
                </div>
              </div>
            </div>
            <div className="pb-2">
              <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">Shibanga</h3>
              <p className="text-slate-500 font-medium mt-1">Computer Science Student • Tenant at Trident</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Personal Details */}
            <div className="space-y-6">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
                <User size={16} className="text-[#5b52f6]" /> Personal Details
              </h4>
              
              <div className="grid grid-cols-2 gap-y-7 gap-x-4">
                <div className="col-span-2">
                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-1.5"><Mail size={14}/> Email</p>
                  <p className="text-sm font-medium text-slate-900 flex items-center gap-2">
                    shibanga@example.com <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">Verified</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-1.5"><Phone size={14}/> Phone</p>
                  <p className="text-sm font-medium text-slate-900">+91 98765 43210</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-1.5"><Briefcase size={14}/> Occupation</p>
                  <p className="text-sm font-medium text-slate-900">Student</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-1.5"><Calendar size={14}/> Date of Birth</p>
                  <p className="text-sm font-medium text-slate-900">Oct 14, 2005 (Age 21)</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-1.5"><Droplet size={14}/> Blood Group</p>
                  <p className="text-sm font-bold text-red-500">O+</p>
                </div>
              </div>
            </div>

            {/* Emergency & Security */}
            <div className="space-y-6">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
                <Shield size={16} className="text-[#5b52f6]" /> Emergency Contact
              </h4>
              
              <div className="space-y-6">
                <div className="bg-red-50/50 p-5 rounded-2xl border border-red-100">
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <p className="text-xs text-slate-500 font-semibold uppercase mb-1">Contact Name</p>
                      <p className="text-sm font-bold text-slate-900">Mother</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-semibold uppercase mb-1">Relationship</p>
                      <p className="text-sm font-medium text-slate-900">Parent</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-xs text-slate-500 font-semibold uppercase mb-1">Emergency Phone</p>
                      <p className="text-sm font-bold text-red-600 flex items-center gap-2">
                        +91 99887 76655
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button className="text-[#5b52f6] text-sm font-semibold hover:underline flex items-center gap-1.5">
                    <Shield size={16} /> Change Account Password
                  </button>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>

      {/* Document Vault Section */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mt-6">
        <div className="p-6 md:px-8 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <FileText className="text-[#5b52f6]" size={20} /> Document Vault
            </h3>
            <p className="text-sm text-slate-500 mt-1">Securely view and manage your uploaded documents.</p>
          </div>
          <button className="flex items-center gap-2 bg-[#5b52f6] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-600 transition shadow-sm">
            <UploadCloud size={16} />
            Upload File
          </button>
        </div>

        <div className="p-2 md:p-4">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-slate-400 text-xs uppercase tracking-wider border-b border-slate-100">
                <th className="px-6 py-4 font-semibold">Document Name</th>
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
                      <div className="p-2.5 bg-indigo-50 text-[#5b52f6] rounded-xl">
                        <FileText size={18} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{doc.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{doc.size}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-semibold tracking-wide">
                      {doc.type}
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