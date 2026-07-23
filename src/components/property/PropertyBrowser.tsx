"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import featuredProperties from "@/data/featuredProperties";

import PropertySearch from "./PropertySearch";
import PropertyFilters from "./PropertyFilters";
import PropertyGrid from "./PropertyGrid";

export default function PropertyBrowser() {

    const searchParams = useSearchParams();

    const [search, setSearch] = useState("");

    const [city, setCity] = useState(
        searchParams.get("city") ?? ""
    );

    const [propertyType, setPropertyType] = useState(
        searchParams.get("type") ?? ""
    );

    const [minRent, setMinRent] = useState("");

    const [maxRent, setMaxRent] = useState(
        searchParams.get("budget") ?? ""
    );

    const [bedrooms, setBedrooms] = useState("");

    const filteredProperties = useMemo(() => {

        return featuredProperties.filter((property) => {

            const matchesSearch =
                property.title
                    .toLowerCase()
                    .includes(search.toLowerCase()) ||
                property.city
                    .toLowerCase()
                    .includes(search.toLowerCase()) ||
                property.address
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const matchesCity =
                city === "" ||
                property.city === city;

            const matchesType =
                propertyType === "" ||
                property.propertyType === propertyType;

            const matchesMinRent =
                minRent === "" ||
                property.rent >= Number(minRent);

            const matchesMaxRent =
                maxRent === "" ||
                property.rent <= Number(maxRent);

            const matchesBedrooms =
                bedrooms === "" ||
                property.bedrooms >= Number(bedrooms);

            return (
                matchesSearch &&
                matchesCity &&
                matchesType &&
                matchesMinRent &&
                matchesMaxRent &&
                matchesBedrooms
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

    return (

        <section className="mx-auto max-w-7xl px-6 py-12">

            <PropertySearch
                search={search}
                onSearchChange={setSearch}
            />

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
            />

            <PropertyGrid
                properties={filteredProperties}
            />

        </section>

    );

}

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

