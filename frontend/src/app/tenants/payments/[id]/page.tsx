'use client';

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, 
  IndianRupee, 
  UploadCloud, 
  CheckCircle2, 
  ShieldCheck,
  Info,
  Loader2
} from 'lucide-react';

export default function TenantCheckoutPage({ params }: { params: Promise<{ id: string }> }) {
  // 1. Unwrap the dynamic route parameter
  const resolvedParams = use(params);
  const billId = resolvedParams.id;

  // 2. Component State
  const [bill, setBill] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [utrNumber, setUtrNumber] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 3. Fetch the real bill data on load
  useEffect(() => {
    const fetchBillDetails = async () => {
      try {
        const token = localStorage.getItem('access_token');
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/bills`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!response.ok) {
          throw new Error('Failed to load bills.');
        }

        const allBills = await response.json();
        const currentBill = allBills.find((b: any) => b._id === billId);

        if (!currentBill) {
          throw new Error('Bill not found or already paid.');
        }

        setBill(currentBill);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBillDetails();
  }, [billId]);

  // 4. Handle UTR Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/bills/${billId}/pay`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ utrNumber }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit transaction.');
      }

      setIsSubmitted(true);
    } catch (err: any) {
      console.error("Payment submission error:", err);
      alert("Could not submit payment. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 5. Loading State
  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-[#5b52f6]">
        <Loader2 className="animate-spin" size={48} />
      </div>
    );
  }

  // 6. Error State
  if (error || !bill) {
    return (
      <div className="max-w-2xl mx-auto mt-12 p-8 bg-red-50 rounded-3xl border border-red-200 text-center">
        <h2 className="text-2xl font-bold text-red-700 mb-2">Unable to Load Bill</h2>
        <p className="text-red-600 mb-6">{error}</p>
        <Link href="/tenants/payments" className="text-[#5b52f6] font-bold hover:underline">
          &larr; Return to Payments
        </Link>
      </div>
    );
  }

  // 7. Success State
  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto mt-12 p-8 bg-white rounded-3xl border border-emerald-200 shadow-sm text-center">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={40} />
        </div>
        <h1 className="text-3xl font-black text-slate-900 mb-2">Payment Submitted!</h1>
        <p className="text-lg text-slate-600 mb-8">
          Your receipt (UTR: {utrNumber}) has been sent to the owner for verification. Your dashboard will update once they approve it.
        </p>
        <Link 
          href="/tenants" 
          className="inline-block px-8 py-4 bg-[#5b52f6] text-white rounded-xl text-lg font-bold hover:bg-indigo-600 transition"
        >
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const totalAmount = bill.amount + (bill.lateFee || 0);

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/tenants" className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition">
          <ArrowLeft size={24} />
        </Link>
        <div>
          <h1 className="text-3xl font-black text-slate-900">Pay Rent</h1>
          <p className="text-lg text-slate-600 mt-1">Follow the steps below to complete your payment.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Column: Bill Details & QR Code */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Amount Due</p>
            <div className="flex items-center gap-2 text-5xl font-black text-slate-900 mb-6">
              <IndianRupee size={40} className="text-slate-400" />
              {totalAmount.toLocaleString('en-IN')}
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-100 text-lg">
              <div className="flex justify-between">
                <span className="text-slate-600">For Month</span>
                <span className="font-bold text-slate-900">
                  {new Date(bill.billingYear, bill.billingMonth - 1).toLocaleString('default', { month: 'long', year: 'numeric' })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Bill Type</span>
                <span className="font-bold text-slate-900">{bill.description}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Due Date</span>
                <span className="font-bold text-red-600">
                  {new Date(bill.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>
              {bill.lateFee > 0 && (
                <div className="flex justify-between text-red-600">
                  <span>Late Fee Included</span>
                  <span className="font-bold">+ ₹{bill.lateFee}</span>
                </div>
              )}
            </div>
          </div>

          <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100 flex items-start gap-4">
            <Info className="text-indigo-600 shrink-0 mt-1" size={24} />
            <p className="text-indigo-900 text-lg">
              <strong>Step 1:</strong> Open GPay, PhonePe, or Paytm on your phone and scan the QR code to pay <strong>₹{totalAmount.toLocaleString('en-IN')}</strong>.
            </p>
          </div>
        </div>

        {/* Right Column: Upload Proof */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col">
          
          <div className="flex-1">
            {/* Owner QR Code Placeholder */}
            <div className="w-48 h-48 mx-auto bg-slate-100 border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center mb-6">
              <p className="text-slate-400 font-bold text-center px-4">Owner's UPI QR Code</p>
              <p className="text-xs text-slate-400 mt-2">(Add property UPI here)</p>
            </div>
            
            <p className="text-center text-lg font-bold text-slate-700 mb-8">
              UPI ID: <span className="text-[#5b52f6]">owner@upi</span>
            </p>

            <form onSubmit={handleSubmit} className="space-y-6 border-t border-slate-100 pt-8">
              <div>
                <label className="block text-lg font-bold text-slate-900 mb-2">
                  Step 2: Enter Transaction ID (UTR)
                </label>
                <input 
                  type="text" 
                  required
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  placeholder="e.g. 312345678901" 
                  className="w-full px-4 py-4 text-lg bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20"
                />
              </div>

              <div>
                <label className="block text-lg font-bold text-slate-900 mb-2">
                  Step 3: Upload Screenshot
                </label>
                <div className="w-full h-32 border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 flex flex-col items-center justify-center text-slate-500 hover:bg-slate-100 hover:border-[#5b52f6] transition cursor-pointer">
                  <UploadCloud size={32} className="mb-2" />
                  <span className="font-bold text-lg">Tap to upload receipt</span>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting || !utrNumber.trim()}
                className="w-full py-4 flex items-center justify-center gap-2 bg-[#5b52f6] text-white rounded-xl text-xl font-black hover:bg-indigo-600 transition shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <Loader2 size={24} className="animate-spin" />
                ) : (
                  <ShieldCheck size={24} />
                )}
                {isSubmitting ? 'Verifying...' : 'Submit Payment'}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}