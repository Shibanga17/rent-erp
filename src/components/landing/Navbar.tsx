import Link from 'next/link';
import { Home } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 max-w-7xl mx-auto">
      {/* Brand Logo */}
      <Link href="/" className="flex items-center gap-2 text-white">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-md">
          <Home size={18} />
        </div>
        <span className="text-xl font-bold tracking-tight">RentERP</span>
      </Link>

      {/* Right Actions */}
      <div className="flex items-center gap-6 text-sm font-medium">
        <Link 
          href="/login" 
          className="text-white hover:text-indigo-200 transition-colors"
        >
          Log in
        </Link>
        <Link 
          href="/register" 
          className="bg-indigo-600 text-white px-5 py-2 rounded-md hover:bg-indigo-700 transition shadow-sm font-medium"
        >
          Get Started
        </Link>
      </div>
    </header>
  );
}