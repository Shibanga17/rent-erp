import {
  Prop,
  Schema,
  SchemaFactory,
} from '@nestjs/mongoose';

import mongoose, {
  HydratedDocument,
} from 'mongoose';

export type BillDocument =
  HydratedDocument<Bill>;

// =====================================================
// BILL TYPE
// =====================================================

export enum BillType {
  RENT = 'RENT',
  ELECTRICITY = 'ELECTRICITY',
  WATER = 'WATER',
  PARKING = 'PARKING',
  OTHER = 'OTHER',
}

// =====================================================
// BILL STATUS
// =====================================================

export enum BillStatus {
  PENDING = 'PENDING',

  // Tenant has submitted payment proof
  PENDING_APPROVAL = 'PENDING_APPROVAL',

  // Partially paid
  PARTIAL = 'PARTIAL',

  // Fully paid
  PAID = 'PAID',
}

@Schema({
  timestamps: true,
})
export class Bill {
  // =====================================================
  // RELATIONSHIPS
  // =====================================================

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tenant',
    required: true,
  })
  tenantId: mongoose.Types.ObjectId;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Owner',
    required: true,
  })
  ownerId: mongoose.Types.ObjectId;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: true,
  })
  propertyId: mongoose.Types.ObjectId;

  // =====================================================
  // BASIC BILL INFORMATION
  // =====================================================

  @Prop({
    enum: BillType,
    required: true,
  })
  type: BillType;

  @Prop({
    required: true,
  })
  description: string;

  @Prop({
    required: true,
  })
  amount: number;

  @Prop({
    enum: BillStatus,
    default: BillStatus.PENDING,
  })
  status: BillStatus;

  @Prop({
    required: true,
  })
  dueDate: Date;

  // =====================================================
  // BILLING PERIOD
  // =====================================================

  @Prop({
    required: true,
  })
  billingMonth: number;

  @Prop({
    required: true,
  })
  billingYear: number;

  // =====================================================
  // PAYMENT INFORMATION
  // =====================================================

  @Prop({
    default: 0,
  })
  paidAmount: number;

  @Prop({
    default: 0,
  })
  lateFee: number;

  @Prop()
  paidDate?: Date;

  @Prop()
  receiptUrl?: string;

  @Prop()
  utrNumber?: string;

  // =====================================================
  // ELECTRICITY INFORMATION
  //
  // These fields remain empty for non-electricity bills.
  // =====================================================

  @Prop({
    default: null,
  })
  unitsConsumed?: number;

  @Prop({
    default: null,
  })
  ratePerUnit?: number;

  @Prop({
    default: null,
  })
  previousReading?: number;

  @Prop({
    default: null,
  })
  currentReading?: number;
}

export const BillSchema =
  SchemaFactory.createForClass(Bill);

// =====================================================
// BALANCE VIRTUAL
// =====================================================

BillSchema.virtual('balance').get(
  function () {
    return (
      this.amount +
      (this.lateFee || 0) -
      (this.paidAmount || 0)
    );
  },
);

// Allow virtuals to appear in JSON responses
BillSchema.set(
  'toJSON',
  {
    virtuals: true,
  },
);

BillSchema.set(
  'toObject',
  {
    virtuals: true,
  },
);