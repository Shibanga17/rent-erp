import { Module } from "@nestjs/common";
import { DashboardController } from "./dashboard.controller";
import { DashboardService } from "./dashboard.service";

import { UsersModule } from "../users/users.module";
import { PropertyModule } from "../property/property.module";

@Module({
    imports: [
        UsersModule,
        PropertyModule,
    ],
    controllers: [DashboardController],
    providers: [DashboardService],
})
export class DashboardModule {}