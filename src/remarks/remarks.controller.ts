import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Body,
  Patch,
  Delete,
} from '@nestjs/common';
import { RemarksService } from './remarks.service';
import { CreateStudentDto } from './dto/create-remark.dto';
import { UpdateStudentDto } from './dto/update-remark.dto';

@Controller()
export class RemarksController {
  constructor(private readonly remarksService: RemarksService) {}

  @Get('remarks')
  getRemarks() {
    return this.remarksService.getRemarks();
  }

  @Get('students/:id/remarks')
  getAllRemarks(@Param('id', ParseIntPipe) id: number) {
    return this.remarksService.getAllRemarks(id);
  }

  @Post('remarks')
  createRemark(@Body() dto: CreateStudentDto) {
    return this.remarksService.createRemark(dto);
  }

  @Patch('remarks/:id')
  updateRemark(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateStudentDto,
  ) {
    return this.remarksService.updateRemark(id, dto);
  }

  @Delete('remarks/:id')
  deleteRemark(@Param('id', ParseIntPipe) id: number) {
    return this.remarksService.deleteRemark(id);
  }
}