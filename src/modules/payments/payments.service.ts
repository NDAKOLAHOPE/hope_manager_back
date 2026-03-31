import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { TreasuryGateway } from '../treasury/treasury.gateway';

@Injectable()
export class PaymentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly treasuryGateway: TreasuryGateway,
  ) {}

  async createPayment(dto: CreatePaymentDto, userId: string) {
    return this.prisma.$transaction(async (tx) => {
      const student = await tx.student.findFirst({
        where: { id: dto.studentId, deletedAt: null },
      });
      if (!student) throw new NotFoundException('Student not found');

      const payment = await tx.payment.create({
        data: {
          studentId: dto.studentId,
          recordedByUserId: userId,
          amountCents: dto.amountCents,
          method: dto.method,
          status: 'CONFIRMED',
        },
      });

      const entry = await tx.treasuryEntry.create({
        data: {
          paymentId: payment.id,
          direction: 'INFLOW',
          category: 'TUITION',
          amountCents: dto.amountCents,
          description: 'Payment received',
          occurredAt: new Date(),
        },
      });

      await tx.auditLog.create({
        data: {
          userId,
          action: 'PAYMENT_CREATED',
          module: 'payments',
          entityId: payment.id,
          payload: {
            amountCents: dto.amountCents,
            studentId: dto.studentId,
          },
        },
      });

      // Real-time sequence: save -> publish (implicit via service boundary) -> socket emit.
      this.treasuryGateway.emitTreasuryUpdated();

      return { payment, treasuryEntry: entry };
    });
  }
}
