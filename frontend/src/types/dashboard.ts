export interface OwnerDashboard {

    owner: {

        name: string;
        email: string;
        phone: string;
        role: string;

        emailVerified: boolean;
        phoneVerified: boolean;

    };

    stats: {

        totalProperties: number;
        occupied: number;
        vacant: number;
        maintenance: number;
        monthlyIncome: number;

    };

    recentProperties: any[];

}