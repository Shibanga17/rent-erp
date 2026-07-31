import {
    BadgeCheck,
    Building2,
    Car,
    Dog,
    Home,
    ShieldCheck,
    Trees,
    Wifi,
    Zap,
} from "lucide-react";

import { Property } from "@/types/property";

interface PropertyAmenitiesProps {
    property: Property;
}

export default function PropertyAmenities({
    property,
}: PropertyAmenitiesProps) {

    const amenities = [

        ...(property.parking ? ["Parking"] : []),

        ...(property.balcony ? ["Balcony"] : []),

        ...(property.wifiIncluded ? ["Wi-Fi"] : []),

        ...(property.powerBackup ? ["Power Backup"] : []),

        ...(property.cctv ? ["CCTV"] : []),

        ...(property.petsAllowed ? ["Pets Allowed"] : []),

        ...(property.amenities ?? []),

    ];

    // Remove duplicate amenities while preserving order
    const uniqueAmenities = [...new Set(amenities)];

    function getAmenityIcon(amenity: string) {

        switch (amenity.toLowerCase()) {

            case "wifi":
            case "wi-fi":
                return <Wifi size={22} />;

            case "parking":
                return <Car size={22} />;

            case "cctv":
                return <ShieldCheck size={22} />;

            case "power backup":
                return <Zap size={22} />;

            case "lift":
                return <Building2 size={22} />;

            case "balcony":
                return <Home size={22} />;

            case "garden":
                return <Trees size={22} />;

            case "pets allowed":
                return <Dog size={22} />;

            default:
                return <BadgeCheck size={22} />;
        }

    }

    return (

        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

            <h2 className="text-2xl font-bold text-slate-900">
                Amenities
            </h2>

            <p className="mt-2 text-slate-500">
                Everything included with this property.
            </p>

            {uniqueAmenities.length === 0 ? (

                <p className="mt-8 text-slate-500">
                    No amenities listed.
                </p>

            ) : (

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                    {uniqueAmenities.map((amenity) => (

                        <div
                            key={amenity}
                            className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5 transition hover:border-violet-500 hover:bg-violet-50"
                        >

                            <div className="rounded-xl bg-violet-100 p-3 text-violet-600">

                                {getAmenityIcon(amenity)}

                            </div>

                            <span className="font-medium text-slate-700">

                                {amenity}

                            </span>

                        </div>

                    ))}

                </div>

            )}

        </section>

    );

}