import {
    Bath,
    BedDouble,
    Calendar,
    Car,
    MapPin,
    Ruler,
    Star,
    Sofa,
} from "lucide-react";

import { Property } from "@/types/property";

interface PropertyInfoProps {
    property: Property;
}

export default function PropertyInfo({
    property,
}: PropertyInfoProps) {
    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

            {/* Price & Property Type */}

            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">

                <div>

                    <h1 className="text-4xl font-bold text-slate-900">
                        {property.title}
                    </h1>

                    <div className="mt-4 flex items-center gap-2 text-slate-500">

                        <MapPin
                            size={18}
                            className="text-violet-600"
                        />

                        <span>
                            {property.address}, {property.city}, {property.state}
                        </span>

                    </div>

                    <div className="mt-4 flex items-center gap-3">

                        <Star
                            size={18}
                            fill="currentColor"
                            className="text-yellow-500"
                        />

                        <span className="font-semibold">
                            {property.rating}
                        </span>

                        <span className="text-slate-500">
                            ({property.reviewCount} Reviews)
                        </span>

                    </div>

                </div>

                <div className="text-left md:text-right">

                    <h2 className="text-4xl font-bold text-violet-600">
                        ₹{property.rent.toLocaleString()}
                    </h2>

                    <p className="mt-1 text-slate-500">
                        per month
                    </p>

                    <span className="mt-4 inline-block rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
                        {property.propertyType}
                    </span>

                </div>

            </div>

            {/* Quick Details */}

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                <InfoCard
                    icon={<BedDouble size={24} />}
                    label="Bedrooms"
                    value={property.bedrooms.toString()}
                />

                <InfoCard
                    icon={<Bath size={24} />}
                    label="Bathrooms"
                    value={property.bathrooms.toString()}
                />

                <InfoCard
                    icon={<Car size={24} />}
                    label="Parking"
                    value={property.parking ? "Available" : "Not Available"}
                />

                <InfoCard
                    icon={<Ruler size={24} />}
                    label="Area"
                    value={`${property.sqft} sqft`}
                />

                <InfoCard
                    icon={<Sofa size={24} />}
                    label="Furnishing"
                    value={property.furnishing}
                />

                <InfoCard
                    icon={<Calendar size={24} />}
                    label="Availability"
                    value={property.status}
                />

            </div>

            {/* Description */}

            <div className="mt-10 border-t border-slate-200 pt-8">

                <h2 className="text-2xl font-bold text-slate-900">
                    Description
                </h2>

                <p className="mt-4 leading-8 text-slate-600">
                    {property.description}
                </p>

            </div>

            {/*
            ==========================================================

            BACKEND IMPLEMENTATION

            GET /properties/:id

            Response

            {
                property,
                owner,
                images,
                reviews
            }

            Future additions

            - Availability date
            - View count
            - Save property
            - Share property
            - Report listing
            - Virtual tour
            - Last updated

            ==========================================================
            */}

        </div>
    );
}

interface InfoCardProps {
    icon: React.ReactNode;
    label: string;
    value: string;
}

function InfoCard({
    icon,
    label,
    value,
}: InfoCardProps) {
    return (
        <div className="rounded-2xl border border-slate-200 p-5 transition hover:border-violet-500 hover:shadow-md">

            <div className="text-violet-600">
                {icon}
            </div>

            <p className="mt-4 text-sm text-slate-500">
                {label}
            </p>

            <h3 className="mt-1 font-semibold text-slate-900">
                {value}
            </h3>

        </div>
    );
}