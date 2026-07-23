'use client';
import { useState } from 'react';
import { Download } from 'lucide-react'; // Removed CreditCard since we removed the top button

export default function PaymentsPage() {
  const [activeTab, setActiveTab] = useState('ALL');

  const allPayments = [
    { id: 1, type: 'August Rent', category: 'RENT', date: 'Aug 1, 2026', amount: '₹ 15,000', status: 'Pending' },
    { id: 2, type: 'July Electricity Bill', category: 'ELECTRICITY', date: 'Jul 10, 2026', amount: '₹ 1,240', status: 'Pending' },
    { id: 3, type: 'July Water Bill', category: 'WATER', date: 'Jul 5, 2026', amount: '₹ 450', status: 'Paid' },
    { id: 4, type: 'July Rent', category: 'RENT', date: 'Jul 1, 2026', amount: '₹ 15,000', status: 'Paid' },
    { id: 5, type: 'June Electricity Bill', category: 'ELECTRICITY', date: 'Jun 10, 2026', amount: '₹ 1,100', status: 'Paid' },
    { id: 6, type: 'June Rent', category: 'RENT', date: 'Jun 1, 2026', amount: '₹ 15,000', status: 'Paid' },
  ];

  const tabs = ['ALL', 'ELECTRICITY', 'WATER', 'RENT'];

  const filteredPayments = activeTab === 'ALL' 
    ? allPayments 
    : allPayments.filter(payment => payment.category === activeTab);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Payments & Billing</h2>
        {/* The global Make a Payment button has been removed from here */}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50/50">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-sm font-semibold tracking-wider transition-colors border-r border-slate-200 ${
                activeTab === tab 
                  ? 'bg-white text-[#5b52f6] shadow-[inset_0_-2px_0_0_#5b52f6]' 
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
              }`}
            >
              {tab}
            </button>
          ))}
          <div className="flex-1 border-b border-slate-200 bg-slate-50/50"></div>
        </div>
        
        {/* Filtered Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white text-slate-400 text-xs uppercase tracking-wider border-b border-slate-200">
                <th className="px-6 py-4 font-semibold">Description</th>
                <th className="px-6 py-4 font-semibold">Date Due / Paid</th>
                <th className="px-6 py-4 font-semibold">Amount</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Receipt / Action</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-100">
              {filteredPayments.length > 0 ? (
                filteredPayments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-slate-50 transition">
                    <td className="px-6 py-4 font-medium text-slate-900">{payment.type}</td>
                    <td className="px-6 py-4 text-slate-600">{payment.date}</td>
                    <td className="px-6 py-4 text-slate-900 font-medium">{payment.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[11px] uppercase tracking-wider font-bold ${
                        payment.status === 'Paid' 
                          ? 'bg-emerald-100 text-emerald-700' 
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {payment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {payment.status === 'Paid' ? (
                        <button 
                          className="text-[#5b52f6] hover:bg-indigo-50 p-2 rounded-md transition inline-flex"
                          title="Download Receipt"
                        >
                          <Download size={18} />
                        </button>
                      ) : (
                        <button 
                          className="bg-[#5b52f6] text-white px-4 py-1.5 rounded-lg text-xs font-semibold hover:bg-indigo-600 transition shadow-sm inline-flex items-center"
                        >
                          Pay Now
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                    No {activeTab.toLowerCase()} records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}