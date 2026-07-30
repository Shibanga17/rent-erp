"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
    CreditCard,
    AlertCircle,
    CheckCircle2,
    Clock,
    Wrench,
    ArrowRight,
    AlertTriangle,
} from "lucide-react";

import { api } from "@/lib/api";
import { TenantDashboard } from "@/types/tenant";

export default function TenantDashboardPage() {

    const [dashboard, setDashboard] =
        useState<TenantDashboard | null>(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    useEffect(() => {

        async function loadDashboard() {

            try {

                const data =
                    await api<TenantDashboard>(
                        "/tenants/"
                    );

                setDashboard(data);

            } catch {

                setError(
                    "Unable to load dashboard."
                );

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

                    <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-[#5b52f6] animate-spin mx-auto mb-5"/>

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
        lease,
        property,
        recommendedProperties,

    } = dashboard;

    const isProfileComplete =
        user.profileCompleted;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      {/* Profile Completion Banner */}
      {!isProfileComplete && (
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white rounded-full text-[#5b52f6] shadow-sm">
              <AlertTriangle size={24} />
            </div>
            <div>
              <h3 className="text-slate-900 font-bold">Your profile is 25% complete</h3>
              <p className="text-sm text-slate-600 mt-0.5">Complete your profile to unlock seamless rent payments and maintenance requests.</p>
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

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Payment Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <CreditCard size={64} className="text-[#5b52f6]" />
          </div>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Next Payment Due</h3>
          <div className="text-3xl font-bold text-slate-900 mb-1">₹ {lease?.monthlyRent.toLocaleString() ?? "-"}</div>
          <p className="text-sm text-slate-600 mb-4">{lease
    ? `Lease ends ${new Date(
          lease.endDate,
      ).toLocaleDateString()}`
    : "No active lease"}</p>
          <button className="bg-[#5b52f6] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-600 transition shadow-md shadow-indigo-200">
            Pay Rent Now
          </button>
        </div>

        {/* Lease Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Active Lease</h3>
          <div className="text-xl font-bold text-slate-900 mb-1">{property?.title ?? "No Active Property"}</div>
          <div className="flex items-center gap-2 text-sm text-slate-600 mb-4 mt-2">
            <span className="bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-md font-medium text-xs flex items-center gap-1">
              <CheckCircle2 size={14} /> Active
            </span>
            <span>{lease
    ? `Ends ${new Date(
          lease.endDate,
      ).toLocaleDateString()}`
    : ""}</span>
          </div>
          <Link href="/tenants/lease" className="text-[#5b52f6] text-sm font-medium flex items-center gap-1 hover:underline">
            View Agreement <ArrowRight size={16} />
          </Link>
        </div>

        {/* Maintenance Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Maintenance</h3>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
              <AlertCircle size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">0</div>
              <div className="text-sm text-slate-500">Open Request</div>
            </div>
          </div>
          <Link href="/tenants/maintenance" className="block text-center w-full bg-slate-100 text-slate-700 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-200 transition">
            Report Issue
          </Link>
        </div>

      </div>

      {/* Bottom Section: Recent Bills & Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Bills Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-800">Recent Bills</h3>
            <Link href="/tenants/payments" className="text-sm text-[#5b52f6] font-medium hover:underline">View All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-medium">Bill Type</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Amount</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-slate-100">
                <tr>
                  <td className="px-6 py-4 font-medium text-slate-900">July Rent</td>
                  <td className="px-6 py-4 text-slate-500">Jul 1, 2026</td>
                  <td className="px-6 py-4 text-slate-900 font-medium">₹ 15,000</td>
                  <td className="px-6 py-4">
                    <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium">Paid</span>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-slate-900">Electricity Bill</td>
                  <td className="px-6 py-4 text-slate-500">Jul 10, 2026</td>
                  <td className="px-6 py-4 text-slate-900 font-medium">₹ 1,240</td>
                  <td className="px-6 py-4">
                    <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-medium">Pending</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Maintenance / Activity */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-lg font-bold text-slate-800">Activity</h3>
          </div>
          <div className="p-6 space-y-6">
            
            <div className="flex gap-4">
              <div className="mt-1 bg-blue-100 p-2 rounded-full text-blue-600 shrink-0">
                <Wrench size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">Leaking tap in bathroom</p>
                <p className="text-xs text-slate-500 mt-1">Status: <span className="text-amber-600 font-medium">In Progress</span></p>
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1"><Clock size={12}/> 2 days ago</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="mt-1 bg-emerald-100 p-2 rounded-full text-emerald-600 shrink-0">
                <CheckCircle2 size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">June Rent Received</p>
                <p className="text-xs text-slate-500 mt-1">Thank you for your payment.</p>
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1"><Clock size={12}/> Jun 1, 2026</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}