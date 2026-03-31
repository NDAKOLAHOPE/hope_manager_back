import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';

function money(cents: number) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

@Injectable()
export class TreasuryService {
  constructor(private readonly prisma: PrismaService) {}

  async getSummary() {
    const entries = await this.prisma.treasuryEntry.findMany({
      where: { deletedAt: null },
    });
    const today = new Date();
    const start = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );

    let balanceCents = 0;
    let todayInflowsCents = 0;
    let todayOutflowsCents = 0;

    for (const entry of entries) {
      if (entry.direction === 'INFLOW') balanceCents += entry.amountCents;
      if (entry.direction === 'OUTFLOW') balanceCents -= entry.amountCents;
      if (entry.occurredAt >= start) {
        if (entry.direction === 'INFLOW')
          todayInflowsCents += entry.amountCents;
        if (entry.direction === 'OUTFLOW')
          todayOutflowsCents += entry.amountCents;
      }
    }

    return {
      balanceCents,
      todayInflowsCents,
      todayOutflowsCents,
      balanceFormatted: money(balanceCents),
      todayInflowsFormatted: money(todayInflowsCents),
      todayOutflowsFormatted: money(todayOutflowsCents),
    };
  }
}
