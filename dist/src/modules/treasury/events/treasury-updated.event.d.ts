export declare class TreasuryUpdatedEvent {
    readonly entryId: string;
    readonly paymentId?: string | undefined;
    constructor(entryId: string, paymentId?: string | undefined);
}
