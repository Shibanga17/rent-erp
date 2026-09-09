'use client';

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Phone,
  Mail,
  User,
  Briefcase,
  ShieldAlert,
  FileText,
  Download,
  Loader2,
  AlertTriangle,
} from 'lucide-react';

export default function TenantProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const tenantId = resolvedParams.id;

  const API_URL =
    process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

  const [tenant, setTenant] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isTerminating, setIsTerminating] = useState(false);
  const [showTerminateConfirm, setShowTerminateConfirm] =
    useState(false);
  const [error, setError] = useState('');

  // ---------------------------------------------------------
  // FETCH TENANT
  // ---------------------------------------------------------

  useEffect(() => {
    const fetchTenantData = async () => {
      try {
        setIsLoading(true);
        setError('');

        const token = localStorage.getItem('access_token');

        const res = await fetch(`${API_URL}/owner-tenant`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error('Failed to load tenant data');
        }

        const data = await res.json();

        const foundTenant = data.find(
          (t: any) => t._id === tenantId,
        );

        if (!foundTenant) {
          throw new Error('Tenant not found in database');
        }

        setTenant(foundTenant);
      } catch (err: any) {
        console.error(err);
        setError(
          err?.message || 'Could not load tenant details.',
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchTenantData();
  }, [tenantId, API_URL]);

  // ---------------------------------------------------------
  // DOWNLOAD LEASE
  // ---------------------------------------------------------

  const handleDownloadLease = async () => {
    try {
      setIsDownloading(true);

      const token = localStorage.getItem('access_token');

      const response = await fetch(
        `${API_URL}/owner-tenant/${tenantId}/lease`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        throw new Error('Failed to download lease');
      }

      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;

      link.setAttribute(
        'download',
        `Lease-Agreement-${
          tenant?.user?.name?.replace(/\s+/g, '-') || 'Tenant'
        }.pdf`,
      );

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert(
        'Could not download the lease. Please try again.',
      );
    } finally {
      setIsDownloading(false);
    }
  };

  // ---------------------------------------------------------
  // TERMINATE LEASE
  // ---------------------------------------------------------

  const handleTerminateLease = async () => {
    try {
      setIsTerminating(true);

      const token = localStorage.getItem('access_token');

      const response = await fetch(
        `${API_URL}/owner-tenant/${tenantId}/terminate`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        let message = 'Failed to terminate lease';

        try {
          const data = await response.json();

          if (data?.message) {
            message = Array.isArray(data.message)
              ? data.message.join(', ')
              : data.message;
          }
        } catch {
          // Ignore JSON parsing errors
        }

        throw new Error(message);
      }

      const updatedTenant = await response.json();

      setTenant(updatedTenant);
      setShowTerminateConfirm(false);

      alert('Lease terminated successfully.');
    } catch (error: any) {
      console.error(
        'Error terminating lease:',
        error,
      );

      alert(
        error?.message ||
          'Could not terminate the lease. Please try again.',
      );
    } finally {
      setIsTerminating(false);
    }
  };

  // ---------------------------------------------------------
  // LOADING
  // ---------------------------------------------------------

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-[#5b52f6]">
        <Loader2
          className="animate-spin"
          size={40}
        />
      </div>
    );
  }

  // ---------------------------------------------------------
  // ERROR
  // ---------------------------------------------------------

  if (error || !tenant) {
    return (
      <div className="max-w-6xl mx-auto mt-10 text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">
          Oops!
        </h2>

        <p className="text-slate-600 mb-6">
          {error || 'Could not load tenant details.'}
        </p>

        <Link
          href="/owner/tenants"
          className="text-[#5b52f6] font-bold hover:underline"
        >
          &larr; Back to Tenants
        </Link>
      </div>
    );
  }

  // ---------------------------------------------------------
  // DATA
  // ---------------------------------------------------------

  const rawName =
    tenant.user?.name ||
    tenant.name ||
    (tenant.firstName
      ? `${tenant.firstName} ${
          tenant.lastName || ''
        }`.trim()
      : null);

  const fullName = rawName || 'Unknown Tenant';

  const initials =
    fullName !== 'Unknown Tenant'
      ? fullName
          .split(' ')
          .slice(0, 2)
          .map((n: string) => n[0])
          .join('')
          .toUpperCase()
      : 'U';

  const displayPhone =
    tenant.phone ||
    tenant.user?.phone ||
    'N/A';

  const displayEmail =
    tenant.email ||
    tenant.user?.email ||
    'N/A';

  const propertyName =
    tenant.propertyId?.title ||
    'Unknown Property';

  const isTerminated =
    tenant.status?.toLowerCase() ===
    'terminated';

  // ---------------------------------------------------------
  // PAGE
  // ---------------------------------------------------------

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link
            href="/owner/tenants"
            className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition shadow-sm"
          >
            <ArrowLeft size={20} />
          </Link>

          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Tenant Profile
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Comprehensive details and verification
              documents.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          {/* TERMINATE BUTTON */}

          <button
            onClick={() =>
              setShowTerminateConfirm(true)
            }
            disabled={
              isTerminating || isTerminated
            }
            className="px-5 py-2.5 bg-white border border-slate-200 text-red-600 rounded-xl text-sm font-bold hover:bg-red-50 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isTerminated
              ? 'Lease Terminated'
              : 'Terminate Lease'}
          </button>

          <button className="px-5 py-2.5 bg-[#5b52f6] text-white rounded-xl text-sm font-bold hover:bg-indigo-600 transition shadow-md shadow-indigo-200 flex items-center gap-2">
            <Mail size={16} />
            Message Tenant
          </button>
        </div>
      </div>

      {/* =====================================================
          TERMINATED WARNING
      ===================================================== */}

      {isTerminated && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4">
          <AlertTriangle
            size={20}
            className="text-red-600 mt-0.5 shrink-0"
          />

          <div>
            <p className="text-sm font-bold text-red-800">
              Lease Terminated
            </p>

            <p className="text-sm text-red-700 mt-1">
              This tenant's lease has been terminated.
              Historical tenant information and documents
              have been preserved.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ===================================================
            LEFT COLUMN
        =================================================== */}

        <div className="space-y-6">
          {/* PROFILE CARD */}

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden text-center p-8">
            <div className="w-24 h-24 mx-auto rounded-full bg-indigo-50 text-[#5b52f6] flex items-center justify-center font-bold text-3xl mb-4 shadow-sm border border-indigo-100">
              {initials}
            </div>

            <h3 className="text-xl font-bold text-slate-900">
              {fullName}
            </h3>

            <p className="text-sm font-medium text-slate-500 mt-1">
              {tenant.occupationDetail ||
                'Tenant'}
            </p>

            <div className="flex justify-center mt-4">
              <span
                className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 w-max ${
                  isTerminated
                    ? 'bg-red-100 text-red-700'
                    : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isTerminated
                      ? 'bg-red-500'
                      : 'bg-emerald-500'
                  }`}
                />

                {tenant.status || 'Active'}
              </span>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex justify-center gap-6">
              <a
                href={`tel:${displayPhone}`}
                className="w-12 h-12 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-[#5b52f6] hover:text-white hover:border-[#5b52f6] transition"
              >
                <Phone size={20} />
              </a>

              <a
                href={`mailto:${displayEmail}`}
                className="w-12 h-12 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-[#5b52f6] hover:text-white hover:border-[#5b52f6] transition"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* LEASE SUMMARY */}

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Lease Details
              </h4>

              <button
                onClick={
                  handleDownloadLease
                }
                disabled={isDownloading}
                className="flex items-center gap-1.5 text-xs font-bold text-[#5b52f6] hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg transition disabled:opacity-50"
              >
                {isDownloading ? (
                  <Loader2
                    size={14}
                    className="animate-spin"
                  />
                ) : (
                  <Download size={14} />
                )}

                {isDownloading
                  ? 'Generating...'
                  : 'Get Lease PDF'}
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase">
                  Property
                </p>

                <p className="text-sm font-bold text-slate-900">
                  {propertyName} (Unit:{' '}
                  {tenant.roomNumber ||
                    'N/A'}
                  )
                </p>
              </div>

              <div className="flex justify-between">
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">
                    Monthly Rent
                  </p>

                  <p className="text-sm font-bold text-emerald-600">
                    ₹{tenant.monthlyRent}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">
                    Deposit Paid
                  </p>

                  <p className="text-sm font-bold text-slate-900">
                    ₹
                    {
                      tenant.securityDepositPaid
                    }
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase">
                  Lease Timeline
                </p>

                <p className="text-sm font-medium text-slate-700">
                  {tenant.moveInDate
                    ? new Date(
                        tenant.moveInDate,
                      ).toLocaleDateString()
                    : 'N/A'}{' '}
                  -{' '}
                  {tenant.leaseEndDate
                    ? new Date(
                        tenant.leaseEndDate,
                      ).toLocaleDateString()
                    : 'N/A'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================
            RIGHT COLUMN
        =================================================== */}

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-8">
            {/* PERSONAL DETAILS */}

            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                <User
                  size={16}
                  className="text-slate-500"
                />

                Personal Details
              </h4>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
                <div>
                  <p className="text-xs text-slate-500 font-semibold">
                    Phone
                  </p>

                  <p className="text-sm font-medium text-slate-900 mt-1">
                    {displayPhone}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 font-semibold">
                    Email
                  </p>

                  <p
                    className="text-sm font-medium text-slate-900 mt-1 truncate pr-2"
                    title={displayEmail}
                  >
                    {displayEmail}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 font-semibold">
                    Nationality
                  </p>

                  <p className="text-sm font-medium text-slate-900 mt-1">
                    {tenant.nationality ||
                      'N/A'}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 font-semibold">
                    Government ID
                  </p>

                  <p className="text-sm font-medium text-slate-900 mt-1">
                    {tenant.governmentId ||
                      tenant.aadhaar ||
                      'Not Provided'}
                  </p>
                </div>

                <div className="col-span-2">
                  <p className="text-xs text-slate-500 font-semibold">
                    Permanent Address
                  </p>

                  <p className="text-sm font-medium text-slate-900 mt-1">
                    {tenant.address
                      ? `${tenant.address}, ${
                          tenant.city || ''
                        }, ${
                          tenant.state || ''
                        } ${
                          tenant.pincode || ''
                        }`
                      : 'N/A'}
                  </p>
                </div>
              </div>
            </div>

            {/* OCCUPATION */}

            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                <Briefcase
                  size={16}
                  className="text-slate-500"
                />

                Occupation Details
              </h4>

              <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                <div>
                  <p className="text-xs text-slate-500 font-semibold">
                    Company / College Name
                  </p>

                  <p className="text-sm font-medium text-slate-900 mt-1">
                    {tenant.companyCollegeName ||
                      'N/A'}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 font-semibold">
                    Occupation Detail
                  </p>

                  <p className="text-sm font-medium text-slate-900 mt-1">
                    {tenant.occupationDetail ||
                      'N/A'}
                  </p>
                </div>

                <div className="col-span-2">
                  <p className="text-xs text-slate-500 font-semibold">
                    Company / College Address
                  </p>

                  <p className="text-sm font-medium text-slate-900 mt-1">
                    {tenant.companyCollegeAddress ||
                      'N/A'}
                  </p>
                </div>
              </div>
            </div>

            {/* EMERGENCY CONTACT */}

            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                <ShieldAlert
                  size={16}
                  className="text-slate-500"
                />

                Emergency Contact
              </h4>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
                <div>
                  <p className="text-xs text-slate-500 font-semibold">
                    Contact Name
                  </p>

                  <p className="text-sm font-medium text-slate-900 mt-1">
                    {tenant.emergencyContactName ||
                      'N/A'}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 font-semibold">
                    Relationship
                  </p>

                  <p className="text-sm font-medium text-slate-900 mt-1">
                    {tenant.emergencyRelationship ||
                      'N/A'}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 font-semibold">
                    Phone
                  </p>

                  <p className="text-sm font-medium text-slate-900 mt-1">
                    {tenant.emergencyContactPhone ||
                      'N/A'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              DOCUMENT VAULT
          ================================================= */}

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <FileText
                className="text-slate-700"
                size={20}
              />

              <h3 className="text-lg font-bold text-slate-800">
                Uploaded Documents
              </h3>
            </div>

            <div className="p-6">
              {!tenant.documentUrls ||
              tenant.documentUrls.length ===
                0 ? (
                <p className="text-sm text-slate-500 text-center py-4">
                  No documents have been uploaded
                  for this tenant yet.
                </p>
              ) : (
                <table className="w-full text-left border-collapse">
                  <tbody className="text-sm divide-y divide-slate-50">
                    {tenant.documentUrls.map(
                      (
                        docUrl: string,
                        idx: number,
                      ) => (
                        <tr
                          key={idx}
                          className="hover:bg-slate-50 transition group"
                        >
                          <td className="py-4">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 bg-indigo-50 text-[#5b52f6] rounded-xl flex items-center justify-center">
                                <FileText
                                  size={18}
                                />
                              </div>

                              <div>
                                <p className="font-bold text-slate-900">
                                  Document{' '}
                                  {idx + 1}
                                </p>

                                <Link
                                  href={docUrl}
                                  target="_blank"
                                  className="text-xs text-[#5b52f6] hover:underline"
                                >
                                  View File
                                </Link>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          TERMINATE CONFIRMATION MODAL
      ===================================================== */}

      {showTerminateConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                <AlertTriangle size={22} />
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Terminate Lease?
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Are you sure you want to terminate
                  the lease for{' '}
                  <span className="font-bold text-slate-900">
                    {fullName}
                  </span>
                  ?
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-red-50 border border-red-100 p-4">
              <p className="text-sm text-red-700">
                The tenant will be marked as
                terminated. Their tenant record,
                documents, and historical information
                will not be deleted.
              </p>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() =>
                  setShowTerminateConfirm(false)
                }
                disabled={isTerminating}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={
                  handleTerminateLease
                }
                disabled={isTerminating}
                className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {isTerminating && (
                  <Loader2
                    size={15}
                    className="animate-spin"
                  />
                )}

                {isTerminating
                  ? 'Terminating...'
                  : 'Yes, Terminate Lease'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}