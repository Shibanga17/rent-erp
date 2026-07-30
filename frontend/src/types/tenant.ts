export interface TenantDashboard {
  user: {
    id: string;
    name: string;
    email: string;
    phone: string;
    profilePicture: string;
    profileCompleted: boolean;
  };

  tenant: {
    id: string;
    occupationType: string;
    occupationDetail: string;
    companyCollegeName: string;
    companyCollegeAddress: string;
    emergencyContactName: string;
    emergencyContactPhone: string;
  };

  lease: {
    _id: string;
    monthlyRent: number;
    securityDeposit: number;
    startDate: string;
    endDate: string;
    occupantCount: number;
    status: string;
  } | null;

  property: {
    _id: string;
    title: string;
    address: string;
    city: string;
    state: string;
    monthlyRent: number;
    images: string[];
    bedrooms: number;
    bathrooms: number;
    propertyType: string;
  } | null;

  recommendedProperties: {
    _id: string;
    title: string;
    address: string;
    city: string;
    monthlyRent: number;
    images: string[];
    bedrooms: number;
    bathrooms: number;
  }[];
}