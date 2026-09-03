'use client';
import {
  Bell,
  Download,
  IndianRupee,
  Wallet,
  Clock,
  TrendingUp,
  ChevronDown,
  ChevronUp,
  Home,
  User,
  FileText,
} from "lucide-react";

import { useState } from "react";

export default function SimplifiedFinancialsPage() {
  const [expandedProperty, setExpandedProperty] = useState<number | null>(null);
  // Simplified mock data, sorted to always show pending/overdue at the top
  const transactions = [
    { 
      id: 1, 
      name: 'Vikram Singh', 
      property: 'Sunrise Apts (Flat 4B)', 
      amount: '₹ 22,000', 
      type: 'August Rent', 
      status: 'Needs Action', 
      dateText: 'Due since Aug 1' 
    },
    { 
      id: 2, 
      name: 'Priya Sharma', 
      property: 'Trident (Room 205)', 
      amount: '₹ 1,240', 
      type: 'July Electricity', 
      status: 'Needs Action', 
      dateText: 'Due since Jul 10' 
    },
    { 
      id: 3, 
      name: 'Aarav Patel', 
      property: 'Trident (Room 101)', 
      amount: '₹ 15,000', 
      type: 'July Rent', 
      status: 'Paid', 
      dateText: 'Paid on Jul 1' 
    },
    { 
      id: 4, 
      name: 'Rahul Sharma', 
      property: 'Sunrise Apts (Flat 4B)', 
      amount: '₹ 22,000', 
      type: 'July Rent', 
      status: 'Paid', 
      dateText: 'Paid on Jul 1' 
    },
  ];
  const properties = [
  {
    id: 1,
    name: "Sunrise Apartment",
    units: "Flat 4B",
    monthlyIncome: "₹44,000",
    tenants: [
      {
        name: "Rahul Sharma",
        rent: "₹22,000",
        status: "Paid",
        date: "Paid on Jul 1",
      },
      {
        name: "Vikram Singh",
        rent: "₹22,000",
        status: "Pending",
        date: "Due since Aug 1",
      },
    ],
  },

  {
    id: 2,
    name: "Trident",
    units: "Rooms 101 & 205",
    monthlyIncome: "₹33,000",
    tenants: [
      {
        name: "Aarav Patel",
        rent: "₹15,000",
        status: "Paid",
        date: "Paid on Jul 1",
      },
      {
        name: "Priya Sharma",
        rent: "₹18,000",
        status: "Pending",
        date: "Due since Jul 10",
      },
    ],
  },
];

  const pendingCount = transactions.filter(t => t.status === 'Needs Action').length;

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16">
      
      {/* 1. Page Header (Very Simple) */}
      <div className="flex items-center justify-between">

    <div>

        <h1 className="text-3xl font-bold text-slate-900">
            Financial Overview
        </h1>

        <p className="text-slate-500 mt-1">
            Monitor revenue, pending rent, expenses and property earnings.
        </p>

    </div>

    <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm hover:bg-slate-50 transition">

        <Download size={18} />

        Download Report

    </button>

</div>
{/* Financial Summary Cards */}

<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

    {/* Total Revenue */}

    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition">

        <div className="flex justify-between items-start">

            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">

                <IndianRupee size={22} />

            </div>

            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                +12%
            </span>

        </div>

        <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 mt-5">
            Total Revenue
        </p>

        <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
            ₹2,45,000
        </h2>

        <p className="text-xs text-slate-400 mt-2">
            Collected this month
        </p>

    </div>

    {/* Pending Rent */}

    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition">

        <div className="flex justify-between items-start">

            <div className="p-3 rounded-xl bg-amber-50 text-amber-600">

                <Clock size={22} />

            </div>

            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-md">
                2 Pending
            </span>

        </div>

        <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 mt-5">
            Pending Rent
        </p>

        <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
            ₹23,240
        </h2>

        <p className="text-xs text-slate-400 mt-2">
            Awaiting tenant payments
        </p>

    </div>

    {/* Expenses */}

    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition">

        <div className="flex justify-between items-start">

            <div className="p-3 rounded-xl bg-red-50 text-red-500">

                <Wallet size={22} />

            </div>

            <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-1 rounded-md">
                This Month
            </span>

        </div>

        <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 mt-5">
            Expenses
        </p>

        <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
            ₹31,000
        </h2>

        <p className="text-xs text-slate-400 mt-2">
            Maintenance & utilities
        </p>

    </div>

    {/* Net Profit */}

    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition">

        <div className="flex justify-between items-start">

            <div className="p-3 rounded-xl bg-indigo-50 text-[#5b52f6]">

                <TrendingUp size={22} />

            </div>

            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">
                Healthy
            </span>

        </div>

        <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 mt-5">
            Net Profit
        </p>

        <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
            ₹2,14,000
        </h2>

        <p className="text-xs text-slate-400 mt-2">
            Revenue after expenses
        </p>

    </div>

</div>
      {/* 2. The "Focus Area" - What needs attention right now */}
     <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

  {/* Monthly Summary */}

  <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm p-6">

    <h2 className="text-lg font-bold text-slate-800 mb-6">
      Monthly Financial Summary
    </h2>

    <div className="space-y-6">

      <div>
        <div className="flex justify-between text-sm font-medium text-slate-600 mb-2">
          <span>Revenue Collected</span>
          <span>₹2,45,000</span>
        </div>

        <div className="w-full bg-slate-100 rounded-full h-3">
          <div
            className="bg-emerald-500 h-3 rounded-full"
            style={{ width: "82%" }}
          />
        </div>
      </div>

      <div>
        <div className="flex justify-between text-sm font-medium text-slate-600 mb-2">
          <span>Pending Rent</span>
          <span>₹23,240</span>
        </div>

        <div className="w-full bg-slate-100 rounded-full h-3">
          <div
            className="bg-amber-500 h-3 rounded-full"
            style={{ width: "18%" }}
          />
        </div>
      </div>

      <div>
        <div className="flex justify-between text-sm font-medium text-slate-600 mb-2">
          <span>Expenses</span>
          <span>₹31,000</span>
        </div>

        <div className="w-full bg-slate-100 rounded-full h-3">
          <div
            className="bg-red-500 h-3 rounded-full"
            style={{ width: "12%" }}
          />
        </div>
      </div>

    </div>

  </div>

  {/* Pending Payments */}

  <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">

    <h2 className="text-lg font-bold text-slate-800">
      Pending Payments
    </h2>

    <p className="text-slate-500 mt-2">
      {pendingCount} tenants require attention.
    </p>

    <div className="mt-6">

      <h1 className="text-4xl font-extrabold text-amber-600">
        ₹23,240
      </h1>

      <p className="text-sm text-slate-500 mt-1">
        Outstanding Amount
      </p>

    </div>

    <button className="mt-8 w-full bg-[#5b52f6] hover:bg-[#4b43d9] text-white rounded-xl py-3 font-semibold transition">

      Send Reminder

    </button>

  </div>

</div>

    {/* Property-wise Tenant Payments */}

<div className="space-y-6">

  <div className="flex items-center justify-between">

    <div>

      <h2 className="text-xl font-bold text-slate-900">
        Property-wise Tenant Payments
      </h2>

      <p className="text-slate-500 mt-1">
        Click a property to view tenant payment details.
      </p>

    </div>

  </div>

  {properties.map((property) => (

    <div
      key={property.id}
      className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
    >

      {/* Property Header */}

      <button
        onClick={() =>
          setExpandedProperty(
            expandedProperty === property.id
              ? null
              : property.id
          )
        }
        className="w-full p-6 flex justify-between items-center hover:bg-slate-50 transition"
      >

        <div className="flex items-center gap-4">

          <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-[#5b52f6]">

            <Home size={26} />

          </div>

          <div className="text-left">

            <h3 className="text-lg font-bold text-slate-900">
              {property.name}
            </h3>

            <p className="text-sm text-slate-500">
              {property.units}
            </p>

            <p className="text-sm text-emerald-600 font-semibold mt-1">
              Monthly Income : {property.monthlyIncome}
            </p>

          </div>

        </div>

        <div>

          {expandedProperty === property.id ? (
            <ChevronUp />
          ) : (
            <ChevronDown />
          )}

        </div>

      </button>

      {/* Tenant List */}

      {expandedProperty === property.id && (

        <div className="border-t border-slate-100 divide-y">

          {property.tenants.map((tenant, index) => (

            <div
              key={index}
              className="p-6 flex flex-col lg:flex-row justify-between gap-6 hover:bg-slate-50"
            >

              <div className="flex items-center gap-4">

                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">

                  <User size={20} />

                </div>

                <div>

                  <h4 className="font-bold text-slate-900">
                    {tenant.name}
                  </h4>

                  <p className="text-slate-500">
                    Monthly Rent : {tenant.rent}
                  </p>

                  <p className="text-sm text-slate-400 mt-1">
                    {tenant.date}
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <span
                  className={`px-4 py-2 rounded-xl text-sm font-bold ${
                    tenant.status === "Paid"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {tenant.status}
                </span>

                {tenant.status === "Paid" ? (

                  <button className="flex items-center gap-2 border border-slate-200 px-4 py-2 rounded-xl hover:bg-slate-50">

                    <FileText size={18} />

                    Receipt

                  </button>

                ) : (

                  <button className="flex items-center gap-2 bg-[#5b52f6] text-white px-4 py-2 rounded-xl hover:bg-[#4b43d9]">

                    <Bell size={18} />

                    Remind

                  </button>

                )}

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  ))}

</div>



{/* Property-wise Earnings */}

<div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

  <div className="p-6 border-b border-slate-100">

    <h2 className="text-lg font-bold text-slate-800">
      Property-wise Earnings
    </h2>

    <p className="text-sm text-slate-500 mt-1">
      Monthly rental performance for each property.
    </p>

  </div>

  <div className="overflow-x-auto">

    <table className="w-full">

      <thead>

        <tr className="bg-slate-50 border-b border-slate-200">

          <th className="px-6 py-4 text-left text-xs uppercase text-slate-500">
            Property
          </th>

          <th className="px-6 py-4 text-left text-xs uppercase text-slate-500">
            Monthly Rent
          </th>

          <th className="px-6 py-4 text-left text-xs uppercase text-slate-500">
            Collected
          </th>

          <th className="px-6 py-4 text-left text-xs uppercase text-slate-500">
            Pending
          </th>

          <th className="px-6 py-4 text-left text-xs uppercase text-slate-500">
            Occupancy
          </th>

        </tr>

      </thead>

      <tbody>

        <tr className="border-b border-slate-100 hover:bg-slate-50">

          <td className="px-6 py-5 font-semibold">
            Sunrise Apartment
          </td>

          <td className="px-6 py-5">
            ₹22,000
          </td>

          <td className="px-6 py-5 text-emerald-600 font-semibold">
            ₹22,000
          </td>

          <td className="px-6 py-5">
            ₹0
          </td>

          <td className="px-6 py-5">

            <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-700 text-xs font-bold">
              Occupied
            </span>

          </td>

        </tr>

        <tr className="border-b border-slate-100 hover:bg-slate-50">

          <td className="px-6 py-5 font-semibold">
            Trident Room 101
          </td>

          <td className="px-6 py-5">
            ₹15,000
          </td>

          <td className="px-6 py-5 text-emerald-600 font-semibold">
            ₹15,000
          </td>

          <td className="px-6 py-5">
            ₹0
          </td>

          <td className="px-6 py-5">

            <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-700 text-xs font-bold">
              Occupied
            </span>

          </td>

        </tr>

        <tr className="hover:bg-slate-50">

          <td className="px-6 py-5 font-semibold">
            Trident Room 205
          </td>

          <td className="px-6 py-5">
            ₹18,000
          </td>

          <td className="px-6 py-5 text-amber-600 font-semibold">
            ₹16,760
          </td>

          <td className="px-6 py-5 text-red-500 font-semibold">
            ₹1,240
          </td>

          <td className="px-6 py-5">

            <span className="px-3 py-1 rounded-lg bg-amber-100 text-amber-700 text-xs font-bold">
              Pending
            </span>

          </td>

        </tr>

      </tbody>

    </table>

  </div>

</div>
     
    </div>
  );
}