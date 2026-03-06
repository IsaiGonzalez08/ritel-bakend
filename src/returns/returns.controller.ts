import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { ReturnsService } from './returns.service';
import { CreateReturnOrderDto } from './dto/create-return-order.dto';

@Controller('returns')
export class ReturnsController {
  constructor(private returnsService: ReturnsService) {}

  @Post()
  async createReturnOrder(@Body() createReturnOrderDto: CreateReturnOrderDto) {
    return this.returnsService.createReturnOrder(createReturnOrderDto);
  }

  @Get(':id')
  async getReturnOrder(@Param('id') id: string) {
    return this.returnsService.getReturnOrder(id);
  }
}
