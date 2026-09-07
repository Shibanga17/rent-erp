'use client';

import { useEffect, useState } from 'react';
import {
  FileText,
  Download,
  CheckCircle2,
  Copy,
} from 'lucide-react';

import { api } from '@/lib/api';

interface LeaseResponse {
  tenant?: {
    firstName?: string;
    lastName?: string;
    tenantId?: string;
    roomNumber?: string;
    moveInDate?: string;
    leaseEndDate?: string;
    monthlyRent?: number;
    securityDepositPaid?: number;
  };
  property?: {
    title?: string;
    address?: string;
  };
  lease?: {
    pdfUrl?: string;
    status?: string;
  };
  unit?: {
    roomNumber?: string;
    name?: string;
  };
  bills?: Record<string, string>;
}

interface TenantProfile {
  tenantId?: string;
  firstName?: string;
  lastName?: string;
}

export default function LeasePage() {
  const [lease, setLease] = useState<LeaseResponse | null>(null);
  const [profile, setProfile] = useState<TenantProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [generatingId, setGeneratingId] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadLeasePage();
  }, []);

  async function loadLeasePage() {
    try {
      setLoading(true);
      setError('');

      // We now ONLY fetch the lease! No more link requests.
      const leaseData = await api<LeaseResponse | null>('/tenants/lease');
      setLease(leaseData ?? null);

    } catch (err) {
      console.error('Failed to load lease page:', err);
      // An unlinked tenant is a valid state.
      setLease(null);
      if (err instanceof Error) {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }

  async function generateTenantId() {
    try {
      setGeneratingId(true);
      setError('');

      const data = await api<TenantProfile>('/tenants/generate-id', {
        method: 'POST',
      });

      setProfile(data);
    } catch (err) {
      console.error('Failed to generate tenant ID:', err);
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to generate your Tenant ID.');
      }
    } finally {
      setGeneratingId(false);
    }
  }

  async function copyTenantId() {
    if (!profile?.tenantId) return;

    try {
      await navigator.clipboard.writeText(profile.tenantId);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setError('Unable to copy Tenant ID.');
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-[#5b52f6] animate-spin mx-auto mb-5" />
          <p className="text-slate-500">Loading lease...</p>
        </div>
      </div>
    );
  }

  /*
   * UNLINKED STATE
   *
   * 1. Complete basic profile
   * 2. Generate unique Tenant ID
   * 3. Give Tenant ID to owner
   * 4. Owner directly assigns lease!
   */
  if (!lease) {
    return (
      <div className="max-w-2xl mx-auto py-8 space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        {/* Tenant ID Generation Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mb-5">
            <FileText size={28} className="text-[#5b52f6]" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Connect Your Tenancy</h2>
          <p className="text-slate-500 mb-6">
            Create your unique Tenant ID and give it to your property owner. They can use it to directly assign your lease to this account.
          </p>

          {profile?.tenantId ? (
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-5">
              <p className="text-xs uppercase tracking-wider text-slate-400 mb-2">Your Tenant ID</p>
              <div className="flex items-center gap-3">
                <p className="font-mono text-lg font-bold text-[#5b52f6] break-all flex-1">
                  {profile.tenantId}
                </p>
                <button
                  onClick={copyTenantId}
                  className="shrink-0 flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition"
                >
                  <Copy size={16} />
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <p className="text-xs text-slate-400 mt-3">
                Give this ID to your property owner. Do not share sensitive account credentials.
              </p>
            </div>
          ) : (
            <>
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-5 mb-5">
                <p className="font-medium text-amber-900 mb-1">Basic profile required</p>
                <p className="text-sm text-amber-800">
                  Complete your basic tenant profile before generating your unique Tenant ID.
                </p>
              </div>
              <button
                onClick={generateTenantId}
                disabled={generatingId}
                className="w-full bg-[#5b52f6] hover:bg-[#4a43dd] text-white rounded-lg py-3 font-medium transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {generatingId ? 'Creating Tenant ID...' : 'Create Unique Tenant ID'}
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  /*
   * LINKED STATE
   * Display the active lease after the owner assigns it.
   */
  const tenant = lease.tenant ?? {};
  const property = lease.property ?? {};
  const leaseDetails = lease.lease ?? {};
  const unit = lease.unit ?? {};

  const monthlyRent = typeof tenant.monthlyRent === 'number' ? tenant.monthlyRent : 0;
  const securityDeposit = typeof tenant.securityDepositPaid === 'number' ? tenant.securityDepositPaid : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">My Lease Agreement</h2>
        {leaseDetails.pdfUrl && (
          <button
            onClick={() => window.open(leaseDetails.pdfUrl, '_blank')}
            className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition shadow-sm"
          >
            <Download size={16} />
            Download PDF
          </button>
        )}
      </div>

      {/* Lease Card */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-6 mb-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900">{property.title ?? 'Property'}</h3>
            <p className="text-slate-500">
              {tenant.roomNumber
                ? `Room ${tenant.roomNumber}`
                : unit.roomNumber
                ? `Room ${unit.roomNumber}`
                : 'Unit not specified'}
            </p>
            {property.address && <p className="text-sm text-slate-400 mt-1">{property.address}</p>}
          </div>
          <span className="bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-md font-medium text-sm flex items-center gap-1.5">
            <CheckCircle2 size={16} />
            {leaseDetails.status ?? 'Active'}
          </span>
        </div>

        {/* Lease Details */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Start Date</p>
            <p className="text-slate-900 font-medium">
              {tenant.moveInDate ? new Date(tenant.moveInDate).toLocaleDateString() : 'Not provided'}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">End Date</p>
            <p className="text-slate-900 font-medium">
              {tenant.leaseEndDate ? new Date(tenant.leaseEndDate).toLocaleDateString() : 'Not provided'}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Monthly Rent</p>
            <p className="text-slate-900 font-medium">₹ {monthlyRent.toLocaleString('en-IN')}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Security Deposit</p>
            <p className="text-slate-900 font-medium">₹ {securityDeposit.toLocaleString('en-IN')}</p>
          </div>
        </div>

        {/* Tenant / Tenant ID */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-slate-50 rounded-xl border border-slate-100 p-5">
            <p className="text-xs uppercase tracking-wider text-slate-400 mb-2">Tenant</p>
            <p className="font-semibold text-slate-900">
              {tenant.firstName || tenant.lastName
                ? `${tenant.firstName ?? ''} ${tenant.lastName ?? ''}`.trim()
                : 'Tenant'}
            </p>
          </div>
          <div className="bg-slate-50 rounded-xl border border-slate-100 p-5">
            <p className="text-xs uppercase tracking-wider text-slate-400 mb-2">Tenant ID</p>
            <p className="font-mono text-sm font-bold text-[#5b52f6] break-all">
              {tenant.tenantId ?? profile?.tenantId ?? 'Not available'}
            </p>
          </div>
        </div>

        {/* Bills */}
        {lease.bills && Object.keys(lease.bills).length > 0 && (
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 mb-8">
            <h4 className="font-semibold text-slate-900 mb-3">Bills</h4>
            <div className="space-y-2">
              {Object.entries(lease.bills).map(([bill, responsibility]) => (
                <div key={bill} className="flex justify-between text-sm">
                  <span className="text-slate-600 capitalize">{bill}</span>
                  <span className="font-medium text-slate-900 capitalize">{responsibility}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Digital Lease */}
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex items-start gap-4">
          <div className="mt-1 bg-blue-100 p-2 rounded-lg text-blue-600 shrink-0">
            <FileText size={20} />
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-1">Digital Lease Agreement</h4>
            <p className="text-sm text-slate-600">
              This lease was directly assigned by your property owner. You can download the latest copy at any time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}