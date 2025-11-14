"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiRouter = void 0;
const express_1 = require("express");
const products_1 = require("./products");
const calculator_1 = require("./calculator");
const quotes_1 = require("./quotes");
const orders_1 = require("./orders");
const auth_1 = require("./auth");
const router = (0, express_1.Router)();
exports.apiRouter = router;
router.get('/', (req, res) => {
    res.json({
        message: 'Energy Platform API',
        version: '1.0.0',
        status: 'active',
        endpoints: {
            auth: '/api/auth',
            products: '/api/products',
            calculator: '/api/calculator',
            quotes: '/api/quotes',
            orders: '/api/orders'
        }
    });
});
router.use('/auth', auth_1.authRouter);
router.use('/products', products_1.productsRouter);
router.use('/calculator', calculator_1.calculatorRouter);
router.use('/quotes', quotes_1.quotesRouter);
router.use('/orders', orders_1.ordersRouter);
//# sourceMappingURL=index.js.map