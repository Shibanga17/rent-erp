import Footer from "@/components/landing/Footer";
import Navbar from "@/components/landing/Navbar";
import PropertyBrowser from "@/components/property/PropertyBrowser";

export default function PropertiesPage() {
    return (
        <main className="min-h-screen bg-slate-50">

            <Navbar />

            <PropertyBrowser />

            <Footer />

        </main>
    );
}