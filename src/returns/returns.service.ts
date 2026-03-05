import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReturnDto } from './dto/create-return.dto';
import { ReturnStatus, RefundStatus, RefundMethod } from '../../generated/prisma/client';

@Injectable()
export class ReturnsService {
  constructor(private prisma: PrismaService) {}

  async createReturnRequest(createReturnDto: CreateReturnDto) {
    const { orderId, refundMethod, items } = createReturnDto;

    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: true,
        user: true,
        returnRequest: true,
      },
    });

    if (!order) {
      throw new NotFoundException(`Order ${orderId} not found`);
    }

    if (order.returnRequest) {
      throw new BadRequestException(
        `Order ${orderId} already has a return request`,
      );
    }

    const orderItemIds = order.items.map((item) => item.id);
    const invalidItems = items.filter(
      (item) => !orderItemIds.includes(item.orderItemId),
    );

    if (invalidItems.length > 0) {
      throw new BadRequestException(
        `Invalid order items: ${invalidItems.map((i) => i.orderItemId).join(', ')}`,
      );
    }

    const refundTotal = items.reduce((sum, item) => sum + item.refundAmount, 0);

    if (refundTotal > order.totalAmount) {
      throw new BadRequestException(
        `Refund total (${refundTotal}) cannot exceed order total (${order.totalAmount})`,
      );
    }

    const returnRequest = await this.prisma.returnRequest.create({
      data: {
        orderId,
        refundMethod,
        refundTotal,
        status: ReturnStatus.PENDING,
        items: {
          create: items.map((item) => ({
            orderItemId: item.orderItemId,
            reason: item.reason,
            refundAmount: item.refundAmount,
          })),
        },
      },
      include: {
        items: {
          include: {
            orderItem: true,
          },
        },
        order: {
          include: {
            user: true,
            items: true,
          },
        },
      },
    });

    return returnRequest;
  }

  async getReturnRequest(returnId: string) {
    const returnRequest = await this.prisma.returnRequest.findUnique({
      where: { id: returnId },
      include: {
        items: {
          include: {
            orderItem: true,
          },
        },
        order: {
          include: {
            user: true,
            items: true,
          },
        },
        transaction: true,
      },
    });

    if (!returnRequest) {
      throw new NotFoundException(`Return request ${returnId} not found`);
    }

    return returnRequest;
  }

  async approveReturn(returnId: string) {
    const returnRequest = await this.prisma.returnRequest.findUnique({
      where: { id: returnId },
      include: {
        order: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!returnRequest) {
      throw new NotFoundException(`Return request ${returnId} not found`);
    }

    if (returnRequest.status !== ReturnStatus.PENDING) {
      throw new BadRequestException(
        `Return request ${returnId} is not in PENDING status`,
      );
    }

    const transactionType =
      returnRequest.refundMethod === RefundMethod.ORIGINAL_PAYMENT
        ? 'CARD_REFUND'
        : 'POINTS_CREDIT';

    const updatedReturn = await this.prisma.returnRequest.update({
      where: { id: returnId },
      data: {
        status: ReturnStatus.APPROVED,
        transaction: {
          create: {
            type: transactionType,
            amount: returnRequest.refundTotal,
            status: RefundStatus.PENDING,
            reference: `REF-${Date.now()}`,
          },
        },
      },
      include: {
        items: {
          include: {
            orderItem: true,
          },
        },
        order: {
          include: {
            user: true,
          },
        },
        transaction: true,
      },
    });

    return updatedReturn;
  }

  async completeRefund(returnId: string) {
    const returnRequest = await this.prisma.returnRequest.findUnique({
      where: { id: returnId },
      include: {
        transaction: true,
        order: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!returnRequest) {
      throw new NotFoundException(`Return request ${returnId} not found`);
    }

    if (returnRequest.status !== ReturnStatus.APPROVED) {
      throw new BadRequestException(
        `Return request ${returnId} must be APPROVED before completing refund`,
      );
    }

    if (!returnRequest.transaction) {
      throw new BadRequestException(
        `Return request ${returnId} has no transaction`,
      );
    }

    if (returnRequest.refundMethod === RefundMethod.STORE_CREDIT) {
      await this.prisma.user.update({
        where: { id: returnRequest.order.userId },
        data: {
          pointsBalance: {
            increment: returnRequest.refundTotal,
          },
        },
      });
    }

    const updatedReturn = await this.prisma.returnRequest.update({
      where: { id: returnId },
      data: {
        status: ReturnStatus.COMPLETED,
        transaction: {
          update: {
            status: RefundStatus.COMPLETED,
          },
        },
      },
      include: {
        items: {
          include: {
            orderItem: true,
          },
        },
        order: {
          include: {
            user: true,
          },
        },
        transaction: true,
      },
    });

    return updatedReturn;
  }

  async getAllReturns() {
    return this.prisma.returnRequest.findMany({
      include: {
        items: {
          include: {
            orderItem: true,
          },
        },
        order: {
          include: {
            user: true,
          },
        },
        transaction: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
