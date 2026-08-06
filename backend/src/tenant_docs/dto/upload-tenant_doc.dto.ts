import {
  IsEnum,
} from 'class-validator';

import {
  TenantDocType,
} from '../schemas/tenant_doc.schema';

export class UploadTenantDocDto {

  @IsEnum(TenantDocType)
  type: TenantDocType;

}