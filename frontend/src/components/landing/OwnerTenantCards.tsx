import Link from "next/link";

export default function OwnerTenantCards() {
    return (
        <section className="bg-slate-50 py-24">
            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}

                <div className="text-center">

                    <h2 className="text-4xl font-bold text-slate-900">
                        Built For Everyone
                    </h2>

                    <p className="mt-4 text-lg text-slate-600">
                        Whether you're searching for your next home or managing
                        dozens of rental properties, RentERP gives you everything
                        in one platform.
                    </p>

                </div>

                {/* Cards */}

                <div className="mt-16 grid gap-10 lg:grid-cols-2">

                    {/* OWNER */}

                    <div className="group rounded-3xl bg-gradient-to-br from-indigo-700 to-violet-700 p-10 text-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-4xl">
                            🏠
                        </div>

                        <h3 className="mt-8 text-3xl font-bold">
                            Property Owners
                        </h3>

                        <p className="mt-4 text-indigo-100">
                            Manage all your properties from one dashboard.
                            Collect rent, monitor leases, and resolve maintenance
                            requests effortlessly.
                        </p>

                        <div className="mt-8 space-y-4">

                            <Feature text="Unlimited Property Listings" />

                            <Feature text="Lease & Tenant Management" />

                            <Feature text="Rent & Bill Tracking" />

                            <Feature text="Maintenance Dashboard" />

                            <Feature text="Owner Analytics" />

                        </div>

                        <Link
                            href="/register?role=owner"
                            className="mt-10 inline-flex rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700 transition hover:bg-slate-100"
                        >
                            Start Managing →
                        </Link>

                    </div>

                    {/* TENANT */}

                    <div className="group rounded-3xl bg-white p-10 shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl border">

                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-4xl">
                            🔑
                        </div>

                        <h3 className="mt-8 text-3xl font-bold text-slate-900">
                            Tenants
                        </h3>

                        <p className="mt-4 text-slate-600">
                            Discover verified rental homes, pay rent securely,
                            request repairs, and manage your lease digitally.
                        </p>

                        <div className="mt-8 space-y-4">

                            <FeatureDark text="Browse Verified Properties" />

                            <FeatureDark text="Digital Lease Management" />

                            <FeatureDark text="Online Rent Payments" />

                            <FeatureDark text="Maintenance Requests" />

                            <FeatureDark text="Review & Rate Properties" />

                        </div>

                        <Link
                            href="/properties"
                            className="mt-10 inline-flex rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
                        >
                            Browse Homes →
                        </Link>

                    </div>

                </div>

            </div>

            {/*
            =========================================================

            TODO (Backend Integration)

            Once authentication is implemented:

            GET /auth/me

            if role === OWNER

                Show:
                    "Go to Dashboard"

            else if role === TENANT

                Show:
                    "Continue Browsing"

            else

                Show Register buttons.

            =========================================================
            */}

        </section>
    );
}

function Feature({ text }: { text: string }) {
    return (
        <div className="flex items-center gap-3">
            <span className="text-green-300">✔</span>
            <p>{text}</p>
        </div>
    );
}

function FeatureDark({ text }: { text: string }) {
    return (
        <div className="flex items-center gap-3">
            <span className="text-violet-600">✔</span>
            <p className="text-slate-700">{text}</p>
        </div>
    );
}