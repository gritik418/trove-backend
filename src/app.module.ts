import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { PrismaModule } from './database/prisma/prisma.module';
import { HashingModule } from './common/hashing/hashing.module';

@Module({
  imports: [AuthModule, PrismaModule, HashingModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
