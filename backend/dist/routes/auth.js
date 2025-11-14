"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const errorMiddleware_1 = require("@/middleware/errorMiddleware");
const errorMiddleware_2 = require("@/middleware/errorMiddleware");
const authService_1 = require("@/services/authService");
const authMiddleware_1 = require("@/middleware/authMiddleware");
const prisma_1 = require("@/utils/prisma");
const router = (0, express_1.Router)();
exports.authRouter = router;
router.post('/register', (0, errorMiddleware_1.asyncHandler)(async (req, res) => {
    const { name, email, phone, password, propertyType } = req.body;
    if (!name || !email || !password) {
        throw new errorMiddleware_2.ApiError('Name, email, and password are required', 400);
    }
    if (password.length < 8) {
        throw new errorMiddleware_2.ApiError('Password must be at least 8 characters', 400);
    }
    try {
        const { user, token } = await authService_1.AuthService.register({
            name,
            email,
            phone,
            password,
            propertyType
        });
        res.status(201).json({
            success: true,
            data: {
                user,
                token
            },
            message: 'User registered successfully. Please verify your email.'
        });
    }
    catch (error) {
        if (error.message.includes('already exists')) {
            throw new errorMiddleware_2.ApiError(error.message, 409);
        }
        throw error;
    }
}));
router.post('/login', (0, errorMiddleware_1.asyncHandler)(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        throw new errorMiddleware_2.ApiError('Email and password are required', 400);
    }
    try {
        const { user, token } = await authService_1.AuthService.login(email, password);
        res.json({
            success: true,
            data: {
                user,
                token
            },
            message: 'Login successful'
        });
    }
    catch (error) {
        throw new errorMiddleware_2.ApiError(error.message, 401);
    }
}));
router.post('/forgot-password', (0, errorMiddleware_1.asyncHandler)(async (req, res) => {
    const { email } = req.body;
    if (!email) {
        throw new errorMiddleware_2.ApiError('Email is required', 400);
    }
    const user = await prisma_1.prisma.user.findUnique({
        where: { email }
    });
    if (user) {
    }
    res.json({
        success: true,
        message: 'If an account exists with this email, password reset instructions have been sent.'
    });
}));
router.post('/verify-email', (0, errorMiddleware_1.asyncHandler)(async (req, res) => {
    const { token } = req.body;
    if (!token) {
        throw new errorMiddleware_2.ApiError('Verification token is required', 400);
    }
    res.json({
        success: true,
        message: 'Email verified successfully'
    });
}));
router.get('/profile', authMiddleware_1.authenticate, (0, errorMiddleware_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        throw new errorMiddleware_2.ApiError('Authentication required', 401);
    }
    const user = await authService_1.AuthService.getUserById(req.user.userId);
    res.json({
        success: true,
        data: user
    });
}));
//# sourceMappingURL=auth.js.map