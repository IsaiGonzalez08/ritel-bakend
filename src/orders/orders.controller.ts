import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @Get('lookup')
  async lookupOrder(
    @Query('email') email: string,
    @Query('ticketNumber') ticketNumber: string,
  ) {
    if (!email || !ticketNumber) {
      throw new BadRequestException('Email and ticketNumber are required');
    }

    return this.ordersService.findOrderByEmailAndTicket(email, ticketNumber);
  }
}
