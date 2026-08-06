import { IsString, IsEmail, IsOptional, IsNumber, IsObject } from 'class-validator';

export class CreateOwnerTenantDto {
  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsEmail()
  email: string;

  @IsString()
  phone: string;

  @IsString()
  governmentId: string;

  @IsString()
  propertyId: string;

  @IsString()
  roomNumber: string;

  @IsString()
  moveInDate: string;

  @IsString()
  leaseEndDate: string;

  @IsNumber()
  monthlyRent: number;

  @IsNumber()
  securityDepositPaid: number;

  @IsOptional()
  @IsObject()
  utilities?: {
    electricityType?: string;
    electricityRate?: number;
    startingMeter?: number;
    fixedElectricity?: number;
    waterCharge?: number;
    parkingCharge?: number;
  };
}