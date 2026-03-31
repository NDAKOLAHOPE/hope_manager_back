import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { TreasuryGateway } from '../treasury/treasury.gateway';
export declare class PaymentsService {
    private readonly prisma;
    private readonly treasuryGateway;
    constructor(prisma: PrismaService, treasuryGateway: TreasuryGateway);
    createPayment(dto: CreatePaymentDto, userId: string): Promise<{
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
