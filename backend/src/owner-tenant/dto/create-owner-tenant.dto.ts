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
  @IsOptional()
  nationality?: string;

  @IsString()
  @IsOptional()
  address?: string;

  @IsString()
  @IsOptional()
  city?: string;

  @IsString()
  @IsOptional()
  state?: string;

  @IsString()
  @IsOptional()
  pincode?: string;

  @IsString()
  @IsOptional()
  companyCollegeName?: string;

  @IsString()
  @IsOptional()
  occupationDetail?: string;

  @IsString()
  @IsOptional()
  companyCollegeAddress?: string;

  @IsString()
  @IsOptional()
  emergencyContactName?: string;

  @IsString()
  @IsOptional()
  emergencyRelationship?: string;

  @IsString()
  @IsOptional()
  emergencyContactPhone?: string;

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