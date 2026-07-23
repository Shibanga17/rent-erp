import Link from "next/link";
import {
    Building2,
    Globe,
    Mail,
    MapPin,
    Phone,
    ExternalLink,
    FolderGit2,
} from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300">

            <div className="mx-auto max-w-7xl px-6 py-20">

                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

                    {/* Company */}

                    <div>

                        <div className="flex items-center gap-3">

                            <div className="rounded-xl bg-violet-600 p-3">

                                <Building2
                                    className="text-white"
                                    size={24}
                                />

                            </div>

                            <div>

                                <h2 className="text-2xl font-bold text-white">
                                    RentERP
                                </h2>

                                <p className="text-sm text-slate-400">
                                    Property Management Platform
                                </p>

                            </div>

                        </div>

                        <p className="mt-6 leading-7 text-slate-400">
                            Simplifying rental property management for owners
                            while helping tenants discover verified homes across
                            India.
                        </p>

                        {/* Social */}

                        <div className="mt-8 flex gap-4">
    <SocialIcon>
        <Globe size={18} />
    </SocialIcon>

    <SocialIcon>
        <FolderGit2 size={18} />
    </SocialIcon>

    <SocialIcon>
        <Mail size={18} />
    </SocialIcon>

    <SocialIcon>
        <ExternalLink size={18} />
    </SocialIcon>
</div>

                    </div>

                    {/* Quick Links */}

                    <div>

                        <h3 className="text-lg font-semibold text-white">
                            Quick Links
                        </h3>

                        <FooterLink href="/">
                            Home
                        </FooterLink>

                        <FooterLink href="/properties">
                            Browse Properties
                        </FooterLink>

                        <FooterLink href="/about">
                            About
                        </FooterLink>

                        <FooterLink href="/contact">
                            Contact
                        </FooterLink>

                        <FooterLink href="/register">
                            Register
                        </FooterLink>

                    </div>

                    {/* Platform */}

                    <div>

                        <h3 className="text-lg font-semibold text-white">
                            Platform
                        </h3>

                        <FooterLink href="/login">
                            Login
                        </FooterLink>

                        <FooterLink href="/ownerDashboard">
                            Owner Dashboard
                        </FooterLink>

                        <FooterLink href="/tenantDashboard">
                            Tenant Dashboard
                        </FooterLink>

                        <FooterLink href="/maintenance">
                            Maintenance
                        </FooterLink>

                        <FooterLink href="/leases">
                            Leases
                        </FooterLink>

                    </div>

                    {/* Contact */}

                    <div>

                        <h3 className="text-lg font-semibold text-white">
                            Contact
                        </h3>

                        <ContactItem>

                            <MapPin
                                size={18}
                                className="text-violet-400"
                            />

                            Guwahati, Assam

                        </ContactItem>

                        <ContactItem>

                            <Phone
                                size={18}
                                className="text-violet-400"
                            />

                            +91 98765 43210

                        </ContactItem>

                        <ContactItem>

                            <Mail
                                size={18}
                                className="text-violet-400"
                            />

                            support@renterp.com

                        </ContactItem>

                    </div>

                </div>

                {/* Bottom */}

                <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-slate-700 pt-8 text-sm text-slate-500 md:flex-row">

                    <p>
                        © {new Date().getFullYear()} RentERP. All rights
                        reserved.
                    </p>

                    <div className="flex gap-6">

                        <Link
                            href="/privacy"
                            className="transition hover:text-white"
                        >
                            Privacy Policy
                        </Link>

                        <Link
                            href="/terms"
                            className="transition hover:text-white"
                        >
                            Terms of Service
                        </Link>

                    </div>

                </div>

            </div>

            {/*
            ==========================================================

            BACKEND IMPLEMENTATION

            Future:

            GET /settings/footer

            {
                companyName,
                supportEmail,
                phone,
                address,
                socialLinks
            }

            ----------------------------------------------------------

            Social links

            GET /settings/social-links

            ----------------------------------------------------------

            Contact Form

            POST /contact

            {
                name,
                email,
                subject,
                message
            }

            ==========================================================
            */}

        </footer>
    );
}

interface FooterLinkProps {
    href: string;
    children: React.ReactNode;
}

function FooterLink({
    href,
    children,
}: FooterLinkProps) {
    return (
        <Link
            href={href}
            className="mt-4 block transition hover:text-violet-400"
        >
            {children}
        </Link>
    );
}

interface SocialIconProps {
    children: React.ReactNode;
}

function SocialIcon({
    children,
}: SocialIconProps) {
    return (
        <button className="rounded-xl bg-slate-800 p-3 transition hover:bg-violet-600 hover:text-white">
            {children}
        </button>
    );
}

interface ContactItemProps {
    children: React.ReactNode;
}

function ContactItem({
    children,
}: ContactItemProps) {
    return (
        <div className="mt-4 flex items-center gap-3">
            {children}
        </div>
    );
}