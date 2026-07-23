"use client";

import { useMemo, useState } from "react";

import featuredProperties from "@/data/featuredProperties";

import PropertyFilters from "./PropertyFilters";
import PropertyGrid from "./PropertyGrid";
import PropertySearch from "./PropertySearch";

export default function PropertyBrowser() {

    const [search, setSearch] = useState("");

    const [city, setCity] = useState("");

    const [propertyType, setPropertyType] = useState("");

    const [minRent, setMinRent] = useState("");

    const [maxRent, setMaxRent] = useState("");

    const [bedrooms, setBedrooms] = useState("");

    const filteredProperties = useMemo(() => {

        return featuredProperties.filter((property) => {

            const searchMatch =
                search === "" ||
                property.title.toLowerCase().includes(search.toLowerCase()) ||
                property.city.toLowerCase().includes(search.toLowerCase()) ||
                property.address.toLowerCase().includes(search.toLowerCase());

            const cityMatch =
                city === "" ||
                property.city.toLowerCase().includes(city.toLowerCase());

            const propertyTypeMatch =
                propertyType === "" ||
                property.propertyType === propertyType;

            const minRentMatch =
                minRent === "" ||
                property.rent >= Number(minRent);

            const maxRentMatch =
                maxRent === "" ||
                property.rent <= Number(maxRent);

            const bedroomMatch =
                bedrooms === "" ||
                property.bedrooms >= Number(bedrooms);

            return (
                searchMatch &&
                cityMatch &&
                propertyTypeMatch &&
                minRentMatch &&
                maxRentMatch &&
                bedroomMatch
            );

        });

    }, [
        search,
        city,
        propertyType,
        minRent,
        maxRent,
        bedrooms,
    ]);

    function resetFilters() {

        setSearch("");

        setCity("");

        setPropertyType("");

        setMinRent("");

        setMaxRent("");

        setBedrooms("");

    }

    return (

        <section className="bg-slate-50 py-16">

            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-10">

                    <h1 className="text-4xl font-bold text-slate-900">
                        Browse Properties
                    </h1>

                    <p className="mt-3 text-slate-600">
                        Search verified rental properties across India.
                    </p>

                </div>

                <div className="mb-8">

                    <PropertySearch
                        onSearch={setSearch}
                    />

                </div>

                <PropertyFilters

                    city={city}
                    propertyType={propertyType}
                    minRent={minRent}
                    maxRent={maxRent}
                    bedrooms={bedrooms}

                    onCityChange={setCity}
                    onPropertyTypeChange={setPropertyType}
                    onMinRentChange={setMinRent}
                    onMaxRentChange={setMaxRent}
                    onBedroomsChange={setBedrooms}

                    onReset={resetFilters}

                />

                <div className="mt-8 flex items-center justify-between">

                    <p className="text-slate-600">

                        <span className="font-bold text-slate-900">
                            {filteredProperties.length}
                        </span>{" "}
                        properties found

                    </p>

                </div>

                <div className="mt-8">

                    <PropertyGrid
                        properties={filteredProperties}
                    />

                </div>

            </div>

            {/*
            ==========================================================

            BACKEND IMPLEMENTATION

            Replace

                featuredProperties

            with

                const properties =
                    await propertyService.getProperties(filters);

            Example:

            GET /properties

                ?search=
                &city=
                &type=
                &minRent=
                &maxRent=
                &bedrooms=

            Future:

            - Pagination
            - Infinite scroll
            - Skeleton loading
            - URL query sync
            - React Query / TanStack Query
            - Server-side filtering

            ==========================================================
            */}

        </section>

    );

}