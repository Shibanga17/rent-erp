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
  ) {}

  // ============================================================
  // CREATE TENANT ACCOUNT PROFILE
  // ============================================================
  //
  // Called when a tenant creates an account.
  //
  // This creates:
  //
  // users
  //   └── User._id
  //
  // tenants
  //   └── user = User._id
  //
  // It does NOT mean the tenant is linked to an owner.
  // ============================================================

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

  // ============================================================
  // RESOLVE TENANT ACCOUNT
  // ============================================================

  private async resolveTenant(
    userId: string,
  ): Promise<TenantDocument | null> {
    if (!isValidObjectId(userId)) {
      return null;
    }

    const objectId =
      new Types.ObjectId(userId);

    return this.tenantModel.findOne({
      user: objectId,
    });
  }

  // ============================================================
  // CHECK LINKED STATE
  // ============================================================
  //
  // Tenant.user means:
  //
  //     "This Tenant belongs to this User."
  //
  // It does NOT mean:
  //
  //     "This Tenant is linked to an owner."
  //
  // The current owner-side flow puts ownerId and propertyId
  // on the owner-created Tenant record.
  //
  // Therefore:
  //
  //     ownerId + propertyId = linked
  // ============================================================

  private isTenantLinked(
    tenant: TenantDocument | null,
  ): boolean {
    if (!tenant) {
      return false;
    }

    return (
      !!tenant.ownerId &&
      !!tenant.propertyId
    );
  }

  // ============================================================
  // FIND TENANT BY USER ID
  // ============================================================

  async findByUserId(
    userId: string,
  ): Promise<Tenant | null> {
    return this.resolveTenant(userId);
  }

  // ============================================================
  // GET TENANT DASHBOARD
  // ============================================================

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

    // ----------------------------------------------------------
    // No tenant profile
    // ----------------------------------------------------------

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

    // ----------------------------------------------------------
    // Determine actual linked state
    // ----------------------------------------------------------

    const linked =
      this.isTenantLinked(tenant);

    // ----------------------------------------------------------
    // UNLINKED
    // ----------------------------------------------------------
    //
    // The account has a Tenant document, but that document
    // is not associated with an owner/property.
    // ----------------------------------------------------------

    if (!linked) {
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

        tenant,

        lease: null,
        property: null,

        recommendedProperties,
      };
    }

    // ----------------------------------------------------------
    // LINKED
    // ----------------------------------------------------------
    //
    // At this point the Tenant document contains:
    //
    // ownerId
    // propertyId
    // roomNumber
    // moveInDate
    // leaseEndDate
    // monthlyRent
    // securityDepositPaid
    // utilities
    // linkingCode
    //
    // So this Tenant document IS the current lease source.
    // ----------------------------------------------------------

    await tenant.populate('propertyId');

    const property: any =
      tenant.propertyId;

    // ----------------------------------------------------------
    // Lease information comes from Tenant
    // ----------------------------------------------------------

    const lease = {
      _id: tenant._id,

      tenantId: tenant._id,

      ownerId: tenant.ownerId,

      propertyId:
        tenant.propertyId,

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

      status:
        tenant.status || 'Active',

      utilities:
        tenant.utilities ?? {},

      linkingCode:
        tenant.linkingCode ?? '',
    };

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

      tenant,

      lease,

      property,

      recommendedProperties,
    };
  }

  // ============================================================
  // GET TENANT PROFILE
  // ============================================================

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

    // ----------------------------------------------------------
    // No Tenant document
    // ----------------------------------------------------------

    if (!tenant) {
      return {
        linked: false,

        user,

        tenant: {
          occupationType: undefined,
          occupationDetail: '',
          companyCollegeName: '',
          companyCollegeAddress: '',
          emergencyContactName: '',
          emergencyRelationship: '',
          emergencyContactPhone: '',
          address: '',
          city: '',
          state: '',
          pincode: '',
          nationality: 'Indian',
          aadhaar: '',
          dob: undefined,
          gender: undefined,
          bloodGroup: undefined,
        },
      };
    }

    // ----------------------------------------------------------
    // IMPORTANT:
    //
    // Tenant existence != linked.
    // ----------------------------------------------------------

    const linked =
      this.isTenantLinked(tenant);

    return {
      linked,

      user,

      tenant,
    };
  }

  // ============================================================
  // LINK TENANT USING OWNER LINKING CODE
  // ============================================================
  //
  // Existing architecture:
  //
  // OWNER:
  //
  //     creates Tenant record
  //     ownerId
  //     propertyId
  //     linkingCode
  //     lease information
  //
  // TENANT:
  //
  //     enters linkingCode
  //
  // RESULT:
  //
  //     owner-created Tenant.user = tenant User._id
  //
  // No architecture redesign here.
  // ============================================================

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

    // ----------------------------------------------------------
    // Check whether this account is already linked
    // ----------------------------------------------------------

    const existingTenant =
      await this.tenantModel.findOne({
        user: user._id,
      });

    if (
      existingTenant &&
      this.isTenantLinked(
        existingTenant,
      )
    ) {
      throw new NotFoundException(
        'Your account is already linked to an owner and property.',
      );
    }

    // ----------------------------------------------------------
    // Find owner-created tenant record
    // ----------------------------------------------------------

    const tenant =
      await this.tenantModel.findOne({
        linkingCode: normalizedCode,
      });

    if (!tenant) {
      throw new NotFoundException(
        'Invalid linking code',
      );
    }

    // ----------------------------------------------------------
    // Make sure code belongs to an actual
    // owner/property relationship.
    // ----------------------------------------------------------

    if (
      !tenant.ownerId ||
      !tenant.propertyId
    ) {
      throw new NotFoundException(
        'This linking code is not associated with an owner and property.',
      );
    }

    // ----------------------------------------------------------
    // Make sure code has not already been claimed
    // ----------------------------------------------------------

    if (
      tenant.user &&
      tenant.user.toString() !==
        user._id.toString()
    ) {
      throw new NotFoundException(
        'This tenant profile is already linked to another account.',
      );
    }

    // ----------------------------------------------------------
    // Attach tenant account to owner-created
    // tenant record.
    // ----------------------------------------------------------

    tenant.user = user._id;

    await tenant.save();

    // ----------------------------------------------------------
    // Keep existing User linkingCode behavior
    // for compatibility with current architecture.
    // ----------------------------------------------------------

    user.linkingCode =
      normalizedCode;

    await user.save();

    return {
      success: true,

      tenantId:
        tenant._id,

      ownerId:
        tenant.ownerId,

      propertyId:
        tenant.propertyId,

      linkingCode:
        tenant.linkingCode,
    };
  }

  // ============================================================
  // GET TENANT LEASE
  // ============================================================
  //
  // IMPORTANT:
  //
  // There is no requirement for a separate Lease document
  // in the current owner-tenant flow.
  //
  // OwnerTenantService stores lease information directly
  // on the Tenant document.
  // ============================================================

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

    // ----------------------------------------------------------
    // No tenant account
    // ----------------------------------------------------------

    if (!tenant) {
      return null;
    }

    // ----------------------------------------------------------
    // Tenant account exists but isn't linked
    // ----------------------------------------------------------

    if (
      !tenant.ownerId ||
      !tenant.propertyId
    ) {
      return null;
    }

    // ----------------------------------------------------------
    // Get property
    // ----------------------------------------------------------

    await tenant.populate(
      'propertyId',
    );

    const property: any =
      tenant.propertyId;

    // ----------------------------------------------------------
    // Current lease information
    // comes directly from Tenant.
    // ----------------------------------------------------------

    const lease = {
      _id: tenant._id,

      tenantId: tenant._id,

      ownerId:
        tenant.ownerId,

      propertyId:
        tenant.propertyId,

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

      status:
        tenant.status || 'Active',

      utilities:
        tenant.utilities ?? {},
    };

    return {
      tenant: {
        _id: tenant._id,

        user: tenant.user,

        firstName:
          tenant.firstName,

        lastName:
          tenant.lastName,

        email:
          tenant.email,

        phone:
          tenant.phone,

        governmentId:
          tenant.governmentId,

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

        ownerId:
          tenant.ownerId,

        propertyId:
          tenant.propertyId,

        status:
          tenant.status,

        utilities:
          tenant.utilities ?? {},
      },

      property,

      lease,
    };
  }

  // ============================================================
  // UPDATE TENANT PROFILE
  // ============================================================

  async updateProfile(
    userId: string,
    dto: UpdateProfileDto,
  ) {
    const tenant =
      await this.resolveTenant(userId);

    if (!tenant) {
      throw new NotFoundException(
        'Tenant profile not found',
      );
    }

    Object.assign(
      tenant,
      dto,
    );

    await tenant.save();

    return this.getProfile(
      userId,
    );
  }
}