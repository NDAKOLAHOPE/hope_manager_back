import type { Request } from 'express';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
export declare class PaymentsController {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    create(dto: CreatePaymentDto, req: Request): Promise<{
        payment: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            studentId: string;
            status: string;
            amountCents: number;
            method: string;
            externalReference: string | null;
            recordedByUserId: string;
        };
        treasuryEntry: {
            id: string;
            description: string | null;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            amountCents: number;
            direction: string;
            category: string;
            occurredAt: Date;
            paymentId: string | null;
        };
    }>;
}
