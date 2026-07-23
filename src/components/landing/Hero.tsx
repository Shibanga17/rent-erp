import Link from "next/link";
import SearchBar from "./SearchBar";

export default function Hero() {
    return (
        <section
            className="relative flex min-h-[90vh] items-center bg-cover bg-center"
            style={{
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073&auto=format&fit=crop')",
            }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60" />

            {/* Content */}
            <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-6 py-24 lg:flex-row lg:items-center lg:justify-between">

                {/* Left */}
                <div className="max-w-3xl">

                    <span className="rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white">
                        Trusted by Property Owners & Tenants
                    </span>

                    <h1 className="mt-8 text-5xl font-extrabold leading-tight text-white md:text-7xl">
                        Modern Property
                        <br />
                        Management
                        <span className="text-violet-400"> Made Easy.</span>
                    </h1>

                    <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-200">
                        Browse verified rental properties, manage leases,
                        collect rent, track maintenance requests and simplify
                        every part of renting—from one unified platform.
                    </p>

                    {/* Buttons */}
                    <div className="mt-10 flex flex-wrap gap-4">

                        <Link
                            href="/properties"
                            className="rounded-xl bg-violet-600 px-7 py-4 font-semibold text-white transition hover:bg-violet-700"
                        >
                            Browse Properties
                        </Link>

                        <Link
                            href="/register"
                            className="rounded-xl border border-white px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-slate-900"
                        >
                            List Your Property
                        </Link>

                    </div>

                    {/* Stats */}
                    <div className="mt-14 flex flex-wrap gap-10">

                        <div>
                            <h2 className="text-3xl font-bold text-white">
                                3,500+
                            </h2>

                            <p className="text-slate-300">
                                Active Properties
                            </p>
                        </div>

                        <div>
                            <h2 className="text-3xl font-bold text-white">
                                1,200+
                            </h2>

                            <p className="text-slate-300">
                                Property Owners
                            </p>
                        </div>

                        <div>
                            <h2 className="text-3xl font-bold text-white">
                                8,000+
                            </h2>

                            <p className="text-slate-300">
                                Happy Tenants
                            </p>
                        </div>

                    </div>

                </div>

                {/* Search Card */}
                <div className="mt-16 w-full max-w-lg lg:mt-0">
                    <SearchBar />
                </div>

            </div>
        </section>
    );
}