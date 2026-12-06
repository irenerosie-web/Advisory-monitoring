import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateStudentDto {
  @IsInt()
  studentId: number;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  programId: number;
}