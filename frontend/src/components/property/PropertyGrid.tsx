import { SearchX } from "lucide-react";

import { Property } from "@/types/property";
import PropertyCard from "./PropertyCard";

interface PropertyGridProps {
    properties: Property[];
}

export default function PropertyGrid({
    properties,
}: PropertyGridProps) {

    if (properties.length === 0) {

        return (

            <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 py-20">

                <SearchX
                    size={64}
                    className="text-slate-400"
                />

                <h2 className="mt-6 text-2xl font-bold text-slate-800">

                    No Properties Found

                </h2>

                <p className="mt-3 max-w-md text-center text-slate-500">

                    We couldn't find any properties matching your search.
                    Try adjusting your filters or searching a different
                    location.

                </p>

            </div>

        );

    }

    return (

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {properties.map((property) => (

                <PropertyCard
                    key={property._id}
                    property={property}
                />

            ))}

        </div>

    );

}