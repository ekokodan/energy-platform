"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ordersRouter = void 0;
const express_1 = require("express");
const errorMiddleware_1 = require("@/middleware/errorMiddleware");
const errorMiddleware_2 = require("@/middleware/errorMiddleware");
const authMiddleware_1 = require("@/middleware/authMiddleware");
const prisma_1 = require("@/utils/prisma");
const uuid_1 = require("uuid");
const router = (0, express_1.Router)();
exports.ordersRouter = router;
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
    const [orders, total] = await Promise.all([
        prisma_1.prisma.order.findMany({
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
        prisma_1.prisma.order.count({ where })
    ]);
    res.json({
        success: true,
        data: orders,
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
    const { quoteId, paymentMethod, shippingAddress, billingAddress, customerNotes } = req.body;
    if (!shippingAddress) {
        throw new errorMiddleware_2.ApiError('Shipping address is required', 400);
    }
    let quote;
    let orderItems = [];
    let subtotal = 0;
    let tax = 0;
    let total = 0;
    if (quoteId) {
        quote = await prisma_1.prisma.quote.findUnique({
            where: { id: quoteId },
            include: {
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
        if (quote.userId !== req.user.userId) {
            throw new errorMiddleware_2.ApiError('Unauthorized to use this quote', 403);
        }
        if (quote.status !== 'APPROVED') {
            throw new errorMiddleware_2.ApiError('Quote must be approved before creating order', 400);
        }
        orderItems = quote.items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            total: item.total
        }));
        subtotal = quote.subtotal;
        tax = quote.tax;
        total = quote.total;
    }
    else {
        const { items } = req.body;
        if (!items || items.length === 0) {
            throw new errorMiddleware_2.ApiError('Quote ID or items are required', 400);
        }
        const productIds = items.map((item) => item.productId);
        const products = await prisma_1.prisma.product.findMany({
            where: { id: { in: productIds } }
        });
        if (products.length !== productIds.length) {
            throw new errorMiddleware_2.ApiError('One or more products not found', 404);
        }
        orderItems = items.map((item) => {
            const product = products.find(p => p.id === item.productId);
            if (!product) {
                throw new errorMiddleware_2.ApiError(`Product ${item.productId} not found`, 404);
            }
            const quantity = item.quantity || 1;
            const unitPrice = product.price;
            const total = unitPrice * quantity;
            subtotal += total;
            return {
                productId: item.productId,
                quantity,
                unitPrice,
                total
            };
        });
        tax = subtotal * 0.08;
        total = subtotal + tax;
    }
    const orderNumber = `ORD-${Date.now()}-${(0, uuid_1.v4)().substring(0, 8).toUpperCase()}`;
    const order = await prisma_1.prisma.order.create({
        data: {
            userId: req.user.userId,
            quoteId: quoteId || null,
            orderNumber,
            status: 'CONFIRMED',
            paymentStatus: 'PENDING',
            subtotal,
            tax,
            discount: 0,
            total,
            estimatedDelivery: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
            estimatedInstallation: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
            shippingAddress: shippingAddress,
            billingAddress: (billingAddress || shippingAddress),
            customerNotes,
            items: {
                create: orderItems.map(item => ({
                    productId: item.productId,
                    quantity: item.quantity,
                    unitPrice: item.unitPrice,
                    total: item.total,
                    status: 'ORDERED'
                }))
            },
            timeline: {
                create: {
                    stage: 'order_confirmed',
                    status: 'completed',
                    date: new Date(),
                    description: 'Order confirmed and payment pending'
                }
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
            },
            timeline: {
                orderBy: { date: 'desc' }
            }
        }
    });
    res.status(201).json({
        success: true,
        data: order,
        message: 'Order created successfully'
    });
}));
router.get('/:id', authMiddleware_1.authenticate, (0, errorMiddleware_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        throw new errorMiddleware_2.ApiError('Authentication required', 401);
    }
    const { id } = req.params;
    if (!id) {
        throw new errorMiddleware_2.ApiError('Order ID is required', 400);
    }
    const order = await prisma_1.prisma.order.findUnique({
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
            quote: {
                include: {
                    items: {
                        include: {
                            product: true
                        }
                    }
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
            },
            timeline: {
                orderBy: { date: 'desc' }
            },
            installation: true,
            payments: {
                orderBy: { createdAt: 'desc' }
            }
        }
    });
    if (!order) {
        throw new errorMiddleware_2.ApiError('Order not found', 404);
    }
    if (order.userId !== req.user.userId && req.user.role !== 'ADMIN') {
        throw new errorMiddleware_2.ApiError('Unauthorized to view this order', 403);
    }
    res.json({
        success: true,
        data: order
    });
}));
router.put('/:id/status', authMiddleware_1.authenticate, (0, authMiddleware_1.authorize)('ADMIN'), (0, errorMiddleware_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    const { status, notes } = req.body;
    if (!id) {
        throw new errorMiddleware_2.ApiError('Order ID is required', 400);
    }
    if (!status) {
        throw new errorMiddleware_2.ApiError('Status is required', 400);
    }
    const order = await prisma_1.prisma.order.findUnique({
        where: { id }
    });
    if (!order) {
        throw new errorMiddleware_2.ApiError('Order not found', 404);
    }
    const updatedOrder = await prisma_1.prisma.order.update({
        where: { id },
        data: {
            status: status
        },
        include: {
            items: {
                include: {
                    product: true
                }
            },
            timeline: {
                orderBy: { date: 'desc' }
            }
        }
    });
    await prisma_1.prisma.orderTimeline.create({
        data: {
            orderId: id,
            stage: 'status_update',
            status: status,
            description: notes || `Order status updated to ${status}`,
            date: new Date()
        }
    });
    res.json({
        success: true,
        data: updatedOrder,
        message: 'Order status updated successfully'
    });
}));
router.post('/:id/schedule-installation', authMiddleware_1.authenticate, (0, errorMiddleware_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        throw new errorMiddleware_2.ApiError('Authentication required', 401);
    }
    const { id } = req.params;
    const { scheduledDate, timeSlot, installerCompany, installerContact, installerPhone, installerEmail, specialRequirements } = req.body;
    if (!id) {
        throw new errorMiddleware_2.ApiError('Order ID is required', 400);
    }
    const order = await prisma_1.prisma.order.findUnique({
        where: { id }
    });
    if (!order) {
        throw new errorMiddleware_2.ApiError('Order not found', 404);
    }
    if (order.userId !== req.user.userId && req.user.role !== 'ADMIN') {
        throw new errorMiddleware_2.ApiError('Unauthorized to schedule installation for this order', 403);
    }
    const installation = await prisma_1.prisma.installation.upsert({
        where: { orderId: id },
        update: {
            scheduledDate: scheduledDate ? new Date(scheduledDate) : null,
            timeSlot,
            installerCompany,
            installerContact,
            installerPhone,
            installerEmail,
            specialRequirements,
            status: 'SCHEDULED'
        },
        create: {
            orderId: id,
            scheduledDate: scheduledDate ? new Date(scheduledDate) : null,
            timeSlot,
            installerCompany,
            installerContact,
            installerPhone,
            installerEmail,
            specialRequirements,
            status: 'SCHEDULED'
        }
    });
    await prisma_1.prisma.orderTimeline.create({
        data: {
            orderId: id,
            stage: 'installation_scheduled',
            status: 'scheduled',
            description: `Installation scheduled for ${scheduledDate || 'TBD'}`,
            date: scheduledDate ? new Date(scheduledDate) : null
        }
    });
    res.json({
        success: true,
        data: installation,
        message: 'Installation scheduled successfully'
    });
}));
//# sourceMappingURL=orders.js.map