export default function Header() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800">
        Dashboard
      </h2>
      
      <div className="flex items-center gap-4">
        {/* Placeholder for Notifications / Profile */}
        <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-bold">
          O
        </div>
      </div>
    </header>
  );
}