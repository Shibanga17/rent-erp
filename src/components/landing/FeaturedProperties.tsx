import Link from "next/link";

import featuredProperties from "@/data/featuredProperties";
import PropertyCard from "@/components/property/PropertyCard";
import PropertyGrid from "@/components/property/PropertyGrid";

export default function FeaturedProperties() {
    return (
        <section className="bg-slate-50 py-24">

            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}

                <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

                    <div>

                        <span className="rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
                            Featured Listings
                        </span>

                        <h2 className="mt-5 text-4xl font-bold text-slate-900">
                            Find Your Next Home
                        </h2>

                        <p className="mt-4 max-w-2xl text-lg text-slate-600">
                            Explore verified rental properties hand-picked from
                            our growing marketplace. Whether you're looking for
                            an apartment, house, PG or hostel, we've got you
                            covered.
                        </p>

                    </div>

                    <Link
                        href="/properties"
                        className="rounded-xl border border-violet-600 px-6 py-3 font-semibold text-violet-700 transition hover:bg-violet-600 hover:text-white"
                    >
                        Browse All →
                    </Link>

                </div>

                {/* Grid */}

<div className="mt-16">
    <PropertyGrid
        properties={featuredProperties}
    />
</div>

            </div>

            {/*
            =======================================================

            BACKEND IMPLEMENTATION

            Temporary

                import featuredProperties

            Replace with

                const properties =
                    await propertyService.getFeatured();

            -------------------------------------------------------

            NestJS

            GET /properties/featured

            Returns

            [
                {
                    id,
                    title,
                    rent,
                    city,
                    state,
                    rating,
                    reviewCount,
                    bedrooms,
                    bathrooms,
                    sqft,
                    images
                }
            ]

            -------------------------------------------------------

            Later Improvements

            - Infinite scrolling

            - Skeleton loading

            - Pagination

            - Filters

            - Sorting

            - Save Property

            - Recently Viewed

            =======================================================
            */}

        </section>
    );
}