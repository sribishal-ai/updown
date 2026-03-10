let PrismaClientClass;

try {
    PrismaClientClass = require('@prisma/client').PrismaClient;
} catch {
    PrismaClientClass = null;
}

const globalForPrisma = globalThis;

function getPrismaClient() {
    if (!PrismaClientClass) return null;
    if (!globalForPrisma._prisma) {
        try {
            globalForPrisma._prisma = new PrismaClientClass({
                log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
            });
        } catch {
            return null;
        }
    }
    return globalForPrisma._prisma;
}

const prisma = new Proxy(
    {},
    {
        get(_, prop) {
            const client = getPrismaClient();
            if (!client) return undefined;
            return client[prop];
        },
    }
);

export default prisma;
