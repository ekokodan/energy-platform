"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorize = exports.optionalAuth = exports.authenticate = void 0;
const authService_1 = require("@/services/authService");
const errorMiddleware_1 = require("@/middleware/errorMiddleware");
const authenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new errorMiddleware_1.ApiError('No token provided', 401);
        }
        const token = authHeader.substring(7);
        const payload = authService_1.AuthService.verifyToken(token);
        req.user = {
            userId: payload.userId,
            email: payload.email,
            role: payload.role
        };
        next();
    }
    catch (error) {
        if (error instanceof errorMiddleware_1.ApiError) {
            return next(error);
        }
        return next(new errorMiddleware_1.ApiError('Invalid or expired token', 401));
    }
};
exports.authenticate = authenticate;
const optionalAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.substring(7);
            const payload = authService_1.AuthService.verifyToken(token);
            req.user = {
                userId: payload.userId,
                email: payload.email,
                role: payload.role
            };
        }
        next();
    }
    catch (error) {
        next();
    }
};
exports.optionalAuth = optionalAuth;
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return next(new errorMiddleware_1.ApiError('Authentication required', 401));
        }
        if (!roles.includes(req.user.role)) {
            return next(new errorMiddleware_1.ApiError('Insufficient permissions', 403));
        }
        next();
    };
};
exports.authorize = authorize;
//# sourceMappingURL=authMiddleware.js.map