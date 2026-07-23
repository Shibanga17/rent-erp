"use client";

import Link from "next/link";
import { Home } from 'lucide-react';


export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

                {/* Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-3"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-lg font-bold text-white shadow-lg">
                        <Home size={22} />
                    </div>

                      

                    <div>
                        <h1 className="text-xl font-bold text-slate-900">
                            RentERP
                        </h1>

                        <p className="text-xs text-slate-500">
                            Property Management
                        </p>
                    </div>
                </Link>

                {/* Navigation */}
                <nav className="hidden items-center gap-10 md:flex">

                    <Link
                        href="/"
                        className="font-medium text-slate-700 transition hover:text-violet-600"
                    >
                        Home
                    </Link>

                    <Link
                        href="/properties"
                        className="font-medium text-slate-700 transition hover:text-violet-600"
                    >
                        Browse
                    </Link>

                    {/*<Link
                        href="/owners"
                        className="font-medium text-slate-700 transition hover:text-violet-600"
                    >
                        For Owners
                    </Link>*/}

                    <Link
                        href="/about"
                        className="font-medium text-slate-700 transition hover:text-violet-600"
                    >
                        About
                    </Link>

                    <Link
                        href="/contact"
                        className="font-medium text-slate-700 transition hover:text-violet-600"
                    >
                        Contact
                    </Link>

                </nav>

                {/* Right Buttons */}
                <div className="hidden items-center gap-4 md:flex">

                    <Link
                        href="/login"
                        className="font-medium text-slate-700 transition hover:text-violet-600"
                    >
                        Login
                    </Link>

                    <Link
                        href="/register"
                        className="rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white shadow-lg transition hover:bg-violet-700"
                    >
                        Register
                    </Link>

                </div>

                {/* Mobile Menu Button */}
                <button
                    className="rounded-lg border border-slate-300 p-2 transition hover:bg-slate-100 md:hidden"
                    aria-label="Open Menu"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-slate-700"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 6h16M4 12h16M4 18h16"
                        />
                    </svg>
                </button>

            </div>
        </header>
    );
}