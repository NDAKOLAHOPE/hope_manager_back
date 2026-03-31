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
exports.TreasuryService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infrastructure/prisma/prisma.service");
function money(cents) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'XOF',
        maximumFractionDigits: 0,
    }).format(cents / 100);
}
let TreasuryService = class TreasuryService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getSummary() {
        const entries = await this.prisma.treasuryEntry.findMany({
            where: { deletedAt: null },
        });
        const today = new Date();
        const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        let balanceCents = 0;
        let todayInflowsCents = 0;
        let todayOutflowsCents = 0;
        for (const entry of entries) {
            if (entry.direction === 'INFLOW')
                balanceCents += entry.amountCents;
            if (entry.direction === 'OUTFLOW')
                balanceCents -= entry.amountCents;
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
};
exports.TreasuryService = TreasuryService;
exports.TreasuryService = TreasuryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TreasuryService);
//# sourceMappingURL=treasury.service.js.map