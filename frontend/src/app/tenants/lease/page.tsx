'use client';

import { useEffect, useState } from 'react';
import {
  FileText,
  Download,
  CheckCircle2,
} from 'lucide-react';

import { api } from '@/lib/api';

interface LeaseResponse {
  tenant: {
    firstName: string;
    lastName: string;
    roomNumber: string;
    moveInDate: string;
    leaseEndDate: string;
    monthlyRent: number;
    securityDepositPaid: number;
    linkingCode: string;
  };

  property: {
    title: string;
    address?: string;
  };

  lease: {
    pdfUrl: string;
    status: string;
  };
}

export default function LeasePage() {
  const [lease, setLease] =
    useState<LeaseResponse | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [linking, setLinking] =
    useState(false);

  const [error, setError] =
    useState('');

  const [linkingCode, setLinkingCode] =
    useState('');

  useEffect(() => {
    loadSavedLease();
  }, []);

  async function loadSavedLease() {
    try {
      const data: any = await api(
        '/tenants/lease',
      );

      if (!data) {
        setLoading(false);
        return;
      }

      setLease(data);
    } catch {
      // User hasn't linked yet.
    } finally {
      setLoading(false);
    }
  }

  async function linkLease() {
    if (!linkingCode.trim()) {
      setError(
        'Please enter your linking code.',
      );
      return;
    }

    try {
      setLinking(true);
      setError('');

      await api('/tenants/link', {
        method: 'POST',
        body: JSON.stringify({
          linkingCode,
        }),
      });

      const data: any = await api(
        '/tenants/lease',
      );

      setLease(data);
    } catch (err) {
      console.error(err);

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Invalid linking code.');
      }
    } finally {
      setLinking(false);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-[#5b52f6] animate-spin mx-auto mb-5" />
          <p className="text-slate-500">
            Loading lease...
          </p>
        </div>
      </div>
    );
  }
if (!lease) {
  return (
    <div className="max-w-lg mx-auto">

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">

        <h2 className="text-2xl font-bold text-slate-900 mb-2">
          Link Your Lease
        </h2>

        <p className="text-slate-500 mb-8">
          Enter the linking code provided by your
          property owner to access your lease
          agreement.
        </p>

        <input
          type="text"
          value={linkingCode}
          onChange={(e) =>
            setLinkingCode(
              e.target.value.toUpperCase(),
            )
          }
          placeholder="RENT-ABCD"
          className="w-full rounded-lg border border-slate-300 px-4 py-3 mb-5 outline-none focus:border-[#5b52f6]"
        />

        {error && (
          <p className="text-red-600 text-sm mb-4">
            {error}
          </p>
        )}

        <button
          onClick={linkLease}
          disabled={linking}
          className="w-full bg-[#5b52f6] hover:bg-[#4a43dd] text-white rounded-lg py-3 font-medium transition disabled:opacity-60"
        >
          {linking
            ? 'Linking...'
            : 'Link Lease'}
        </button>

      </div>

    </div>
  );
}
return (
  <div className="max-w-4xl mx-auto space-y-6">

    <div className="flex justify-between items-center mb-8">

      <h2 className="text-2xl font-bold text-slate-800">
        My Lease Agreement
      </h2>

      <button
        onClick={() =>
          window.open(
            lease.lease.pdfUrl,
            '_blank',
          )
        }
        className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition shadow-sm"
      >
        <Download size={16} />
        Download PDF
      </button>

    </div>

    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">

      <div className="flex items-center justify-between border-b border-slate-100 pb-6 mb-6">

        <div>

          <h3 className="text-xl font-bold text-slate-900">
            {lease.property?.title ?? 'Property'}
          </h3>

          <p className="text-slate-500">
            Room {lease.tenant.roomNumber}
          </p>

        </div>

        <span className="bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-md font-medium text-sm flex items-center gap-1.5">
          <CheckCircle2 size={16} />
          {lease.lease.status}
        </span>

      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">

        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Start Date
          </p>

          <p className="text-slate-900 font-medium">
            {new Date(
              lease.tenant.moveInDate,
            ).toLocaleDateString()}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
            End Date
          </p>

          <p className="text-slate-900 font-medium">
            {new Date(
              lease.tenant.leaseEndDate,
            ).toLocaleDateString()}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Monthly Rent
          </p>

          <p className="text-slate-900 font-medium">
            ₹ {lease.tenant.monthlyRent.toLocaleString()}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Security Deposit
          </p>

          <p className="text-slate-900 font-medium">
            ₹ {lease.tenant.securityDepositPaid.toLocaleString()}
          </p>
        </div>

      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">

        <div className="bg-slate-50 rounded-xl border border-slate-100 p-5">

          <p className="text-xs uppercase tracking-wider text-slate-400 mb-2">
            Tenant
          </p>

          <p className="font-semibold text-slate-900">
            {lease.tenant.firstName}{' '}
            {lease.tenant.lastName}
          </p>

        </div>

        <div className="bg-slate-50 rounded-xl border border-slate-100 p-5">

          <p className="text-xs uppercase tracking-wider text-slate-400 mb-2">
            Linking Code
          </p>

          <p className="font-mono text-lg font-bold text-[#5b52f6]">
            {lease.tenant.linkingCode}
          </p>

        </div>

      </div>

      <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex items-start gap-4">

        <div className="mt-1 bg-blue-100 p-2 rounded-lg text-blue-600 shrink-0">
          <FileText size={20} />
        </div>

        <div>

          <h4 className="font-semibold text-slate-900 mb-1">
            Digital Lease Agreement
          </h4>

          <p className="text-sm text-slate-600">
            This lease has been generated by the
            property owner and is associated with
            your tenant profile. You can download
            the latest copy at any time.
          </p>

        </div>

      </div>

    </div>

  </div>
);
}