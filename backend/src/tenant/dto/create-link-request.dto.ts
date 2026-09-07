import {
  IsMongoId,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  IsObject,
} from 'class-validator';

export class CreateLinkRequestDto {
  @IsMongoId()
  tenantUserId: string;

  @IsMongoId()
  propertyId: string;

  @IsString()
  roomNumber: string;

  @IsNumber()
  @Min(0)
  rent: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  securityDeposit?: number;

  @IsOptional()
  @IsString()
  leaseStartDate?: string;

  @IsOptional()
  @IsString()
  leaseEndDate?: string;

  @IsOptional()
  @IsObject()
  bills?: Record<string, string>;
}