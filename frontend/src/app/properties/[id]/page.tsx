import { notFound } from "next/navigation";

import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

import PropertyGallery from "@/components/property/PropertyGallery";
import PropertyInfo from "@/components/property/PropertyInfo";
import PropertyDescription from "@/components/property/PropertyDescription";
import PropertyAmenities from "@/components/property/PropertyAmenities";
import SimilarProperties from "@/components/property/SimilarProperties";

import { Property } from "@/types/property";

const API_URL = process.env.NEXT_PUBLIC_API_URL!;

interface PropertyPageProps {
    params: Promise<{
        id: string;
    }>;
}

async function getProperty(
    id: string,
): Promise<Property | null> {

    const response = await fetch(
        `${API_URL}/property/${id}`,
        {
            cache: "no-store",
        },
    );

    if (!response.ok) {
        return null;
    }

    return response.json();

}

async function getSimilarProperties(
    property: Property,
): Promise<Property[]> {

    const response = await fetch(
        `${API_URL}/property`,
        {
            cache: "no-store",
        },
    );

    if (!response.ok) {
        return [];
    }

    const properties: Property[] =
        await response.json();

    return properties
        .filter(
            (item) =>
                item._id !== property._id &&
                item.propertyType === property.propertyType,
        )
        .slice(0, 4);

}

export default async function PropertyPage({
    params,
}: PropertyPageProps) {

    const { id } = await params;

    const property =
        await getProperty(id);

    if (!property) {
        notFound();
    }

    const similarProperties =
        await getSimilarProperties(property);

    return (

        <main className="min-h-screen bg-slate-50">

            <Navbar />

            <div className="mx-auto max-w-7xl space-y-10 px-6 py-12">

                <PropertyGallery
                    images={property.images}
                />

                <PropertyInfo
                    property={property}
                />

                {/*<PropertyAmenities
                    property={property}
                />*/}

                {/*
                    Uncomment when backend supports owner details.

                    <OwnerCard
                        owner={owner}
                    />
                */}

                <SimilarProperties
                    properties={similarProperties}
                />

            </div>

            <Footer />

        </main>

    );

}