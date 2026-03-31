"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TreasuryModule = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const treasury_controller_1 = require("./treasury.controller");
const treasury_service_1 = require("./treasury.service");
const treasury_gateway_1 = require("./treasury.gateway");
let TreasuryModule = class TreasuryModule {
};
exports.TreasuryModule = TreasuryModule;
exports.TreasuryModule = TreasuryModule = __decorate([
    (0, common_1.Module)({
        imports: [cqrs_1.CqrsModule],
        controllers: [treasury_controller_1.TreasuryController],
        providers: [treasury_service_1.TreasuryService, treasury_gateway_1.TreasuryGateway],
        exports: [treasury_service_1.TreasuryService, treasury_gateway_1.TreasuryGateway],
    })
], TreasuryModule);
//# sourceMappingURL=treasury.module.js.map