"use client";

import Link from "next/link";
import {
    ArrowRight,
    Building2,
    MapPin,
    Users,
} from "lucide-react";

// 1. Updated the interface to match the data passed from TenantsPage
interface Property {
    id: string;
    name: string;
    location: string;
    tenantCount: number;
}

interface PropertySelectorProps {
    properties: Property[];
    onSelect: (id: string) => void;
}

export default function PropertySelector({
    properties,
    onSelect,
}: PropertySelectorProps) {

    return (
        <div className="animate-in fade-in duration-300">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">
                        Tenants by Property
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Select a property to view its active tenants.
                    </p>
                </div>
                <Link
                    href="/owner/tenants/add"
                    className="flex items-center gap-2 rounded-xl bg-[#5b52f6] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-600"
                >
                    <Users size={16} />
                    Add Tenant
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {properties.map((property) => (
                    <div
                        // 2. Added the unique key prop using property.id
                        key={property.id}
                        onClick={() => onSelect(property.id)}
                        className="group cursor-pointer rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#5b52f6]/50 hover:shadow-md"
                    >
                        <div className="mb-4 flex items-start justify-between">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-[#5b52f6] transition-transform group-hover:scale-110">
                                <Building2 size={24} />
                            </div>
                            <span className="flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-sm font-bold text-[#5b52f6] opacity-0 transition-opacity group-hover:opacity-100">
                                View
                                <ArrowRight size={14} />
                            </span>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900">
                            {/* 3. Changed title to name */}
                            {property.name}
                        </h3>

                        <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                            <MapPin size={14} />
                            {/* 4. Changed address/city/state to location */}
                            {property.location}
                        </p>

                        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                            <span className="text-sm font-semibold text-slate-600">
                                Total Tenants
                            </span>
                            <span className="text-lg font-extrabold text-slate-900">
                                {property.tenantCount}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}