import { Injectable } from "@nestjs/common";

@Injectable()
export class DashboardService {

    async ownerDashboard(user: any, properties: any[]) {

        const total = properties.length;

        const occupied = properties.filter(
            p => p.Status === "Occupied"
        ).length;

        const vacant = properties.filter(
            p => p.Status === "Available"
        ).length;

        const maintenance = properties.filter(
            p => p.Status === "Under maintenance"
        ).length;

        const monthlyIncome = properties
            .filter(p => p.Status === "Occupied")
            .reduce((sum, p) => sum + (p.Rent || 0), 0);

        return {

            owner: {

                name: user.Name,
                email: user.Email,
                phone: user.Phone,
                role: user.Role,

                emailVerified: user.Email_verified,
                phoneVerified: user.Ph_verified,

            },

            stats: {

                totalProperties: total,
                occupied,
                vacant,
                maintenance,
                monthlyIncome,

            },

            recentProperties: properties.slice(0,5)

        };

    }

}