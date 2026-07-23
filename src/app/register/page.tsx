'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Home, Key } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<'owner' | 'tenant'>('owner');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Account created successfully! Please log in.');
    router.push('/login');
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
            Powerful tools for <span className="font-semibold text-white">Owners.</span>
          </p>
          <p className="text-xl text-slate-300">
            Perfect homes for <span className="font-semibold text-white">Tenants.</span>
          </p>
        </div>

        {/* Bottom Glassmorphism Quote Box */}
        <div className="bg-slate-800/40 p-6 rounded-2xl backdrop-blur-md border border-white/10 max-w-lg relative">
          <div className="text-[#5b52f6] text-4xl font-serif leading-none mb-2">“</div>
          <p className="text-slate-200 text-base leading-relaxed">
            "A seamless connection between great properties and great people. Experience the new standard in renting."
          </p>
        </div>
      </div>

      {/* Right Side - Registration Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 bg-white">
        {/* Constraining width to match the image's tighter form alignment */}
        <div className="w-full max-w-md bg-white">
          
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-[#0f172a] mb-2">Create an account</h2>
            <p className="text-sm text-slate-500">Join us to start managing or renting today.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-3">
              <label className="text-sm text-slate-700">I am signing up as a:</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setRole('owner')}
                  className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border text-sm transition-all ${
                    role === 'owner' 
                      ? 'border-[#5b52f6] text-[#0f172a] ring-1 ring-[#5b52f6] font-medium' 
                      : 'border-slate-200 text-slate-500 hover:border-slate-300 font-normal'
                  }`}
                >
                  <Home size={24} className={role === 'owner' ? "text-[#5b52f6]" : "text-slate-400"} />
                  Property Owner
                </button>
                <button
                  type="button"
                  onClick={() => setRole('tenant')}
                  className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border text-sm transition-all ${
                    role === 'tenant' 
                      ? 'border-[#5b52f6] text-[#0f172a] ring-1 ring-[#5b52f6] font-medium' 
                      : 'border-slate-200 text-slate-500 hover:border-slate-300 font-normal'
                  }`}
                >
                  <Key size={24} className={role === 'tenant' ? "text-[#5b52f6]" : "text-slate-400"} />
                  Tenant
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm text-slate-700 mb-1.5">Full Name</label>
              <input 
                type="text" 
                placeholder="Enter Your Name" 
                required 
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-slate-900 focus:outline-none focus:border-[#5b52f6] text-sm" 
              />
            </div>
            
            <div>
              <label className="block text-sm text-slate-700 mb-1.5">Email Address</label>
              <input 
                type="email" 
                placeholder="xyz@example.com" 
                required 
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-slate-900 focus:outline-none focus:border-[#5b52f6] text-sm" 
              />
            </div>

            {/* Side-by-side Password and Confirm Password */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-700 mb-1.5">Password</label>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  required 
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-slate-900 focus:outline-none focus:border-[#5b52f6] text-sm" 
                />
              </div>
              <div>
                <label className="block text-sm text-slate-700 mb-1.5">Confirm Password</label>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  required 
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-slate-900 focus:outline-none focus:border-[#5b52f6] text-sm" 
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#5b52f6] text-white font-medium py-3 rounded-lg hover:bg-indigo-600 transition text-sm mt-2"
            >
              Create Account
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Already have an account? <Link href="/login" className="text-[#5b52f6] hover:underline">Sign in here</Link>
          </p>

        </div>
      </div>
    </div>
  );
}