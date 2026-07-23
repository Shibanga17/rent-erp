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
        <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

            {/* Property Image */}

            <div className="relative h-64 overflow-hidden">

                <img
                    src={property.images[0]}
                    alt={property.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                {/* Status */}

                <div className="absolute left-4 top-4 rounded-full bg-green-600 px-4 py-1 text-sm font-semibold text-white shadow-lg">

                    {property.status}

                </div>

                {/* Favourite */}

                <button className="absolute right-4 top-4 rounded-full bg-white p-3 shadow-lg transition hover:scale-110">

                    <Heart
                        size={20}
                        className="text-slate-600"
                    />

                </button>

            </div>

            {/* Content */}

            <div className="p-6">

                {/* Price */}

                <div className="flex items-center justify-between">

                    <h2 className="text-3xl font-bold text-violet-600">

                        ₹{property.rent.toLocaleString()}

                    </h2>

                    <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-semibold text-violet-700">

                        {property.propertyType}

                    </span>

                </div>

                <p className="text-sm text-slate-500">
                    per month
                </p>

                {/* Title */}

                <h3 className="mt-5 text-2xl font-bold text-slate-900">

                    {property.title}

                </h3>

                {/* Address */}

                <div className="mt-3 flex items-center gap-2 text-slate-500">

                    <MapPin size={18} />

                    <span>

                        {property.city}, {property.state}

                    </span>

                </div>

                {/* Property Details */}

                <div className="mt-6 grid grid-cols-4 gap-4 border-y py-6">

                    <div className="text-center">

                        <BedDouble
                            className="mx-auto text-violet-600"
                            size={22}
                        />

                        <p className="mt-2 text-sm font-semibold">

                            {property.bedrooms}

                        </p>

                    </div>

                    <div className="text-center">

                        <Bath
                            className="mx-auto text-violet-600"
                            size={22}
                        />

                        <p className="mt-2 text-sm font-semibold">

                            {property.bathrooms}

                        </p>

                    </div>

                    <div className="text-center">

                        <Car
                            className="mx-auto text-violet-600"
                            size={22}
                        />

                        <p className="mt-2 text-sm font-semibold">

                            {property.parking ? "Yes" : "No"}

                        </p>

                    </div>

                    <div className="text-center">

                        <Ruler
                            className="mx-auto text-violet-600"
                            size={22}
                        />

                        <p className="mt-2 text-sm font-semibold">

                            {property.sqft}

                        </p>

                    </div>

                </div>

                {/* Rating */}

                <div className="mt-6 flex items-center justify-between">

                    <div className="flex items-center gap-2">

                        <Star
                            fill="currentColor"
                            className="text-yellow-500"
                            size={18}
                        />

                        <span className="font-semibold">

                            {property.rating}

                        </span>

                        <span className="text-slate-500">

                            ({property.reviewCount})

                        </span>

                    </div>

                    <span className="text-sm text-slate-500">

                        by {property.ownerName}

                    </span>

                </div>

                {/* Button */}

                <Link
                    href={`/properties/${property.id}`}
                    className="mt-8 block rounded-xl bg-violet-600 py-4 text-center font-semibold text-white transition hover:bg-violet-700"
                >
                    View Property
                </Link>

            </div>

            {/*
            ==========================================================

            BACKEND IMPLEMENTATION

            GET /properties/:id

            Response:

            {
                property,
                owner,
                reviews,
                images,
                similarProperties
            }

            ----------------------------------------------------------

            TODO

            Favourite button

            POST /users/favourites/:propertyId

            OR

            DELETE /users/favourites/:propertyId

            ----------------------------------------------------------

            TODO

            Replace

            property.image

            with

            property.images[0].url

            once PropertyImages collection is implemented.

            ==========================================================
            */}

        </div>
    );
}