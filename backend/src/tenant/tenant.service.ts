import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  ForbiddenException,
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

import {
  LinkRequest,
  LinkRequestDocument,
  LinkRequestStatus,
} from './schemas/link-request.schema';

import {
  Lease,
  LeaseDocument,
  LeaseStatus,
} from '../lease/schemas/lease.schema';

import { UpdateProfileDto } from './dto/update-profile.dto';
import { CreateLinkRequestDto } from './dto/create-link-request.dto';

@Injectable()
export class TenantService {
  constructor(
    @InjectModel(Tenant.name)
    private readonly tenantModel: Model<TenantDocument>,

    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,

    @InjectModel(Property.name)
    private readonly propertyModel: Model<PropertyDocument>,

    @InjectModel(LinkRequest.name)
    private readonly linkRequestModel: Model<LinkRequestDocument>,

    @InjectModel(Lease.name)
    private readonly leaseModel: Model<LeaseDocument>,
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
  // RESOLVE TENANT
  // ============================================================

  private async resolveTenant(
    userId: string,
  ): Promise<TenantDocument | null> {
    if (!isValidObjectId(userId)) {
      return null;
    }

    return this.tenantModel.findOne({
      user: new Types.ObjectId(userId),
    });
  }

  // ============================================================
  // CHECK VALUE
  // ============================================================

  private hasValue(value: unknown): boolean {
    if (
      value === null ||
      value === undefined
    ) {
      return false;
    }

    if (typeof value === 'string') {
      return value.trim().length > 0;
    }

    return true;
  }

  // ============================================================
  // TENANT ID PROFILE REQUIREMENTS
  // ============================================================

  private getMissingTenantIdFields(
    user: UserDocument,
    tenant: TenantDocument,
  ): string[] {
    const missing: string[] = [];

    if (!this.hasValue(user.name)) {
      missing.push('Name');
    }

    if (!this.hasValue(user.email)) {
      missing.push('Email');
    }

    if (!this.hasValue(user.phone)) {
      missing.push('Phone number');
    }

    if (!tenant.dob) {
      missing.push('Date of birth');
    }

    if (!tenant.gender) {
      missing.push('Gender');
    }

    if (!tenant.occupationType) {
      missing.push('Occupation');
    }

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

  async generateTenantId(userId: string) {
    const user =
      await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    let tenant =
      await this.resolveTenant(userId);

    if (!tenant) {
      tenant =
        await this.tenantModel.create({
          user: user._id,
        });
    }

    if (tenant.tenantId) {
      return {
        success: true,
        tenantId: tenant.tenantId,
        existing: true,
      };
    }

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

    const tenantId = randomUUID();

    tenant.tenantId = tenantId;

    try {
      await tenant.save();
    } catch (error: any) {
      if (error?.code === 11000) {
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

  private async isTenantLinked(
    tenant: TenantDocument | null,
  ): Promise<boolean> {
    if (!tenant) {
      return false;
    }

    const activeLease =
      await this.leaseModel.findOne({
        tenant: tenant._id,
        status: LeaseStatus.ACTIVE,
      });

    return !!activeLease;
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
    // NO TENANT PROFILE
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
    // DETERMINE CURRENT LINKED STATE
    // ----------------------------------------------------------

    const linked =
      await this.isTenantLinked(tenant);

    // ----------------------------------------------------------
    // TERMINATED / UNLINKED TENANT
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

        tenant: {
          _id: tenant._id,
          user: tenant.user,
          tenantId: tenant.tenantId,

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

          status:
            tenant.status,

          dob:
            tenant.dob,

          gender:
            tenant.gender,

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

          address:
            tenant.address,

          city:
            tenant.city,

          state:
            tenant.state,

          pincode:
            tenant.pincode,
        },

        lease: null,
        property: null,

        recommendedProperties,
      };
    }

    // ----------------------------------------------------------
    // CURRENT ACTIVE LEASE
    // ----------------------------------------------------------

    const lease =
      await this.leaseModel
        .findOne({
          tenant: tenant._id,
          status: LeaseStatus.ACTIVE,
        })
        .populate('property')
        .exec();

    // ----------------------------------------------------------
    // SAFETY CHECK
    // ----------------------------------------------------------

    if (!lease) {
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

        tenant: {
          _id: tenant._id,
          user: tenant.user,
          tenantId: tenant.tenantId,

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

          status:
            tenant.status,
        },

        lease: null,
        property: null,

        recommendedProperties,
      };
    }

    const property =
      lease.property ?? null;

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

    if (!tenant) {
      return {
        linked: false,

        user,

        tenant: {
          occupationType:
            undefined,

          occupationDetail:
            '',

          companyCollegeName:
            '',

          companyCollegeAddress:
            '',

          emergencyContactName:
            '',

          emergencyRelationship:
            '',

          emergencyContactPhone:
            '',

          address: '',
          city: '',
          state: '',
          pincode: '',

          nationality:
            'Indian',

          aadhaar: '',

          dob: undefined,
          gender: undefined,
          bloodGroup: undefined,
        },
      };
    }

    return {
      linked:
        await this.isTenantLinked(tenant),

      user,
      tenant,
    };
  }

  // ============================================================
  // CREATE LINK REQUEST
  // ============================================================

  async createLinkRequest(
    ownerUserId: string,
    dto: CreateLinkRequestDto,
  ) {
    const tenant =
      await this.tenantModel
        .findOne({
          user: new Types.ObjectId(
            dto.tenantUserId,
          ),
        })
        .populate('user')
        .exec();

    if (!tenant) {
      throw new NotFoundException(
        'Tenant profile not found.',
      );
    }

    // ----------------------------------------------------------
    // TENANT MUST HAVE GENERATED TENANT ID
    // ----------------------------------------------------------

    if (!tenant.tenantId) {
      throw new BadRequestException(
        'This tenant has not generated a Tenant ID yet.',
      );
    }

    // ----------------------------------------------------------
    // TENANT CANNOT ALREADY BE LINKED
    // ----------------------------------------------------------

    if (
      await this.isTenantLinked(tenant)
    ) {
      throw new ConflictException(
        'This tenant is already linked to an active tenancy.',
      );
    }

    // ----------------------------------------------------------
    // VALIDATE PROPERTY
    // ----------------------------------------------------------

    if (
      !isValidObjectId(
        dto.propertyId,
      )
    ) {
      throw new BadRequestException(
        'Invalid property ID.',
      );
    }

    const property =
      await this.propertyModel.findById(
        dto.propertyId,
      );

    if (!property) {
      throw new NotFoundException(
        'Property not found.',
      );
    }

    // ----------------------------------------------------------
    // MAKE SURE PROPERTY BELONGS TO OWNER
    // ----------------------------------------------------------

    const propertyOwnerId =
      (property as any).ownerId ??
      (property as any).owner;

    if (
      propertyOwnerId &&
      propertyOwnerId.toString() !==
        ownerUserId
    ) {
      throw new ForbiddenException(
        'You do not have permission to assign this property.',
      );
    }

    // ----------------------------------------------------------
    // CHECK EXISTING PENDING REQUEST
    // ----------------------------------------------------------

    const existingRequest =
      await this.linkRequestModel.findOne({
        tenant: tenant._id,
        status:
          LinkRequestStatus.PENDING,
      });

    if (existingRequest) {
      throw new ConflictException(
        'This tenant already has a pending tenancy request.',
      );
    }

    // ----------------------------------------------------------
    // CREATE REQUEST
    // ----------------------------------------------------------

    const request =
      await this.linkRequestModel.create({
        tenant: tenant._id,

        owner:
          new Types.ObjectId(
            ownerUserId,
          ),

        property:
          new Types.ObjectId(
            dto.propertyId,
          ),

        roomNumber:
          dto.roomNumber,

        rent:
          dto.rent,

        securityDeposit:
          dto.securityDeposit,

        leaseStartDate:
          dto.leaseStartDate,

        leaseEndDate:
          dto.leaseEndDate,

        bills:
          dto.bills ?? {},

        status:
          LinkRequestStatus.PENDING,
      });

    await request.populate([
      {
        path: 'owner',
        select:
          'name email phone',
      },

      {
        path: 'property',
      },

      {
        path: 'tenant',
      },
    ]);

    return {
      success: true,

      message:
        'Tenancy request sent to the tenant.',

      request,
    };
  }

  // ============================================================
  // GET TENANT LINK REQUESTS
  // ============================================================

  async getLinkRequestsForTenant(
    userId: string,
  ) {
    const tenant =
      await this.resolveTenant(userId);

    if (!tenant) {
      return [];
    }

    const requests =
      await this.linkRequestModel
        .find({
          tenant: tenant._id,
        })
        .populate({
          path: 'owner',
          select:
            'name email phone',
        })
        .populate('property')
        .sort({
          createdAt: -1,
        })
        .exec();

    return requests.map(
      (request: any) => ({
        id: request._id,

        owner:
          request.owner,

        property:
          request.property,

        unit: {
          roomNumber:
            request.roomNumber,
        },

        rent:
          request.rent,

        securityDeposit:
          request.securityDeposit,

        leaseStartDate:
          request.leaseStartDate,

        leaseEndDate:
          request.leaseEndDate,

        bills:
          request.bills ?? {},

        status:
          request.status,

        createdAt:
          request.createdAt,
      }),
    );
  }

  // ============================================================
  // ACCEPT LINK REQUEST
  // ============================================================

  async acceptLinkRequest(
    userId: string,
    requestId: string,
  ) {
    if (
      !isValidObjectId(requestId)
    ) {
      throw new BadRequestException(
        'Invalid link request ID.',
      );
    }

    const tenant =
      await this.resolveTenant(userId);

    if (!tenant) {
      throw new NotFoundException(
        'Tenant profile not found.',
      );
    }

    const request =
      await this.linkRequestModel
        .findById(requestId)
        .populate('property')
        .exec();

    if (!request) {
      throw new NotFoundException(
        'Tenancy request not found.',
      );
    }

    // ----------------------------------------------------------
    // SECURITY
    // ----------------------------------------------------------

    if (
      request.tenant.toString() !==
      tenant._id.toString()
    ) {
      throw new ForbiddenException(
        'You cannot respond to this tenancy request.',
      );
    }

    // ----------------------------------------------------------
    // MUST STILL BE PENDING
    // ----------------------------------------------------------

    if (
      request.status !==
      LinkRequestStatus.PENDING
    ) {
      throw new ConflictException(
        `This request is already ${request.status.toLowerCase()}.`,
      );
    }

    // ----------------------------------------------------------
    // TENANT CANNOT ALREADY HAVE ACTIVE LEASE
    // ----------------------------------------------------------

    const existingActiveLease =
      await this.leaseModel.findOne({
        tenant: tenant._id,
        status:
          LeaseStatus.ACTIVE,
      });

    if (existingActiveLease) {
      throw new ConflictException(
        'You already have an active tenancy.',
      );
    }

    // ----------------------------------------------------------
    // CREATE NEW LEASE
    // ----------------------------------------------------------
    //
    // IMPORTANT:
    //
    // We create a NEW Lease document every time.
    //
    // Previous TERMINATED / ENDED leases remain in the
    // database as historical records.
    //
    // This requires the `tenant` field in LeaseSchema to
    // NOT have `unique: true`.
    // ----------------------------------------------------------

    let lease: LeaseDocument;

    try {
      lease =
        await this.leaseModel.create({
          tenant:
            tenant._id,

          owner:
            request.owner,

          property:
            request.property,

          roomNumber:
            request.roomNumber,

          rent:
            request.rent,

          securityDeposit:
            request.securityDeposit,

          leaseStartDate:
            request.leaseStartDate,

          leaseEndDate:
            request.leaseEndDate,

          bills:
            request.bills ?? {},

          status:
            LeaseStatus.ACTIVE,

          linkRequestId:
            request._id,
        });
    } catch (error: any) {
      // --------------------------------------------------------
      // HANDLE OLD UNIQUE INDEX
      // --------------------------------------------------------
      //
      // If MongoDB still has the old tenant_1 unique index,
      // this will produce a duplicate-key error.
      // --------------------------------------------------------

      if (error?.code === 11000) {
        throw new ConflictException(
          'A previous lease record is still protected by a unique database index. Remove the old unique tenant index from the leases collection.',
        );
      }

      throw error;
    }

    // ----------------------------------------------------------
    // UPDATE CURRENT TENANT RELATIONSHIP
    // ----------------------------------------------------------

    tenant.ownerId =
      request.owner;

    tenant.propertyId =
      request.property;

    tenant.roomNumber =
      request.roomNumber;

    tenant.monthlyRent =
      request.rent;

    if (
      request.securityDeposit !==
      undefined
    ) {
      tenant.securityDepositPaid =
        request.securityDeposit;
    }

    if (
      request.leaseStartDate
    ) {
      tenant.moveInDate =
        request.leaseStartDate;
    }

    if (
      request.leaseEndDate
    ) {
      tenant.leaseEndDate =
        request.leaseEndDate;
    }

    tenant.utilities =
      request.bills ?? {};

    tenant.status =
      'Active';

    await tenant.save();

    // ----------------------------------------------------------
    // MARK REQUEST ACCEPTED
    // ----------------------------------------------------------

    request.status =
      LinkRequestStatus.ACCEPTED;

    request.respondedAt =
      new Date();

    await request.save();

    return {
      success: true,

      message:
        'Tenancy accepted and lease activated.',

      leaseId:
        lease._id,
    };
  }

  // ============================================================
  // REJECT LINK REQUEST
  // ============================================================

  async rejectLinkRequest(
    userId: string,
    requestId: string,
  ) {
    if (
      !isValidObjectId(requestId)
    ) {
      throw new BadRequestException(
        'Invalid link request ID.',
      );
    }

    const tenant =
      await this.resolveTenant(userId);

    if (!tenant) {
      throw new NotFoundException(
        'Tenant profile not found.',
      );
    }

    const request =
      await this.linkRequestModel.findById(
        requestId,
      );

    if (!request) {
      throw new NotFoundException(
        'Tenancy request not found.',
      );
    }

    if (
      request.tenant.toString() !==
      tenant._id.toString()
    ) {
      throw new ForbiddenException(
        'You cannot respond to this tenancy request.',
      );
    }

    if (
      request.status !==
      LinkRequestStatus.PENDING
    ) {
      throw new ConflictException(
        `This request is already ${request.status.toLowerCase()}.`,
      );
    }

    request.status =
      LinkRequestStatus.REJECTED;

    request.respondedAt =
      new Date();

    await request.save();

    return {
      success: true,

      message:
        'Tenancy request rejected.',
    };
  }

  // ============================================================
  // GET ACTIVE LEASE
  // ============================================================

  async getLease(userId: string) {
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
      await this.resolveTenant(userId);

    if (!tenant) {
      return null;
    }

    // ----------------------------------------------------------
    // ONLY ACTIVE TENANTS HAVE A CURRENT LEASE
    // ----------------------------------------------------------

    if (
      tenant.status !== 'Active'
    ) {
      return null;
    }

    const lease =
      await this.leaseModel
        .findOne({
          tenant: tenant._id,
          status:
            LeaseStatus.ACTIVE,
        })
        .populate('property')
        .exec();

    if (!lease) {
      return null;
    }

    const property: any =
      lease.property;

    return {
      tenant: {
        _id:
          tenant._id,

        user:
          tenant.user,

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

      property: {
        title:
          property?.title,

        address:
          property?.address ??
          property?.city,
      },

      unit: {
        roomNumber:
          lease.roomNumber,
      },

      bills:
        lease.bills ?? {},

      lease: {
        _id:
          lease._id,

        status:
          lease.status,

        pdfUrl:
          lease.pdfUrl ??
          `/owner-tenant/${tenant._id}/lease`,
      },
    };
  }

  // ============================================================
  // UPDATE TENANT PROFILE
  // ============================================================

  async updateProfile(
    userId: string,
    dto: UpdateProfileDto,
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
      await this.resolveTenant(userId);

    if (!tenant) {
      throw new NotFoundException(
        'Tenant profile not found',
      );
    }

    // USER FIELDS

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

    // TENANT FIELDS

    if (
      dto.aadhaar !==
      undefined
    ) {
      tenant.aadhaar =
        dto.aadhaar;
    }

    if (
      dto.dob !==
      undefined
    ) {
      tenant.dob =
        new Date(dto.dob);
    }

    if (
      dto.gender !==
      undefined
    ) {
      tenant.gender =
        dto.gender;
    }

    if (
      dto.bloodGroup !==
      undefined
    ) {
      tenant.bloodGroup =
        dto.bloodGroup;
    }

    if (
      dto.nationality !==
      undefined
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
      dto.address !==
      undefined
    ) {
      tenant.address =
        dto.address;
    }

    if (
      dto.city !==
      undefined
    ) {
      tenant.city =
        dto.city;
    }

    if (
      dto.state !==
      undefined
    ) {
      tenant.state =
        dto.state;
    }

    if (
      dto.pincode !==
      undefined
    ) {
      tenant.pincode =
        dto.pincode;
    }

    await user.save();
    await tenant.save();

    return this.getProfile(
      userId,
    );
  }

  // ============================================================
  // SEARCH TENANT BY UUID
  // ============================================================

  async searchByTenantId(
    tenantId: string,
  ) {
    const tenant =
      await this.tenantModel
        .findOne({
          tenantId,
        })
        .populate(
          'user',
          'name email phone',
        )
        .exec();

    if (
      !tenant ||
      !tenant.user
    ) {
      throw new NotFoundException(
        'No user found with that ID.',
      );
    }

    const user: any =
      tenant.user;

    return {
      _id:
        user._id,

      name:
        user.name,

      email:
        user.email,

      phone:
        user.phone,

      gender:
        tenant.gender ||
        'Not specified',

      occupation:
        tenant.occupationType ||
        'Not specified',

      organization:
        tenant.companyCollegeName ||
        'Not specified',

      location:
        tenant.city &&
        tenant.state
          ? `${tenant.city}, ${tenant.state}`
          : 'Not specified',

      emergencyContact:
        tenant.emergencyContactName ||
        'Not specified',
    };
  }
}