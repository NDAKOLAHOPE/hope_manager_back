import { INestApplication, Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect();
  }

  enableShutdownHooks(app: INestApplication) {
    // Prisma's typed event API can differ by version; keep this Windows-safe and TS-safe.
    // Closing via Nest lifecycle is enough for local + Docker development.
    process.on('SIGINT', () => app.close());
    process.on('SIGTERM', () => app.close());
  }
}
