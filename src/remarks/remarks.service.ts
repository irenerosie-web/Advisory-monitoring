import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStudentDto } from './dto/create-remark.dto';
import { UpdateStudentDto } from './dto/update-remark.dto';

@Injectable()
export class RemarksService {
  constructor(private prisma: PrismaService) {}

  async getRemarks() {
    return this.prisma.remark.findMany({
      include: { student: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  private async searchStudentExists(studentId: number) {
    const student = await this.prisma.student.findUnique({
      where: { id: studentId },
    });
    if (!student) {
      throw new NotFoundException(`Student with id ${studentId} not found`);
    }
    return student;
  }

  private async remarkExists(id: number) {
    const remark = await this.prisma.remark.findUnique({ where: { id } });
    if (!remark) {
      throw new NotFoundException(`Remark with id ${id} not found`);
    }
    return remark;
  }

  async getAllRemarks(studentId: number) {
    await this.searchStudentExists(studentId);
    return this.prisma.remark.findMany({
      where: { studentId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createRemark(dto: CreateStudentDto) {
    await this.searchStudentExists(dto.studentId);
    return this.prisma.remark.create({
      data: {
        studentId: dto.studentId,
        content: (dto as CreateStudentDto & { content: string }).content,
      },
    });
  }
  async updateRemark(id: number, dto: UpdateStudentDto) {
    await this.remarkExists(id);
    return this.prisma.remark.update({ where: { id }, data: dto });
  }

  async deleteRemark(id: number) {
    await this.remarkExists(id);
    return this.prisma.remark.delete({ where: { id } });
  }
}