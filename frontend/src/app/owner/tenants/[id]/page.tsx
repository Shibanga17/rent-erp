'use client';
import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, Phone, Mail, User, GraduationCap, Briefcase, 
  ShieldAlert, FileText, Download, Eye, Loader2, MapPin, CreditCard 
} from 'lucide-react';

export default function TenantProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const tenantId = resolvedParams.id;

  const [tenant, setTenant] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState("");

  // 1. Fetch real tenant data from your backend
  useEffect(() => {
    const fetchTenantData = async () => {
      try {
        const token = localStorage.getItem('access_token'); 
        
        // Fetch all tenants (or a specific tenant route if you have one)
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/owner-tenant`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (!res.ok) throw new Error('Failed to load tenant data');
        
        const data = await res.json();
        
        // Find the specific tenant by ID
        const foundTenant = data.find((t: any) => t._id === tenantId);
        if (!foundTenant) throw new Error('Tenant not found in database');

        setTenant(foundTenant);
      } catch (err: any) {
        console.error(err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTenantData();
  }, [tenantId]);

  // 2. Download Lease Function
  const handleDownloadLease = async () => {
    try {
      setIsDownloading(true);
      const token = localStorage.getItem('access_token'); 
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/owner-tenant/${tenantId}/lease`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (!response.ok) throw new Error('Failed to download lease');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      // Fixed the download name fallback
      link.setAttribute('download', `Lease-Agreement-${tenant.user?.name?.replace(/\s+/g, '-') || 'Tenant'}.pdf`); 
      
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading PDF:", error);
      alert("Could not download the lease. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  // Show loading spinner while fetching data
  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-[#5b52f6]">
        <Loader2 className="animate-spin" size={40} />
      </div>
    );
  }

  // Show error if tenant isn't found
  if (error || !tenant) {
    return (
      <div className="max-w-6xl mx-auto mt-10 text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Oops!</h2>
        <p className="text-slate-600 mb-6">{error || "Could not load tenant details."}</p>
        <Link href="/owner/tenants" className="text-[#5b52f6] font-bold hover:underline">
          &larr; Back to Tenants
        </Link>
      </div>
    );
  }

  // FIXED: Safely extract Name, Phone, and Email from the populated `user` object
  const rawName = tenant.user?.name || tenant.name || (tenant.firstName ? `${tenant.firstName} ${tenant.lastName || ''}`.trim() : null);
  const fullName = rawName || 'Unknown Tenant';
  
  const initials = fullName !== 'Unknown Tenant' 
    ? fullName.split(' ').slice(0, 2).map((n: string) => n[0]).join('').toUpperCase() 
    : 'U';

  const displayPhone = tenant.phone || tenant.user?.phone || 'N/A';
  const displayEmail = tenant.email || tenant.user?.email || 'N/A';

  const propertyName = tenant.propertyId?.title || 'Unknown Property';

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
              {initials}
            </div>
            <h3 className="text-xl font-bold text-slate-900">{fullName}</h3>
            <p className="text-sm font-medium text-slate-500 mt-1">{tenant.occupationDetail || 'Tenant'}</p>
            
            <div className="flex justify-center mt-4">
              <span className="px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 bg-emerald-100 text-emerald-700 w-max">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                {tenant.status || 'Active'}
              </span>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex justify-center gap-6">
              <a href={`tel:${displayPhone}`} className="w-12 h-12 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-[#5b52f6] hover:text-white hover:border-[#5b52f6] transition">
                <Phone size={20} />
              </a>
              <a href={`mailto:${displayEmail}`} className="w-12 h-12 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-[#5b52f6] hover:text-white hover:border-[#5b52f6] transition">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Lease Summary Card */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Lease Details</h4>
              
              <button 
                onClick={handleDownloadLease}
                disabled={isDownloading}
                className="flex items-center gap-1.5 text-xs font-bold text-[#5b52f6] hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg transition disabled:opacity-50"
              >
                {isDownloading ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
                {isDownloading ? 'Generating...' : 'Get Lease PDF'}
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase">Property</p>
                <p className="text-sm font-bold text-slate-900">{propertyName} (Unit: {tenant.roomNumber || 'N/A'})</p>
              </div>
              <div className="flex justify-between">
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">Monthly Rent</p>
                  <p className="text-sm font-bold text-emerald-600">₹{tenant.monthlyRent}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">Deposit Paid</p>
                  <p className="text-sm font-bold text-slate-900">₹{tenant.securityDepositPaid}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase">Lease Timeline</p>
                <p className="text-sm font-medium text-slate-700">
                  {tenant.moveInDate ? new Date(tenant.moveInDate).toLocaleDateString() : 'N/A'} - {tenant.leaseEndDate ? new Date(tenant.leaseEndDate).toLocaleDateString() : 'N/A'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Info & Documents */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-8">
            
            {/* Real Personal Details */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                <User size={16} className="text-slate-500" /> Personal Details
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Phone</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{displayPhone}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Email</p>
                  <p className="text-sm font-medium text-slate-900 mt-1 truncate pr-2" title={displayEmail}>{displayEmail}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Nationality</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.nationality || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Government ID</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.governmentId || 'Not Provided'}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-slate-500 font-semibold">Permanent Address</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">
                    {tenant.address ? `${tenant.address}, ${tenant.city}, ${tenant.state} ${tenant.pincode}` : 'N/A'}
                  </p>
                </div>
              </div>
            </div>

            {/* Real Occupation Details */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                <Briefcase size={16} className="text-slate-500" /> Occupation Details
              </h4>
              <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Company / College Name</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.companyCollegeName || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Occupation Detail</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.occupationDetail || 'N/A'}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-slate-500 font-semibold">Company / College Address</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.companyCollegeAddress || 'N/A'}</p>
                </div>
              </div>
            </div>

            {/* Real Emergency Contact */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                <ShieldAlert size={16} className="text-slate-500" /> Emergency Contact
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Contact Name</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.emergencyContactName || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Relationship</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.emergencyRelationship || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Phone</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{tenant.emergencyContactPhone || 'N/A'}</p>
                </div>
              </div>
            </div>

          </div>

          {/* Tenant Document Vault */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <FileText className="text-slate-700" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Uploaded Documents</h3>
            </div>
            <div className="p-6">
              {(!tenant.documentUrls || tenant.documentUrls.length === 0) ? (
                <p className="text-sm text-slate-500 text-center py-4">No documents have been uploaded for this tenant yet.</p>
              ) : (
                <table className="w-full text-left border-collapse">
                  <tbody className="text-sm divide-y divide-slate-50">
                    {/* Map through real documents if they exist */}
                    {tenant.documentUrls.map((docUrl: string, idx: number) => (
                      <tr key={idx} className="hover:bg-slate-50 transition group">
                        <td className="py-4">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-indigo-50 text-[#5b52f6] rounded-xl flex items-center justify-center">
                              <FileText size={18} />
                            </div>
                            <div>
                              <p className="font-bold text-slate-900">Document {idx + 1}</p>
                              <Link href={docUrl} target="_blank" className="text-xs text-[#5b52f6] hover:underline">View File</Link>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}