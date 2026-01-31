import pino from 'pino';

export const logger = pino({
    level: 'info',
    formatters: {
        level(lable) {
            return { level: lable };
        }
    }
});