export class DashboardResponseDto {
    user: {
        id: string;
        name: string;
        email: string;
        phone: string;
        profilePicture: string;
        profileCompleted: boolean;
    };

    tenant: {
        occupationType: string;
        occupationDetail: string;
        companyCollegeName: string;
        emergencyContactName: string;
        emergencyContactPhone: string;
    };

    lease: {
        id: string;
        monthlyRent: number;
        securityDeposit: number;
        startDate: Date;
        endDate: Date;
        status: string;
    } | null;

    property: {
        id: string;
        title: string;
        address: string;
        city: string;
        state: string;
        monthlyRent: number;
        images: string[];
    } | null;
}