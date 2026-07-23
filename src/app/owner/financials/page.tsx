'use client';
import { useState } from 'react';
import { IndianRupee, ArrowUpRight, ArrowDownRight, Download, BellRing } from 'lucide-react';

export default function FinancialsPage() {
  const [activeTab, setActiveTab] = useState('ALL');

  // Updated to track tenant collections instead of general income/expense
  const allCollections = [
    { id: 1, tenant: 'Aarav Patel', unit: 'Trident 101', desc: 'July Rent', category: 'RENT', date: 'Jul 01, 2026', amount: '₹ 15,000', status: 'Paid' },
    { id: 2, tenant: 'Shibanga', unit: 'Trident 302', desc: 'July Rent', category: 'RENT', date: 'Jul 01, 2026', amount: '₹ 15,000', status: 'Paid' },
    { id: 3, tenant: 'Vikram Singh', unit: 'Sunshine 4B', desc: 'August Rent', category: 'RENT', date: 'Aug 01, 2026', amount: '₹ 22,000', status: 'Pending' },
    { id: 4, tenant: 'Priya Sharma', unit: 'Trident 205', desc: 'July Electricity', category: 'ELECTRICITY', date: 'Jul 10, 2026', amount: '₹ 1,240', status: 'Overdue' },
    { id: 5, tenant: 'Amit Kumar', unit: 'Oakwood 5', desc: 'July Water', category: 'WATER', date: 'Jul 05, 2026', amount: '₹ 450', status: 'Paid' },
    { id: 6, tenant: 'Rohan Sharma', unit: 'Trident 102', desc: 'July Electricity', category: 'ELECTRICITY', date: 'Jul 10, 2026', amount: '₹ 1,100', status: 'Pending' },
  ];

  const tabs = ['ALL', 'RENT', 'ELECTRICITY', 'WATER'];

  const filteredCollections = activeTab === 'ALL' 
    ? allCollections 
    : allCollections.filter(item => item.category === activeTab);

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Collections Overview</h2>
        <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition shadow-sm">
          <Download size={16} /> Export Report
        </button>
      </div>

      {/* Owner Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Total Expected (July)</h3>
          <div className="text-3xl font-extrabold text-slate-900">₹ 8,15,000</div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Total Collected</h3>
          <div className="text-3xl font-extrabold text-emerald-600 flex items-center gap-2">
            <ArrowUpRight size={24} /> ₹ 6,40,000
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Pending Dues</h3>
          <div className="text-3xl font-extrabold text-amber-500 flex items-center gap-2">
            <ArrowDownRight size={24} /> ₹ 1,75,000
          </div>
        </div>
      </div>

      {/* Collections Table with Tab Navigation */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        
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
                <th className="px-6 py-4 font-semibold">Tenant & Unit</th>
                <th className="px-6 py-4 font-semibold">Bill Details</th>
                <th className="px-6 py-4 font-semibold">Due Date</th>
                <th className="px-6 py-4 font-semibold">Amount</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-100">
              {filteredCollections.length > 0 ? (
                filteredCollections.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-900">{item.tenant}</p>
                      <p className="text-xs text-slate-500">{item.unit}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-900">{item.desc}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold uppercase tracking-wider">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{item.date}</td>
                    <td className="px-6 py-4 font-bold text-slate-900">
                      {item.amount}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1.5 rounded-lg text-[11px] uppercase tracking-wider font-bold ${
                        item.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 
                        item.status === 'Overdue' ? 'bg-red-100 text-red-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {item.status === 'Paid' ? (
                        <button 
                          className="text-[#5b52f6] hover:bg-indigo-50 p-2 rounded-md transition inline-flex"
                          title="Download Receipt"
                        >
                          <Download size={18} />
                        </button>
                      ) : (
                        <button 
                          className="bg-white border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-slate-50 hover:border-slate-300 transition shadow-sm inline-flex items-center gap-1.5"
                        >
                          <BellRing size={14} /> Remind
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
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