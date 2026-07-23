import Link from "next/link";

const steps = [
    {
        number: "01",
        title: "Create an Account",
        description:
            "Sign up as a Tenant or Property Owner in just a few minutes.",
    },
    {
        number: "02",
        title: "Browse or List Properties",
        description:
            "Tenants discover verified homes while owners publish rental listings.",
    },
    {
        number: "03",
        title: "Lease & Payments",
        description:
            "Digitally manage leases, rent payments, deposits and billing.",
    },
    {
        number: "04",
        title: "Manage Everything",
        description:
            "Track maintenance requests, reviews, occupancy and analytics from one dashboard.",
    },
];

export default function HowItWorks() {
    return (
        <section className="bg-white py-24">

            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}

                <div className="mx-auto max-w-3xl text-center">

                    <span className="rounded-full bg-violet-100 px-4 py-2 font-semibold text-violet-700">
                        Simple Workflow
                    </span>

                    <h2 className="mt-6 text-4xl font-bold text-slate-900">
                        How RentERP Works
                    </h2>

                    <p className="mt-4 text-lg text-slate-600">
                        Everything you need to rent, manage and maintain
                        properties from one platform.
                    </p>

                </div>

                {/* Timeline */}

                <div className="relative mt-20">

                    {/* Desktop Connecting Line */}

                    <div className="absolute left-0 right-0 top-10 hidden h-1 bg-slate-200 lg:block">

                        <div className="h-full w-full bg-gradient-to-r from-violet-600 to-indigo-600" />

                    </div>

                    {/* Cards */}

                    <div className="grid gap-10 lg:grid-cols-4">

                        {steps.map((step) => (

                            <div
                                key={step.number}
                                className="group relative rounded-3xl border bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:border-violet-300 hover:shadow-2xl"
                            >

                                {/* Step Number */}

                                <div className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-700 text-2xl font-bold text-white shadow-xl">

                                    {step.number}

                                </div>

                                <h3 className="mt-8 text-center text-2xl font-bold text-slate-900">

                                    {step.title}

                                </h3>

                                <p className="mt-4 text-center leading-7 text-slate-600">

                                    {step.description}

                                </p>

                            </div>

                        ))}

                    </div>

                </div>

                {/* CTA */}

                <div className="mt-20 text-center">

                    <Link
                        href="/register"
                        className="rounded-xl bg-violet-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-violet-700"
                    >
                        Get Started Today
                    </Link>

                </div>

            </div>

            {/*
            ================================================================

            BACKEND IMPLEMENTATION (Future)

            Depending on authentication state:

            Guest:
                CTA -> Register

            Logged in Owner:
                CTA -> Owner Dashboard

            Logged in Tenant:
                CTA -> Browse Properties

            ------------------------------------------------

            Future analytics endpoint:

            GET /analytics/platform

            Response:

            {
                totalProperties,
                totalOwners,
                totalTenants,
                occupiedProperties,
                activeLeases
            }

            These statistics can be displayed above this section later.

            ================================================================
            */}

        </section>
    );
}