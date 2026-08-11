import { notFound } from "next/navigation";

import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

import PropertyGallery from "@/components/property/PropertyGallery";
import PropertyInfo from "@/components/property/PropertyInfo";
import PropertyDescription from "@/components/property/PropertyDescription";
import PropertyAmenities from "@/components/property/PropertyAmenities";
import SimilarProperties from "@/components/property/SimilarProperties";
import OwnerCard from "@/components/property/OwnerCard";

import { Property } from "@/types/property";

const API_URL =
    process.env.NEXT_PUBLIC_API_URL!;

interface Owner {
    id?: string;
    name: string;
    phone?: string;
    email?: string;
    avatar?: string;
    verified?: boolean;
    memberSince?: string;
}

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

async function getOwner(
    ownerId: string,
): Promise<Owner | null> {
    const response = await fetch(
        `${API_URL}/owners/${ownerId}`,
        {
            cache: "no-store",
        },
    );

    if (!response.ok) {
        return null;
    }

    const ownerData =
        await response.json();

    const user = ownerData.user;

    if (!user) {
        return null;
    }

    return {
        id: user._id,
        name: user.name,
        phone: user.phone,
        email: user.email,

        avatar:
            user.profilePicture,

        verified:
            user.email_verified,

        memberSince:
            user.createdAt
                ? new Date(
                      user.createdAt,
                  ).toLocaleDateString(
                      "en-IN",
                      {
                          month: "long",
                          year: "numeric",
                      },
                  )
                : undefined,
    };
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
                item._id !==
                    property._id &&
                item.propertyType ===
                    property.propertyType,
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

    /*
     * Property stores the owner as ownerId.
     */

    const owner =
        property.owner
            ? await getOwner(
                  String(
                      property.owner,
                  ),
              )
            : null;

    const similarProperties =
        await getSimilarProperties(
            property,
        );

    return (
        <main className="min-h-screen bg-slate-50">

            <Navbar />

            <div className="mx-auto max-w-7xl space-y-10 px-6 py-12">

                <PropertyGallery
                    images={
                        property.images
                    }
                />

                <PropertyInfo
                    property={property}
                />

                <PropertyDescription
                    property={property}
                />

                <PropertyAmenities
                    property={property}
                />

                {owner && (
                    <OwnerCard
                        owner={owner}
                    />
                )}

                <SimilarProperties
                    properties={
                        similarProperties
                    }
                />

            </div>

            <Footer />

        </main>
    );
}