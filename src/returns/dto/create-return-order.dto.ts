import { ReturnReason } from '../../../generated/prisma/client';

export class ReturnItemDto {
  ticketItemId: string;
  reason: ReturnReason;
}

export class CreateReturnOrderDto {
  ticketId: string;
  items: ReturnItemDto[];
}
