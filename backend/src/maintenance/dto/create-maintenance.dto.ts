import {
  IsArray,
  IsEnum,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

import {
  MaintenancePriority,
} from '../schemas/maintenance.schema';

export class CreateMaintenanceDto {
  @IsString()
  @MinLength(3)
  issue: string;

  @IsString()
  @MinLength(5)
  description: string;

  @IsOptional()
  @IsEnum(MaintenancePriority)
  priority?: MaintenancePriority;

 
}