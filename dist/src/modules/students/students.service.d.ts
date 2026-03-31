import { PrismaService } from '../../infrastructure/prisma/prisma.service';
export declare class StudentsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        code: string;
        firstName: string;
        lastName: string;
        dateOfBirth: Date | null;
    }[]>;
}
