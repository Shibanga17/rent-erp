import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';

export type BillDocument = HydratedDocument<Bill>;

export enum BillType {
  RENT = 'RENT',
  ELECTRICITY = 'ELECTRICITY',
  WATER = 'WATER',
  PARKING = 'PARKING',
  OTHER = 'OTHER',
}

export enum BillStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
}

@Schema({
  timestamps: true,
})
export class Bill {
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

@Prop({
  required: true,
})
billingMonth: number;

@Prop({
  required: true,
})
billingYear: number;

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
}

export const BillSchema =
  SchemaFactory.createForClass(Bill);
  BillSchema.virtual('balance').get(function () {
  return (
    this.amount +
    this.lateFee -
    this.paidAmount
  );
});