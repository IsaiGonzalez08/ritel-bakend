import { Controller, Post, Body } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { ValidateTicketDto } from './dto/validate-ticket.dto';

@Controller('tickets')
export class TicketsController {
  constructor(private ticketsService: TicketsService) {}

  @Post('validate')
  async validateTicket(@Body() validateTicketDto: ValidateTicketDto) {
    return this.ticketsService.validateTicketAccess(
      validateTicketDto.email,
      validateTicketDto.ticketKey,
    );
  }
}
