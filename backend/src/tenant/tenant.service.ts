import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import { Model, Types } from 'mongoose';

import {
  Property,
  PropertyDocument,
} from '../properties/schemas/property.schema';

import {
  User,
  UserDocument,
} from '../users/schemas/user.schema';

import {
  Lease,
  LeaseDocument,
  LeaseStatus,
} from '../lease/schemas/lease.schema';

import {
  Tenant,
  TenantDocument,
} from './schemas/tenant.schema';

import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class TenantService {
  constructor(
    @InjectModel(Tenant.name)
    private readonly tenantModel: Model<TenantDocument>,

    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,

    @InjectModel(Property.name)
    private readonly propertyModel: Model<PropertyDocument>,

    @InjectModel(Lease.name)
    private readonly leaseModel: Model<LeaseDocument>,
  ) {}

  async create(
    userId: string | Types.ObjectId,
  ): Promise<Tenant> {
    const objectId =
      typeof userId === 'string'
        ? new Types.ObjectId(userId)
        : userId;

    const existing = await this.tenantModel.findOne({
      user: objectId,
    });

    if (existing) {
      return existing;
    }

    return this.tenantModel.create({
      user: objectId,
    });
  }

  async findByUserId(
    userId: string,
  ): Promise<Tenant | null> {
    return this.tenantModel.findOne({
      user: new Types.ObjectId(userId),
    });
  }

  async getDashboard(userId: string) {
    const user = await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const tenant = await this.tenantModel.findOne({
      user: new Types.ObjectId(userId),
    });

    if (!tenant) {
      throw new NotFoundException(
        'Tenant profile not found',
      );
    }

    const lease = await this.leaseModel
      .findOne({
        primaryTenant: tenant._id,
        status: LeaseStatus.ACTIVE,
      })
      .populate('property');

    const property = lease?.property ?? null;

    const recommendedProperties =
      await this.propertyModel
        .find({
          status: 'Available',
        })
        .limit(6);

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        profilePicture: user.profilePicture,
        profileCompleted:
          user.profileCompleted,
      },

      tenant: {
        id: tenant._id,
        aadhaar: tenant.aadhaar,
        dob: tenant.dob,
        gender: tenant.gender,
        bloodGroup: tenant.bloodGroup,
        nationality: tenant.nationality,

        occupationType:
          tenant.occupationType,
        occupationDetail:
          tenant.occupationDetail,
        companyCollegeName:
          tenant.companyCollegeName,
        companyCollegeAddress:
          tenant.companyCollegeAddress,

        emergencyContactName:
          tenant.emergencyContactName,
        emergencyRelationship:
          tenant.emergencyRelationship,
        emergencyContactPhone:
          tenant.emergencyContactPhone,

        address: tenant.address,
        city: tenant.city,
        state: tenant.state,
        pincode: tenant.pincode,
      },

      lease,
      property,
      recommendedProperties,
    };
  }

  async getProfile(userId: string) {
  const user = await this.userModel.findById(userId);

  if (!user) {
    throw new NotFoundException(
      'User not found',
    );
  }

  const tenant = await this.tenantModel.findOne({
    user: user._id,
  });

  if (!tenant) {
    throw new NotFoundException(
      'Tenant profile not found',
    );
  }

  return {
    user,
    tenant,
  };
}

async linkTenant(
  userId: string,
  linkingCode: string,
) {
  const tenant = await this.tenantModel.findOne({
    linkingCode,
  });

  if (!tenant) {
    throw new NotFoundException(
      'Invalid linking code',
    );
  }

  await this.userModel.findByIdAndUpdate(
    userId,
    {
      linkingCode,
    },
  );

  return {
    success: true,
  };
}

async getLease(userId: string) {
  const user = await this.userModel.findById(userId);

  if (!user) {
    throw new NotFoundException(
      'User not found',
    );
  }

  if (!user.linkingCode) {
    return null;
  }

  const tenant = await this.tenantModel
    .findOne({
      linkingCode: user.linkingCode,
    })
    .populate('propertyId');

  if (!tenant) {
    user.linkingCode = "";
    await user.save();

    return null;
  }

  const property: any = tenant.propertyId;

  return {
    tenant: {
      firstName: tenant.firstName,
      lastName: tenant.lastName,
      roomNumber: tenant.roomNumber,
      moveInDate: tenant.moveInDate,
      leaseEndDate: tenant.leaseEndDate,
      monthlyRent: tenant.monthlyRent,
      securityDepositPaid:
        tenant.securityDepositPaid,
      linkingCode: tenant.linkingCode,
    },

    property: {
      title: property?.title,
      address:
        property?.address ??
        property?.city,
    },

    lease: {
      status: tenant.status,
      pdfUrl: `/owner-tenant/${tenant._id}/lease`,
    },
  };
}

  async updateProfile(
    userId: string,
    dto: UpdateProfileDto,
  ) {
    const user = await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    const tenant =
      await this.tenantModel.findOne({
        user: user._id,
      });

    if (!tenant) {
      throw new NotFoundException(
        'Tenant profile not found',
      );
    }

    // -------------------------
    // Update User
    // -------------------------

    user.name = dto.name;
    user.email = dto.email;
    user.phone = dto.phone;

    if (dto.profilePicture) {
      user.profilePicture =
        dto.profilePicture;
    }

    user.profileCompleted = true;

    await user.save();

    // -------------------------
    // Update Tenant
    // -------------------------

    Object.assign(tenant, {
      aadhaar: dto.aadhaar,
      dob: dto.dob,
      gender: dto.gender,
      bloodGroup: dto.bloodGroup,
      nationality: dto.nationality,

      occupationType:
        dto.occupationType,
      occupationDetail:
        dto.occupationDetail,

      companyCollegeName:
        dto.companyCollegeName,

      companyCollegeAddress:
        dto.companyCollegeAddress,

      emergencyContactName:
        dto.emergencyContactName,

      emergencyRelationship:
        dto.emergencyRelationship,

      emergencyContactPhone:
        dto.emergencyContactPhone,

      address: dto.address,
      city: dto.city,
      state: dto.state,
      pincode: dto.pincode,
    });

    await tenant.save();

    return {
      message:
        'Profile updated successfully.',
      user,
      tenant,
    };
  }
}