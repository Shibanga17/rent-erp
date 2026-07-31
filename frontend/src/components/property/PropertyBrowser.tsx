"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { api } from "@/lib/api";
import { Property } from "@/types/property";

import PropertySearch from "./PropertySearch";
import PropertyFilters from "./PropertyFilters";
import PropertyGrid from "./PropertyGrid";

export default function PropertyBrowser() {

    const searchParams = useSearchParams();

    const [properties, setProperties] = useState<Property[]>([]);
    const [loading, setLoading] = useState(true);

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

    useEffect(() => {

        async function loadProperties() {

            try {

                const data =
                    await api<Property[]>("/property");

                setProperties(data);

            } catch (error) {

                console.error(
                    "Failed to load properties:",
                    error
                );

            } finally {

                setLoading(false);

            }

        }

        loadProperties();

    }, []);

    const filteredProperties = useMemo(() => {

        return properties.filter((property) => {

            const matchesSearch =

                property.title
                    .toLowerCase()
                    .includes(search.toLowerCase())

                ||

                property.city
                    .toLowerCase()
                    .includes(search.toLowerCase())

                ||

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
                property.monthlyRent >= Number(minRent);

            const matchesMaxRent =
                maxRent === "" ||
                property.monthlyRent <= Number(maxRent);

            const matchesBedrooms =
                bedrooms === "" ||
                (property.bedrooms ?? 0) >= Number(bedrooms);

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

        properties,
        search,
        city,
        propertyType,
        minRent,
        maxRent,
        bedrooms,

    ]);

    if (loading) {

        return (

            <section className="mx-auto max-w-7xl px-6 py-20">

                <p className="text-center text-slate-500 text-lg">

                    Loading properties...

                </p>

            </section>

        );

    }

    return (

        <section className="mx-auto max-w-7xl px-6 py-12 space-y-6">

            <PropertySearch
                onSearch={setSearch}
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
                onReset={() => {

                    setCity("");
                    setPropertyType("");
                    setMinRent("");
                    setMaxRent("");
                    setBedrooms("");

                }}
            />

            <PropertyGrid
                properties={filteredProperties}
            />

        </section>

    );

}