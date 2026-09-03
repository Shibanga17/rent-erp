'use client';

import { useEffect, useState } from 'react';
import {
  FileText,
  Download,
  CheckCircle2,
} from 'lucide-react';

import { api } from '@/lib/api';

interface LeaseResponse {
  tenant?: {
    firstName?: string;
    lastName?: string;
    roomNumber?: string;
    moveInDate?: string;
    leaseEndDate?: string;
    monthlyRent?: number;
    securityDepositPaid?: number;
    linkingCode?: string;
  };

  property?: {
    title?: string;
    address?: string;
  };

  lease?: {
    pdfUrl?: string;
    status?: string;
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
      const data = await api<LeaseResponse | null>(
        '/tenants/lease',
      );

      if (!data) {
        setLease(null);
        return;
      }

      setLease(data);
    } catch (err) {
      console.error('Failed to load lease:', err);

      // An unlinked tenant is a valid state.
      setLease(null);
    } finally {
      setLoading(false);
    }
  }

  async function linkLease() {
    const code = linkingCode.trim().toUpperCase();

    if (!code) {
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
          linkingCode: code,
        }),
      });

      const data = await api<LeaseResponse | null>(
        '/tenants/lease',
      );

      if (!data) {
        setError(
          'The tenant was linked, but no active lease was found.',
        );
        setLease(null);
        return;
      }

      setLease(data);
      setLinkingCode('');
    } catch (err) {
      console.error('Failed to link lease:', err);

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

  /*
   * UNLINKED STATE
   *
   * The user has no tenant/lease associated
   * with their account yet.
   */
  if (!lease) {
    return (
      <div className="max-w-lg mx-auto py-8">

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">

          <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mb-5">
            <FileText
              size={28}
              className="text-[#5b52f6]"
            />
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            Link Your Lease
          </h2>

          <p className="text-slate-500 mb-8">
            Enter the linking code provided by your
            property owner to connect your tenant
            profile to this account.
          </p>

          <input
            type="text"
            value={linkingCode}
            onChange={(e) =>
              setLinkingCode(
                e.target.value.toUpperCase(),
              )
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                linkLease();
              }
            }}
            placeholder="RENT-ABCD"
            disabled={linking}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 mb-5 outline-none focus:border-[#5b52f6] focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-50"
          />

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
              <p className="text-red-600 text-sm">
                {error}
              </p>
            </div>
          )}

          <button
            onClick={linkLease}
            disabled={linking}
            className="w-full bg-[#5b52f6] hover:bg-[#4a43dd] text-white rounded-lg py-3 font-medium transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {linking
              ? 'Linking...'
              : 'Link Lease'}
          </button>

          <p className="text-xs text-slate-400 text-center mt-5">
            Your property owner should provide this
            linking code.
          </p>

        </div>

      </div>
    );
  }

  /*
   * SAFE VALUES
   *
   * Even after linking, protect against incomplete
   * tenant/lease data coming from the backend.
   */
  const tenant = lease.tenant ?? {};
  const property = lease.property ?? {};
  const leaseDetails = lease.lease ?? {};

  const monthlyRent =
    typeof tenant.monthlyRent === 'number'
      ? tenant.monthlyRent
      : 0;

  const securityDeposit =
    typeof tenant.securityDepositPaid === 'number'
      ? tenant.securityDepositPaid
      : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">

      {/* Header */}

      <div className="flex justify-between items-center mb-8">

        <h2 className="text-2xl font-bold text-slate-800">
          My Lease Agreement
        </h2>

        {leaseDetails.pdfUrl && (
          <button
            onClick={() =>
              window.open(
                leaseDetails.pdfUrl,
                '_blank',
              )
            }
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

            <h3 className="text-xl font-bold text-slate-900">
              {property.title ?? 'Property'}
            </h3>

            <p className="text-slate-500">
              {tenant.roomNumber
                ? `Room ${tenant.roomNumber}`
                : 'Room not specified'}
            </p>

            {property.address && (
              <p className="text-sm text-slate-400 mt-1">
                {property.address}
              </p>
            )}

          </div>

          <span className="bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-md font-medium text-sm flex items-center gap-1.5">
            <CheckCircle2 size={16} />

            {leaseDetails.status ??
              'Active'}
          </span>

        </div>

        {/* Lease Details */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">

          {/* Start Date */}

          <div>

            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Start Date
            </p>

            <p className="text-slate-900 font-medium">
              {tenant.moveInDate
                ? new Date(
                    tenant.moveInDate,
                  ).toLocaleDateString()
                : 'Not provided'}
            </p>

          </div>

          {/* End Date */}

          <div>

            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
              End Date
            </p>

            <p className="text-slate-900 font-medium">
              {tenant.leaseEndDate
                ? new Date(
                    tenant.leaseEndDate,
                  ).toLocaleDateString()
                : 'Not provided'}
            </p>

          </div>

          {/* Monthly Rent */}

          <div>

            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Monthly Rent
            </p>

            <p className="text-slate-900 font-medium">
              ₹ {monthlyRent.toLocaleString('en-IN')}
            </p>

          </div>

          {/* Security Deposit */}

          <div>

            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Security Deposit
            </p>

            <p className="text-slate-900 font-medium">
              ₹ {securityDeposit.toLocaleString('en-IN')}
            </p>

          </div>

        </div>

        {/* Tenant / Linking Code */}

        <div className="grid md:grid-cols-2 gap-6 mb-8">

          <div className="bg-slate-50 rounded-xl border border-slate-100 p-5">

            <p className="text-xs uppercase tracking-wider text-slate-400 mb-2">
              Tenant
            </p>

            <p className="font-semibold text-slate-900">
              {tenant.firstName ||
              tenant.lastName
                ? `${tenant.firstName ?? ''} ${
                    tenant.lastName ?? ''
                  }`.trim()
                : 'Tenant'}
            </p>

          </div>

          <div className="bg-slate-50 rounded-xl border border-slate-100 p-5">

            <p className="text-xs uppercase tracking-wider text-slate-400 mb-2">
              Linking Code
            </p>

            <p className="font-mono text-lg font-bold text-[#5b52f6]">
              {tenant.linkingCode ??
                'Not available'}
            </p>

          </div>

        </div>

        {/* Digital Lease */}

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