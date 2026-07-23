'use client';
import { use } from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Phone, 
  Mail, 
  User, 
  GraduationCap, 
  Briefcase, 
  ShieldAlert, 
  FileText,
  Download,
  Eye,
  CheckCircle2
} from 'lucide-react';

// Update 1: Change the type of params to be a Promise
export default function TenantProfilePage({ params }: { params: Promise<{ id: string }> }) {
  // Update 2: Unwrap the params using React.use()
  const resolvedParams = use(params);

  // In a real application, you would fetch the tenant data based on resolvedParams.id
  // Mock data for demonstration:
  const tenant = {
    id: resolvedParams.id,
    name: 'Rahul Sharma',
    status: 'Active',
    property: 'Sunrise Apts',
    unit: '4B',
    leaseStart: 'Jan 1, 2026',
    leaseEnd: 'Dec 31, 2026',
    rent: '₹ 22,000',
    personal: {
      phone: '+91 98765 43210',
      email: 'rahul@example.com',
      dob: '15 Aug 1998',
      gender: 'Male',
      bloodGroup: 'O+',
    },
    occupation: {
      type: 'Employed', // 'Student' or 'Employed'
      entity: 'TechCorp Solutions', // Company or University Name
      role: 'Software Engineer', // Job Title or Course Name
      incomeRange: '₹60,000 - ₹1,00,000',
    },
    emergency: {
      name: 'Anjali Sharma',
      relationship: 'Mother',
      phone: '+91 98765 11111',
    },
    documents: [
      { id: 1, type: 'Aadhaar Card', name: 'rahul_aadhaar.pdf', verified: true },
      { id: 2, type: 'Employee ID', name: 'techcorp_id.jpg', verified: true },
    ]
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link href="/owner/tenants" className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition shadow-sm">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Tenant Profile</h2>
            <p className="text-sm text-slate-500 mt-1">Comprehensive details and verification documents.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-red-600 rounded-xl text-sm font-bold hover:bg-red-50 transition shadow-sm">
            Terminate Lease
          </button>
          <button className="px-5 py-2.5 bg-[#5b52f6] text-white rounded-xl text-sm font-bold hover:bg-indigo-600 transition shadow-md shadow-indigo-200 flex items-center gap-2">
            <Mail size={16} /> Message Tenant
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Profile Card & Lease Summary */}
        <div className="space-y-6">
          {/* Main Profile Card */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden text-center p-8">
            <div className="w-24 h-24 mx-auto rounded-full bg-indigo-50 text-[#5b52f6] flex items-center justify-center font-bold text-3xl mb-4 shadow-sm border border-indigo-100">
              {tenant.name.split(' ').map(n => n[0]).join('')}
            </div>
            <h3 className="text-xl font-bold text-slate-900">{tenant.name}</h3>
            <p className="text-sm font-medium text-slate-500 mt-1">{tenant.occupation.type}</p>
            
            <div className="flex justify-center mt-4">
              <span className="px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 bg-emerald-100 text-emerald-700 w-max">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                {tenant.status} Tenant
              </span>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex justify-center gap-6">
              <a href={`tel:${tenant.personal.phone}`} className="w-12 h-12 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-[#5b52f6] hover:text-white hover:border-[#5b52f6] transition">
                <Phone size={20} />
              </a>
              <a href={`mailto:${tenant.personal.email}`} className="w-12 h-12 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-[#5b52f6] hover:text-white hover:border-[#5b52f6] transition">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Lease Summary */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-3">Lease Details</h4>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase">Property</p>
                <p className="text-sm font-bold text-slate-900">{tenant.property} (Unit {tenant.unit})</p>
              </div>
              <div className="flex justify-between">
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">Monthly Rent</p>
                  <p className="text-sm font-bold text-emerald-600">{tenant.rent}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">Duration</p>
                  <p className="text-sm font-bold text-slate-900">11 Months</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase">Lease Timeline</p>
                <p className="text-sm font-medium text-slate-700">{tenant.leaseStart} - {tenant.leaseEnd}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Info & Documents */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Detailed Info Grid */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-8">
            
            {/* Personal Details */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                <User size={16} className="text-slate-500" /> Personal Details
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Phone</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.personal.phone}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Email</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.personal.email}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Date of Birth</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.personal.dob}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Gender</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.personal.gender}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Blood Group</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.personal.bloodGroup}</p>
                </div>
              </div>
            </div>

            {/* Occupation Details */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                {tenant.occupation.type === 'Student' ? (
                  <GraduationCap size={16} className="text-slate-500" /> 
                ) : (
                  <Briefcase size={16} className="text-slate-500" />
                )}
                Occupation Details
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
                <div>
                  <p className="text-xs text-slate-500 font-semibold">
                    {tenant.occupation.type === 'Student' ? 'University / College' : 'Company Name'}
                  </p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.occupation.entity}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">
                    {tenant.occupation.type === 'Student' ? 'Course / Degree' : 'Job Title'}
                  </p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.occupation.role}</p>
                </div>
                {tenant.occupation.type !== 'Student' && (
                  <div>
                    <p className="text-xs text-slate-500 font-semibold">Income Bracket</p>
                    <p className="text-sm font-medium text-slate-900 mt-1">{tenant.occupation.incomeRange}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Emergency Contact */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                <ShieldAlert size={16} className="text-slate-500" /> Emergency Contact
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Contact Name</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.emergency.name}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Relationship</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.emergency.relationship}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Phone</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.emergency.phone}</p>
                </div>
              </div>
            </div>

          </div>

          {/* Tenant Document Vault */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <FileText className="text-slate-700" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Verified Documents</h3>
            </div>
            <div className="p-2">
              <table className="w-full text-left border-collapse">
                <tbody className="text-sm divide-y divide-slate-50">
                  {tenant.documents.map((doc) => (
                    <tr key={doc.id} className="hover:bg-slate-50 transition group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-indigo-50 text-[#5b52f6] rounded-xl flex items-center justify-center">
                            <FileText size={18} />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{doc.type}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{doc.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {doc.verified && (
                          <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full w-max">
                            <CheckCircle2 size={14} /> Verified
                          </span>
                        )}
                      </td>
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
      </div>
    </div>
  );
}