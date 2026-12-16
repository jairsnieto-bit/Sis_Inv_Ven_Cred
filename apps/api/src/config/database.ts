/**
 * Configuración de la base de datos
 * Pendiente: Configurar conexión Prisma + PostgreSQL
 */

export const dbConfig = {
  url: process.env.DATABASE_URL || "",
};
