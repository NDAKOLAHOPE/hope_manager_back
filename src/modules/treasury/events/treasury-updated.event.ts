export class TreasuryUpdatedEvent {
  constructor(
    public readonly entryId: string,
    public readonly paymentId?: string,
  ) {}
}
