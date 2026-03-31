import { TreasuryService } from '../treasury/treasury.service';
export declare class DashboardController {
    private readonly treasuryService;
    constructor(treasuryService: TreasuryService);
    overview(): Promise<{
        balanceCents: number;
        todayInflowsCents: number;
        todayOutflowsCents: number;
        balanceFormatted: string;
        todayInflowsFormatted: string;
        todayOutflowsFormatted: string;
    }>;
}
