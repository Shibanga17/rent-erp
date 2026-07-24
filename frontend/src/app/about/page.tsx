import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

import {
    Search,
    Building2,
    ShieldCheck,
    Users,
    CheckCircle,
} from "lucide-react";

export default function AboutPage() {

    const features = [
        {
            title: "Property Discovery",
            description:
                "Browse verified rental properties with detailed information and powerful search filters.",
            icon: Search,
        },
        {
            title: "Property Management",
            description:
                "Helping owners manage listings, tenants, leases, and rental operations from one place.",
            icon: Building2,
        },
        {
            title: "Secure Platform",
            description:
                "Built with secure authentication, verified listings, and modern best practices.",
            icon: ShieldCheck,
        },
    ];

    const highlights = [
        "Verified Property Listings",
        "Fast & Simple Search",
        "Modern User Dashboard",
        "Secure Authentication",
    ];

    return (
        <main className="min-h-screen bg-slate-50">

            <Navbar />

            {/* Hero */}

            <section className="bg-gradient-to-r from-violet-700 to-indigo-700 text-white">

                <div className="mx-auto max-w-7xl px-6 py-24 text-center">

                    <h1 className="text-5xl font-bold">
                        About RentERP
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-lg text-violet-100">
                        RentERP is designed to simplify the rental experience
                        for both tenants and property owners through a modern,
                        secure, and intuitive platform.
                    </p>

                </div>

            </section>

            {/* Mission */}

            <section className="mx-auto max-w-7xl px-6 py-20">

                <div className="max-w-4xl">

                    <h2 className="text-3xl font-bold text-slate-900">
                        Our Mission
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-600">
                        Renting a home should be simple—not stressful.
                        RentERP brings together property discovery,
                        listing management, tenant communication,
                        and rental administration into a single platform,
                        reducing complexity for everyone involved.
                    </p>

                </div>

            </section>

            {/* Features */}

            <section className="bg-white py-20">

                <div className="mx-auto max-w-7xl px-6">

                    <div className="text-center">

                        <h2 className="text-3xl font-bold text-slate-900">
                            What We Offer
                        </h2>

                        <p className="mt-4 text-slate-600">
                            Everything needed to make renting easier.
                        </p>

                    </div>

                    <div className="mt-14 grid gap-8 md:grid-cols-3">

                        {features.map((feature) => {

                            const Icon = feature.icon;

                            return (

                                <div
                                    key={feature.title}
                                    className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                >

                                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-violet-100">

                                        <Icon
                                            size={28}
                                            className="text-violet-600"
                                        />

                                    </div>

                                    <h3 className="text-xl font-semibold text-slate-900">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-3 leading-7 text-slate-600">
                                        {feature.description}
                                    </p>

                                </div>

                            );

                        })}

                    </div>

                </div>

            </section>

            {/* Highlights */}

            <section className="mx-auto max-w-7xl px-6 py-20">

                <div className="rounded-3xl bg-slate-900 p-12 text-white">

                    <div className="flex items-center gap-3">

                        <Users
                            size={30}
                            className="text-violet-400"
                        />

                        <h2 className="text-3xl font-bold">
                            Why Choose RentERP?
                        </h2>

                    </div>

                    <div className="mt-10 grid gap-6 md:grid-cols-2">

                        {highlights.map((item) => (

                            <div
                                key={item}
                                className="flex items-center gap-3"
                            >

                                <CheckCircle
                                    size={22}
                                    className="text-violet-400"
                                />

                                <span className="text-lg">
                                    {item}
                                </span>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* Vision */}

            <section className="bg-white py-20">

                <div className="mx-auto max-w-4xl px-6 text-center">

                    <h2 className="text-3xl font-bold text-slate-900">
                        Looking Ahead
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-600">
                        Our vision is to build a complete rental ecosystem where
                        tenants, property owners, and managers can seamlessly
                        connect, communicate, and manage every aspect of renting
                        from one modern platform.
                    </p>

                </div>

            </section>

            <Footer />

        </main>
    );
}