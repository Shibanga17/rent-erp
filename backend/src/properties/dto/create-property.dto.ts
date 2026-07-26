import { IsString, IsNotEmpty, IsNumber, IsOptional, IsArray, IsBoolean } from 'class-validator';

export class CreatePropertyDto {
  @IsString() @IsNotEmpty() title: string;
  @IsString() @IsOptional() description?: string;
  @IsString() @IsNotEmpty() propertyType: string;
  @IsString() @IsNotEmpty() status: string;
  @IsString() @IsOptional() availableFrom?: string;

  @IsNumber() @IsNotEmpty() monthlyRent: number;
  @IsNumber() @IsOptional() securityDeposit?: number;

  @IsString() @IsOptional() preferredTenantType?: string;
  @IsString() @IsOptional() preferredOccupation?: string;

  @IsString() @IsNotEmpty() address: string;
  @IsString() @IsNotEmpty() city: string;
  @IsString() @IsNotEmpty() state: string;
  @IsString() @IsNotEmpty() pincode: string;

  @IsNumber() @IsOptional() bedrooms?: number;
  @IsNumber() @IsOptional() bathrooms?: number;
  @IsNumber() @IsOptional() kitchens?: number;
  @IsNumber() @IsOptional() sizeSqFt?: number;
  @IsString() @IsOptional() floor?: string;
  @IsString() @IsOptional() furnishing?: string;

  @IsBoolean() @IsOptional() parking?: boolean;
  @IsBoolean() @IsOptional() balcony?: boolean;
  @IsBoolean() @IsOptional() petsAllowed?: boolean;
  @IsBoolean() @IsOptional() wifiIncluded?: boolean;
  @IsBoolean() @IsOptional() powerBackup?: boolean;
  @IsBoolean() @IsOptional() cctv?: boolean;

  @IsArray() @IsString({ each: true }) @IsOptional() additionalBills?: string[];
  @IsArray() @IsString({ each: true }) @IsOptional() amenities?: string[];
  @IsArray() @IsString({ each: true }) @IsOptional() images?: string[];
}