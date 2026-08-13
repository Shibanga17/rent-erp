import {
  Prop,
  Schema,
  SchemaFactory,
} from '@nestjs/mongoose';

import {
  HydratedDocument,
  Types,
} from 'mongoose';

export type MaintenanceDocument =
  HydratedDocument<Maintenance>;

export enum MaintenanceStatus {
  PENDING = 'Pending',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled',
}

export enum MaintenancePriority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  URGENT = 'Urgent',
}

@Schema({ timestamps: true })
export class Maintenance {
  @Prop({
    type: Types.ObjectId,
    ref: 'Tenant',
    required: true,
  })
  tenantId: Types.ObjectId;

  @Prop({
    type: Types.ObjectId,
    ref: 'Property',
    required: true,
  })
  propertyId: Types.ObjectId;

  @Prop({
    required: true,
    trim: true,
  })
  issue: string;

  @Prop({
    required: true,
    trim: true,
  })
  description: string;

  @Prop({
    type: String,
    enum: Object.values(
      MaintenancePriority,
    ),
    default:
      MaintenancePriority.MEDIUM,
  })
  priority: MaintenancePriority;

  @Prop({
    type: String,
    enum: Object.values(
      MaintenanceStatus,
    ),
    default:
      MaintenanceStatus.PENDING,
  })
  status: MaintenanceStatus;

  @Prop({
    type: [String],
    default: [],
  })
  

  @Prop()
  ownerNote?: string;

  @Prop()
  completedAt?: Date;
}

export const MaintenanceSchema =
  SchemaFactory.createForClass(
    Maintenance,
  );