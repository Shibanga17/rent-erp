import { Wrench, CheckCircle2, Clock } from 'lucide-react';

export default function MaintenancePage() {
  const requests = [
    { id: 'REQ-102', issue: 'Leaking tap in bathroom', tenant: 'Aarav (Trident)', date: 'Jul 20, 2026', status: 'In Progress' },
    { id: 'REQ-103', issue: 'AC cooling issue', tenant: 'Priya (Sunshine Apts)', date: 'Jul 21, 2026', status: 'Pending' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      <h2 className="text-2xl font-bold text-slate-800 mb-8">Maintenance Requests</h2>

      <div className="grid grid-cols-1 gap-4">
        {requests.map((req) => (
          <div key={req.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#5b52f6]/30 transition cursor-pointer">
            <div className="flex items-center gap-5">
              <div className="p-3.5 rounded-2xl bg-red-50 text-red-500">
                <Wrench size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">{req.issue}</h4>
                <div className="flex items-center gap-3 text-sm text-slate-500 mt-1.5">
                  <span className="font-semibold text-slate-700">{req.tenant}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {req.date}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <span className={`px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wide flex items-center gap-1.5 ${
                req.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
              }`}>
                {req.status === 'Pending' ? <Clock size={14}/> : <Wrench size={14}/>} {req.status}
              </span>
              <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-semibold transition">
                Update
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}