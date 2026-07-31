"use client";

import { useEffect, useState } from "react";

interface PropertyGalleryProps {
    images: string[];
}

const PLACEHOLDER_IMAGE =
    "/images/property-placeholder.jpg";

export default function PropertyGallery({
    images,
}: PropertyGalleryProps) {

    const galleryImages =
        images.length > 0
            ? images
            : [PLACEHOLDER_IMAGE];

    const [selectedImage, setSelectedImage] =
        useState(galleryImages[0]);

    useEffect(() => {
        setSelectedImage(galleryImages[0]);
    }, [images]);

    return (

        <div className="space-y-4">

            {/* Main Image */}

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <img
                    src={selectedImage}
                    alt="Property"
                    className="h-[500px] w-full object-cover"
                />

            </div>

            {/* Thumbnails */}

            <div className="grid grid-cols-4 gap-4">

                {galleryImages.map((image, index) => (

                    <button
                        key={index}
                        onClick={() =>
                            setSelectedImage(image)
                        }
                        className={`overflow-hidden rounded-2xl border-2 transition
                        ${
                            selectedImage === image
                                ? "border-violet-600"
                                : "border-transparent hover:border-slate-300"
                        }`}
                    >

                        <img
                            src={image}
                            alt={`Property ${index + 1}`}
                            className="h-24 w-full object-cover"
                        />

                    </button>

                ))}

            </div>

        </div>

    );

}