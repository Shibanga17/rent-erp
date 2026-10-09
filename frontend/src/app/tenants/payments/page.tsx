'use client';

import { useEffect, useMemo, useState } from 'react';
import { Download, Settings } from 'lucide-react';
import Link from 'next/link';

import { api } from '@/lib/api';

interface Payment {
  _id: string;
  type: 'RENT' | 'ELECTRICITY' | 'WATER' | 'PARKING' | 'OTHER';
  description: string;
  amount: number;
  dueDate: string;
  status: 'PENDING' | 'PENDING_APPROVAL' | 'PAID';
  receiptUrl?: string;
}

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('ALL');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    loadBills();
  }, []);

  async function loadBills() {
    try {
      const data = await api('/bills');
      setPayments(data as Payment[]);
    } catch (err) {
      console.error(err);
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Unable to load bills.');
      }
    } finally {
      setLoading(false);
    }
  }

  // Temporary developer function to trigger the backend cron job
  async function handleGenerateDemoBills() {
    setIsGenerating(true);
    try {
      await api('/bills/generate', { method: 'POST' });
      await loadBills(); // Reload the table!
    } catch (err) {
      console.error(err);
      alert('Failed to generate demo bills.');
    } finally {
      setIsGenerating(false);
    }
  }

  const tabs = ['ALL', 'RENT', 'ELECTRICITY', 'WATER', 'PARKING'];

  const filteredPayments = useMemo(() => {
    if (activeTab === 'ALL') {
      return payments;
    }
    return payments.filter((bill) => bill.type === activeTab);
  }, [payments, activeTab]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-[#5b52f6] animate-spin mx-auto mb-5" />
          <p className="text-slate-500">Loading Bills...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <h2 className="font-bold text-red-700">Failed to load bills</h2>
        <p className="mt-2 text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Payments & Billing</h2>
        
        <button 
          onClick={handleGenerateDemoBills}
          disabled={isGenerating}
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg text-sm font-semibold hover:bg-slate-700 disabled:opacity-50"
        >
          <Settings size={16} />
          {isGenerating ? 'GENERATING...' : 'GENERATE BILL'}
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-sm font-semibold tracking-wider transition-colors border-r border-slate-200 ${
                activeTab === tab
                  ? 'bg-white text-[#5b52f6] shadow-[inset_0_-2px_0_0_#5b52f6]'
                  : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              {tab}
            </button>
          ))}
          <div className="flex-1" />
        </div>

        {/* Bills Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-white border-b border-slate-200 text-slate-400 uppercase text-xs tracking-wider">
                <th className="px-6 py-4 text-left">Description</th>
                <th className="px-6 py-4 text-left">Due Date</th>
                <th className="px-6 py-4 text-left">Amount</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-right">Receipt / Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPayments.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-16 text-center text-slate-500">
                    No bills found for this category.
                  </td>
                </tr>
              ) : (
                filteredPayments.map((bill) => (
                  <tr key={bill._id} className="hover:bg-slate-50 transition">
                    <td className="px-6 py-4 font-medium text-slate-900">{bill.description}</td>
                    <td className="px-6 py-4 text-slate-600">
                      {new Date(bill.dueDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 font-semibold">₹ {bill.amount.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                          bill.status === 'PAID'
                            ? 'bg-emerald-100 text-emerald-700'
                            : bill.status === 'PENDING_APPROVAL'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {bill.status === 'PENDING_APPROVAL' ? 'VERIFYING' : bill.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {bill.status === 'PAID' ? (
                        <button
                          onClick={() => bill.receiptUrl && window.open(bill.receiptUrl, '_blank')}
                          className="text-[#5b52f6] hover:bg-indigo-50 p-2 rounded-md transition inline-flex"
                        >
                          <Download size={18} />
                        </button>
                      ) : bill.status === 'PENDING_APPROVAL' ? (
                        <span className="text-slate-400 text-xs font-medium italic">Processing...</span>
                      ) : (
                        <Link
                          href={`/tenants/payments/${bill._id}`}
                          className="bg-[#5b52f6] text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-indigo-600 transition inline-block"
                        >
                          Pay Now
                        </Link>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}