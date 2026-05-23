# Agenda.Angular — Laboratorio 8

Aplicación Angular (v21) que **consume** la API REST de `Agenda.Api` (protegida con API Key) y **visualiza** la lista de contactos.

**Estudiante:** David González · **Carnet:** C23740
**Curso:** Lenguajes para Aplicaciones Comerciales (UCR)

> El frontend **solo visualiza**: los contactos se cargan a la base de
> datos manualmente vía Postman contra el API.

## Estructura

```
Agenda.Angular.slnx
└── Agenda.Angular/
    ├── src/
    │   ├── environments/environment.ts          ← apiUrl + apiKey
    │   ├── app/
    │   │   ├── models/contacto.model.ts
    │   │   ├── services/contacto.service.ts     ← envía X-Api-Key
    │   │   ├── components/contactos-list/       ← tabla con Bootstrap
    │   │   ├── app.html / app.ts                ← layout con navbar
    │   │   ├── app-module.ts                    ← provideHttpClient
    │   │   └── app-routing-module.ts            ← /contactos
    │   ├── index.html                           ← Bootstrap 5 + Icons
    │   ├── main.ts
    │   └── styles.css
    ├── angular.json
    └── package.json
```

## Requisitos

- Node.js 20+ y npm 11+
- [Agenda.Api](https://github.com/1KATZUNO/Laboratorio8_Api) corriendo localmente

## Configuración

`src/environments/environment.ts`:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5260',                   // ajusta al puerto de tu API
  apiKey: 'AGENDA-LAB8-2026-CLAVE-SUPER-SECRETA'      // debe coincidir con appsettings.json del API
};
```

## Cómo ejecutar

1. Asegurate que `Agenda.Api` esté corriendo (por defecto `http://localhost:5260`).
2. En esta carpeta:

   ```bash
   cd Agenda.Angular
   npm install
   npm start
   ```

3. Abrir `http://127.0.0.1:49379/` (puerto configurado en `angular.json`).
   La página redirige a `/contactos` y carga la tabla.

## Cómo funciona

`ContactoService` hace un `GET /api/Contactos` agregando el encabezado:

```
X-Api-Key: AGENDA-LAB8-2026-CLAVE-SUPER-SECRETA
```

El `ApiKeyMiddleware` del API valida la clave; si coincide devuelve los
contactos y Angular los renderiza en una tabla Bootstrap. Si la clave
es incorrecta, la API responde `401` y el componente muestra el error
en pantalla.

## Backend asociado

[Agenda.Api (Laboratorio 8)](https://github.com/1KATZUNO/Laboratorio8_Api)
