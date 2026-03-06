import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReturnOrderDto } from './dto/create-return-order.dto';

@Injectable()
export class ReturnsService {
  constructor(private prisma: PrismaService) {}

  async createReturnOrder(createReturnOrderDto: CreateReturnOrderDto) {
    const { ticketId, items } = createReturnOrderDto;

    const ticket = await this.prisma.ticket.findUnique({
      where: { id: ticketId },
      include: {
        items: true,
        user: true,
      },
    });

    if (!ticket) {
      throw new NotFoundException(`Ticket ${ticketId} not found`);
    }

    const ticketItemIds = ticket.items.map((item) => item.id);
    const invalidItems = items.filter(
      (item) => !ticketItemIds.includes(item.ticketItemId),
    );

    if (invalidItems.length > 0) {
      throw new BadRequestException(
        `Invalid ticket items: ${invalidItems.map((i) => i.ticketItemId).join(', ')}`,
      );
    }

    const returnOrder = await this.prisma.returnOrder.create({
      data: {
        ticketId,
        items: {
          create: items.map((item) => ({
            ticketItemId: item.ticketItemId,
            reason: item.reason,
          })),
        },
      },
      include: {
        items: {
          include: {
            ticketItem: true,
          },
        },
        ticket: {
          include: {
            user: true,
          },
        },
      },
    });

    return {
      id: returnOrder.id,
      ticketKey: returnOrder.ticket.ticketKey,
      userEmail: returnOrder.ticket.user.email,
      createdAt: returnOrder.createdAt,
      items: returnOrder.items.map((item) => ({
        id: item.id,
        productName: item.ticketItem.productName,
        imageUrl: item.ticketItem.imageUrl,
        size: item.ticketItem.size,
        price: item.ticketItem.price,
        quantity: item.ticketItem.quantity,
        reason: item.reason,
      })),
    };
  }

  async getReturnOrder(returnOrderId: string) {
    const returnOrder = await this.prisma.returnOrder.findUnique({
      where: { id: returnOrderId },
      include: {
        items: {
          include: {
            ticketItem: true,
          },
        },
        ticket: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!returnOrder) {
      throw new NotFoundException(`Return order ${returnOrderId} not found`);
    }

    return {
      id: returnOrder.id,
      ticketKey: returnOrder.ticket.ticketKey,
      userEmail: returnOrder.ticket.user.email,
      createdAt: returnOrder.createdAt,
      items: returnOrder.items.map((item) => ({
        id: item.id,
        productName: item.ticketItem.productName,
        imageUrl: item.ticketItem.imageUrl,
        size: item.ticketItem.size,
        price: item.ticketItem.price,
        quantity: item.ticketItem.quantity,
        reason: item.reason,
      })),
    };
  }
}
