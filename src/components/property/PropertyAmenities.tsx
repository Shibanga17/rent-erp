import {
    BadgeCheck,
    Car,
    ShieldCheck,
    Wifi,
    Trees,
    Zap,
    Building2,
    Home,
} from "lucide-react";

interface PropertyAmenitiesProps {
    amenities: string[];
}

export default function PropertyAmenities({
    amenities,
}: PropertyAmenitiesProps) {

    function getAmenityIcon(amenity: string) {

        switch (amenity.toLowerCase()) {

            case "wi-fi":
            case "wifi":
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

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                {amenities.map((amenity) => (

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

            {/*
            ==========================================================

            BACKEND IMPLEMENTATION

            GET /properties/:id

            {
                ...
                amenities: [
                    "Wi-Fi",
                    "Parking",
                    "Lift",
                    "Power Backup",
                    "CCTV"
                ]
            }

            Future

            Replace string[] with

            amenities: Amenity[]

            Amenity

            {
                id,
                name,
                icon,
                category
            }

            This allows amenities to be managed dynamically from the
            admin dashboard instead of being hardcoded.

            ==========================================================
            */}

        </section>

    );

}