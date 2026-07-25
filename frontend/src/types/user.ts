export interface User {

    _id: string;

    name: string;

    email: string;

    phone: string;

    role: "OWNER" | "TENANT";

    profilePicture?: string;

    emailVerified: boolean;

    phoneVerified: boolean;

    profileCompleted: boolean;
}