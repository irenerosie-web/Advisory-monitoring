import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateStudentDto } from './dto/create-student.dto.js';
import { UpdateStudentDto } from './dto/update-student.dto.js';

@Injectable()
export class StudentsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.student.findMany({
      include: { program: true },
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const student = await this.prisma.student.findUnique({
      where: { id },
      include: { program: true },
    });
    if (!student) {
      throw new NotFoundException(`Student with id ${id} not found`);
    }
    return student;
  }

  private async programExists(programId: number) {
    const program = await this.prisma.program.findUnique({
      where: { id: programId },
    });
    if (!program) {
      throw new NotFoundException(`Program with id ${programId} not found`);
    }
  }

  async create(dto: CreateStudentDto) {
    await this.programExists(dto.programId);
    return this.prisma.student.create({
      data: dto,
      include: { program: true },
    });
  }

  async update(id: number, dto: UpdateStudentDto) {
    await this.findOne(id);
    if (dto.programId !== undefined) {
      await this.programExists(dto.programId);
    }
    return this.prisma.student.update({
      where: { id },
      data: dto,
      include: { program: true },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    // Delete remarks first, kay ang Remark naay foreign key padulong sa Student
    const [, student] = await this.prisma.$transaction([
      this.prisma.remark.deleteMany({ where: { studentId: id } }),
      this.prisma.student.delete({ where: { id } }),
    ]);
    return student;
  }
}