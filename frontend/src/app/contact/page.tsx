import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

import {
    Mail,
    Phone,
    MapPin,
    Clock,
    Send,
} from "lucide-react";

export default function ContactPage() {

    return (

        <main className="min-h-screen bg-slate-50">

            <Navbar />

            {/* Hero */}

            <section className="bg-gradient-to-r from-violet-700 to-indigo-700 text-white">

                <div className="mx-auto max-w-7xl px-6 py-24 text-center">

                    <h1 className="text-5xl font-bold">
                        Contact Us
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-lg text-violet-100">
                        Have questions about RentERP? We'd love to hear from
                        you. Send us a message and we'll get back to you as
                        soon as possible.
                    </p>

                </div>

            </section>

            {/* Contact Section */}

            <section className="mx-auto max-w-7xl px-6 py-20">

                <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">

                    {/* Contact Form */}

                    <div className="rounded-3xl bg-white p-10 shadow-lg">

                        <h2 className="text-3xl font-bold text-slate-900">
                            Send us a message
                        </h2>

                        <p className="mt-3 text-slate-600">
                            Fill in the form below and our team will respond as
                            quickly as possible.
                        </p>

                        <form className="mt-10 space-y-6">

                            <div className="grid gap-6 md:grid-cols-2">

                                <div>

                                    <label className="mb-2 block font-medium text-slate-700">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-600"
                                    />

                                </div>

                                <div>

                                    <label className="mb-2 block font-medium text-slate-700">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-600"
                                    />

                                </div>

                            </div>

                            <div>

                                <label className="mb-2 block font-medium text-slate-700">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    placeholder="How can we help?"
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-600"
                                />

                            </div>

                            <div>

                                <label className="mb-2 block font-medium text-slate-700">
                                    Message
                                </label>

                                <textarea
                                    rows={7}
                                    placeholder="Write your message here..."
                                    className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-600"
                                />

                            </div>

                            <button
                                type="submit"
                                className="flex items-center gap-2 rounded-xl bg-violet-600 px-8 py-4 font-semibold text-white transition hover:bg-violet-700"
                            >

                                <Send size={18} />

                                Send Message

                            </button>

                        </form>

                    </div>

                    {/* Contact Information */}

                    <div className="space-y-6">

                        <div className="rounded-3xl bg-white p-8 shadow-lg">

                            <h3 className="text-2xl font-bold text-slate-900">
                                Contact Information
                            </h3>

                            <div className="mt-8 space-y-6">

                                <div className="flex items-start gap-4">

                                    <Mail className="mt-1 text-violet-600" />

                                    <div>

                                        <p className="font-semibold text-slate-900">
                                            Email
                                        </p>

                                        <p className="text-slate-600">
                                            support@renterp.com
                                        </p>

                                    </div>

                                </div>

                                <div className="flex items-start gap-4">

                                    <Phone className="mt-1 text-violet-600" />

                                    <div>

                                        <p className="font-semibold text-slate-900">
                                            Phone
                                        </p>

                                        <p className="text-slate-600">
                                            +91 98765 43210
                                        </p>

                                    </div>

                                </div>

                                <div className="flex items-start gap-4">

                                    <MapPin className="mt-1 text-violet-600" />

                                    <div>

                                        <p className="font-semibold text-slate-900">
                                            Location
                                        </p>

                                        <p className="text-slate-600">
                                            Assam, India
                                        </p>

                                    </div>

                                </div>

                                <div className="flex items-start gap-4">

                                    <Clock className="mt-1 text-violet-600" />

                                    <div>

                                        <p className="font-semibold text-slate-900">
                                            Office Hours
                                        </p>

                                        <p className="text-slate-600">
                                            Monday - Friday
                                        </p>

                                        <p className="text-slate-600">
                                            9:00 AM - 6:00 PM
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* FAQ */}

                        <div className="rounded-3xl bg-white p-8 shadow-lg">

                            <h3 className="text-2xl font-bold text-slate-900">
                                Frequently Asked
                            </h3>

                            <div className="mt-8 space-y-5">

                                <div>

                                    <h4 className="font-semibold text-slate-900">
                                        Is RentERP free to use?
                                    </h4>

                                    <p className="mt-2 text-slate-600">
                                        Yes. Browsing properties is completely
                                        free for tenants.
                                    </p>

                                </div>

                                <div>

                                    <h4 className="font-semibold text-slate-900">
                                        How do I list my property?
                                    </h4>

                                    <p className="mt-2 text-slate-600">
                                        Register as a property owner and create
                                        your listing from your dashboard.
                                    </p>

                                </div>

                                <div>

                                    <h4 className="font-semibold text-slate-900">
                                        Are listings verified?
                                    </h4>

                                    <p className="mt-2 text-slate-600">
                                        We aim to verify property owners and
                                        listings to improve trust and reduce
                                        fraudulent advertisements.
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            <Footer />

        </main>

    );

}