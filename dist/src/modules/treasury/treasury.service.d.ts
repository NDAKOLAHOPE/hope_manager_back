import { PrismaService } from '../../infrastructure/prisma/prisma.service';
export declare class TreasuryService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getSummary(): Promise<{
        balanceCents: number;
        todayInflowsCents: number;
        todayOutflowsCents: number;
        balanceFormatted: string;
        todayInflowsFormatted: string;
        todayOutflowsFormatted: string;
    }>;
}
