"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
    const router = useRouter();

    const [city, setCity] = useState("");
    const [propertyType, setPropertyType] = useState("");
    const [budget, setBudget] = useState("");

    const handleSearch = () => {
        const params = new URLSearchParams();

        if (city) {
            params.set("city", city);
        }

        if (propertyType) {
            params.set("type", propertyType);
        }

        if (budget) {
            params.set("budget", budget);
        }

        router.push(`/properties?${params.toString()}`);
    };

    const handlePopularLocation = (selectedCity: string) => {
        router.push(`/properties?city=${encodeURIComponent(selectedCity)}`);
    };

    return (
        <div className="rounded-3xl bg-white p-8 shadow-2xl">

            <h2 className="text-3xl font-bold text-slate-900">
                Find Your Next Home
            </h2>

            <p className="mt-2 text-slate-500">
                Search verified rental properties across the city.
            </p>

            <div className="mt-8 space-y-5">

                {/* City */}

                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        City
                    </label>

                    <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-600"
                    >
                        <option value="">Select City</option>

                        <option value="Guwahati">Guwahati</option>

                        <option value="Shillong">Shillong</option>

                        <option value="Aizawl">Aizawl</option>

                        <option value="Delhi">Delhi</option>

                        <option value="Bangalore">Bangalore</option>
                    </select>
                </div>

                {/* Property */}

                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Property Type
                    </label>

                    <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-600"
                    >
                        <option value="">Any</option>

                        <option value="Apartment">Apartment</option>

                        <option value="House">House</option>

                        <option value="PG">PG</option>

                        <option value="Hostel">Hostel</option>
                    </select>
                </div>

                {/* Budget */}

                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Maximum Monthly Rent
                    </label>

                    <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-600"
                    >
                        <option value="">No Limit</option>

                        <option value="5000">₹5,000</option>

                        <option value="10000">₹10,000</option>

                        <option value="15000">₹15,000</option>

                        <option value="20000">₹20,000</option>

                        <option value="30000">₹30,000</option>

                        <option value="50000">₹50,000</option>

                        <option value="100000">₹1,00,000</option>
                    </select>
                </div>

                {/* Button */}

                <button
                    onClick={handleSearch}
                    className="mt-4 w-full rounded-xl bg-violet-600 py-4 text-lg font-semibold text-white transition hover:bg-violet-700"
                >
                    Search Properties
                </button>

            </div>

            {/* Popular Searches */}

            <div className="mt-8">

                <p className="mb-3 text-sm font-semibold text-slate-600">
                    Popular Locations
                </p>

                <div className="flex flex-wrap gap-2">

                    {[
                        "Guwahati",
                        "Shillong",
                        "Delhi",
                        "Bangalore",
                        "Aizawl",
                    ].map((city) => (
                        <button
                            key={city}
                            onClick={() => handlePopularLocation(city)}
                            className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-violet-100 hover:text-violet-700"
                        >
                            {city}
                        </button>
                    ))}

                </div>

            </div>

        </div>
    );
}