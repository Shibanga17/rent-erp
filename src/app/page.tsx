import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import OwnerTenantCards from "@/components/landing/OwnerTenantCards";
import HowItWorks from "@/components/landing/HowItWorks";
import FeaturedProperties from "@/components/landing/FeaturedProperties";
import Footer from "@/components/landing/Footer";

export default function Home() {
    return (
        <main className="min-h-screen bg-white text-slate-900">
            <Navbar />

            <Hero />

            <OwnerTenantCards />

            <HowItWorks />

            <FeaturedProperties />

            <Footer />
        </main>
    );
}