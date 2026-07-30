import {
    Controller,
    Get,
    Req,
    UseGuards,
} from "@nestjs/common";

import { JwtAuthGuard } from "../auth/jwt-auth.guard";

import { DashboardService } from "./dashboard.service";

import { PropertiesService } from "../properties/properties.service";

@Controller("dashboard")
export class DashboardController {

    constructor(

        private dashboardService: DashboardService,
        private propertyService: PropertiesService,

    ) {}

    @UseGuards(JwtAuthGuard)
    @Get("owner")
    async ownerDashboard(@Req() req) {

        const properties =
            await this.propertyService.findAllByOwner(req.user.userId);

        return this.dashboardService.ownerDashboard(
            req.user,
            properties,
        );
    }

}