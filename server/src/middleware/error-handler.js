const logger = require('../utils/logger');

const errorHandler = (err, req, res, next) => {
    logger.error('Error handler caught:', {
        error: err.message,
        stack: err.stack,
        path: req.path,
        method: req.method,
    });

    // Default error status
    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        error: {
            message: err.message || 'Internal server error',
            ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
        },
    });
};

module.exports = errorHandler;
