"use client";

interface PropertyFiltersProps {
    city: string;
    propertyType: string;
    minRent: string;
    maxRent: string;
    bedrooms: string;

    onCityChange: (value: string) => void;
    onPropertyTypeChange: (value: string) => void;
    onMinRentChange: (value: string) => void;
    onMaxRentChange: (value: string) => void;
    onBedroomsChange: (value: string) => void;

    onReset: () => void;
}

export default function PropertyFilters({
    city,
    propertyType,
    minRent,
    maxRent,
    bedrooms,
    onCityChange,
    onPropertyTypeChange,
    onMinRentChange,
    onMaxRentChange,
    onBedroomsChange,
    onReset,
}: PropertyFiltersProps) {

    return (

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="mb-6 flex items-center justify-between">

                <h2 className="text-xl font-bold text-slate-900">

                    Filters

                </h2>

                <button
                    onClick={onReset}
                    className="text-sm font-medium text-violet-600 hover:text-violet-700"
                >

                    Reset

                </button>

            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">

                {/* City */}

                <div>

                    <label className="mb-2 block text-sm font-medium text-slate-700">

                        City

                    </label>

                    <input
                        type="text"
                        value={city}
                        onChange={(e) =>
                            onCityChange(e.target.value)
                        }
                        placeholder="Enter city"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-violet-600"
                    />

                </div>

                {/* Property Type */}

                <div>

                    <label className="mb-2 block text-sm font-medium text-slate-700">

                        Property Type

                    </label>

                    <select
                        value={propertyType}
                        onChange={(e) =>
                            onPropertyTypeChange(e.target.value)
                        }
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-violet-600"
                    >

                        <option value="">

                            All Types

                        </option>

                        <option value="Apartment">

                            Apartment

                        </option>

                        <option value="House">

                            House

                        </option>

                        <option value="PG">

                            PG

                        </option>

                        <option value="Hostel">

                            Hostel

                        </option>

                    </select>

                </div>

                {/* Minimum Rent */}

                <div>

                    <label className="mb-2 block text-sm font-medium text-slate-700">

                        Minimum Rent

                    </label>

                    <input
                        type="number"
                        min="0"
                        value={minRent}
                        onChange={(e) =>
                            onMinRentChange(e.target.value)
                        }
                        placeholder="₹0"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-violet-600"
                    />

                </div>

                {/* Maximum Rent */}

                <div>

                    <label className="mb-2 block text-sm font-medium text-slate-700">

                        Maximum Rent

                    </label>

                    <input
                        type="number"
                        min="0"
                        value={maxRent}
                        onChange={(e) =>
                            onMaxRentChange(e.target.value)
                        }
                        placeholder="₹50000"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-violet-600"
                    />

                </div>

                {/* Bedrooms */}

                <div>

                    <label className="mb-2 block text-sm font-medium text-slate-700">

                        Bedrooms

                    </label>

                    <select
                        value={bedrooms}
                        onChange={(e) =>
                            onBedroomsChange(e.target.value)
                        }
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-violet-600"
                    >

                        <option value="">

                            Any

                        </option>

                        <option value="1">

                            1+

                        </option>

                        <option value="2">

                            2+

                        </option>

                        <option value="3">

                            3+

                        </option>

                        <option value="4">

                            4+

                        </option>

                    </select>

                </div>

            </div>

        </div>

    );

}