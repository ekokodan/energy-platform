"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productsRouter = void 0;
const express_1 = require("express");
const errorMiddleware_1 = require("@/middleware/errorMiddleware");
const prisma_1 = require("@/utils/prisma");
const router = (0, express_1.Router)();
exports.productsRouter = router;
router.get('/', (0, errorMiddleware_1.asyncHandler)(async (req, res) => {
    const { category, type, inStock, minPrice, maxPrice, page = '1', limit = '20', search } = req.query;
    const where = {};
    if (category) {
        where.category = category;
    }
    if (type) {
        where.type = type;
    }
    if (inStock !== undefined) {
        where.inStock = inStock === 'true';
    }
    if (minPrice || maxPrice) {
        where.price = {};
        if (minPrice) {
            where.price.gte = parseFloat(minPrice);
        }
        if (maxPrice) {
            where.price.lte = parseFloat(maxPrice);
        }
    }
    if (search) {
        where.OR = [
            { name: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } },
            { manufacturer: { contains: search, mode: 'insensitive' } }
        ];
    }
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;
    const [products, total] = await Promise.all([
        prisma_1.prisma.product.findMany({
            where,
            skip,
            take: limitNum,
            orderBy: { createdAt: 'desc' }
        }),
        prisma_1.prisma.product.count({ where })
    ]);
    res.json({
        success: true,
        data: products,
        pagination: {
            page: pageNum,
            limit: limitNum,
            total,
            totalPages: Math.ceil(total / limitNum)
        }
    });
}));
router.get('/bundles', (0, errorMiddleware_1.asyncHandler)(async (req, res) => {
    const { type, active } = req.query;
    const where = {};
    if (type) {
        where.suitableFor = {
            has: type
        };
    }
    if (active !== undefined) {
        where.active = active === 'true';
    }
    const bundles = await prisma_1.prisma.bundle.findMany({
        where,
        include: {
            items: {
                include: {
                    product: {
                        select: {
                            id: true,
                            name: true,
                            price: true,
                            images: true,
                            category: true
                        }
                    }
                }
            }
        },
        orderBy: { createdAt: 'desc' }
    });
    const bundlesWithSavings = bundles.map((bundle) => {
        const itemsTotal = bundle.items.reduce((sum, item) => {
            return sum + (item.product.price * item.quantity);
        }, 0);
        const savings = itemsTotal - bundle.totalPrice;
        return {
            ...bundle,
            itemsTotal,
            savings,
            savingsPercentage: bundle.discountPercent
        };
    });
    res.json({
        success: true,
        data: bundlesWithSavings
    });
}));
router.get('/:id', (0, errorMiddleware_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    const product = await prisma_1.prisma.product.findUnique({
        where: { id },
        include: {
            reviews: {
                take: 5,
                orderBy: { createdAt: 'desc' },
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                }
            }
        }
    });
    if (!product) {
        return res.status(404).json({
            success: false,
            error: { message: 'Product not found' }
        });
    }
    const reviews = await prisma_1.prisma.review.findMany({
        where: { productId: id },
        select: { rating: true }
    });
    const averageRating = reviews.length > 0
        ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
        : 0;
    return res.json({
        success: true,
        data: {
            ...product,
            averageRating: Math.round(averageRating * 10) / 10,
            reviewCount: reviews.length
        }
    });
}));
//# sourceMappingURL=products.js.map