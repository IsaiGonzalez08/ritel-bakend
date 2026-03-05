import { ReturnReason, RefundMethod } from '../../../generated/prisma/client';

export class ReturnItemDto {
  orderItemId: string;
  reason: ReturnReason;
  refundAmount: number;
}

export class CreateReturnDto {
  orderId: string;
  refundMethod: RefundMethod;
  items: ReturnItemDto[];
}
