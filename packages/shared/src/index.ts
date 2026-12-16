/**
 * @inventario-app/shared
 * 
 * Paquete compartido entre frontend y backend.
 * Contiene tipos, constantes y utilidades comunes.
 */

// ============================================
// Tipos compartidos
// ============================================

/** Roles de usuario del sistema */
export type UserRole = "admin" | "vendedor" | "consultor";

/** Tipos de venta */
export type SaleType = "contado" | "credito_pago_unico" | "credito_cuotas";

/** Estados de un crédito */
export type CreditStatus = "activo" | "pagado" | "vencido" | "anulado";

/** Métodos de pago */
export type PaymentMethod = "efectivo" | "transferencia" | "daviplata" | "nequi";

// ============================================
// Constantes compartidas
// ============================================

/** Moneda del sistema */
export const CURRENCY = "COP" as const;

/** Zona horaria del sistema */
export const TIMEZONE = "America/Bogota" as const;

/** Locale para formateo */
export const LOCALE = "es-CO" as const;

/** Nombre de la aplicación */
export const APP_NAME = "Inventario App" as const;

/** Versión de la aplicación */
export const APP_VERSION = "1.0.0" as const;

// ============================================
// Utilidades compartidas
// ============================================

/**
 * Formatea un número como moneda colombiana (COP)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency: CURRENCY,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formatea una fecha en zona horaria de Bogotá
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat(LOCALE, {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
}

/**
 * Formatea fecha y hora en zona horaria de Bogotá
 */
export function formatDateTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat(LOCALE, {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}
