import Link from "next/link";

import { Property } from "@/types/property";
import PropertyGrid from "@/components/property/PropertyGrid";

const API_URL = process.env.NEXT_PUBLIC_API_URL!;

async function getFeaturedProperties(): Promise<Property[]> {

    const response = await fetch(
        `${API_URL}/property`,
        {
            cache: "no-store",
        },
    );

    if (!response.ok) {
        console.error("Failed to load properties.");
        return [];
    }

    const properties: Property[] =
        await response.json();

    return properties.slice(0, 8);

}

export default async function FeaturedProperties() {

    const properties =
        await getFeaturedProperties();

    return (

        <section className="bg-slate-50 py-24">

            <div className="mx-auto max-w-7xl px-6">

                <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

                    <div>

                        <span className="rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">

                            Featured Listings

                        </span>

                        <h2 className="mt-5 text-4xl font-bold text-slate-900">

                            Find Your Next Home

                        </h2>

                        <p className="mt-4 max-w-2xl text-lg text-slate-600">

                            Explore verified rental properties hand-picked
                            from our growing marketplace.

                        </p>

                    </div>

                    <Link
                        href="/properties"
                        className="rounded-xl border border-violet-600 px-6 py-3 font-semibold text-violet-700 transition hover:bg-violet-600 hover:text-white"
                    >

                        Browse All →

                    </Link>

                </div>

                <div className="mt-16">

                    <PropertyGrid
                        properties={properties}
                    />

                </div>

            </div>

        </section>

    );

}