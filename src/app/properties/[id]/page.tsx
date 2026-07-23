import { notFound } from "next/navigation";

import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

import featuredProperties from "@/data/featuredProperties";

import PropertyGallery from "@/components/property/PropertyGallery";
import PropertyInfo from "@/components/property/PropertyInfo";
import PropertyDescription from "@/components/property/PropertyDescription";
import PropertyAmenities from "@/components/property/PropertyAmenities";
import OwnerCard from "@/components/property/OwnerCard";
import SimilarProperties from "@/components/property/SimilarProperties";

interface PropertyPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function PropertyPage({
    params,
}: PropertyPageProps) {

    const { id } = await params;

    const property = featuredProperties.find(
        (property) => property.id === id
    );

    if (!property) {
        notFound();
    }

    const similarProperties = featuredProperties.filter(
        (item) =>
            item.id !== property.id &&
            item.propertyType === property.propertyType
    );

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

                <PropertyDescription
                    description={property.description}
                />

                <PropertyAmenities
                    amenities={property.amenities}
                />

                <OwnerCard
                    owner={property.owner}
                />

                <SimilarProperties
                    properties={similarProperties}
                />

            </div>

            <Footer />

        </main>
    );
}