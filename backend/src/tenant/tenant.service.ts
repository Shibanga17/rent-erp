import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import {
  Model,
  Types,
  isValidObjectId,
} from 'mongoose';

import { randomUUID } from 'crypto';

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
  // CHECK VALUE
  // ============================================================

  private hasValue(
    value: unknown,
  ): boolean {
    if (
      value === null ||
      value === undefined
    ) {
      return false;
    }

    if (
      typeof value === 'string'
    ) {
      return value.trim().length > 0;
    }

    return true;
  }

  // ============================================================
  // CHECK PROFILE REQUIREMENTS FOR TENANT ID
  // ============================================================

  private getMissingTenantIdFields(
    user: UserDocument,
    tenant: TenantDocument,
  ): string[] {
    const missing: string[] = [];

    // ----------------------------------------------------------
    // USER INFORMATION
    // ----------------------------------------------------------

    if (!this.hasValue(user.name)) {
      missing.push('Name');
    }

    if (!this.hasValue(user.email)) {
      missing.push('Email');
    }

    if (!this.hasValue(user.phone)) {
      missing.push('Phone number');
    }

    // ----------------------------------------------------------
    // PERSONAL INFORMATION
    // ----------------------------------------------------------

    if (!tenant.dob) {
      missing.push('Date of birth');
    }

    if (!tenant.gender) {
      missing.push('Gender');
    }

    // ----------------------------------------------------------
    // OCCUPATION
    // ----------------------------------------------------------

    if (!tenant.occupationType) {
      missing.push('Occupation');
    }

    // ----------------------------------------------------------
    // ADDRESS
    // ----------------------------------------------------------

    if (!this.hasValue(tenant.address)) {
      missing.push('Address');
    }

    if (!this.hasValue(tenant.city)) {
      missing.push('City');
    }

    if (!this.hasValue(tenant.state)) {
      missing.push('State');
    }

    if (!this.hasValue(tenant.pincode)) {
      missing.push('PIN code');
    }

    // ----------------------------------------------------------
    // EMERGENCY CONTACT
    // ----------------------------------------------------------

    if (
      !this.hasValue(
        tenant.emergencyContactName,
      )
    ) {
      missing.push(
        'Emergency contact name',
      );
    }

    if (
      !this.hasValue(
        tenant.emergencyContactPhone,
      )
    ) {
      missing.push(
        'Emergency contact phone',
      );
    }

    return missing;
  }

  // ============================================================
  // GENERATE UNIQUE TENANT ID
  // ============================================================

  async generateTenantId(
    userId: string,
  ) {
    // ----------------------------------------------------------
    // Find user
    // ----------------------------------------------------------

    const user =
      await this.userModel.findById(
        userId,
      );

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    // ----------------------------------------------------------
    // Find tenant profile
    // ----------------------------------------------------------

    let tenant =
      await this.resolveTenant(
        userId,
      );

    // ----------------------------------------------------------
    // Create tenant profile if necessary
    // ----------------------------------------------------------

    if (!tenant) {
      tenant =
        await this.tenantModel.create({
          user: user._id,
        });
    }

    // ----------------------------------------------------------
    // Already has Tenant ID
    // ----------------------------------------------------------

    if (tenant.tenantId) {
      return {
        success: true,
        tenantId: tenant.tenantId,
        existing: true,
      };
    }

    // ----------------------------------------------------------
    // Check required profile fields
    // ----------------------------------------------------------

    const missingFields =
      this.getMissingTenantIdFields(
        user,
        tenant,
      );

    if (missingFields.length > 0) {
      throw new BadRequestException({
        message:
          'Please complete the required profile information before generating your Tenant ID.',
        missingFields,
      });
    }

    // ----------------------------------------------------------
    // Generate UUID
    // ----------------------------------------------------------

    const tenantId =
      randomUUID();

    // ----------------------------------------------------------
    // Save
    // ----------------------------------------------------------

    tenant.tenantId =
      tenantId;

    try {
      await tenant.save();
    } catch (error: any) {
      if (
        error?.code === 11000
      ) {
        throw new ConflictException(
          'Could not generate a unique Tenant ID. Please try again.',
        );
      }

      throw error;
    }

    return {
      success: true,
      tenantId,
      existing: false,
    };
  }

  // ============================================================
  // CHECK LINKED STATE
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

  async getDashboard(
    userId: string,
  ) {
    const user =
      await this.userModel.findById(
        userId,
      );

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    const tenant =
      await this.resolveTenant(
        userId,
      );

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

    const linked =
      this.isTenantLinked(
        tenant,
      );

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

    await tenant.populate(
      'propertyId',
    );

    const property: any =
      tenant.propertyId;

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

  async getProfile(
    userId: string,
  ) {
    const user =
      await this.userModel.findById(
        userId,
      );

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    const tenant =
      await this.resolveTenant(
        userId,
      );

    if (!tenant) {
      return {
        linked: false,

        user,

        tenant: {
          occupationType:
            undefined,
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

    const linked =
      this.isTenantLinked(
        tenant,
      );

    return {
      linked,

      user,

      tenant,
    };
  }

  // ============================================================
  // OLD LINK TENANT USING LINKING CODE
  // ============================================================

  async linkTenant(
    userId: string,
    linkingCode: string,
  ) {
    const user =
      await this.userModel.findById(
        userId,
      );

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

    const tenant =
      await this.tenantModel.findOne({
        linkingCode:
          normalizedCode,
      });

    if (!tenant) {
      throw new NotFoundException(
        'Invalid linking code',
      );
    }

    if (
      !tenant.ownerId ||
      !tenant.propertyId
    ) {
      throw new NotFoundException(
        'This linking code is not associated with an owner and property.',
      );
    }

    if (
      tenant.user &&
      tenant.user.toString() !==
        user._id.toString()
    ) {
      throw new NotFoundException(
        'This tenant profile is already linked to another account.',
      );
    }

    tenant.user =
      user._id;

    await tenant.save();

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

  async getLease(
    userId: string,
  ) {
    const user =
      await this.userModel.findById(
        userId,
      );

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    const tenant =
      await this.resolveTenant(
        userId,
      );

    if (!tenant) {
      return null;
    }

    if (
      !tenant.ownerId ||
      !tenant.propertyId
    ) {
      return null;
    }

    await tenant.populate(
      'propertyId',
    );

    const property: any =
      tenant.propertyId;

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

        tenantId:
          tenant.tenantId,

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
    // ----------------------------------------------------------
    // Find user
    // ----------------------------------------------------------

    const user =
      await this.userModel.findById(
        userId,
      );

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    // ----------------------------------------------------------
    // Find tenant
    // ----------------------------------------------------------

    const tenant =
      await this.resolveTenant(
        userId,
      );

    if (!tenant) {
      throw new NotFoundException(
        'Tenant profile not found',
      );
    }

    // ----------------------------------------------------------
    // USER FIELDS
    // ----------------------------------------------------------

    user.name =
      dto.name;

    user.email =
      dto.email;

    user.phone =
      dto.phone;

    if (
      dto.profilePicture !==
      undefined
    ) {
      user.profilePicture =
        dto.profilePicture;
    }

    // ----------------------------------------------------------
    // TENANT FIELDS
    // ----------------------------------------------------------

    if (
      dto.aadhaar !== undefined
    ) {
      tenant.aadhaar =
        dto.aadhaar;
    }

    if (
      dto.dob !== undefined
    ) {
      tenant.dob =
        new Date(dto.dob);
    }

    if (
      dto.gender !== undefined
    ) {
      tenant.gender =
        dto.gender;
    }

    if (
      dto.bloodGroup !== undefined
    ) {
      tenant.bloodGroup =
        dto.bloodGroup;
    }

    if (
      dto.nationality !== undefined
    ) {
      tenant.nationality =
        dto.nationality;
    }

    if (
      dto.occupationType !==
      undefined
    ) {
      tenant.occupationType =
        dto.occupationType;
    }

    if (
      dto.occupationDetail !==
      undefined
    ) {
      tenant.occupationDetail =
        dto.occupationDetail;
    }

    if (
      dto.companyCollegeName !==
      undefined
    ) {
      tenant.companyCollegeName =
        dto.companyCollegeName;
    }

    if (
      dto.companyCollegeAddress !==
      undefined
    ) {
      tenant.companyCollegeAddress =
        dto.companyCollegeAddress;
    }

    if (
      dto.emergencyContactName !==
      undefined
    ) {
      tenant.emergencyContactName =
        dto.emergencyContactName;
    }

    if (
      dto.emergencyRelationship !==
      undefined
    ) {
      tenant.emergencyRelationship =
        dto.emergencyRelationship;
    }

    if (
      dto.emergencyContactPhone !==
      undefined
    ) {
      tenant.emergencyContactPhone =
        dto.emergencyContactPhone;
    }

    if (
      dto.address !== undefined
    ) {
      tenant.address =
        dto.address;
    }

    if (
      dto.city !== undefined
    ) {
      tenant.city =
        dto.city;
    }

    if (
      dto.state !== undefined
    ) {
      tenant.state =
        dto.state;
    }

    if (
      dto.pincode !== undefined
    ) {
      tenant.pincode =
        dto.pincode;
    }

    // ----------------------------------------------------------
    // SAVE BOTH DOCUMENTS
    // ----------------------------------------------------------

    await user.save();
    await tenant.save();

    return this.getProfile(
      userId,
    );
  }
}