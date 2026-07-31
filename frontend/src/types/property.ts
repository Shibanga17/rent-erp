export type PropertyStatus =
    | "Available"
    | "Occupied"
    | "Under maintenance"
    | "Inactive";

export type PropertyType =
    | "Apartment"
    | "House"
    | "PG"
    | "Hostel";

export type Furnishing =
    | "Furnished"
    | "Semi Furnished"
    | "Unfurnished";

export interface Property {

    _id: string;

    ownerId: string;

    title: string;

    description: string;

    propertyType: PropertyType;

    status: PropertyStatus;

    availableFrom: string;

    monthlyRent: number;

    securityDeposit: number;

    preferredTenantType?: string;

    preferredOccupation?: string;

    address: string;

    city: string;

    state: string;

    pincode: string;

    bedrooms: number;

    bathrooms: number;

    kitchens: number;

    sizeSqFt: number;

    floor?: number;

    furnishing: Furnishing;

    parking: boolean;

    balcony: boolean;

    petsAllowed: boolean;

    wifiIncluded: boolean;

    powerBackup: boolean;

    cctv: boolean;

    additionalBills?: string;

    amenities: string[];

    images: string[];

}