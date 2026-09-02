import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import {
  Model,
  Types,
  isValidObjectId,
} from 'mongoose';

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

  // =====================================================
  // CREATE
  // =====================================================

  async create(
    userId: string | Types.ObjectId,
  ): Promise<Tenant> {
    const objectId =
      typeof userId === 'string'
        ? new Types.ObjectId(userId)
        : userId;

    const existing =
      await this.tenantModel.findOne({
        user: objectId,
      });

    if (existing) {
      return existing;
    }

    return this.tenantModel.create({
      user: objectId,
    });
  }

  // =====================================================
  // RESOLVE TENANT
  // =====================================================

  /**
   * Find the tenant belonging to a user.
   *
   * Primary relationship:
   *
   * Tenant.user -> User._id
   *
   * Legacy fallback:
   *
   * User.linkingCode -> Tenant.linkingCode
   *
   * If the legacy relationship is found, repair Tenant.user.
   */
  private async resolveTenant(
    userId: string,
  ): Promise<TenantDocument | null> {
    if (!isValidObjectId(userId)) {
      return null;
    }

    const objectId = new Types.ObjectId(userId);

    // ---------------------------------------------------
    // Primary lookup
    // ---------------------------------------------------

    let tenant =
      await this.tenantModel.findOne({
        user: objectId,
      });

    if (tenant) {
      return tenant;
    }

    // ---------------------------------------------------
    // Legacy linking-code lookup
    // ---------------------------------------------------

    const user =
      await this.userModel
        .findById(objectId)
        .select('linkingCode');

    if (!user?.linkingCode) {
      return null;
    }

    tenant =
      await this.tenantModel.findOne({
        linkingCode: user.linkingCode,
      });

    if (!tenant) {
      return null;
    }

    // Repair old relationship.
    if (!tenant.user) {
      tenant.user = objectId;
      await tenant.save();
    }

    return tenant;
  }

  // =====================================================
  // FIND BY USER
  // =====================================================

  async findByUserId(
    userId: string,
  ): Promise<Tenant | null> {
    return this.resolveTenant(userId);
  }

  // =====================================================
  // DASHBOARD
  // =====================================================

  async getDashboard(userId: string) {
    const user =
      await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    const tenant =
      await this.resolveTenant(userId);

    // ---------------------------------------------------
    // USER IS NOT LINKED
    // ---------------------------------------------------

    if (!tenant) {
      const recommendedProperties =
        await this.propertyModel
          .find({
            status: 'Available',
          })
          .limit(6);

      return {
        linked: false,

        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          profilePicture:
            user.profilePicture,
          profileCompleted:
            user.profileCompleted,
        },

        tenant: null,

        lease: null,

        property: null,

        recommendedProperties,
      };
    }

    // ---------------------------------------------------
    // USER IS LINKED
    // ---------------------------------------------------

    const lease =
      await this.leaseModel
        .findOne({
          primaryTenant: tenant._id,
          status: LeaseStatus.ACTIVE,
        })
        .populate('property');

    const property =
      lease?.property ?? null;

    const recommendedProperties =
      await this.propertyModel
        .find({
          status: 'Available',
        })
        .limit(6);

    return {
      linked: true,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        profilePicture:
          user.profilePicture,
        profileCompleted:
          user.profileCompleted,
      },

      tenant: {
        id: tenant._id,

        aadhaar: tenant.aadhaar,
        dob: tenant.dob,
        gender: tenant.gender,
        bloodGroup:
          tenant.bloodGroup,
        nationality:
          tenant.nationality,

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

  // =====================================================
  // PROFILE
  // =====================================================

  async getProfile(userId: string) {
    const user =
      await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    const tenant =
      await this.resolveTenant(userId);

    // ---------------------------------------------------
    // NOT LINKED
    // ---------------------------------------------------

    if (!tenant) {
      return {
        linked: false,

        user,

        tenant: null,
      };
    }

    // ---------------------------------------------------
    // LINKED
    // ---------------------------------------------------

    return {
      linked: true,

      user,

      tenant,
    };
  }

  // =====================================================
  // LINK TENANT
  // =====================================================

  async linkTenant(
    userId: string,
    linkingCode: string,
  ) {
    const user =
      await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    const normalizedCode =
      linkingCode
        .trim()
        .toUpperCase();

    if (!normalizedCode) {
      throw new NotFoundException(
        'Linking code is required',
      );
    }

    const tenant =
      await this.tenantModel.findOne({
        linkingCode: normalizedCode,
      });

    if (!tenant) {
      throw new NotFoundException(
        'Invalid linking code',
      );
    }

    // Tenant can only belong to one account.
    if (
      tenant.user &&
      tenant.user.toString() !==
        user._id.toString()
    ) {
      throw new NotFoundException(
        'This tenant profile is already linked to another account.',
      );
    }

    tenant.user = user._id;

    await tenant.save();

    user.linkingCode =
      normalizedCode;

    await user.save();

    return {
      success: true,
      tenantId: tenant._id,
    };
  }

  // =====================================================
  // LEASE
  // =====================================================

  async getLease(userId: string) {
    const user =
      await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    const tenant =
      await this.resolveTenant(userId);

    // No tenant is a valid state.
    if (!tenant) {
      return null;
    }

    await tenant.populate(
      'propertyId',
    );

    const property: any =
      tenant.propertyId;

    return {
      tenant: {
        firstName:
          tenant.firstName,

        lastName:
          tenant.lastName,

        roomNumber:
          tenant.roomNumber,

        moveInDate:
          tenant.moveInDate,

        leaseEndDate:
          tenant.leaseEndDate,

        monthlyRent:
          tenant.monthlyRent,

        securityDepositPaid:
          tenant.securityDepositPaid,

        linkingCode:
          tenant.linkingCode,
      },

      property: {
        title:
          property?.title,

        address:
          property?.address ??
          property?.city,
      },

      lease: {
        status:
          tenant.status,

        pdfUrl:
          `/owner-tenant/${tenant._id}/lease`,
      },
    };
  }

  // =====================================================
  // UPDATE PROFILE
  // =====================================================

  async updateProfile(
    userId: string,
    dto: UpdateProfileDto,
  ) {
    const user =
      await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    const tenant =
      await this.resolveTenant(userId);

    /*
     * Updating tenant-specific information
     * requires a linked tenant.
     */
    if (!tenant) {
      throw new NotFoundException(
        'Tenant profile not found. Please link your tenant account first.',
      );
    }

    // ---------------------------------------------------
    // Update User
    // ---------------------------------------------------

    user.name = dto.name;

    user.email = dto.email;

    user.phone = dto.phone;

    if (dto.profilePicture) {
      user.profilePicture =
        dto.profilePicture;
    }

    user.profileCompleted = true;

    await user.save();

    // ---------------------------------------------------
    // Update Tenant
    // ---------------------------------------------------

    Object.assign(
      tenant,
      {
        aadhaar:
          dto.aadhaar,

        dob:
          dto.dob,

        gender:
          dto.gender,

        bloodGroup:
          dto.bloodGroup,

        nationality:
          dto.nationality,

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

        address:
          dto.address,

        city:
          dto.city,

        state:
          dto.state,

        pincode:
          dto.pincode,
      },
    );

    await tenant.save();

    return {
      message:
        'Profile updated successfully.',

      user,

      tenant,
    };
  }
}