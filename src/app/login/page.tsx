'use client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Home } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex text-slate-900 relative">
      {/* Left Side - Dark City Background Section */}
      <div 
        className="hidden lg:flex flex-col justify-between w-1/2 text-white p-12 relative overflow-hidden bg-slate-900 bg-cover bg-center"
        style={{ backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.8)), url('/background.jpg')" }}
      >
        {/* Top Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#5b52f6] rounded-xl flex items-center justify-center text-white shadow-lg">
            <Home size={22} />
          </div>
          <span className="text-2xl font-bold tracking-tight">RentERP</span>
        </div>

        {/* Center Tagline with Blue Vertical Line Accent */}
        <div className="my-auto pl-5 border-l-[3px] border-[#5b52f6] space-y-2">
          <p className="text-xl text-slate-300">
            Welcome back to <span className="font-semibold text-white">RentERP.</span>
          </p>
          <p className="text-xl text-slate-300">
            Pick up right where you <span className="font-semibold text-white">left off.</span>
          </p>
        </div>

        {/* Bottom Glassmorphism Quote Box */}
        <div className="bg-slate-800/40 p-6 rounded-2xl backdrop-blur-md border border-white/10 max-w-lg relative">
          <div className="text-[#5b52f6] text-4xl font-serif leading-none mb-2">“</div>
          <p className="text-slate-200 text-base leading-relaxed">
            "Your complete property dashboard is just a secure login away. Manage your properties and leases with ease."
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 bg-white">
        <div className="w-full max-w-md bg-white">
          
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-[#0f172a] mb-2">Sign in to your account</h2>
            <p className="text-sm text-slate-500">Enter your email and password to access your dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-slate-700 mb-1.5">Email Address</label>
              <input 
                type="email" 
                placeholder="xyz@example.com" 
                required 
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-slate-900 focus:outline-none focus:border-[#5b52f6] text-sm" 
              />
            </div>
            
            <div>
              <label className="block text-sm text-slate-700 mb-1.5">Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                required 
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-slate-900 focus:outline-none focus:border-[#5b52f6] text-sm" 
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded border-slate-300 text-[#5b52f6] focus:ring-[#5b52f6] focus:ring-offset-0 cursor-pointer" 
                />
                <span className="text-sm text-slate-600">Remember me</span>
              </label>
              <Link href="#" className="text-sm text-[#5b52f6] hover:underline font-medium">
                Forgot password?
              </Link>
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#5b52f6] text-white font-medium py-3 rounded-lg hover:bg-indigo-600 transition text-sm mt-4"
            >
              Sign In
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Don't have an account yet? <Link href="/register" className="text-[#5b52f6] font-medium hover:underline">Sign up here</Link>
          </p>

        </div>
      </div>
    </div>
  );
}