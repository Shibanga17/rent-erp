'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Users,
  Search,
  Filter,
  ArrowLeft,
  Loader2,
  Building,
} from 'lucide-react';

import PropertySelector from '@/components/property/PropertySelector';

export default function TenantsPage() {
  const [selectedPropertyId, setSelectedPropertyId] =
    useState<string | null>(null);

  const [properties, setProperties] = useState<any[]>([]);
  const [allTenants, setAllTenants] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('access_token');

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        // -----------------------------------------------------
        // PROPERTIES
        // -----------------------------------------------------

        const propsRes = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/property/my`,
          { headers },
        );

        let propsData: any[] = [];

        if (propsRes.ok) {
          propsData = await propsRes.json();
        } else {
          console.error(
            'Property fetch failed:',
            propsRes.status,
          );

          setApiError('Failed to load properties.');
        }

        // -----------------------------------------------------
        // TENANTS
        // -----------------------------------------------------

        const tenantsRes = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/owner-tenant`,
          { headers },
        );

        let tenantsData: any[] = [];

        if (tenantsRes.ok) {
          tenantsData = await tenantsRes.json();
        } else {
          console.error(
            'Tenant fetch failed:',
            tenantsRes.status,
          );
        }

        // -----------------------------------------------------
        // FORMAT TENANTS
        // -----------------------------------------------------

        const formattedTenants = tenantsData.map((t: any) => {
          const rawName =
            t.user?.name ||
            t.name ||
            (t.firstName
              ? `${t.firstName} ${t.lastName || ''}`.trim()
              : null);

          return {
            id: t._id,

            name: rawName || 'Unknown Tenant',

            occupation:
              t.occupationDetail ||
              t.user?.occupation ||
              'Tenant',

            phone:
              t.user?.phone ||
              t.phone ||
              'No phone',

            email:
              t.user?.email ||
              t.email ||
              'No email',

            propertyId:
              t.propertyId?._id ||
              t.propertyId,

            propertyName:
              t.propertyId?.title ||
              'Unknown Property',

            unit:
              t.roomNumber ||
              'N/A',

            status:
              t.status ||
              'Active',
          };
        });

        setAllTenants(formattedTenants);

        // -----------------------------------------------------
        // FORMAT PROPERTIES
        // -----------------------------------------------------

        const formattedProps = propsData.map((p: any) => ({
          id: p._id,

          name: p.title,

          location:
            `${p.city || ''} ${p.state || ''}`.trim() ||
            'No Location',

          tenantCount:
            formattedTenants.filter(
              (t: any) => t.propertyId === p._id,
            ).length,
        }));

        if (formattedProps.length > 0) {
          setProperties([
            {
              id: 'all',
              name: 'All Properties',
              location: 'Overview',
              tenantCount: formattedTenants.length,
            },
            ...formattedProps,
          ]);
        } else {
          setProperties([]);
        }
      } catch (err: any) {
        console.error('Network Error:', err);

        setApiError(
          'Could not connect to the backend server.',
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // ---------------------------------------------------------
  // FILTER
  // ---------------------------------------------------------

  const filteredTenants =
    selectedPropertyId === 'all'
      ? allTenants
      : allTenants.filter(
          (t) =>
            t.propertyId === selectedPropertyId,
        );

  const activePropertyName =
    properties.find(
      (p) => p.id === selectedPropertyId,
    )?.name;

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
  // PAGE
  // ---------------------------------------------------------

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      {apiError && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-xl font-medium">
          {apiError}
        </div>
      )}

      {/* NO PROPERTIES */}

      {!selectedPropertyId &&
      properties.length === 0 &&
      !apiError ? (
        <div className="flex flex-col items-center justify-center bg-white border border-slate-200 rounded-3xl p-12 text-center shadow-sm">
          <div className="w-16 h-16 bg-indigo-50 text-[#5b52f6] rounded-2xl flex items-center justify-center mb-4">
            <Building size={32} />
          </div>

          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            No Properties Found
          </h2>

          <p className="text-slate-500 mb-6 max-w-md">
            You need to add a property before you can
            start assigning tenants to it.
          </p>

          <Link
            href="/owner/properties/add"
            className="bg-[#5b52f6] text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-600 transition shadow-md shadow-indigo-200"
          >
            + Add Your First Property
          </Link>
        </div>
      ) : !selectedPropertyId ? (
        <PropertySelector
          properties={properties}
          onSelect={setSelectedPropertyId}
        />
      ) : (
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
          {/* HEADER */}

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() =>
                  setSelectedPropertyId(null)
                }
                className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition shadow-sm"
              >
                <ArrowLeft size={20} />
              </button>

              <div>
                <h2 className="text-2xl font-bold text-slate-800">
                  {activePropertyName} Tenants
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Manage all active and past tenants
                  for this property.
                </p>
              </div>
            </div>

            <Link
              href="/owner/tenants/add"
              className="flex items-center gap-2 bg-[#5b52f6] text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-600 transition shadow-md shadow-indigo-200"
            >
              <Users size={16} />
              Add Tenant
            </Link>
          </div>

          {/* SEARCH / FILTER */}

          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={20}
              />

              <input
                type="text"
                placeholder="Search by name, unit, or phone..."
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 shadow-sm"
              />
            </div>

            <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition shadow-sm">
              <Filter size={18} />
              Filters
            </button>
          </div>

          {/* TENANT TABLE */}

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 text-slate-500 text-sm border-b border-slate-100">
                    <th className="px-6 py-4 font-semibold">
                      Tenant Name
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Contact Info
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Property & Unit
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Status
                    </th>

                    <th className="px-6 py-4 font-semibold text-right">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="text-sm divide-y divide-slate-50">
                  {filteredTenants.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-6 py-12 text-center text-slate-500 font-medium"
                      >
                        No tenants found for this
                        property. Click "Add Tenant" to
                        get started!
                      </td>
                    </tr>
                  ) : (
                    filteredTenants.map((tenant) => (
                      <tr
                        key={tenant.id}
                        className="hover:bg-slate-50/80 transition group"
                      >
                        {/* NAME */}

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-indigo-50 text-[#5b52f6] flex items-center justify-center font-bold text-sm">
                              {tenant.name !==
                              'Unknown Tenant'
                                ? tenant.name
                                    .split(' ')
                                    .slice(0, 2)
                                    .map(
                                      (n: string) =>
                                        n[0],
                                    )
                                    .join('')
                                    .toUpperCase()
                                : 'U'}
                            </div>

                            <div>
                              <p className="font-bold text-slate-900">
                                {tenant.name}
                              </p>

                              <p className="text-xs text-slate-500 mt-0.5">
                                {tenant.occupation}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* CONTACT */}

                        <td className="px-6 py-4">
                          <p className="font-medium text-slate-700">
                            {tenant.phone}
                          </p>

                          <p className="text-xs text-slate-500 mt-0.5">
                            {tenant.email}
                          </p>
                        </td>

                        {/* PROPERTY */}

                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-900">
                            {tenant.propertyName}
                          </p>

                          <p className="text-xs text-slate-500 mt-0.5">
                            Unit: {tenant.unit}
                          </p>
                        </td>

                        {/* STATUS */}

                        <td className="px-6 py-4">
                          <span className="px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide uppercase bg-emerald-50 text-emerald-600">
                            {tenant.status}
                          </span>
                        </td>

                        {/* ACTION */}

                        <td className="px-6 py-4 text-right">
                          <Link
                            href={`/owner/tenants/${tenant.id}`}
                            className="text-[#5b52f6] font-semibold hover:text-indigo-700 transition"
                          >
                            View Details
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}