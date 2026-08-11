"use client";
import {
    BadgeCheck,
    Calendar,
    Mail,
    MessageCircle,
    Phone,
    User,
} from "lucide-react";

export interface Owner {
    id?: string;
    name: string;
    avatar?: string;
    phone?: string;
    email?: string;
    verified?: boolean;
    memberSince?: string;
}

interface OwnerCardProps {
    owner: Owner;
}

export default function OwnerCard({
    owner,
}: OwnerCardProps) {
    const contactOwner = () => {
        if (!owner.phone) {
            return;
        }

        window.location.href = `tel:${owner.phone}`;
    };

    const sendMessage = () => {
        if (!owner.email) {
            return;
        }

        const subject = encodeURIComponent(
            `Inquiry about your property`,
        );

        const body = encodeURIComponent(
            `Hello ${owner.name},\n\nI am interested in your property and would like to know more about it.\n\nThank you.`,
        );

        window.location.href = `mailto:${owner.email}?subject=${subject}&body=${body}`;
    };

    return (
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

            <h2 className="text-2xl font-bold text-slate-900">
                Property Owner
            </h2>

            <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-center">

                {/* Avatar */}

                <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-slate-100">

                    {owner.avatar ? (
                        <img
                            src={owner.avatar}
                            alt={owner.name}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <User
                            size={40}
                            className="text-slate-400"
                        />
                    )}

                </div>

                {/* Owner Details */}

                <div className="flex-1">

                    <div className="flex flex-wrap items-center gap-3">

                        <h3 className="text-2xl font-bold text-slate-900">
                            {owner.name}
                        </h3>

                        {owner.verified && (
                            <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">

                                <BadgeCheck size={16} />

                                Verified

                            </span>
                        )}

                    </div>

                    <div className="mt-5 space-y-3 text-slate-600">

                        {owner.memberSince && (
                            <div className="flex items-center gap-3">

                                <Calendar
                                    size={18}
                                    className="text-violet-600"
                                />

                                <span>
                                    Member since{" "}
                                    {owner.memberSince}
                                </span>

                            </div>
                        )}

                        {owner.phone && (
                            <div className="flex items-center gap-3">

                                <Phone
                                    size={18}
                                    className="text-violet-600"
                                />

                                <span>
                                    {owner.phone}
                                </span>

                            </div>
                        )}

                        {owner.email && (
                            <div className="flex items-center gap-3">

                                <Mail
                                    size={18}
                                    className="text-violet-600"
                                />

                                <span>
                                    {owner.email}
                                </span>

                            </div>
                        )}

                    </div>

                </div>

                {/* Actions */}

                <div className="flex flex-col gap-4">

                    <button
                        type="button"
                        onClick={contactOwner}
                        disabled={!owner.phone}
                        className="rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <span className="flex items-center justify-center gap-2">
                            <Phone size={18} />
                            Contact Owner
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={sendMessage}
                        disabled={!owner.email}
                        className="flex items-center justify-center gap-2 rounded-xl border border-violet-600 px-6 py-3 font-semibold text-violet-600 transition hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <MessageCircle size={18} />
                        Send Message
                    </button>

                </div>

            </div>

        </section>
    );
}