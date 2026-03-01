import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientModule } from './client/client.module';
import { PrismaModule } from './prisma/prisma.module';
import { PackModule } from './pack/pack.module';
import { AuthModule } from './auth/auth/auth.module';

@Module({
  imports: [ClientModule, PrismaModule, PackModule,AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
