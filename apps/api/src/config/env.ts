/**
 * Configuración de variables de entorno
 * Pendiente: Implementar validación con Zod
 */

export interface EnvConfig {
  nodeEnv: string;
  apiPort: number;
  apiHost: string;
  databaseUrl: string;
  redisHost: string;
  redisPort: number;
  jwtSecret: string;
  jwtExpiresIn: string;
}

export function validateEnv(): EnvConfig {
  return {
    nodeEnv: process.env.NODE_ENV || "development",
    apiPort: Number(process.env.API_PORT) || 4000,
    apiHost: process.env.API_HOST || "localhost",
    databaseUrl: process.env.DATABASE_URL || "",
    redisHost: process.env.REDIS_HOST || "localhost",
    redisPort: Number(process.env.REDIS_PORT) || 6379,
    jwtSecret: process.env.JWT_SECRET || "",
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || "8h",
  };
}
