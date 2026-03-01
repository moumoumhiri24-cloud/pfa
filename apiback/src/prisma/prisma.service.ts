import { PrismaClient } from '@prisma/client';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
@Injectable() //use dependency injection
export class PrismaService extends PrismaClient {
  constructor(configService: ConfigService) {
    super({
      datasources: {
        db: {
          url: configService.get('DATABASE_URL'), // récupère la valeur de DATABASE_URL à partir de vos configurations  dans .env
        },
      },
    });
    console.log(configService.get('DATABASE_URL'));
  }
}
