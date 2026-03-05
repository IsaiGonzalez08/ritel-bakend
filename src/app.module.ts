import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { OrdersModule } from './orders/orders.module';
import { ReturnsModule } from './returns/returns.module';

@Module({
  imports: [PrismaModule, OrdersModule, ReturnsModule],
})
export class AppModule {}
