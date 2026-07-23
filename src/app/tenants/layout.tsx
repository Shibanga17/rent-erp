import TenantSidebar from '@/components/layout/TenantSidebar';
import TenantHeader from '@/components/layout/TenantHeader';

export default function TenantLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[#f8fafc] text-slate-900 font-sans overflow-hidden">
      <TenantSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TenantHeader />
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}