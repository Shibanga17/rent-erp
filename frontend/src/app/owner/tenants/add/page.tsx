'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Search,
  Loader2,
  UserCheck,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';

export default function AddTenantSearchPage() {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [foundTenant, setFoundTenant] = useState<any | null>(null);

  // ---------------------------------------------------------
  // SEARCH FOR TENANT BY PHONE NUMBER
  // ---------------------------------------------------------

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setSearchError('');
    setFoundTenant(null);

    try {
      const token = localStorage.getItem('access_token');

      if (!token) {
        throw new Error('You are not logged in.');
      }

      const apiUrl = process.env.NEXT_PUBLIC_API_URL;

      if (!apiUrl) {
        throw new Error('API URL is not configured.');
      }

      const phone = searchQuery.trim();

      const res = await fetch(
        `${apiUrl}/tenants/search/${encodeURIComponent(phone)}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!res.ok) {
        if (res.status === 404) {
          throw new Error(
            'No registered tenant account was found with that phone number.',
          );
        }

        throw new Error('Search failed. Please try again.');
      }

      const user = await res.json();

      setFoundTenant(user);
    } catch (err: any) {
      console.error('Tenant search failed:', err);

      setSearchError(
        err?.message || 'Could not search for the tenant.',
      );
    } finally {
      setIsSearching(false);
    }
  };

  // ---------------------------------------------------------
  // GO TO NEXT STEP
  // ---------------------------------------------------------

  const handleContinue = () => {
    if (foundTenant && foundTenant._id) {
      router.push(
        `/owner/tenants/add/lease?userId=${encodeURIComponent(
          foundTenant._id,
        )}`,
      );
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-16">
      {/* HEADER */}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/owner/tenants"
            className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition shadow-sm"
          >
            <ArrowLeft size={20} />
          </Link>

          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Add New Tenant
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Step 1: Search for a registered tenant account.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* SEARCH BOX */}

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Search
              size={20}
              className="text-[#5b52f6]"
            />

            Find Tenant Account
          </h3>

          <p className="text-sm text-slate-500 mb-5">
            Enter the phone number registered on the tenant's account.
          </p>

          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="tel"
              placeholder="Enter registered phone number"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 focus:border-[#5b52f6] transition"
            />

            <button
              type="submit"
              disabled={isSearching || !searchQuery.trim()}
              className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSearching ? (
                <Loader2
                  size={18}
                  className="animate-spin"
                />
              ) : (
                'Search'
              )}
            </button>
          </form>

          {searchError && (
            <div className="mt-4 p-4 bg-rose-50 text-rose-600 rounded-xl text-sm font-medium flex items-center gap-2">
              <AlertCircle size={16} />
              {searchError}
            </div>
          )}
        </div>

        {/* TENANT PROFILE CARD */}

        {foundTenant && (
          <div className="bg-[#5b52f6]/5 border border-[#5b52f6]/20 rounded-3xl p-6 sm:p-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-indigo-950 flex items-center gap-2">
                <UserCheck
                  size={20}
                  className="text-[#5b52f6]"
                />

                Tenant Verified
              </h3>

              <span className="bg-[#5b52f6] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                Account Found
              </span>
            </div>

            <div className="flex flex-col gap-6 bg-white p-5 rounded-2xl border border-indigo-100 shadow-sm">
              {/* TOP SECTION */}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-5 w-full">
                  <div className="w-16 h-16 rounded-full bg-indigo-100 text-[#5b52f6] flex items-center justify-center font-black text-xl shrink-0">
                    {foundTenant.name?.charAt(0) || 'U'}
                  </div>

                  <div className="flex-1 overflow-hidden">
                    <h4 className="text-xl font-bold text-slate-900 truncate">
                      {foundTenant.name || 'Unknown Name'}
                    </h4>

                    <p className="text-slate-500 font-medium text-sm mt-0.5 truncate">
                      {foundTenant.email || 'No email provided'}
                    </p>

                    <p className="text-slate-500 font-medium text-sm truncate">
                      {foundTenant.phone || 'No phone provided'}
                    </p>
                  </div>
                </div>

                {/* CONTINUE */}

                <button
                  onClick={handleContinue}
                  className="w-full sm:w-auto shrink-0 bg-[#5b52f6] text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-indigo-600 transition shadow-md flex items-center justify-center gap-2"
                >
                  Continue
                  <ArrowRight size={18} />
                </button>
              </div>

              {/* DETAILS */}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-4 border-t border-gray-100 pt-5 text-sm">
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    Gender
                  </span>

                  <span className="font-medium text-gray-800">
                    {foundTenant.gender || 'Not specified'}
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    Occupation
                  </span>

                  <span className="font-medium text-gray-800">
                    {foundTenant.occupation || 'Not specified'}
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    Organization
                  </span>

                  <span className="font-medium text-gray-800">
                    {foundTenant.organization || 'Not specified'}
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    Location
                  </span>

                  <span className="font-medium text-gray-800">
                    {foundTenant.location || 'Not specified'}
                  </span>
                </div>

                <div className="flex flex-col col-span-2 sm:col-span-4">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    Emergency Contact
                  </span>

                  <span className="font-medium text-gray-800">
                    {foundTenant.emergencyContact || 'Not specified'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}