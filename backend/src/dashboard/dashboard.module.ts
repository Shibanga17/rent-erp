import { Module } from "@nestjs/common";
import { DashboardController } from "./dashboard.controller";
import { DashboardService } from "./dashboard.service";

import { UsersModule } from "../users/users.module";
import { PropertiesModule } from "../properties/properties.module";

@Module({
    imports: [
        UsersModule,
        PropertiesModule,
    ],
    controllers: [DashboardController],
    providers: [DashboardService],
})
export class DashboardModule {}