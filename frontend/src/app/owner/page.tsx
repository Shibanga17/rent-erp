"use client";

import {
  IndianRupee,
  Building2,
  Users,
  Wrench,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  AlertTriangle,
} from "lucide-react";

import Link from "next/link";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { useAuth } from "@/context/AuthContext";

interface Property {
  _id: string;
  title: string;
  propertyType: string;
  status: string;
  city: string;
  state: string;
  monthlyRent: number;
}

export default function OwnerDashboard() {

  const { user, token } = useAuth();

  const firstName =
    user?.name?.split(" ")[0] ?? "Owner";

    const [properties, setProperties] = useState<Property[]>([]);
const [loadingProperties, setLoadingProperties] =
  useState(true);

useEffect(() => {
  loadProperties();
}, []);

async function loadProperties() {
  if (!token) {
    setLoadingProperties(false);
    return;
  }

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/property/my`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to load properties.");
    }

    const data = await response.json();

    setProperties(data);
  } catch (err) {
    console.error(err);
  } finally {
    setLoadingProperties(false);
  }
}

<div className="space-y-1">

    <h2 className="text-3xl font-bold">

        Hi!, Good to see you, {firstName}

    </h2>

    <p className="text-slate-500">

        Here's an overview of your rental business.

    </p>

</div>

const isProfileComplete =
  user?.profileCompleted ?? false;

const totalProperties = properties.length;

const occupiedProperties = useMemo(
  () =>
    properties.filter(
      (p) => p.status === "OCCUPIED"
    ).length,
  [properties]
);

const vacantProperties = useMemo(
  () =>
    properties.filter(
      (p) => p.status === "AVAILABLE"
    ).length,
  [properties]
);

const expectedRevenue = useMemo(
  () =>
    properties.reduce(
      (sum, property) =>
        sum + property.monthlyRent,
      0
    ),
  [properties]
);

return (
  <div className="max-w-7xl mx-auto space-y-8 pb-12">

    {/* Welcome Section */}
    <div>
      <h1 className="text-3xl font-bold text-slate-900">
        Welcome back, {firstName}!
      </h1>

      <p className="text-slate-500 mt-1">
        Here's an overview of your rental business.
      </p>
    </div>

<div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

  <h2 className="text-lg font-bold text-slate-800 mb-5">
    Owner Information
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

    <div>
      <p className="text-xs uppercase tracking-wide text-slate-500">
        Name
      </p>

      <p className="font-semibold text-slate-900 mt-1">
        {user?.name}
      </p>
    </div>

    <div>
      <p className="text-xs uppercase tracking-wide text-slate-500">
        Email
      </p>

      <p className="font-semibold text-slate-900 mt-1">
        {user?.email}
      </p>
    </div>

    <div>
      <p className="text-xs uppercase tracking-wide text-slate-500">
        Phone
      </p>

      <p className="font-semibold text-slate-900 mt-1">
        {user?.phone}
      </p>
    </div>

    <div>
      <p className="text-xs uppercase tracking-wide text-slate-500">
        Account Type
      </p>

      <p className="font-semibold text-slate-900 mt-1">
        {user?.role}
      </p>
    </div>

  </div>

</div>


      <div className="flex justify-end">
  <Link
    href="/owner/properties/new"
    className="bg-[#5b52f6] hover:bg-[#4b43d9] text-white font-semibold px-5 py-3 rounded-xl transition"
  >
    + Add Property
  </Link>
</div>
      {/* Profile Completion Banner for Owners */}
      {!isProfileComplete && (
        <div className="bg-gradient-to-r from-slate-800 to-slate-700 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm border border-slate-900">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-full text-white shadow-sm border border-white/20">
              <AlertTriangle size={24} />
            </div>
            <div>
              <h3 className="text-white font-bold">
    Welcome, {firstName}. Your owner profile is incomplete.
</h3>
             <p className="text-sm text-slate-300 mt-0.5">
    Finish setting up your owner account before adding tenants and collecting rent.
</p>
            </div>
          </div>
          <Link 
            href="/owner/onboarding" 
            className="shrink-0 bg-white text-slate-900 px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-100 transition shadow-sm"
          >
            Resume Setup
          </Link>
        </div>
      )}

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Revenue Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <IndianRupee size={22} />
            </div>
            <span className="flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-md">
              <ArrowUpRight size={14} /> 12.5%
            </span>
          </div>
<h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">
  Expected Monthly Revenue
</h3>

<div className="text-3xl font-extrabold text-slate-900">
  {loadingProperties
  ? "--"
  : `₹ ${expectedRevenue.toLocaleString()}`}
</div>

<p className="text-xs text-slate-400 mt-2">
  Based on all active property listings
</p>
        </div>

        {/* Properties Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-indigo-50 text-[#5b52f6] rounded-xl">
              <Building2 size={22} />
            </div>
          </div>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Properties</h3>
          <div className="text-3xl font-extrabold text-slate-900">
  {loadingProperties ? "--" : totalProperties}
</div>
<p className="text-xs text-slate-500 mt-2 font-medium flex gap-3">
  <span className="text-emerald-600">
    {loadingProperties
  ? "--"
  : occupiedProperties} Occupied
  </span>

  <span className="text-amber-500">
    {loadingProperties
  ? "--"
  : vacantProperties} Vacant
  </span>
</p>
        </div>

        {/* Tenants Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Users size={22} />
            </div>
            <span className="flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-md">
              <ArrowUpRight size={14} /> 2 New
            </span>
          </div>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Active Tenants</h3>
          <div className="text-3xl font-extrabold text-slate-900">
    --
</div>
          <p className="text-xs text-slate-400 mt-2">Coming soon</p>
        </div>

        {/* Maintenance Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-red-50 text-red-500 rounded-xl">
              <Wrench size={22} />
            </div>
            <span className="flex items-center gap-1 text-red-500 text-xs font-bold bg-red-50 px-2 py-1 rounded-md">
              <ArrowDownRight size={14} /> 1 Urgent
            </span>
          </div>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Open Requests</h3>
          <div className="text-3xl font-extrabold text-slate-900">--</div>
          <p className="text-xs text-slate-400 mt-2">Coming soon</p>
        </div>
      </div>
{!loadingProperties &&
  totalProperties === 0 && (
    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
      <h3 className="text-lg font-bold text-blue-900">
        Welcome to RentERP!
      </h3>

      <p className="text-blue-700 mt-2">
        You haven't added any properties yet.
        Create your first property to start
        managing tenants, leases and rent.
      </p>

      <Link
        href="/owner/properties/new"
        className="inline-block mt-5 bg-[#5b52f6] text-white px-5 py-3 rounded-xl font-semibold hover:bg-[#4b43d9]"
      >
        Add First Property
      </Link>
    </div>
)}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
{/* My Properties */}

<div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

  <div className="p-6 border-b border-slate-100 flex justify-between items-center">

    <h3 className="text-lg font-bold text-slate-800">
      My Properties
    </h3>

    <Link
      href="/owner/properties"
      className="text-sm text-[#5b52f6] font-semibold hover:underline"
    >
      View All
    </Link>

  </div>

  {loadingProperties ? (

    <div className="p-10 text-center text-slate-500">
      Loading properties...
    </div>

  ) : properties.length === 0 ? (

    <div className="p-10 text-center">

      <h3 className="font-bold text-slate-800">
        No Properties Yet
      </h3>

      <p className="text-slate-500 mt-2">
        Add your first property to begin managing tenants and rent.
      </p>

    </div>

  ) : (

    <div className="overflow-x-auto">

      <table className="w-full">

        <thead>

          <tr className="bg-slate-50 border-b border-slate-200">

            <th className="text-left px-6 py-4 text-xs uppercase text-slate-500">
              Property
            </th>

            <th className="text-left px-6 py-4 text-xs uppercase text-slate-500">
              Location
            </th>

            <th className="text-left px-6 py-4 text-xs uppercase text-slate-500">
              Type
            </th>

            <th className="text-left px-6 py-4 text-xs uppercase text-slate-500">
              Rent
            </th>

            <th className="text-left px-6 py-4 text-xs uppercase text-slate-500">
              Status
            </th>

          </tr>

        </thead>

        <tbody>

          {properties.map((property) => (

            <tr
              key={property._id}
              className="border-b border-slate-100 hover:bg-slate-50 transition"
            >

              <td className="px-6 py-4 font-semibold text-slate-900">
                {property.title}
              </td>

              <td className="px-6 py-4 text-slate-600">
                {property.city}, {property.state}
              </td>

              <td className="px-6 py-4 text-slate-600">
                {property.propertyType}
              </td>

              <td className="px-6 py-4 font-semibold">
                ₹ {property.monthlyRent.toLocaleString()}
              </td>

              <td className="px-6 py-4">

                <span
                  className={`px-3 py-1 rounded-lg text-xs font-bold uppercase
                  ${
                    property.status === "AVAILABLE"
                      ? "bg-emerald-100 text-emerald-700"
                      : property.status === "OCCUPIED"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {property.status}
                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  )}

</div>

        {/* Action Items / Alerts */}
<div className="bg-white rounded-3xl border border-slate-200 shadow-sm">

    <div className="p-6 border-b border-slate-100">
        <h3 className="text-lg font-bold text-slate-800">
            Account Overview
        </h3>
    </div>

    <div className="p-6 space-y-6">

        <div>

            <p className="text-xs uppercase tracking-wide text-slate-500">
                Account Type
            </p>

            <p className="text-lg font-semibold text-slate-900 mt-1">
                {user?.role}
            </p>

        </div>

        <div>

            <p className="text-xs uppercase tracking-wide text-slate-500">
                Registered Email
            </p>

            <p className="text-slate-800 mt-1 break-all">
                {user?.email}
            </p>

        </div>

        <div>

            <p className="text-xs uppercase tracking-wide text-slate-500">
                Phone Number
            </p>

            <p className="text-slate-800 mt-1">
                {user?.phone}
            </p>

        </div>

        <div>

            <p className="text-xs uppercase tracking-wide text-slate-500">
                Properties Owned
            </p>

            <p className="text-2xl font-bold text-[#5b52f6] mt-1">
                {loadingProperties ? "--" : totalProperties}
            </p>

        </div>

        <div>

            <Link
                href="/owner/profile"
                className="block w-full text-center bg-[#5b52f6] hover:bg-[#4b43d9] text-white font-semibold rounded-xl py-3 transition"
            >
                View Profile
            </Link>

        </div>

    </div>


        </div>

      </div>
    </div>
  );
}