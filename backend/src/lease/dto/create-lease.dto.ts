import {
  IsDateString,
  IsEnum,
  IsInt,
  IsMongoId,
  Min,
} from 'class-validator';

import { LeaseStatus } from '../schemas/lease.schema';

export class CreateLeaseDto {
  @IsMongoId()
  property: string;

  @IsMongoId()
  primaryTenant: string;

  @IsInt()
  @Min(0)
  securityDeposit: number;

  @IsInt()
  @Min(0)
  monthlyRent: number;

  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;

  @IsInt()
  @Min(1)
  occupantCount: number;

  @IsEnum(LeaseStatus)
  status: LeaseStatus;
}