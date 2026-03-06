import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { TicketsModule } from './tickets/tickets.module';
import { ReturnsModule } from './returns/returns.module';

@Module({
  imports: [PrismaModule, TicketsModule, ReturnsModule],
})
export class AppModule {}
