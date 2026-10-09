"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
    CreditCard,
    AlertCircle,
    CheckCircle2,
    Clock,
    ArrowRight,
    AlertTriangle,
} from "lucide-react";

import { api } from "@/lib/api";
import { TenantDashboard } from "@/types/tenant";

interface TenantBill {
    _id: string;

    tenantId: string;
    ownerId: string;
    propertyId: string;

    type:
        | "RENT"
        | "ELECTRICITY"
        | "WATER"
        | "PARKING";

    description: string;

    amount: number;

    status:
        | "PENDING"
        | "PAID";

    dueDate: string;

    billingMonth: number;
    billingYear: number;

    paidAmount: number;
    lateFee: number;

    paidDate?: string;
    receiptUrl?: string;

    createdAt?: string;
    updatedAt?: string;
}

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

interface MaintenanceRequest {
    _id: string;

    tenantId: string;
    propertyId: string;

    issue: string;
    description: string;

    priority:
        | "Low"
        | "Medium"
        | "High"
        | "Urgent";

    status:
        | "Pending"
        | "In Progress"
        | "Completed"
        | "Cancelled";

    createdAt?: string;
    updatedAt?: string;
}

type TenantDashboardWithData =
    TenantDashboard & {
        bills: TenantBill[];
        savedLease: LeaseResponse | null;
        maintenanceRequests: MaintenanceRequest[];
    };

