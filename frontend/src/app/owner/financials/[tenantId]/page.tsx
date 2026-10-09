"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { api } from "@/lib/api";

type Bill = {
  _id: string;
  type: string;
  description: string;

  amount: number;
  lateFee: number;
  paidAmount: number;

  status: string;

  dueDate?: string;
  paidDate?: string;

  billingMonth: number;
  billingYear: number;

  unitsConsumed?: number;
  ratePerUnit?: number;

  previousReading?: number;
  currentReading?: number;

  utrNumber?: string;
  receiptUrl?: string;
};

type Tenant = {
  _id: string;
  firstName?: string;
  lastName?: string;
  name?: string;

  email?: string;
  phone?: string;

  roomNumber?: string;
  monthlyRent?: number;

  moveInDate?: string;
  leaseEndDate?: string;

  status?: string;

  utilities?: Record<string, any>;
};

type TenantLedger = {
  tenant?: Tenant;

  property?: {
    _id?: string;
    title?: string;
    address?: string;
  } | null;

  summary?: {
    totalBilled?: number;
    totalPaid?: number;
    totalOutstanding?: number;
  };

  bills?: Bill[];
};

function formatMoney(amount = 0) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatDate(value?: string) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatMonth(month: number, year: number) {
  return new Date(year, month - 1, 1).toLocaleDateString(
    "en-IN",
    {
      month: "long",
      year: "numeric",
    },
  );
}

