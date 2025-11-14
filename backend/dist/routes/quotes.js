"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quotesRouter = void 0;
const express_1 = require("express");
const errorMiddleware_1 = require("@/middleware/errorMiddleware");
const errorMiddleware_2 = require("@/middleware/errorMiddleware");
const authMiddleware_1 = require("@/middleware/authMiddleware");
const prisma_1 = require("@/utils/prisma");
const router = (0, express_1.Router)();
exports.quotesRouter = router;
router.get('/', authMiddleware_1.authenticate, (0, errorMiddleware_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        throw new errorMiddleware_2.ApiError('Authentication required', 401);
    }
    const { status, page = '1', limit = '10' } = req.query;
    const where = {
        userId: req.user.userId
    };
    if (status) {
        where.status = status;
    }
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;
    const [quotes, total] = await Promise.all([
        prisma_1.prisma.quote.findMany({
            where,
            skip,
            take: limitNum,
            orderBy: { createdAt: 'desc' },
            include: {
                items: {
                    include: {
                        product: {
                            select: {
                                id: true,
                                name: true,
                                category: true,
                                images: true
                            }
                        }
                    }
                }
            }
        }),
        prisma_1.prisma.quote.count({ where })
    ]);
    res.json({
        success: true,
        data: quotes,
        pagination: {
            page: pageNum,
            limit: limitNum,
            total,
            totalPages: Math.ceil(total / limitNum)
        }
    });
}));
router.post('/', authMiddleware_1.authenticate, (0, errorMiddleware_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        throw new errorMiddleware_2.ApiError('Authentication required', 401);
    }
    const { systemConfiguration, selectedProducts, additionalNotes } = req.body;
    if (!systemConfiguration || !selectedProducts || selectedProducts.length === 0) {
        throw new errorMiddleware_2.ApiError('System configuration and selected products are required', 400);
    }
    const productIds = selectedProducts.map((p) => p.productId || p);
    const products = await prisma_1.prisma.product.findMany({
        where: {
            id: { in: productIds }
        }
    });
    if (products.length !== productIds.length) {
        throw new errorMiddleware_2.ApiError('One or more products not found', 404);
    }
    let subtotal = 0;
    const quoteItems = selectedProducts.map((item) => {
        const productId = item.productId || item;
        const quantity = item.quantity || 1;
        const product = products.find(p => p.id === productId);
        if (!product) {
            throw new errorMiddleware_2.ApiError(`Product ${productId} not found`, 404);
        }
        const unitPrice = product.price;
        const total = unitPrice * quantity;
        subtotal += total;
        return {
            productId,
            quantity,
            unitPrice,
            total
        };
    });
    const tax = subtotal * 0.08;
    const total = subtotal + tax;
    const quote = await prisma_1.prisma.quote.create({
        data: {
            userId: req.user.userId,
            status: 'PENDING',
            systemConfig: systemConfiguration,
            subtotal,
            tax,
            total,
            validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            notes: additionalNotes,
            items: {
                create: quoteItems
            }
        },
        include: {
            items: {
                include: {
                    product: {
                        select: {
                            id: true,
                            name: true,
                            category: true,
                            price: true,
                            images: true
                        }
                    }
                }
            }
        }
    });
    res.status(201).json({
        success: true,
        data: quote,
        message: 'Quote request submitted successfully. We will contact you within 24 hours.'
    });
}));
router.get('/:id', authMiddleware_1.optionalAuth, (0, errorMiddleware_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    const quote = await prisma_1.prisma.quote.findUnique({
        where: { id },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true
                }
            },
            items: {
                include: {
                    product: {
                        select: {
                            id: true,
                            name: true,
                            category: true,
                            type: true,
                            price: true,
                            images: true,
                            specifications: true
                        }
                    }
                }
            }
        }
    });
    if (!quote) {
        throw new errorMiddleware_2.ApiError('Quote not found', 404);
    }
    if (req.user && req.user.userId !== quote.userId && req.user.role !== 'ADMIN') {
        throw new errorMiddleware_2.ApiError('Unauthorized to view this quote', 403);
    }
    res.json({
        success: true,
        data: quote
    });
}));
router.put('/:id/approve', authMiddleware_1.authenticate, (0, errorMiddleware_1.asyncHandler)(async (req, res) => {
    if (!req.user || req.user.role !== 'ADMIN') {
        throw new errorMiddleware_2.ApiError('Admin access required', 403);
    }
    const { id } = req.params;
    const { finalPrice, notes } = req.body;
    const quote = await prisma_1.prisma.quote.findUnique({
        where: { id }
    });
    if (!quote) {
        throw new errorMiddleware_2.ApiError('Quote not found', 404);
    }
    const updatedQuote = await prisma_1.prisma.quote.update({
        where: { id },
        data: {
            status: 'APPROVED',
            total: finalPrice || quote.total,
            internalNotes: notes
        },
        include: {
            items: {
                include: {
                    product: true
                }
            }
        }
    });
    res.json({
        success: true,
        data: updatedQuote,
        message: 'Quote approved successfully'
    });
}));
router.get('/:id/download', authMiddleware_1.optionalAuth, (0, errorMiddleware_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    const quote = await prisma_1.prisma.quote.findUnique({
        where: { id },
        include: {
            user: true,
            items: {
                include: {
                    product: true
                }
            }
        }
    });
    if (!quote) {
        throw new errorMiddleware_2.ApiError('Quote not found', 404);
    }
    if (req.user && req.user.userId !== quote.userId && req.user.role !== 'ADMIN') {
        throw new errorMiddleware_2.ApiError('Unauthorized to download this quote', 403);
    }
    res.set({
        'Content-Type': 'application/json',
        'Content-Disposition': `attachment; filename="quote-${id}.json"`
    });
    res.json({
        success: true,
        data: quote,
        message: 'PDF generation will be implemented. For now, returning quote data.'
    });
}));
//# sourceMappingURL=quotes.js.map