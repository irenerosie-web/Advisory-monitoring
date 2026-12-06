import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ProgramsModule } from './programs/programs.module.js';
import { StudentsModule } from './students/students.module.js';
import { RemarksModule } from './remarks/remarks.module.js';

@Module({
  imports: [PrismaModule, ProgramsModule, StudentsModule, RemarksModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}