import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TicketsService {
  constructor(private prisma: PrismaService) {}

  async validateTicketAccess(email: string, ticketKey: string) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { ticketKey },
      include: {
        user: true,
        items: {
          orderBy: {
            productName: 'asc',
          },
        },
      },
    });

    if (!ticket) {
      throw new NotFoundException(`Ticket ${ticketKey} not found`);
    }

    if (ticket.user.email !== email) {
      throw new UnauthorizedException(
        'Email does not match the ticket owner',
      );
    }

    return {
      ticket: {
        id: ticket.id,
        ticketKey: ticket.ticketKey,
        createdAt: ticket.createdAt,
      },
      user: {
        email: ticket.user.email,
      },
      items: ticket.items.map((item) => ({
        id: item.id,
        productName: item.productName,
        imageUrl: item.imageUrl,
        size: item.size,
        price: item.price,
        quantity: item.quantity,
      })),
    };
  }
}
