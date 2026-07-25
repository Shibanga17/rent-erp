import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

import {
  AdditionalBill,
  FurnishingType,
  PreferredOccupation,
  PreferredTenantType,
  PropertyStatus,
  PropertyType,
} from '../schemas/property.schema';



export class CreatePropertyDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsEnum(PropertyType)
  propertyType: PropertyType;

  @IsOptional()
  @IsEnum(PropertyStatus)
  status?: PropertyStatus;

  @IsOptional()
  @IsDateString()
  availableFrom?: Date;

  @IsNumber()
  @Min(0)
  monthlyRent: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  securityDeposit?: number;

  @IsOptional()
  @IsEnum(PreferredTenantType)
  preferredTenantType?: PreferredTenantType;

  @IsOptional()
  @IsEnum(PreferredOccupation)
  preferredOccupation?: PreferredOccupation;

  @IsString()
  address: string;

  @IsString()
  city: string;

  @IsString()
  state: string;

  @IsString()
  pincode: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  bedrooms?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  bathrooms?: number;

  @IsOptional()
@IsNumber()
@Min(0)
kitchens?: number;

@IsOptional()
@IsNumber()
@Min(0)
sizeSqFt?: number;

@IsOptional()
@IsString()
floor?: string;

@IsOptional()
@IsEnum(FurnishingType)
furnishing?: FurnishingType;

@IsOptional()
@IsBoolean()
parking?: boolean;

@IsOptional()
@IsBoolean()
balcony?: boolean;

@IsOptional()
@IsBoolean()
petsAllowed?: boolean;

@IsOptional()
@IsBoolean()
wifiIncluded?: boolean;

@IsOptional()
@IsBoolean()
powerBackup?: boolean;

@IsOptional()
@IsBoolean()
cctv?: boolean;

@IsOptional()
@IsArray()
@IsEnum(AdditionalBill, { each: true })
additionalBills?: AdditionalBill[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  amenities?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];
}