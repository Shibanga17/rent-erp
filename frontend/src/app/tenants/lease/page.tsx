"use client";

import { useEffect, useState } from "react";
import {
  FileText,
  Download,
  CheckCircle2,
  Copy,
  Bell,
  Building2,
  IndianRupee,
  XCircle,
  Clock3,
  UserRound,
  Loader2,
  AlertCircle,
  CalendarDays,
} from "lucide-react";

import { api } from "@/lib/api";

interface TenantProfile {
  tenantId?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
}

interface Owner {
  name?: string;
  email?: string;
  phone?: string;
}

interface Property {
  title?: string;
  name?: string;
  address?: string;
  city?: string;
  state?: string;
}

interface LinkRequest {
  id: string;
  owner?: Owner;
  property?: Property;
  unit?: {
    roomNumber?: string;
  };
  rent?: number;
  securityDeposit?: number;
  leaseStartDate?: string;
  leaseEndDate?: string;
  bills?: Record<string, string>;
  status:
    | "PENDING"
    | "ACCEPTED"
    | "REJECTED"
    | "CANCELLED"
    | "EXPIRED";
  createdAt?: string;
}

interface LeaseResponse {
  tenant?: TenantProfile;
  property?: Property;
  unit?: {
    roomNumber?: string;
  };
  roomNumber?: string;
  rent?: number;
  monthlyRent?: number;
  securityDeposit?: number;
  securityDepositPaid?: number;
  leaseStartDate?: string;
  leaseEndDate?: string;
  moveInDate?: string;
  bills?: Record<string, string>;
  utilities?: Record<string, unknown>;
  lease?: {
    _id?: string;
    status?: string;
    pdfUrl?: string;
    rent?: number;
    securityDeposit?: number;
    leaseStartDate?: string;
    leaseEndDate?: string;
    bills?: Record<string, string>;
  };
  status?: string;
  pdfUrl?: string;
}

interface ProfileResponse {
  linked?: boolean;
  user?: {
    name?: string;
    email?: string;
    phone?: string;
  };
  tenant?: TenantProfile;
}

interface GenerateTenantIdResponse {
  success: boolean;
  tenantId: string;
  existing: boolean;
}

function formatMoney(value?: number) {
  if (value === undefined || value === null) {
    return "—";
  }

  return `₹${new Intl.NumberFormat("en-IN").format(value)}`;
}

