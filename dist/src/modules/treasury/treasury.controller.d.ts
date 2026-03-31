import { TreasuryService } from './treasury.service';
export declare class TreasuryController {
    private readonly treasuryService;
    constructor(treasuryService: TreasuryService);
    summary(): Promise<{
        balanceCents: number;
        todayInflowsCents: number;
        todayOutflowsCents: number;
        balanceFormatted: string;
        todayInflowsFormatted: string;
        todayOutflowsFormatted: string;
    }>;
}
