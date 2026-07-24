import Link from "next/link";

import { Property } from "@/types/property";
import PropertyGrid from "./PropertyGrid";

interface SimilarPropertiesProps {
    properties: Property[];
}

export default function SimilarProperties({
    properties,
}: SimilarPropertiesProps) {

    if (properties.length === 0) {
        return null;
    }

    return (

        <section className="mt-16">

            <div className="mb-8 flex items-center justify-between">

                <div>

                    <h2 className="text-3xl font-bold text-slate-900">
                        Similar Properties
                    </h2>

                    <p className="mt-2 text-slate-600">
                        You might also be interested in these listings.
                    </p>

                </div>

                <Link
                    href="/properties"
                    className="font-semibold text-violet-600 transition hover:text-violet-700"
                >
                    View All →
                </Link>

            </div>

            <PropertyGrid
                properties={properties}
            />

            {/*
            ==========================================================

            BACKEND IMPLEMENTATION

            GET /properties/:id/similar

            Response

            [
                Property,
                Property,
                Property
            ]

            Similarity may be based on:

            - City
            - Locality
            - Property Type
            - Rent Range
            - Bedrooms
            - Amenities

            Future Improvements

            - AI recommendations
            - Recently viewed
            - Popular nearby
            - Same owner listings

            ==========================================================
            */}

        </section>

    );

}