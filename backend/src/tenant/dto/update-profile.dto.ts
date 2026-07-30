import {
  IsDateString,
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  Matches,
} from 'class-validator';

import {
  BloodGroup,
  Gender,
  OccupationType,
} from '../schemas/tenant.schema';

export class UpdateProfileDto {
  // ==========================
  // User Collection
  // ==========================

  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @Matches(/^[0-9]{10}$/)
  phone: string;

  @IsOptional()
  @IsString()
  profilePicture?: string;

  // ==========================
  // Tenant Collection
  // ==========================

  @IsOptional()
  @IsString()
  aadhaar?: string;

  @IsOptional()
  @IsDateString()
  dob?: string;

  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender;

  @IsOptional()
  @IsEnum(BloodGroup)
  bloodGroup?: BloodGroup;

  @IsOptional()
  @IsString()
  nationality?: string;

  @IsOptional()
  @IsEnum(OccupationType)
  occupationType?: OccupationType;

  @IsOptional()
  @IsString()
  occupationDetail?: string;

  @IsOptional()
  @IsString()
  companyCollegeName?: string;

  @IsOptional()
  @IsString()
  companyCollegeAddress?: string;

  @IsOptional()
  @IsString()
  emergencyContactName?: string;

  @IsOptional()
  @IsString()
  emergencyRelationship?: string;

  @IsOptional()
  @IsString()
  emergencyContactPhone?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsString()
  state?: string;

  @IsOptional()
  @IsString()
  pincode?: string;
}