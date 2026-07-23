import Link from "next/link";
import {
    Bath,
    BedDouble,
    Car,
    Heart,
    MapPin,
    Ruler,
    Star,
} from "lucide-react";

import { Property } from "@/types/property";

interface PropertyCardProps {
    property: Property;
}

export default function PropertyCard({
    property,
}: PropertyCardProps) {
    return (
        <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

            {/* Property Image */}

            <div className="relative h-40 overflow-hidden">

                <img
                    src={property.images[0]}
                    alt={property.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Status */}

                <div className="absolute left-3 top-3 rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white">

                    {property.status}

                </div>

                {/* Favourite */}

                <button className="absolute right-3 top-3 rounded-full bg-white p-2 shadow transition hover:scale-110">

                    <Heart
                        size={15}
                        className="text-slate-600"
                    />

                </button>

            </div>

            {/* Content */}

            <div className="p-4">

                {/* Price */}

                <div className="flex items-center justify-between">

                    <h2 className="text-xl font-semibold text-violet-600">
                        ₹{property.rent.toLocaleString()}
                    </h2>

                    <span className="rounded-full bg-violet-100 px-2 py-1 text-xs font-semibold text-violet-700">
                        {property.propertyType}
                    </span>

                </div>

                <p className="text-xs text-slate-500">
                    per month
                </p>

                {/* Title */}

                <h3 className="mt-2 line-clamp-1 text-base font-semibold text-slate-900">
                    {property.title}
                </h3>

                {/* Address */}

                <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">

                    <MapPin size={16} />

                    <span className="line-clamp-1">
                        {property.city}, {property.state}
                    </span>

                </div>

                {/* Property Details */}

                <div className="mt-3 grid grid-cols-4 gap-1 border-y py-2">

                    <div className="text-center">

                        <BedDouble
                            size={15}
                            className="mx-auto text-violet-600"
                        />

                        <p className="mt-0.5 text-[11px] text-slate-500">
                            {property.bedrooms}
                        </p>

                    </div>

                    <div className="text-center">

                        <Bath
                            size={15}
                            className="mx-auto text-violet-600"
                        />

                        <p className="mt-0.5 text-[11px] text-slate-500">
                            {property.bathrooms}
                        </p>

                    </div>

                    <div className="text-center">

                        <Car
                            size={15}
                            className="mx-auto text-violet-600"
                        />

                        <p className="mt-0.5 text-[11px] text-slate-500">
                            {property.parking ? "Yes" : "No"}
                        </p>

                    </div>

                    <div className="text-center">

                        <Ruler
                            size={15}
                            className="mx-auto text-violet-600"
                        />

                        <p className="mt-0.5 text-[11px] text-slate-500">
                            {property.sqft}
                        </p>

                    </div>

                </div>

                {/* Rating */}

                <div className="mt-3 flex items-center justify-between text-sm">

                    <div className="flex items-center gap-1">

                        <Star
                            size={16}
                            fill="currentColor"
                            className="text-yellow-500"
                        />

                        <span className="text-sm font-semibold">
                            {property.rating}
                        </span>

                        <span className="text-xs text-slate-500">
                            ({property.reviewCount})
                        </span>

                    </div>

                    <span className="text-xs text-slate-500 truncate max-w-[90px]">
                        {property.owner.name}
                    </span>

                </div>

                {/* Button */}

                <Link
                    href={`/properties/${property.id}`}
                    className="mt-4 block rounded-xl bg-violet-600 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                    View Property
                </Link>

            </div>

        </div>
    );
}