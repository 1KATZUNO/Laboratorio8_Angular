/**
 * Configuración del entorno consumida por los servicios.
 *
 * - apiUrl: URL base del API .NET (Agenda.Api).
 * - apiKey: clave que el middleware del API espera en el encabezado X-Api-Key.
 *
 * En producción se reemplazaría con valores específicos vía fileReplacements
 * en angular.json. Para el laboratorio se usa este archivo único.
 */
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5260',
  apiKey: 'AGENDA-LAB8-2026-CLAVE-SUPER-SECRETA'
};
