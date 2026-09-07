'use client';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Building, Wallet, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

function LeaseForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const userId = searchParams.get('userId');

  // --- STATE ---
  const [properties, setProperties] = useState<any[]>([]);
  const [isLoadingProps, setIsLoadingProps] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    propertyId: "",
    roomNumber: "",
    monthlyRent: "",
    startDate: "",
    endDate: "",
  });

  // --- 1. FETCH PROPERTIES ---
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const token = localStorage.getItem("access_token");
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/property/my`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setProperties(data);
        }
      } catch (err) {
        console.error("Failed to load properties:", err);
      } finally {
        setIsLoadingProps(false);
      }
    };
    fetchProperties();
  }, []);

  // --- 2. SUBMIT LEASE ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) {
      setError("No tenant selected. Please go back and search for a tenant.");
      return;
    }
    if (!formData.propertyId || !formData.monthlyRent) {
      setError("Property and Monthly Rent are required.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const token = localStorage.getItem("access_token");
      
      // We are sending the userId we found in Step 1, along with the lease details!
      const payload = {
        userId: userId,
        propertyId: formData.propertyId,
        roomNumber: formData.roomNumber,
        monthlyRent: Number(formData.monthlyRent),
        leaseStart: formData.startDate,
        leaseEnd: formData.endDate,
      };

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tenants/assign-lease`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to create lease.");
      }

      // Success! Send them back to the tenants list
      router.push('/owner/tenants');
      router.refresh();

    } catch (err: any) {
      setError(err.message);
      setIsSubmitting(false);
    }
  };

  if (!userId) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-3xl border border-rose-200 shadow-sm">
        <AlertCircle size={48} className="text-rose-500 mb-4" />
        <h3 className="text-xl font-bold text-slate-800 mb-2">Missing Tenant ID</h3>
        <p className="text-slate-500 mb-6">You need to search for and verify a tenant before creating a lease.</p>
        <Link href="/owner/tenants/add" className="bg-[#5b52f6] text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-600 transition">
          Go Back to Search
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      
      {error && (
        <div className="p-4 bg-rose-50 text-rose-600 border border-rose-200 rounded-xl text-sm font-medium flex items-center gap-2">
          <AlertCircle size={16} /> {error}
        </div>
      )}

      {/* ASSIGN PROPERTY CARD */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Building size={20} className="text-[#5b52f6]" /> 
          Assign Property
        </h3>
        
        <div className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Select Property *</label>
            {isLoadingProps ? (
              <div className="flex items-center gap-2 text-sm text-slate-500 py-3">
                <Loader2 size={16} className="animate-spin" /> Loading properties...
              </div>
            ) : (
              <select 
                value={formData.propertyId}
                onChange={(e) => setFormData({...formData, propertyId: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 focus:border-[#5b52f6] transition"
                required
              >
                <option value="">Choose a property...</option>
                {properties.map(p => (
                  <option key={p._id} value={p._id}>{p.title}</option>
                ))}
              </select>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Unit / Room *</label>
            <input 
              type="text" 
              placeholder="e.g. 101 or Unit A"
              value={formData.roomNumber}
              onChange={(e) => setFormData({...formData, roomNumber: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 focus:border-[#5b52f6] transition"
              required
            />
          </div>
        </div>
      </div>

      {/* LEASE FINANCIALS CARD */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Wallet size={20} className="text-[#5b52f6]" /> 
          Lease Financials
        </h3>
        
        <div className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Monthly Rent (₹) *</label>
            <input 
              type="number" 
              placeholder="e.g. 15000"
              value={formData.monthlyRent}
              onChange={(e) => setFormData({...formData, monthlyRent: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-lg font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 focus:border-[#5b52f6] transition"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Start Date</label>
              <input 
                type="date" 
                value={formData.startDate}
                onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 focus:border-[#5b52f6] transition"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">End Date</label>
              <input 
                type="date" 
                value={formData.endDate}
                onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 focus:border-[#5b52f6] transition"
              />
            </div>
          </div>
        </div>
      </div>

      <button 
        type="submit" 
        disabled={isSubmitting}
        className="w-full bg-[#5b52f6] text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-indigo-600 transition shadow-md flex items-center justify-center gap-2 disabled:opacity-70"
      >
        {isSubmitting ? (
          <><Loader2 size={24} className="animate-spin" /> Finalizing Lease...</>
        ) : (
          <><CheckCircle2 size={24} /> Create Lease & Assign Tenant</>
        )}
      </button>

    </form>
  );
}

// Wrapping the entire page in a Suspense boundary for Next.js routing requirements
export default function AddLeasePage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-16">
      <div className="flex items-center gap-4">
        <Link 
          href="/owner/tenants/add"
          className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition shadow-sm"
        >
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Finalize Lease Details</h2>
          <p className="text-sm text-slate-500 mt-1">Step 2: Assign the property and set the monthly rent.</p>
        </div>
      </div>

      <Suspense fallback={<div className="flex justify-center p-12"><Loader2 className="animate-spin text-[#5b52f6]" size={40} /></div>}>
        <LeaseForm />
      </Suspense>
    </div>
  );
}