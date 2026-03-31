import { Module } from '@nestjs/common';
import { DashboardController } from './dashboard.controller';
import { TreasuryModule } from '../treasury/treasury.module';

@Module({
  imports: [TreasuryModule],
  controllers: [DashboardController],
})
export class DashboardModule {}
