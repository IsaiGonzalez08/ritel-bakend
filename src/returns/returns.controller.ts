import { Controller, Get, Post, Body, Param, Patch } from '@nestjs/common';
import { ReturnsService } from './returns.service';
import { CreateReturnDto } from './dto/create-return.dto';

@Controller('returns')
export class ReturnsController {
  constructor(private returnsService: ReturnsService) {}

  @Post()
  async createReturn(@Body() createReturnDto: CreateReturnDto) {
    return this.returnsService.createReturnRequest(createReturnDto);
  }

  @Get()
  async getAllReturns() {
    return this.returnsService.getAllReturns();
  }

  @Get(':id')
  async getReturn(@Param('id') id: string) {
    return this.returnsService.getReturnRequest(id);
  }

  @Patch(':id/approve')
  async approveReturn(@Param('id') id: string) {
    return this.returnsService.approveReturn(id);
  }

  @Patch(':id/complete')
  async completeRefund(@Param('id') id: string) {
    return this.returnsService.completeRefund(id);
  }
}