function formatBillType(type: string) {
  return String(type || "")
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function getBillTotal(bill: Bill) {
  return (
    Number(bill.amount || 0) +
    Number(bill.lateFee || 0)
  );
}

function getBillPaid(bill: Bill) {
  return Number(bill.paidAmount || 0);
}

function getBillOutstanding(bill: Bill) {
  return Math.max(
    0,
    getBillTotal(bill) - getBillPaid(bill),
  );
}

function getStatusStyle(status: string) {
  switch (status?.toUpperCase()) {
    case "PAID":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";

    case "PARTIAL":
      return "bg-amber-50 text-amber-700 border-amber-200";

    case "PENDING_APPROVAL":
      return "bg-blue-50 text-blue-700 border-blue-200";

    default:
      return "bg-red-50 text-red-700 border-red-200";
  }
}

export default function TenantPaymentsPage() {
  const params = useParams();

  const tenantId = params?.tenantId as string;

  const [ledger, setLedger] =
    useState<TenantLedger | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    if (!tenantId) return;

    async function loadTenantLedger() {
      setLoading(true);
      setError("");

      try {
        const data = await api<TenantLedger>(
          `/owners/ledger/${tenantId}`,
        );

        console.log(
          "TENANT PAYMENT LEDGER:",
          data,
        );

        setLedger(data);
      } catch (err) {
        console.error(
          "Failed to load tenant ledger:",
          err,
        );

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load tenant billing history.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadTenantLedger();
  }, [tenantId]);

  const tenant = ledger?.tenant;

  const bills = ledger?.bills ?? [];

  const summary = useMemo(() => {
    const totalBilled = bills.reduce(
      (sum, bill) =>
        sum + getBillTotal(bill),
      0,
    );

    const totalPaid = bills.reduce(
      (sum, bill) =>
        sum + getBillPaid(bill),
      0,
    );

    return {
      totalBilled:
        Number(
          ledger?.summary?.totalBilled,
        ) || totalBilled,

      totalPaid:
        Number(
          ledger?.summary?.totalPaid,
        ) || totalPaid,

      totalOutstanding:
        Number(
          ledger?.summary?.totalOutstanding,
        ) ||
        Math.max(
          0,
          totalBilled - totalPaid,
        ),
    };
  }, [bills, ledger]);

  const groupedBills = useMemo(() => {
    return bills.reduce(
      (
        groups: Record<string, Bill[]>,
        bill,
      ) => {
        const key =
          `${bill.billingYear}-${String(
            bill.billingMonth,
          ).padStart(2, "0")}`;

        if (!groups[key]) {
          groups[key] = [];
        }

        groups[key].push(bill);

        return groups;
      },
      {},
    );
  }, [bills]);

  const tenantName =
    tenant?.name ||
    `${tenant?.firstName || ""} ${
      tenant?.lastName || ""
    }`.trim() ||
    "Unknown Tenant";

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex min-h-[500px] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-slate-800" />

              <p className="text-sm text-slate-500">
                Loading billing history...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !ledger) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Unable to load tenant
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {error ||
                "Tenant billing information could not be found."}
            </p>

            <Link
              href="/owner/financials"
              className="mt-6 inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              ← Back to financials
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-7">
          <Link
            href="/owner/financials"
            className="mb-4 inline-flex items-center text-sm font-medium text-slate-500 transition hover:text-slate-900"
          >
            ← financials
          </Link>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                {tenantName}
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Tenant billing and payment history
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {tenant?.roomNumber && (
                <span className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
                  Room {tenant.roomNumber}
                </span>
              )}

              {tenant?.status && (
                <span className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
                  {tenant.status}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Tenant information */}
        <div className="mb-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="grid divide-y divide-slate-100 sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
            <div className="px-5 py-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Email
              </p>

              <p className="mt-1 truncate text-sm font-medium text-slate-800">
                {tenant?.email || "—"}
              </p>
            </div>

            <div className="px-5 py-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Phone
              </p>

              <p className="mt-1 text-sm font-medium text-slate-800">
                {tenant?.phone || "—"}
              </p>
            </div>

            <div className="px-5 py-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Property
              </p>

              <p className="mt-1 truncate text-sm font-medium text-slate-800">
                {ledger.property?.title || "—"}
              </p>
            </div>

            <div className="px-5 py-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Monthly Rent
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-900">
                {formatMoney(
                  Number(
                    tenant?.monthlyRent || 0,
                  ),
                )}
              </p>
            </div>

            <div className="px-5 py-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Lease Ends
              </p>

              <p className="mt-1 text-sm font-medium text-slate-800">
                {formatDate(
                  tenant?.leaseEndDate,
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white px-5 py-4">
            <p className="text-sm text-slate-500">
              Total Billed
            </p>

            <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
              {formatMoney(
                summary.totalBilled,
              )}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-5 py-4">
            <p className="text-sm text-slate-500">
              Total Paid
            </p>

            <p className="mt-1 text-2xl font-semibold tracking-tight text-emerald-600">
              {formatMoney(
                summary.totalPaid,
              )}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-5 py-4">
            <p className="text-sm text-slate-500">
              Outstanding
            </p>

            <p className="mt-1 text-2xl font-semibold tracking-tight text-red-600">
              {formatMoney(
                summary.totalOutstanding,
              )}
            </p>
          </div>
        </div>

        {/* Billing history */}
        <div>
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Billing History
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              All charges and payment records for this tenant.
            </p>
          </div>

          {Object.keys(groupedBills).length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
              <p className="text-sm text-slate-500">
                No bills have been generated for this tenant yet.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(groupedBills).map(
                ([period, monthBills]) => {
                  const firstBill = monthBills[0];

                  return (
                    <div
                      key={`month-${period}`}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                    >
                      {/* Month heading */}
                      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                        <div>
                          <h3 className="text-sm font-semibold text-slate-900">
                            {firstBill
                              ? formatMonth(
                                  firstBill.billingMonth,
                                  firstBill.billingYear,
                                )
                              : period}
                          </h3>
                        </div>

                        <span className="text-xs text-slate-400">
                          {monthBills.length}{" "}
                          {monthBills.length === 1
                            ? "bill"
                            : "bills"}
                        </span>
                      </div>

                      {/* Table */}
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[800px]">
                          <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/70">
                              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
                                Bill
                              </th>

                              <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wide text-slate-400">
                                Amount
                              </th>

                              <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wide text-slate-400">
                                Paid
                              </th>

                              <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wide text-slate-400">
                                Outstanding
                              </th>

                              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
                                Due
                              </th>

                              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
                                Status
                              </th>
                            </tr>
                          </thead>

                          <tbody className="divide-y divide-slate-100">
                            {monthBills.map(
                              (bill, index) => (
                                <tr
                                  key={
                                    bill._id ||
                                    `${period}-${index}`
                                  }
                                  className="transition hover:bg-slate-50"
                                >
                                  <td className="px-5 py-4">
                                    <div>
                                      <p className="text-sm font-medium text-slate-900">
                                        {formatBillType(
                                          bill.type,
                                        )}
                                      </p>

                                      <p className="mt-0.5 text-xs text-slate-500">
                                        {bill.description}
                                      </p>

                                      {bill.type ===
                                        "ELECTRICITY" &&
                                        bill.unitsConsumed !==
                                          undefined && (
                                          <p className="mt-1 text-xs font-medium text-slate-400">
                                            {
                                              bill.unitsConsumed
                                            }{" "}
                                            units × ₹
                                            {
                                              bill.ratePerUnit ??
                                              0
                                            }
                                          </p>
                                        )}
                                    </div>
                                  </td>

                                  <td className="px-5 py-4 text-right text-sm font-medium text-slate-800">
                                    {formatMoney(
                                      getBillTotal(
                                        bill,
                                      ),
                                    )}
                                  </td>

                                  <td className="px-5 py-4 text-right text-sm text-slate-600">
                                    {formatMoney(
                                      getBillPaid(
                                        bill,
                                      ),
                                    )}
                                  </td>

                                  <td className="px-5 py-4 text-right text-sm font-semibold text-slate-900">
                                    {formatMoney(
                                      getBillOutstanding(
                                        bill,
                                      ),
                                    )}
                                  </td>

                                  <td className="px-5 py-4 text-sm text-slate-500">
                                    {formatDate(
                                      bill.dueDate,
                                    )}
                                  </td>

                                  <td className="px-5 py-4">
                                    <span
                                      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${getStatusStyle(
                                        bill.status,
                                      )}`}
                                    >
                                      {String(
                                        bill.status ||
                                          "PENDING",
                                      ).replace(
                                        /_/g,
                                        " ",
                                      )}
                                    </span>
                                  </td>
                                </tr>
                              ),
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                },
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}