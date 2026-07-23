export type PropertyStatus =
    | "Available"
    | "Occupied"
    | "Under Maintenance"
    | "Inactive";

export type PropertyType =
    | "Apartment"
    | "House"
    | "PG"
    | "Hostel";

export interface Property {

    id: string;

    title: string;

    description: string;

    city: string;

    state: string;

    address: string;

    propertyType: PropertyType;

    status: PropertyStatus;

    rent: number;

    bedrooms: number;

    bathrooms: number;

    kitchen: number;

    sqft: number;

    furnishing:
        | "Furnished"
        | "Semi Furnished"
        | "Unfurnished";

    parking: boolean;

    balcony: boolean;

    petAllowed: boolean;

    images: string[];

    rating: number;

    reviewCount: number;

    ownerName: string;

    amenities: string[];
    
    availableFrom: string;

    preferredTenant?: string;

    owner: {
    id: string;
    name: string;
    avatar: string;
    phone: string;
    email: string;
    verified: boolean;
    memberSince: string;
}
}



/*
====================================================

Future MongoDB Schema

{
    _id:ObjectId,

    ownerId:ObjectId,

    title,

    description,

    propertyType,

    status,

    city,

    state,

    rent,

    bedrooms,

    bathrooms,

    kitchen,

    sqft,

    furnishing,

    parking,

    balcony,

    petAllowed,

    images:[],      // <-- multiple images later

    averageRating,

    reviewCount
}

====================================================
*/