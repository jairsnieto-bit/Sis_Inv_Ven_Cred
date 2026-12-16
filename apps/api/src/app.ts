/**
 * Configuración de la aplicación Express
 * 
 * Pendiente de implementar:
 * - Express app setup
 * - Middleware (CORS, Helmet, Morgan)
 * - Routes
 * - Error handling
 */

export interface AppConfig {
  port: number;
  host: string;
  nodeEnv: string;
}

export function getAppConfig(): AppConfig {
  return {
    port: Number(process.env.API_PORT) || 4000,
    host: process.env.API_HOST || "localhost",
    nodeEnv: process.env.NODE_ENV || "development",
  };
}
