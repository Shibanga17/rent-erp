import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import {
  Model,
  Types,
} from 'mongoose';

import {
  Owner,
  OwnerDocument,
} from './schemas/owner.schema';

import {
  User,
  UserDocument,
} from '../users/schemas/user.schema';

// ADDED: Import Tenant and Bill schemas for the ledger
import { 
  Tenant, 
  TenantDocument 
} from '../tenant/schemas/tenant.schema';

import { 
  Bill, 
  BillDocument 
} from '../bill/schemas/bill.schema';

@Injectable()
export class OwnerService {
  constructor(
    @InjectModel(Owner.name)
    private readonly ownerModel: Model<OwnerDocument>,

    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,

    // ADDED: Inject Tenant and Bill models
    @InjectModel(Tenant.name)
    private readonly tenantModel: Model<TenantDocument>,

    @InjectModel(Bill.name)
    private readonly billModel: Model<BillDocument>,
  ) {}

  // ============================================================
  // CREATE OWNER
  // ============================================================

  async create(userId: Types.ObjectId) {
    return this.ownerModel.create({
      user: userId,
    });
  }

  // ============================================================
  // GET OWNER PROFILE
  // ============================================================

  async getProfile(userId: string) {
    const user =
      await this.userModel
        .findById(userId)
        .lean();

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    let owner =
      await this.ownerModel
        .findOne({
          user: user._id,
        })
        .lean();

    // ==========================================================
    // AUTO-CREATE OWNER PROFILE
    // ==========================================================

    if (!owner) {
      const createdOwner =
        await this.create(
          user._id as Types.ObjectId,
        );

      owner =
        createdOwner.toObject();
    }

    // ==========================================================
    // RETURN PROFILE
    // ==========================================================

    return {
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        profilePicture:
          user.profilePicture,

        emailVerified:
          user.emailVerified,

        phoneVerified:
          user.phoneVerified,

        identityVerified:
          (user as any).identityVerified,
      },

      owner: {
        _id: owner._id,

        dob: owner.dob
          ? new Date(owner.dob)
              .toISOString()
          : undefined,

        gender:
          owner.gender,

        nationality:
          owner.nationality,

        occupation:
          owner.occupation,

        occupationDetail:
          owner.occupationDetail,

        companyName:
          owner.companyName,

        companyAddress:
          owner.companyAddress,

        emergencyContactName:
          owner.emergencyContactName,

        emergencyRelationship:
          owner.emergencyRelationship,

        emergencyContactPhone:
          owner.emergencyContactPhone,

        address:
          owner.address,

        city:
          owner.city,

        state:
          owner.state,

        pincode:
          owner.pincode,

        profileCompleted:
          owner.profileCompleted,
      },
    };
  }

  // ============================================================
  // UPDATE OWNER PROFILE
  // ============================================================

  async updateProfile(
    userId: string,
    body: any,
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

    // ==========================================================
    // UPDATE USER INFORMATION
    // ==========================================================

    if (body.name !== undefined) {
      user.name =
        body.name;
    }

    if (body.email !== undefined) {
      user.email =
        body.email;
    }

    if (body.phone !== undefined) {
      user.phone =
        body.phone;
    }

    if (
      body.profilePicture !==
      undefined
    ) {
      user.profilePicture =
        body.profilePicture;
    }

    await user.save();

    // ==========================================================
    // FIND / CREATE OWNER
    // ==========================================================

    let owner =
      await this.ownerModel.findOne({
        user: user._id,
      });

    if (!owner) {
      owner =
        await this.create(
          user._id as Types.ObjectId,
        );
    }

    // ==========================================================
    // PERSONAL INFORMATION
    // ==========================================================

    if (body.dob !== undefined) {
      owner.dob =
        body.dob
          ? new Date(body.dob)
          : null;
    }

    if (body.gender !== undefined) {
      owner.gender =
        body.gender;
    }

    if (
      body.nationality !==
      undefined
    ) {
      owner.nationality =
        body.nationality;
    }

    // ==========================================================
    // PROFESSIONAL INFORMATION
    // ==========================================================

    if (
      body.occupation !==
      undefined
    ) {
      owner.occupation =
        body.occupation;
    }

    if (
      body.occupationDetail !==
      undefined
    ) {
      owner.occupationDetail =
        body.occupationDetail;
    }

    if (
      body.companyName !==
      undefined
    ) {
      owner.companyName =
        body.companyName;
    }

    if (
      body.companyAddress !==
      undefined
    ) {
      owner.companyAddress =
        body.companyAddress;
    }

    // ==========================================================
    // EMERGENCY CONTACT
    // ==========================================================

    if (
      body.emergencyContactName !==
      undefined
    ) {
      owner.emergencyContactName =
        body.emergencyContactName;
    }

    if (
      body.emergencyRelationship !==
      undefined
    ) {
      owner.emergencyRelationship =
        body.emergencyRelationship;
    }

    if (
      body.emergencyContactPhone !==
      undefined
    ) {
      owner.emergencyContactPhone =
        body.emergencyContactPhone;
    }

    // ==========================================================
    // ADDRESS
    // ==========================================================

    if (
      body.address !==
      undefined
    ) {
      owner.address =
        body.address;
    }

    if (
      body.city !==
      undefined
    ) {
      owner.city =
        body.city;
    }

    if (
      body.state !==
      undefined
    ) {
      owner.state =
        body.state;
    }

    if (
      body.pincode !==
      undefined
    ) {
      owner.pincode =
        body.pincode;
    }

    // ==========================================================
    // PROFILE COMPLETION
    // ==========================================================

    owner.profileCompleted =
      Boolean(
        owner.dob &&
        owner.gender &&
        owner.nationality &&
        owner.occupation &&
        owner.address &&
        owner.city &&
        owner.state &&
        owner.pincode,
      );

    // ==========================================================
    // SAVE OWNER
    // ==========================================================

    await owner.save();

    // ==========================================================
    // RETURN FRESH PROFILE
    // ==========================================================

    return this.getProfile(
      userId,
    );
  }

  // ============================================================
  // PROPERTY OWNER DISPLAY
  // ============================================================

  async findById(
    ownerId: string,
  ) {
    return this.ownerModel
      .findById(ownerId)
      .populate(
        'user',
        `
        name
        phone
        email
        profilePicture
        emailVerified
        phoneVerified
        createdAt
        `,
      )
      .exec();
  }

  // ============================================================
  // MONTHLY FINANCIAL LEDGER
  // ============================================================

  async getMonthlyLedger(userId: string) {
    const owner = await this.ownerModel.findOne({ user: userId });
    
    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear();

    const possibleIds: any[] = [userId];
    
    if (Types.ObjectId.isValid(userId)) {
      possibleIds.push(new Types.ObjectId(userId));
    }
    
    if (owner) {
      possibleIds.push(owner._id);
      possibleIds.push(owner._id.toString());
    }

    const searchConditions = [
      { ownerId: { $in: possibleIds } },
      { owner: { $in: possibleIds } },
      { createdBy: { $in: possibleIds } }
    ];

    const allTenants = await this.tenantModel.find({ 
      $or: searchConditions 
    }).populate('propertyId');

    const tenants = allTenants.filter(t => {
      const s = (t.status || (t as any).tenantStatus || '').toUpperCase();
      return s !== 'TERMINATED' && s !== 'PAST';
    });
    
    const ledger: any[] = [];

    for (const tenant of tenants) {
      const bills = await this.billModel.find({ 
        tenantId: tenant._id,
        billingMonth: currentMonth,
        billingYear: currentYear
      });

      let expected = 0;
      let collected = 0;
      let rentAmount = 0;
      let utilityAmount = 0;
      const utilitiesList: { name: string, amount: number }[] = []; // NEW: Array to hold utility breakdown

      bills.forEach(bill => {
        expected += bill.amount;
        
        if (bill.status === 'PAID') {
          collected += bill.amount;
        }

        if (bill.type === 'RENT') {
          rentAmount += bill.amount;
        } else {
          utilityAmount += bill.amount;
          
          // Format the bill type nicely (e.g., 'WATER' -> 'Water', 'MAINTENANCE_FEE' -> 'Maintenance Fee')
          let formattedName = bill.type ? bill.type.replace(/_/g, ' ').toLowerCase() : 'Utility';
          formattedName = formattedName.replace(/\b\w/g, c => c.toUpperCase());
          
          // If your bill model has a title/description, use that instead of the generic type
          const finalName = (bill as any).title || (bill as any).description || formattedName;
          
          utilitiesList.push({ name: finalName, amount: bill.amount });
        }
      });

      const fullName = (tenant as any).name || `${tenant.firstName || ''} ${tenant.lastName || ''}`.trim() || 'Unknown Tenant';

      ledger.push({
        id: tenant._id.toString(),
        propertyName: (tenant.propertyId as any)?.name || 'Unknown Property',
        unit: tenant.roomNumber || (tenant as any).unit || 'N/A',
        tenantName: fullName,
        expectedAmount: expected,
        rentAmount: rentAmount,
        utilityAmount: utilityAmount,
        utilities: utilitiesList, // NEW: Pass the array to the frontend
        collectedAmount: collected,
        pendingAmount: expected - collected,
        status: (expected > 0 && expected === collected) ? 'PAID' : 'PENDING'
      });
    }

    return ledger;
  }
}