export default function TenantDashboardPage() {
    const [dashboard, setDashboard] =
        useState<TenantDashboardWithData | null>(
            null,
        );

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    useEffect(() => {
        async function loadDashboard() {
            try {
                const [
                    dashboardData,
                    leaseData,
                    billsData,
                    maintenanceData,
                ] = await Promise.all([
                    api<TenantDashboard>(
                        "/tenants",
                    ),

                    /*
                     * This is the exact endpoint used
                     * by the working Lease page.
                     */
                    api<LeaseResponse | null>(
                        "/tenants/lease",
                    ),

                    api<TenantBill[]>(
                        "/bills",
                    ),

                    api<MaintenanceRequest[]>(
                        "/maintenance/tenant",
                    ),
                ]);

console.log(
    "MAIN DASHBOARD LEASE:",
    leaseData,
);

                setDashboard({
                    ...dashboardData,
                    bills: billsData,
                    savedLease: leaseData,
                    maintenanceRequests:
                        maintenanceData,
                });
            } catch (err) {
                console.error(
                    "Dashboard loading error:",
                    err,
                );

                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError(
                        "Unable to load dashboard.",
                    );
                }
            } finally {
                setLoading(false);
            }
        }

        loadDashboard();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <div className="text-center">

                    <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-[#5b52f6] animate-spin mx-auto mb-5" />

                    <p className="text-slate-500">
                        Loading dashboard...
                    </p>

                </div>
            </div>
        );
    }

    if (error || !dashboard) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-8">

                <h2 className="text-red-700 text-xl font-bold">
                    Failed to load dashboard
                </h2>

                <p className="text-red-600 mt-2">
                    {error}
                </p>

            </div>
        );
    }

    const {
        user,
        tenant,
        property,
        lease,
        bills,
        savedLease,
        maintenanceRequests,
    } = dashboard;

    /*
     * PROPERTY SOURCE
     *
     * The /tenants endpoint already returns the
     * linked property.
     *
     * Use that first.
     *
     * Fall back to /tenants/lease only if needed.
     */
    const activeProperty =
        property ??
        savedLease?.property ??
        null;

    /*
     * LEASE SOURCE
     *
     * /tenants/lease contains the detailed
     * tenant/property/lease response used by
     * the working Lease page.
     *
     * /tenants also contains the lease.
     */
    const activeLease =
        dashboard.savedLease ??
        null;

    /*
     * Determine whether the tenant actually has
     * a linked lease.
     *
     * We use either source.
     */
    const hasActiveLease =
        !!activeLease ||
        !!lease;

    /*
     * Earliest pending bill.
     */
    const nextPayment =
        bills
            .filter(
                (bill) =>
                    bill.status === "PENDING",
            )
            .sort(
                (a, b) =>
                    new Date(
                        a.dueDate,
                    ).getTime() -
                    new Date(
                        b.dueDate,
                    ).getTime(),
            )[0] ?? null;

    /*
     * Latest five bills.
     */
    const recentBills =
        bills.slice(0, 5);

    /*
     * Open maintenance requests.
     */
    const openMaintenanceRequests =
        maintenanceRequests.filter(
            (request) =>
                request.status === "Pending" ||
                request.status === "In Progress",
        ).length;

    const formatCurrency = (
        amount: number,
    ) => {
        return `₹ ${amount.toLocaleString(
            "en-IN",
        )}`;
    };

    const formatDate = (
        date?: string,
    ) => {
        if (!date) {
            return "-";
        }

        return new Date(
            date,
        ).toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "short",
                year: "numeric",
            },
        );
    };

    const getBillStatusClass = (
        status: TenantBill["status"],
    ) => {
        if (status === "PAID") {
            return "bg-emerald-100 text-emerald-700";
        }

        return "bg-amber-100 text-amber-700";
    };

    const getBillTypeName = (
        type: TenantBill["type"],
    ) => {
        switch (type) {
            case "RENT":
                return "Rent";

            case "ELECTRICITY":
                return "Electricity";

            case "WATER":
                return "Water";

            case "PARKING":
                return "Parking";

            default:
                return type;
        }
    };

    const profileCompletion =
        user.profileCompleted
            ? 100
            : 25;

    /*
     * Lease status.
     *
     * Prefer /tenants/lease because that is the
     * exact response used by the Lease page.
     */
    const leaseStatus =
        activeLease?.lease?.status ??
        lease?.status ??
        "Active";

    /*
     * Lease end date.
     */
    const leaseEndDate =
        activeLease?.tenant?.leaseEndDate ??
        lease?.endDate ??
        undefined;

    return (
        <div className="max-w-6xl mx-auto space-y-8">

            {/* Profile Completion Banner */}
            {/*
            {!user.profileCompleted && (
                <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">

                    <div className="flex items-center gap-4">

                        <div className="p-3 bg-white rounded-full text-[#5b52f6] shadow-sm">
                            <AlertTriangle
                                size={24}
                            />
                        </div>

                        <div>
                            <h3 className="text-slate-900 font-bold">
                                Your profile is{" "}
                                {profileCompletion}%
                                complete
                            </h3>

                            <p className="text-sm text-slate-600 mt-0.5">
                                Complete your profile
                                to unlock seamless
                                rent payments and
                                maintenance requests.
                            </p>
                        </div>

                    </div>

                    <Link
                        href="/tenants/onboarding"
                        className="shrink-0 bg-[#5b52f6] text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-600 transition shadow-sm"
                    >
                        Resume Profile
                    </Link>

                </div>
            )}
                    */}
            {/* Top Stat Cards */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Payment Card */}

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">

                    <div className="absolute top-0 right-0 p-6 opacity-10">
                        <CreditCard
                            size={64}
                            className="text-[#5b52f6]"
                        />
                    </div>

                    <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        Next Payment Due
                    </h3>

                    <div className="text-3xl font-bold text-slate-900 mb-1">
                        {nextPayment
                            ? formatCurrency(
                                  nextPayment.amount +
                                      nextPayment.lateFee,
                              )
                            : "-"}
                    </div>

                    <p className="text-sm text-slate-600 mb-1">
                        {nextPayment
                            ? nextPayment.description
                            : "No pending payment"}
                    </p>

                    <p className="text-sm text-slate-500 mb-4">
                        {nextPayment
                            ? `Due ${formatDate(
                                  nextPayment.dueDate,
                              )}`
                            : "You're all caught up"}
                    </p>

                    {nextPayment && (
                        <Link
                            href="/tenants/payments"
                            className="inline-block bg-[#5b52f6] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-600 transition shadow-md shadow-indigo-200"
                        >
                            Pay Rent Now
                        </Link>
                    )}

                </div>

{/* Active Lease */}

<div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">

    <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
        Active Lease
    </h3>

    <div className="text-xl font-bold text-slate-900 mb-1">
        {activeLease?.property?.title ??
            "Your Lease"}
    </div>

    <div className="flex items-center gap-2 text-sm text-slate-600 mb-4 mt-2">

        {activeLease ? (
            <>
                <span className="bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-md font-medium text-xs flex items-center gap-1">
                    <CheckCircle2 size={14} />

                    {activeLease.lease.status}
                </span>

                <span>
                    Ends{" "}
                    {formatDate(
                        activeLease.tenant
                            .leaseEndDate,
                    )}
                </span>
            </>
        ) : (
            <span>
                No active lease
            </span>
        )}

    </div>

    {activeLease && (
        <Link
            href="/tenants/lease"
            className="text-[#5b52f6] text-sm font-medium flex items-center gap-1 hover:underline"
        >
            View Agreement

            <ArrowRight size={16} />
        </Link>
    )}

</div>

                {/* Maintenance */}

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">

                    <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        Maintenance
                    </h3>

                    <div className="flex items-center gap-3 mb-4">

                        <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                            <AlertCircle
                                size={24}
                            />
                        </div>

                        <div>

                            <div className="text-2xl font-bold text-slate-900">
                                {
                                    openMaintenanceRequests
                                }
                            </div>

                            <div className="text-sm text-slate-500">
                                Open Request
                            </div>

                        </div>

                    </div>

                    <Link
                        href="/tenants/maintenance"
                        className="block text-center w-full bg-slate-100 text-slate-700 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-200 transition"
                    >
                        Report Issue
                    </Link>

                </div>

            </div>

            {/* Bottom Section */}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Recent Bills */}

                <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm">

                    <div className="p-6 border-b border-slate-100 flex justify-between items-center">

                        <h3 className="text-lg font-bold text-slate-800">
                            Recent Bills
                        </h3>

                        <Link
                            href="/tenants/payments"
                            className="text-sm text-[#5b52f6] font-medium hover:underline"
                        >
                            View All
                        </Link>

                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full text-left border-collapse">

                            <thead>

                                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">

                                    <th className="px-6 py-4 font-medium">
                                        Bill Type
                                    </th>

                                    <th className="px-6 py-4 font-medium">
                                        Date
                                    </th>

                                    <th className="px-6 py-4 font-medium">
                                        Amount
                                    </th>

                                    <th className="px-6 py-4 font-medium">
                                        Status
                                    </th>

                                </tr>

                            </thead>

                            <tbody className="text-sm divide-y divide-slate-100">

                                {recentBills.length ===
                                0 ? (
                                    <tr>

                                        <td
                                            colSpan={4}
                                            className="px-6 py-10 text-center text-slate-500"
                                        >
                                            No bills found.
                                        </td>

                                    </tr>
                                ) : (
                                    recentBills.map(
                                        (bill) => (
                                            <tr
                                                key={
                                                    bill._id
                                                }
                                            >

                                                <td className="px-6 py-4 font-medium text-slate-900">

                                                    {
                                                        bill.description
                                                    }

                                                    <div className="text-xs text-slate-400 mt-1">
                                                        {
                                                            getBillTypeName(
                                                                bill.type,
                                                            )
                                                        }
                                                    </div>

                                                </td>

                                                <td className="px-6 py-4 text-slate-500">
                                                    {formatDate(
                                                        bill.dueDate,
                                                    )}
                                                </td>

                                                <td className="px-6 py-4 text-slate-900 font-medium">
                                                    {formatCurrency(
                                                        bill.amount +
                                                            bill.lateFee,
                                                    )}
                                                </td>

                                                <td className="px-6 py-4">

                                                    <span
                                                        className={`${getBillStatusClass(
                                                            bill.status,
                                                        )} px-3 py-1 rounded-full text-xs font-medium`}
                                                    >
                                                        {
                                                            bill.status
                                                        }
                                                    </span>

                                                </td>

                                            </tr>
                                        ),
                                    )
                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

                {/* Activity */}

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">

                    <div className="p-6 border-b border-slate-100">

                        <h3 className="text-lg font-bold text-slate-800">
                            Activity
                        </h3>

                    </div>

                    <div className="p-6 space-y-6">

                        {recentBills.length ===
                        0 ? (
                            <div className="text-center text-slate-500 py-6">
                                No recent activity.
                            </div>
                        ) : (
                            recentBills
                                .slice(0, 4)
                                .map(
                                    (
                                        bill,
                                    ) => (
                                        <div
                                            key={`activity-${bill._id}`}
                                            className="flex gap-4"
                                        >

                                            <div
                                                className={`mt-1 p-2 rounded-full shrink-0 ${
                                                    bill.status ===
                                                    "PAID"
                                                        ? "bg-emerald-100 text-emerald-600"
                                                        : "bg-amber-100 text-amber-600"
                                                }`}
                                            >

                                                {bill.status ===
                                                "PAID" ? (
                                                    <CheckCircle2
                                                        size={
                                                            16
                                                        }
                                                    />
                                                ) : (
                                                    <Clock
                                                        size={
                                                            16
                                                        }
                                                    />
                                                )}

                                            </div>

                                            <div>

                                                <p className="text-sm font-medium text-slate-900">
                                                    {
                                                        bill.description
                                                    }
                                                </p>

                                                <p className="text-xs text-slate-500 mt-1">
                                                    {bill.status ===
                                                    "PAID"
                                                        ? "Payment received."
                                                        : `Payment due ${formatDate(
                                                              bill.dueDate,
                                                          )}.`}
                                                </p>

                                                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">

                                                    <Clock
                                                        size={
                                                            12
                                                        }
                                                    />

                                                    {formatDate(
                                                        bill.paidDate ??
                                                            bill.dueDate,
                                                    )}

                                                </p>

                                            </div>

                                        </div>
                                    ),
                                )
                        )}

                    </div>

                </div>

            </div>

        </div>
    );
}