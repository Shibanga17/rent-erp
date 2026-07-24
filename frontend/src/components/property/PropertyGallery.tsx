"use client";

import { useState } from "react";

interface PropertyGalleryProps {
    images: string[];
}

export default function PropertyGallery({
    images,
}: PropertyGalleryProps) {

    const [selectedImage, setSelectedImage] = useState(images[0]);

    return (

        <div className="space-y-4">

            {/* Main Image */}

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <img
                    src={selectedImage}
                    alt="Property"
                    className="h-[500px] w-full object-cover transition duration-300"
                />

            </div>

            {/* Thumbnails */}

            <div className="grid grid-cols-4 gap-4">

                {images.map((image, index) => (

                    <button
                        key={index}
                        onClick={() => setSelectedImage(image)}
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

            {/*
            ==========================================================

            BACKEND IMPLEMENTATION

            Current:

            images: string[]

            Future MongoDB:

            images: [
                {
                    url,
                    isPrimary,
                    order
                }
            ]

            Later Improvements:

            - Swiper carousel
            - Fullscreen preview
            - Zoom on hover
            - Lazy loading
            - Image optimization
            - Video support
            - 360° virtual tour

            ==========================================================
            */}

        </div>

    );
}