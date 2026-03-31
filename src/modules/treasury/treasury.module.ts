import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TreasuryController } from './treasury.controller';
import { TreasuryService } from './treasury.service';
import { TreasuryGateway } from './treasury.gateway';

@Module({
  imports: [CqrsModule],
  controllers: [TreasuryController],
  providers: [TreasuryService, TreasuryGateway],
  exports: [TreasuryService, TreasuryGateway],
})
export class TreasuryModule {}