function formatDate(value?: string) {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatBillName(name: string) {
  return name
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .trim();
}

export default function TenantLeasePage() {
  const [profile, setProfile] = useState<TenantProfile | null>(null);
  const [lease, setLease] = useState<LeaseResponse | null>(null);
  const [linkRequests, setLinkRequests] = useState<LinkRequest[]>([]);

  const [loading, setLoading] = useState(true);
  const [generatingId, setGeneratingId] = useState(false);
  const [copied, setCopied] = useState(false);
  const [actionRequestId, setActionRequestId] = useState<string | null>(
    null,
  );
  const [error, setError] = useState("");

  async function loadPage() {
    setLoading(true);
    setError("");

    try {
      const [leaseResult, profileResult, requestsResult] =
        await Promise.allSettled([
          api<LeaseResponse | null>("/tenants/lease"),
          api<ProfileResponse>("/tenants/profile"),
          api<LinkRequest[]>("/tenants/link-requests"),
        ]);

      // -----------------------------
      // PROFILE
      // -----------------------------

      if (profileResult.status === "fulfilled") {
        const data = profileResult.value;

        if (data?.tenant) {
          setProfile(data.tenant);
        }
      }

      // -----------------------------
      // LEASE
      // -----------------------------

      if (leaseResult.status === "fulfilled") {
        setLease(leaseResult.value || null);
      } else {
        // A tenant without an active lease is valid.
        setLease(null);
      }

      // -----------------------------
      // LINK REQUESTS
      // -----------------------------

      if (requestsResult.status === "fulfilled") {
        const data = requestsResult.value;

        if (Array.isArray(data)) {
          setLinkRequests(data);
        } else {
          setLinkRequests([]);
        }
      } else {
        console.error(
          "Failed to load link requests:",
          requestsResult.reason,
        );

        setLinkRequests([]);
      }
    } catch (err) {
      console.error("Failed to load tenant lease page:", err);
      setError("Failed to load your tenancy information.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPage();
  }, []);

  // -----------------------------
  // GENERATE TENANT ID
  // -----------------------------

  async function generateTenantId() {
    setGeneratingId(true);
    setError("");

    try {
      const data = await api<GenerateTenantIdResponse>(
        "/tenants/generate-id",
        {
          method: "POST",
        },
      );

      if (data?.tenantId) {
        setProfile((previous) => ({
          ...(previous || {}),
          tenantId: data.tenantId,
        }));
      }
    } catch (err: any) {
      console.error("Failed to generate tenant ID:", err);

      setError(
        err?.message || "Failed to generate your Tenant ID.",
      );
    } finally {
      setGeneratingId(false);
    }
  }

  // -----------------------------
  // COPY TENANT ID
  // -----------------------------

  async function copyTenantId() {
    if (!profile?.tenantId) {
      return;
    }

    try {
      await navigator.clipboard.writeText(profile.tenantId);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      console.error("Failed to copy Tenant ID:", err);
    }
  }

  // -----------------------------
  // ACCEPT REQUEST
  // -----------------------------

  async function acceptRequest(requestId: string) {
    setActionRequestId(requestId);
    setError("");

    try {
      await api(
        `/tenants/link-requests/${requestId}/accept`,
        {
          method: "POST",
        },
      );

      // Accepting creates the actual Lease.
      await loadPage();
    } catch (err: any) {
      console.error("Failed to accept link request:", err);

      setError(
        err?.message ||
          "Failed to accept the tenancy request.",
      );
    } finally {
      setActionRequestId(null);
    }
  }

  // -----------------------------
  // REJECT REQUEST
  // -----------------------------

  async function rejectRequest(requestId: string) {
    setActionRequestId(requestId);
    setError("");

    try {
      await api(
        `/tenants/link-requests/${requestId}/reject`,
        {
          method: "POST",
        },
      );

      await loadPage();
    } catch (err: any) {
      console.error("Failed to reject link request:", err);

      setError(
        err?.message ||
          "Failed to reject the tenancy request.",
      );
    } finally {
      setActionRequestId(null);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const pendingRequests = linkRequests.filter(
    (request) => request.status === "PENDING",
  );

  const requestHistory = linkRequests.filter(
    (request) => request.status !== "PENDING",
  );

  const tenantId = profile?.tenantId;

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      {/* ERROR */}

      {error && (
        <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />

          <div className="text-sm">
            <p className="font-semibold">Something went wrong</p>
            <p>{error}</p>
          </div>

          <button
            onClick={() => setError("")}
            className="ml-auto text-red-500 hover:text-red-700"
          >
            ×
          </button>
        </div>
      )}

      {/* ========================================= */}
      {/* TENANT ID */}
      {/* ========================================= */}

      {!lease && (
        <section className="rounded-xl border bg-white p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="rounded-lg bg-blue-100 p-3">
              <UserRound className="h-6 w-6 text-blue-600" />
            </div>

            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900">
                Your Unique Tenant ID
              </h2>

              <p className="mt-1 text-sm text-gray-600">
                Give this ID to your property owner so they can
                send you a tenancy request.
              </p>
            </div>
          </div>

          <div className="mt-5">
            {tenantId ? (
              <div className="rounded-lg border bg-gray-50 p-4">
                <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
                  Tenant ID
                </p>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="flex-1 rounded-md border bg-white px-4 py-3 font-mono text-sm break-all text-gray-800">
                    {tenantId}
                  </div>

                  <button
                    onClick={copyTenantId}
                    className="flex items-center justify-center gap-2 rounded-md bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-3 text-xs text-gray-500">
                  Give this ID to your property owner to start
                  the tenancy process.
                </p>
              </div>
            ) : (
              <div className="rounded-lg border border-dashed bg-gray-50 p-6 text-center">
                <p className="text-sm text-gray-600">
                  Complete your profile before generating your
                  unique Tenant ID.
                </p>

                <button
                  onClick={generateTenantId}
                  disabled={generatingId}
                  className="mt-4 inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {generatingId ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <UserRound className="h-4 w-4" />
                      Create Unique Tenant ID
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ========================================= */}
      {/* PENDING LINK REQUESTS */}
      {/* ========================================= */}

      {pendingRequests.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-yellow-100 p-2">
              <Bell className="h-5 w-5 text-yellow-700" />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Tenancy Requests
              </h2>

              <p className="text-sm text-gray-600">
                Review the tenancy terms proposed by your
                property owner.
              </p>
            </div>
          </div>

          {pendingRequests.map((request) => {
            const ownerName =
              request.owner?.name || "Property Owner";

            const propertyName =
              request.property?.title ||
              request.property?.name ||
              "Property";

            const propertyLocation = [
              request.property?.address,
              request.property?.city,
              request.property?.state,
            ]
              .filter(Boolean)
              .join(", ");

            const isActing =
              actionRequestId === request.id;

            return (
              <div
                key={request.id}
                className="overflow-hidden rounded-xl border border-yellow-200 bg-white shadow-sm"
              >
                {/* HEADER */}

                <div className="border-b border-yellow-200 bg-yellow-50 px-6 py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Building2 className="h-6 w-6 text-yellow-700" />

                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {propertyName}
                        </h3>

                        {propertyLocation && (
                          <p className="text-sm text-gray-600">
                            {propertyLocation}
                          </p>
                        )}
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800">
                      <Clock3 className="h-3.5 w-3.5" />
                      Pending
                    </span>
                  </div>
                </div>

                {/* OWNER */}

                <div className="border-b px-6 py-5">
                  <h4 className="mb-3 text-sm font-semibold text-gray-900">
                    Property Owner
                  </h4>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <p className="text-xs text-gray-500">
                        Name
                      </p>

                      <p className="text-sm font-medium text-gray-900">
                        {ownerName}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">
                        Email
                      </p>

                      <p className="text-sm text-gray-900">
                        {request.owner?.email || "—"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">
                        Phone
                      </p>

                      <p className="text-sm text-gray-900">
                        {request.owner?.phone || "—"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* TERMS */}

                <div className="px-6 py-5">
                  <h4 className="mb-4 text-sm font-semibold text-gray-900">
                    Proposed Tenancy Terms
                  </h4>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {/* UNIT */}

                    <div className="rounded-lg border bg-gray-50 p-4">
                      <p className="text-xs text-gray-500">
                        Unit / Room
                      </p>

                      <p className="mt-1 font-semibold text-gray-900">
                        {request.unit?.roomNumber || "—"}
                      </p>
                    </div>

                    {/* RENT */}

                    <div className="rounded-lg border bg-gray-50 p-4">
                      <div className="flex items-center gap-2">
                        <IndianRupee className="h-4 w-4 text-gray-500" />

                        <p className="text-xs text-gray-500">
                          Monthly Rent
                        </p>
                      </div>

                      <p className="mt-1 font-semibold text-gray-900">
                        {formatMoney(request.rent)}
                      </p>
                    </div>

                    {/* DEPOSIT */}

                    <div className="rounded-lg border bg-gray-50 p-4">
                      <p className="text-xs text-gray-500">
                        Security Deposit
                      </p>

                      <p className="mt-1 font-semibold text-gray-900">
                        {formatMoney(
                          request.securityDeposit,
                        )}
                      </p>
                    </div>

                    {/* START */}

                    <div className="rounded-lg border bg-gray-50 p-4">
                      <div className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4 text-gray-500" />

                        <p className="text-xs text-gray-500">
                          Lease Start
                        </p>
                      </div>

                      <p className="mt-1 font-semibold text-gray-900">
                        {formatDate(
                          request.leaseStartDate,
                        )}
                      </p>
                    </div>

                    {/* END */}

                    <div className="rounded-lg border bg-gray-50 p-4">
                      <div className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4 text-gray-500" />

                        <p className="text-xs text-gray-500">
                          Lease End
                        </p>
                      </div>

                      <p className="mt-1 font-semibold text-gray-900">
                        {formatDate(
                          request.leaseEndDate,
                        )}
                      </p>
                    </div>

                    {/* REQUEST DATE */}

                    <div className="rounded-lg border bg-gray-50 p-4">
                      <p className="text-xs text-gray-500">
                        Request Sent
                      </p>

                      <p className="mt-1 font-semibold text-gray-900">
                        {formatDate(request.createdAt)}
                      </p>
                    </div>
                  </div>

                  {/* BILLS */}

                  {request.bills &&
                    Object.keys(request.bills).length > 0 && (
                      <div className="mt-5 rounded-lg border bg-gray-50 p-4">
                        <h5 className="mb-3 text-sm font-semibold text-gray-900">
                          Bills & Utilities
                        </h5>

                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          {Object.entries(
                            request.bills,
                          ).map(
                            ([bill, responsibility]) => (
                              <div
                                key={bill}
                                className="rounded-md border bg-white p-3"
                              >
                                <p className="text-xs text-gray-500">
                                  {formatBillName(bill)}
                                </p>

                                <p className="mt-1 text-sm font-medium text-gray-900">
                                  {String(
                                    responsibility,
                                  )}
                                </p>
                              </div>
                            ),
                          )}
                        </div>
                      </div>
                    )}
                </div>

                {/* ACTIONS */}

                <div className="flex flex-col gap-3 border-t bg-gray-50 px-6 py-5 sm:flex-row sm:justify-end">
                  <button
                    onClick={() =>
                      rejectRequest(request.id)
                    }
                    disabled={isActing}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-red-300 bg-white px-5 py-2.5 text-sm font-medium text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isActing ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <XCircle className="h-4 w-4" />
                    )}

                    Reject
                  </button>

                  <button
                    onClick={() =>
                      acceptRequest(request.id)
                    }
                    disabled={isActing}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-green-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isActing ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4" />
                    )}

                    Accept Tenancy
                  </button>
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* ========================================= */}
      {/* NO LEASE / NO REQUESTS */}
      {/* ========================================= */}

      {!lease && pendingRequests.length === 0 && (
        <section className="rounded-xl border bg-white p-8 text-center shadow-sm">
          <Bell className="mx-auto h-10 w-10 text-gray-400" />

          <h2 className="mt-3 text-lg font-semibold text-gray-900">
            No Pending Tenancy Requests
          </h2>

          <p className="mx-auto mt-1 max-w-md text-sm text-gray-500">
            Once a property owner sends a tenancy request
            using your Tenant ID, you will be able to review
            and accept or reject it here.
          </p>
        </section>
      )}

      {/* ========================================= */}
      {/* REQUEST HISTORY */}
      {/* ========================================= */}

      {requestHistory.length > 0 && !lease && (
        <section className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            Request History
          </h2>

          <div className="space-y-3">
            {requestHistory.map((request) => (
              <div
                key={request.id}
                className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium text-gray-900">
                    {request.property?.title ||
                      request.property?.name ||
                      "Property"}
                  </p>

                  <p className="text-sm text-gray-500">
                    Unit{" "}
                    {request.unit?.roomNumber || "—"} ·{" "}
                    {formatMoney(request.rent)}
                  </p>
                </div>

                <span
                  className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                    request.status === "ACCEPTED"
                      ? "bg-green-100 text-green-700"
                      : request.status === "REJECTED"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {request.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ========================================= */}
      {/* ACTIVE LEASE */}
      {/* ========================================= */}

      {lease && (
        <>
          <section className="rounded-xl border border-green-200 bg-white shadow-sm">
            <div className="border-b border-green-200 bg-green-50 px-6 py-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600" />

                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    Active Lease
                  </h2>

                  <p className="text-sm text-green-700">
                    Your tenancy has been accepted and is now
                    active.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="text-xs text-gray-500">
                    Property
                  </p>

                  <p className="mt-1 font-medium text-gray-900">
                    {lease.property?.title ||
                      lease.property?.name ||
                      "—"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Unit / Room
                  </p>

                  <p className="mt-1 font-medium text-gray-900">
                    {lease.unit?.roomNumber ||
                      lease.roomNumber ||
                      "—"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Monthly Rent
                  </p>

                  <p className="mt-1 font-medium text-gray-900">
                    {formatMoney(
                      lease.rent ??
                        lease.monthlyRent ??
                        lease.lease?.rent,
                    )}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Security Deposit
                  </p>

                  <p className="mt-1 font-medium text-gray-900">
                    {formatMoney(
                      lease.securityDeposit ??
                        lease.securityDepositPaid ??
                        lease.lease?.securityDeposit,
                    )}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Lease Start
                  </p>

                  <p className="mt-1 font-medium text-gray-900">
                    {formatDate(
                      lease.leaseStartDate ??
                        lease.moveInDate ??
                        lease.lease?.leaseStartDate,
                    )}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Lease End
                  </p>

                  <p className="mt-1 font-medium text-gray-900">
                    {formatDate(
                      lease.leaseEndDate ??
                        lease.lease?.leaseEndDate,
                    )}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* DIGITAL LEASE */}

          {(lease.pdfUrl || lease.lease?.pdfUrl) && (
            <section className="rounded-xl border bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-blue-100 p-3">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>

                <div className="flex-1">
                  <h2 className="font-semibold text-gray-900">
                    Digital Lease Agreement
                  </h2>

                  <p className="text-sm text-gray-500">
                    View or download your active lease
                    agreement.
                  </p>
                </div>

                <a
                  href={
                    lease.pdfUrl ||
                    lease.lease?.pdfUrl ||
                    "#"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                  <Download className="h-4 w-4" />
                  Download
                </a>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}