import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async findOrderByEmailAndTicket(email: string, ticketNumber: string) {
    const order = await this.prisma.order.findFirst({
      where: {
        ticketNumber,
        user: {
          email,
        },
      },
      include: {
        items: true,
        user: true,
        returnRequest: {
          include: {
            items: true,
          },
        },
      },
    });

    if (!order) {
      throw new NotFoundException(
        `Order with ticket ${ticketNumber} not found for email ${email}`,
      );
    }

    return order;
  }

  async getOrderItems(orderId: string) {
    return this.prisma.orderItem.findMany({
      where: { orderId },
    });
  }
}
