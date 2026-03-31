import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../security/guards/jwt-auth.guard';
import { TreasuryService } from '../treasury/treasury.service';

@Controller('dashboard')
@UseGuards(JwtAuthGuard)
export class DashboardController {
  constructor(private readonly treasuryService: TreasuryService) {}

  @Get('overview')
  overview() {
    return this.treasuryService.getSummary();
  }
}
