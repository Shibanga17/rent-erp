import { FileText, Download, CheckCircle2 } from 'lucide-react';

export default function LeasePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">My Lease Agreement</h2>
        <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition shadow-sm">
          <Download size={16} />
          Download PDF
        </button>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-6 mb-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Trident</h3>
            <p className="text-slate-500">Hostel 3, Room 302</p>
          </div>
          <span className="bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-md font-medium text-sm flex items-center gap-1.5">
            <CheckCircle2 size={16} /> Active Lease
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Start Date</p>
            <p className="text-slate-900 font-medium">Jan 1, 2026</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">End Date</p>
            <p className="text-slate-900 font-medium">Dec 31, 2026</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Monthly Rent</p>
            <p className="text-slate-900 font-medium">₹ 15,000</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Security Deposit</p>
            <p className="text-slate-900 font-medium">₹ 45,000</p>
          </div>
        </div>

        <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex items-start gap-4">
          <div className="mt-1 bg-blue-100 p-2 rounded-lg text-blue-600 shrink-0">
            <FileText size={20} />
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-1">Digital Agreement Signed</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              You and the property owner have both digitally signed this lease agreement. All terms and conditions are currently legally binding. Any breaking of this lease requires a 30-day notice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}