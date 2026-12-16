/**
 * Configuración de Redis
 * Pendiente: Configurar conexión Redis + BullMQ
 */

export const redisConfig = {
  host: process.env.REDIS_HOST || "localhost",
  port: Number(process.env.REDIS_PORT) || 6379,
  password: process.env.REDIS_PASSWORD || undefined,
};
