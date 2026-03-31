"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infrastructure/prisma/prisma.service");
const treasury_gateway_1 = require("../treasury/treasury.gateway");
let PaymentsService = class PaymentsService {
    prisma;
    treasuryGateway;
    constructor(prisma, treasuryGateway) {
        this.prisma = prisma;
        this.treasuryGateway = treasuryGateway;
    }
    async createPayment(dto, userId) {
        return this.prisma.$transaction(async (tx) => {
            const student = await tx.student.findFirst({
                where: { id: dto.studentId, deletedAt: null },
            });
            if (!student)
                throw new common_1.NotFoundException('Student not found');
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
            this.treasuryGateway.emitTreasuryUpdated();
            return { payment, treasuryEntry: entry };
        });
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        treasury_gateway_1.TreasuryGateway])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map