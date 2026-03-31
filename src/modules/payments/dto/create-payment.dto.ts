import { IsIn, IsInt, IsString, Min } from 'class-validator';

export class CreatePaymentDto {
  @IsString()
  studentId!: string;

  @IsInt()
  @Min(1)
  amountCents!: number;

  @IsString()
  @IsIn(['CASH', 'BANK_TRANSFER', 'MOBILE_MONEY'])
  method!: string;
}
