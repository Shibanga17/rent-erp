import { Property } from "@/types/property";

const featuredProperties: Property[] = [
    {
        id: "1",
        title: "Modern 2BHK Apartment",
        description:
            "A spacious and well-ventilated apartment located near the city centre. Includes modern interiors, 24/7 security, lift access, and convenient connectivity to schools, hospitals, and shopping centres.",
        city: "Guwahati",
        state: "Assam",
        address: "Zoo Road",
        propertyType: "Apartment",
        status: "Available",
        rent: 18000,
        bedrooms: 2,
        bathrooms: 2,
        kitchen: 1,
        sqft: 1100,
        furnishing: "Semi Furnished",
        parking: true,
        balcony: true,
        petAllowed: false,

        images: [
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200",
            "https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200",
            "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200",
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200",
        ],

        rating: 4.8,
        reviewCount: 62,

        ownerName: "Shibanga",

        amenities: [
            "Wi-Fi",
            "Parking",
            "Power Backup",
            "Lift",
            "CCTV",
            "Balcony",
        ],

        availableFrom: "2026-08-01",
        preferredTenant: "Family",

        owner: {
            id: "owner-1",
            name: "John Doe",
            avatar: "",
            phone: "+91 9876543210",
            email: "john@example.com",
            verified: true,
            memberSince: "January 2023",
        },
    },

    {
        id: "2",
        title: "Luxury Family Home",
        description:
            "Independent luxury home with a private garden, covered parking, and spacious rooms. Ideal for families looking for premium living.",
        city: "Shillong",
        state: "Meghalaya",
        address: "Police Bazaar",
        propertyType: "House",
        status: "Available",
        rent: 35000,
        bedrooms: 4,
        bathrooms: 3,
        kitchen: 1,
        sqft: 2400,
        furnishing: "Furnished",
        parking: true,
        balcony: true,
        petAllowed: true,

        images: [
            "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200",
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200",
            "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200",
            "https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200",
        ],

        rating: 4.9,
        reviewCount: 101,

        ownerName: "Shibanga",

        amenities: [
            "Wi-Fi",
            "Parking",
            "Power Backup",
            "Garden",
            "CCTV",
            "Balcony",
        ],

        availableFrom: "2026-08-15",
        preferredTenant: "Family",

        owner: {
            id: "owner-2",
            name: "Jane Smith",
            avatar: "",
            phone: "+91 9876543211",
            email: "jane@example.com",
            verified: true,
            memberSince: "June 2022",
        },
    },

    {
        id: "3",
        title: "Student PG",
        description:
            "Affordable PG accommodation near universities with Wi-Fi, housekeeping, and easy access to public transport.",
        city: "Delhi",
        state: "Delhi",
        address: "Mukherjee Nagar",
        propertyType: "PG",
        status: "Available",
        rent: 8500,
        bedrooms: 1,
        bathrooms: 1,
        kitchen: 1,
        sqft: 350,
        furnishing: "Furnished",
        parking: false,
        balcony: false,
        petAllowed: false,

        images: [
            "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200",
            "https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200",
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200",
        ],

        rating: 4.5,
        reviewCount: 88,

        ownerName: "Shibanga",

        amenities: [
            "Wi-Fi",
            "Power Backup",
            "Laundry",
            "CCTV",
        ],

        availableFrom: "2026-08-05",
        preferredTenant: "Students",

        owner: {
            id: "owner-3",
            name: "Rahul Das",
            avatar: "",
            phone: "+91 9876543212",
            email: "rahul@example.com",
            verified: true,
            memberSince: "September 2021",
        },
    },

    {
        id: "4",
        title: "Premium Studio",
        description:
            "A modern studio apartment with premium furnishings, dedicated parking, and excellent connectivity for working professionals.",
        city: "Bangalore",
        state: "Karnataka",
        address: "Whitefield",
        propertyType: "Apartment",
        status: "Available",
        rent: 22000,
        bedrooms: 1,
        bathrooms: 1,
        kitchen: 1,
        sqft: 700,
        furnishing: "Furnished",
        parking: true,
        balcony: true,
        petAllowed: true,

        images: [
            "https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200",
            "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200",
            "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200",
        ],

        rating: 4.7,
        reviewCount: 43,

        ownerName: "Shibanga",

        amenities: [
            "Wi-Fi",
            "Parking",
            "Gym",
            "Lift",
            "CCTV",
            "Balcony",
        ],

        availableFrom: "2026-09-01",
        preferredTenant: "Professionals",

        owner: {
            id: "owner-4",
            name: "Alex Thomas",
            avatar: "",
            phone: "+91 9876543213",
            email: "alex@example.com",
            verified: false,
            memberSince: "February 2024",
        },
    },

    {
        id: "5",
        title: "Budget Hostel",
        description:
            "Budget-friendly hostel offering clean rooms, shared facilities, and a comfortable environment for students and working professionals.",
        city: "Aizawl",
        state: "Mizoram",
        address: "Mission Veng",
        propertyType: "Hostel",
        status: "Available",
        rent: 5500,
        bedrooms: 1,
        bathrooms: 1,
        kitchen: 1,
        sqft: 300,
        furnishing: "Semi Furnished",
        parking: false,
        balcony: false,
        petAllowed: false,

        images: [
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200",
            "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200",
            "https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200",
        ],

        rating: 4.3,
        reviewCount: 29,

        ownerName: "Shibanga",

        amenities: [
            "Wi-Fi",
            "Laundry",
            "Power Backup",
            "CCTV",
        ],

        availableFrom: "2026-08-10",
        preferredTenant: "Students",

        owner: {
            id: "owner-5",
            name: "David Lal",
            avatar: "",
            phone: "+91 9876543214",
            email: "david@example.com",
            verified: true,
            memberSince: "April 2023",
        },
    },

    {
        id: "6",
        title: "Luxury Penthouse",
        description:
            "Exclusive penthouse featuring panoramic city views, premium interiors, spacious balconies, and world-class amenities.",
        city: "Mumbai",
        state: "Maharashtra",
        address: "Bandra",
        propertyType: "Apartment",
        status: "Available",
        rent: 70000,
        bedrooms: 3,
        bathrooms: 3,
        kitchen: 1,
        sqft: 2800,
        furnishing: "Furnished",
        parking: true,
        balcony: true,
        petAllowed: true,

        images: [
            "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=1200",
            "https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200",
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200",
        ],

        rating: 5.0,
        reviewCount: 143,

        ownerName: "Shibanga",

        amenities: [
            "Wi-Fi",
            "Parking",
            "Gym",
            "Swimming Pool",
            "Lift",
            "CCTV",
        ],

        availableFrom: "2026-09-15",
        preferredTenant: "Family",

        owner: {
            id: "owner-6",
            name: "Amit Kapoor",
            avatar: "",
            phone: "+91 9876543215",
            email: "amit@example.com",
            verified: true,
            memberSince: "May 2021",
        },
    },
];

export default featuredProperties;