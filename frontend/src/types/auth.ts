export type UserRole = "OWNER" | "TENANT";

export interface User {
  _id: string;

  name: string;
  email: string;
  phone: string;

  role: UserRole;

  profilePicture?: string;

  emailVerified?: boolean;
  phoneVerified?: boolean;

  profileCompleted?: boolean;

  createdAt?: string;
}

export interface LoginResponse {
  message: string;
  access_token: string;
  user: User;
}

export interface RegisterResponse {
  message: string;
  access_token: string;
  user: User;
}