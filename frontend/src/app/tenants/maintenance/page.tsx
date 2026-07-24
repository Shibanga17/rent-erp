import { Plus, Wrench, Clock, CheckCircle2 } from 'lucide-react';

export default function MaintenancePage() {
  const requests = [
    { id: 'REQ-102', issue: 'Leaking tap in bathroom', date: 'Jul 20, 2026', status: 'In Progress', type: 'Plumbing' },
    { id: 'REQ-085', issue: 'AC cooling issue', date: 'May 12, 2026', status: 'Resolved', type: 'Appliance' },
    { id: 'REQ-042', issue: 'Broken door lock', date: 'Feb 03, 2026', status: 'Resolved', type: 'Lock' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Maintenance Requests</h2>
        <button className="flex items-center gap-2 bg-[#5b52f6] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-600 transition shadow-md">
          <Plus size={18} />
          New Request
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {requests.map((req) => (
          <div key={req.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between hover:border-[#5b52f6]/30 transition cursor-pointer">
            <div className="flex items-center gap-5">
              <div className={`p-3 rounded-xl ${req.status === 'Resolved' ? 'bg-slate-100 text-slate-500' : 'bg-blue-100 text-blue-600'}`}>
                <Wrench size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">{req.issue}</h4>
                <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                  <span className="flex items-center gap-1.5"><Clock size={14} /> {req.date}</span>
                  <span className="px-2 py-0.5 bg-slate-100 rounded text-xs font-medium uppercase tracking-wider">{req.type}</span>
                  <span className="text-slate-400">ID: {req.id}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {req.status === 'Resolved' ? (
                <span className="bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5">
                  <CheckCircle2 size={14} /> Resolved
                </span>
              ) : (
                <span className="bg-amber-100 text-amber-700 px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5">
                  <Clock size={14} /> In Progress
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}