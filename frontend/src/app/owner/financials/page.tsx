'use client';
import { Bell, CheckCircle2, AlertCircle, Download, FileText } from 'lucide-react';

export default function SimplifiedFinancialsPage() {
  // Simplified mock data, sorted to always show pending/overdue at the top
  const transactions = [
    { 
      id: 1, 
      name: 'Vikram Singh', 
      property: 'Sunrise Apts (Flat 4B)', 
      amount: '₹ 22,000', 
      type: 'August Rent', 
      status: 'Needs Action', 
      dateText: 'Due since Aug 1' 
    },
    { 
      id: 2, 
      name: 'Priya Sharma', 
      property: 'Trident (Room 205)', 
      amount: '₹ 1,240', 
      type: 'July Electricity', 
      status: 'Needs Action', 
      dateText: 'Due since Jul 10' 
    },
    { 
      id: 3, 
      name: 'Aarav Patel', 
      property: 'Trident (Room 101)', 
      amount: '₹ 15,000', 
      type: 'July Rent', 
      status: 'Paid', 
      dateText: 'Paid on Jul 1' 
    },
    { 
      id: 4, 
      name: 'Rahul Sharma', 
      property: 'Sunrise Apts (Flat 4B)', 
      amount: '₹ 22,000', 
      type: 'July Rent', 
      status: 'Paid', 
      dateText: 'Paid on Jul 1' 
    },
  ];

  const pendingCount = transactions.filter(t => t.status === 'Needs Action').length;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      
      {/* 1. Page Header (Very Simple) */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900">Payments & Collections</h2>
          <p className="text-lg text-slate-500 mt-1">Manage your incoming rent easily.</p>
        </div>
        <button className="flex items-center gap-2 bg-white border-2 border-slate-200 text-slate-700 px-5 py-3 rounded-xl font-bold hover:bg-slate-50 transition shadow-sm">
          <Download size={20} />
          Download Statement
        </button>
      </div>

      {/* 2. The "Focus Area" - What needs attention right now */}
      <div className="bg-amber-50 rounded-3xl border-2 border-amber-200 shadow-sm p-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 text-amber-600 rounded-full mb-4">
          <AlertCircle size={32} />
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900 mb-2">
          You have {pendingCount} tenants who haven't paid yet.
        </h3>
        <p className="text-lg text-slate-600 mb-8">
          Total pending amount is <strong className="text-amber-700 font-black text-xl">₹ 23,240</strong>.
        </p>
        
        {/* The Magic One-Click Button */}
        <button className="w-full sm:w-auto mx-auto flex items-center justify-center gap-3 bg-amber-500 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-amber-600 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">
          <Bell size={24} />
          Send Reminder to All {pendingCount} Tenants
        </button>
      </div>

      {/* 3. The Digital Passbook (Large, readable rows instead of a complex table) */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-4 px-2">Payment Details</h3>
        
        <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-sm overflow-hidden flex flex-col divide-y-2 divide-slate-100">
          
          {transactions.map((transaction) => (
            <div 
              key={transaction.id} 
              className={`p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition ${
                transaction.status === 'Needs Action' ? 'bg-white' : 'bg-slate-50 opacity-90'
              }`}
            >
              
              {/* Left Side: Who and What */}
              <div className="flex items-start gap-5">
                {transaction.status === 'Needs Action' ? (
                  <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 mt-1">
                    <AlertCircle size={24} />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-1">
                    <CheckCircle2 size={24} />
                  </div>
                )}
                
                <div>
                  <h4 className="text-2xl font-bold text-slate-900">{transaction.name}</h4>
                  <p className="text-lg font-medium text-slate-600 mt-1">{transaction.type} • {transaction.property}</p>
                  <p className={`text-base font-bold mt-2 ${
                    transaction.status === 'Needs Action' ? 'text-amber-600' : 'text-slate-500'
                  }`}>
                    {transaction.dateText}
                  </p>
                </div>
              </div>

              {/* Right Side: Money and Actions */}
              <div className="flex flex-col sm:items-end gap-4 border-t-2 border-slate-100 pt-6 sm:border-0 sm:pt-0">
                <div className="text-3xl font-black text-slate-900">
                  {transaction.amount}
                </div>
                
                {transaction.status === 'Needs Action' ? (
                  <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white border-2 border-amber-200 text-amber-700 px-6 py-3 rounded-xl text-lg font-bold hover:bg-amber-50 transition">
                    <Bell size={20} />
                    Remind Now
                  </button>
                ) : (
                  <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white border-2 border-slate-200 text-slate-600 px-6 py-3 rounded-xl text-lg font-bold hover:bg-slate-50 transition">
                    <FileText size={20} />
                    View Receipt
                  </button>
                )}
              </div>

            </div>
          ))}
          
        </div>
      </div>

    </div>
  );
}