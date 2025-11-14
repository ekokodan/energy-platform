import { Role } from '@prisma/client';
export interface TokenPayload {
    userId: string;
    email: string;
    role: Role;
}
export declare class AuthService {
    static hashPassword(password: string): Promise<string>;
    static comparePassword(password: string, hash: string): Promise<boolean>;
    static generateToken(payload: TokenPayload): string;
    static verifyToken(token: string): TokenPayload;
    static register(data: {
        name: string;
        email: string;
        password: string;
        phone?: string;
        propertyType?: string;
    }): Promise<{
        user: {
            id: string;
            name: string;
            createdAt: Date;
            email: string;
            phone: string | null;
            role: import(".prisma/client").$Enums.Role;
            verified: boolean;
        };
        token: string;
    }>;
    static login(email: string, password: string): Promise<{
        user: {
            profile: {
                id: string;
                userId: string;
                propertyType: import(".prisma/client").$Enums.PropertyType;
                roofType: string | null;
                lotSize: number | null;
                monthlyBudget: number | null;
                energyGoals: string[];
                currentProvider: string | null;
                averageMonthlyBill: number | null;
                notifications: boolean;
                newsletter: boolean;
            } | null;
            addresses: {
                id: string;
                type: import(".prisma/client").$Enums.AddressType;
                userId: string;
                primary: boolean;
                street: string;
                city: string;
                state: string;
                zipCode: string;
                country: string;
            }[];
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            phone: string | null;
            role: import(".prisma/client").$Enums.Role;
            verified: boolean;
        };
        token: string;
    }>;
    static getUserById(userId: string): Promise<{
        profile: {
            id: string;
            userId: string;
            propertyType: import(".prisma/client").$Enums.PropertyType;
            roofType: string | null;
            lotSize: number | null;
            monthlyBudget: number | null;
            energyGoals: string[];
            currentProvider: string | null;
            averageMonthlyBill: number | null;
            notifications: boolean;
            newsletter: boolean;
        } | null;
        addresses: {
            id: string;
            type: import(".prisma/client").$Enums.AddressType;
            userId: string;
            primary: boolean;
            street: string;
            city: string;
            state: string;
            zipCode: string;
            country: string;
        }[];
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        phone: string | null;
        password: string;
        role: import(".prisma/client").$Enums.Role;
        verified: boolean;
    }>;
}
