"use client";

import { useState } from "react";

interface PropertyDescriptionProps {
    description?: string;
}

export default function PropertyDescription({
    description,
}: PropertyDescriptionProps) {

    const [expanded, setExpanded] = useState(false);

    const text = description?.trim() || "";

    const MAX_LENGTH = 350;

    const shouldTruncate =
        text.length > MAX_LENGTH;

    const displayedText =
        expanded || !shouldTruncate
            ? text
            : `${text.slice(0, MAX_LENGTH)}...`;

    return (

        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

            <h2 className="text-2xl font-bold text-slate-900">
                Description
            </h2>

            {text ? (

                <>
                    <p className="mt-6 whitespace-pre-line leading-8 text-slate-600">

                        {displayedText}

                    </p>

                    {shouldTruncate && (

                        <button
                            onClick={() => setExpanded(!expanded)}
                            className="mt-6 font-semibold text-violet-600 transition hover:text-violet-700"
                        >

                            {expanded
                                ? "Show Less"
                                : "Read More"}

                        </button>

                    )}

                </>

            ) : (

                <p className="mt-6 text-slate-500 italic">

                    No description has been provided for this property.

                </p>

            )}

        </section>

    );

}