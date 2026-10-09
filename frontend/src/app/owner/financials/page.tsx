'use client';

import { useState, useEffect } from 'react';
import { IndianRupee, CheckCircle2, Clock, BellRing, Loader2, AlertCircle } from 'lucide-react';
import { api } from '@/lib/api';

// Added utilities array to the interface
interface PropertyLedger {
  id: string;
  propertyName: string;
  unit: string;
  tenantName: string;
  expectedAmount: number;
  rentAmount: number;       
  utilityAmount: number;    
  utilities: { name: string; amount: number }[]; // NEW
  collectedAmount: number;
  pendingAmount: number;
  status: 'PAID' | 'PENDING' | 'PARTIAL';
}

export default function OwnerFinancialsPage() {
  const [ledger, setLedger] = useState<PropertyLedger[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reminding, setReminding] = useState<string | null>(null);

  useEffect(() => {
    fetchLedger();
  }, []);

  async function fetchLedger() {
    try {
      const data = await api('/owners/ledger');
      setLedger(data as PropertyLedger[]);
    } catch (err) {
      console.error(err);
      setError('Could not load the financial ledger from the server.');
    } finally {
      setLoading(false);
    }
  }

  async function handleRemindTenant(tenantId: string, tenantName: string) {
    setReminding(tenantId);
    try {
      await api(`/owners/remind/${tenantId}`, { method: 'POST' });
      alert(`Reminder successfully sent to ${tenantName}!`);
    } catch (err) {
      console.error(err);
      alert(`Failed to send reminder to ${tenantName}.`);
    } finally {
      setReminding(null);
    }
  }

  const totalExpected = ledger.reduce((sum, item) => sum + (item.expectedAmount || 0), 0);
  const totalCollected = ledger.reduce((sum, item) => sum + (item.collectedAmount || 0), 0);
  const totalPending = ledger.reduce((sum, item) => sum + (item.pendingAmount || 0), 0);

  if (loading) {
    return (
      <div className="flex flex-col h-[60vh] justify-center items-center text-[#5b52f6]">
        <Loader2 className="animate-spin mb-4" size={48} />
        <p className="text-slate-500 font-medium">Calculating monthly financials...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Monthly Collection</h1>
        <p className="text-lg text-slate-600 mt-1">Track your expected rent and pending payments for this month.</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl font-medium flex items-center gap-3">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 text-slate-500 mb-4">
            <div className="p-3 bg-slate-100 rounded-lg"><IndianRupee size={24} /></div>
            <h2 className="text-lg font-semibold uppercase tracking-wide">Total Expected</h2>
          </div>
          <p className="text-4xl font-bold text-slate-900">₹ {totalExpected.toLocaleString('en-IN')}</p>
          <p className="text-sm text-slate-500 mt-2">Total bills generated this month</p>
        </div>

        <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200 shadow-sm">
          <div className="flex items-center gap-3 text-emerald-700 mb-4">
            <div className="p-3 bg-emerald-100 rounded-lg"><CheckCircle2 size={24} /></div>
            <h2 className="text-lg font-semibold uppercase tracking-wide">Collected</h2>
          </div>
          <p className="text-4xl font-bold text-emerald-700">₹ {totalCollected.toLocaleString('en-IN')}</p>
          <p className="text-sm text-emerald-600 mt-2">Money received and verified</p>
        </div>

        <div className="bg-red-50 p-6 rounded-2xl border border-red-200 shadow-sm">
          <div className="flex items-center gap-3 text-red-700 mb-4">
            <div className="p-3 bg-red-100 rounded-lg"><Clock size={24} /></div>
            <h2 className="text-lg font-semibold uppercase tracking-wide">Pending</h2>
          </div>
          <p className="text-4xl font-bold text-red-700">₹ {totalPending.toLocaleString('en-IN')}</p>
          <p className="text-sm text-red-600 mt-2">Waiting for tenant payments</p>
        </div>

      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50">
          <h3 className="text-xl font-bold text-slate-800">Property Ledger</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 text-sm uppercase tracking-wider">
                <th className="px-6 py-5 font-semibold">Property & Tenant</th>
                <th className="px-6 py-5 font-semibold">Per Month Bill</th>
                <th className="px-6 py-5 font-semibold">Collected</th>
                <th className="px-6 py-5 font-semibold">Pending</th>
                <th className="px-6 py-5 font-semibold text-right">Status / Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ledger.length === 0 && !error ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500 text-lg">
                    No active tenants or bills found for this month.
                  </td>
                </tr>
              ) : (
                ledger.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50 transition">
                    
                    <td className="px-6 py-5">
                      <p className="text-lg font-bold text-slate-900">{row.propertyName} <span className="text-slate-400 font-medium text-base">({row.unit})</span></p>
                      <p className="text-slate-600 font-medium mt-1">{row.tenantName}</p>
                    </td>

                    {/* UPDATED: Detailed Rent & Utilities breakdown */}
                    <td className="px-6 py-5">
                      <p className="text-xl font-semibold text-slate-800">
                        ₹ {(row.expectedAmount || 0).toLocaleString('en-IN')}
                      </p>
                      
                      <div className="mt-1">
                        <p className="text-sm text-slate-600 font-medium">
                          Rent: ₹{(row.rentAmount || 0).toLocaleString('en-IN')}
                        </p>
                        
                        {row.utilities && row.utilities.length > 0 && (
                          <div className="mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5">
                            {row.utilities.map((util, index) => (
                              <p key={index} className="text-xs text-slate-400">
                                + {util.name}: ₹{(util.amount || 0).toLocaleString('en-IN')}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <p className="text-xl font-bold text-emerald-600">
                        ₹ {(row.collectedAmount || 0).toLocaleString('en-IN')}
                      </p>
                    </td>

                    <td className="px-6 py-5">
                      <p className={`text-xl font-bold ${(row.pendingAmount || 0) > 0 ? 'text-red-600' : 'text-slate-400'}`}>
                        ₹ {(row.pendingAmount || 0).toLocaleString('en-IN')}
                      </p>
                    </td>

                    <td className="px-6 py-5 text-right">
                      {row.status === 'PAID' ? (
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-100 text-emerald-800 rounded-lg text-sm font-bold tracking-wide uppercase">
                          <CheckCircle2 size={18} /> Fully Paid
                        </span>
                      ) : (
                        <button 
                          onClick={() => handleRemindTenant(row.id, row.tenantName)}
                          disabled={reminding === row.id}
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#5b52f6] text-white rounded-lg text-sm font-bold hover:bg-indigo-600 transition shadow-sm disabled:opacity-50"
                        >
                          {reminding === row.id ? (
                            <Loader2 size={16} className="animate-spin" />
                          ) : (
                            <BellRing size={16} />
                          )}
                          {reminding === row.id ? 'Sending...' : 'Remind Tenant'}
                        </button>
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