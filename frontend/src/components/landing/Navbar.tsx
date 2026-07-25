"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Home } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
    const router = useRouter();

    const {
        isAuthenticated,
        user,
        logout,
    } = useAuth();

    function handleLogout() {
        logout();
        router.push("/");
    }

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-gradient-to-b from-violet-800 via-violet-700 to-indigo-600 shadow-lg">

            {/* Decorative blobs */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
                <div className="absolute -right-20 top-10 h-80 w-80 rounded-full bg-indigo-300/10 blur-3xl" />
            </div>

            <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

                {/* Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-3"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-violet-700 shadow-lg">
                        <Home size={20} />
                    </div>

                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-white">
                            RentERP
                        </h1>

                        <p className="text-xs text-violet-100">
                            Property Management System
                        </p>
                    </div>
                </Link>

                {/* Navigation */}
                <nav className="hidden items-center gap-2 md:flex">

                    <Link
                        href="/"
                        className="rounded-lg bg-white/15 px-4 py-2 font-medium text-white transition hover:bg-white/25"
                    >
                        Home
                    </Link>

                    <Link
                        href="/properties"
                        className="rounded-lg px-4 py-2 font-medium text-violet-100 transition hover:bg-white/10 hover:text-white"
                    >
                        Browse
                    </Link>

                    <Link
                        href="/about"
                        className="rounded-lg px-4 py-2 font-medium text-violet-100 transition hover:bg-white/10 hover:text-white"
                    >
                        About
                    </Link>

                    <Link
                        href="/contact"
                        className="rounded-lg px-4 py-2 font-medium text-violet-100 transition hover:bg-white/10 hover:text-white"
                    >
                        Contact
                    </Link>

                </nav>

                {/* Right Buttons */}
                <div className="hidden items-center gap-3 md:flex">

                    {!isAuthenticated ? (
                        <>
                            <Link
                                href="/login"
                                className="rounded-lg px-4 py-2 font-medium text-violet-100 transition hover:bg-white/10 hover:text-white"
                            >
                                Login
                            </Link>

                            <Link
                                href="/register"
                                className="rounded-lg bg-white px-4 py-2 font-semibold text-violet-700 shadow-md transition hover:bg-violet-50"
                            >
                                Register
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link
                                href={
                                    user?.role === "OWNER"
                                        ? "/owner/dashboard"
                                        : "/dashboard"
                                }
                                className="rounded-lg bg-white px-4 py-2 font-semibold text-violet-700 shadow-md transition hover:bg-violet-50"
                            >
                                Dashboard
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="rounded-lg px-4 py-2 font-medium text-violet-100 transition hover:bg-white/10 hover:text-white"
                            >
                                Logout
                            </button>
                        </>
                    )}

                </div>

                {/* Mobile Menu */}
                <button
                    className="rounded-lg p-2 text-white transition hover:bg-white/10 md:hidden"
                    aria-label="Open Menu"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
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