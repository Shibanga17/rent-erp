import './globals.css';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';

export const metadata = {
  title: 'Rent ERP System',
  description: 'Property management system',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex h-screen bg-gray-50 overflow-hidden text-gray-900">
        
        {/* Persistent Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex flex-col flex-1 overflow-hidden">
          
          {/* Persistent Header */}
          <Header />

          {/* Dynamic Page Content */}
          <main className="flex-1 overflow-y-auto p-6">
            {children}
          </main>
          
        </div>
        
      </body>
    </html>
  );
}