# SmartBenefits

Aplicación móvil (React Native + Expo) para la gestión de beneficios de seguros corporativos, con soporte multiempresa (multi-tenant). Permite a los empleados de una empresa afiliada consultar sus pólizas, beneficiarios, catálogo de beneficios y acceder al portal de gestión, todo bajo el branding propio de su empresa.

## Empresas soportadas

La aplicación adapta colores, logo y textos según la empresa del usuario autenticado:

- **Cenit** — Cenit Transporte y Logística de Hidrocarburos S.A.S
- **Ocensa** — Oleoducto Central S.A.
- **Roche** — Roche S.A.S Colombia

## Stack técnico

- [Expo](https://expo.dev/) SDK 54 + TypeScript
- React Native 0.81
- [React Navigation 6](https://reactnavigation.org/) (Native Stack + Bottom Tabs)
- [Zustand](https://github.com/pmndrs/zustand) para el estado global de sesión
- `expo-linear-gradient` para los gradientes de marca por empresa
- `@expo/vector-icons` (Ionicons)
- `react-native-webview` para el portal de gestión embebido

> El backend es simulado: toda la información (sesión, pólizas, beneficiarios, beneficios) proviene de datos mock en `src/data/mock/`.

## Requisitos previos

- Node.js 18 o superior
- npm
- La app [Expo Go](https://expo.dev/go) en tu dispositivo móvil, o un emulador de Android/iOS configurado localmente

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start        # abre el Metro Bundler / Expo Dev Tools
npm run android  # abre directamente en un emulador/dispositivo Android
npm run ios      # abre directamente en un simulador iOS (requiere macOS)
npm run web      # ejecuta una versión web (experimental)
```

Con `npm start`, escanea el código QR con la app Expo Go para probar en un dispositivo físico, o presiona `a` / `i` en la terminal para abrir el emulador correspondiente.

## Usuarios de prueba

No hay backend real: el inicio de sesión valida contra credenciales mock. El usuario y la contraseña son iguales para cada empresa:

| Usuario  | Contraseña | Empresa |
|----------|------------|---------|
| `cenit`  | `cenit`    | Cenit   |
| `ocensa` | `ocensa`   | Ocensa  |
| `roche`  | `roche`    | Roche   |

## Funcionalidades

- **Login** con branding dinámico y validación de credenciales
- **Inicio**: vigencia y estado de la póliza activa por empresa
- **Familia**: beneficiarios registrados, con campos que varían según la empresa
- **Beneficios**: catálogo filtrable por categoría, con detalle expandible
- **Gestionar**: acceso al portal de administración de beneficios vía WebView
- **Mi Perfil**: datos del usuario, empresa afiliada y cierre de sesión

## Estructura del proyecto

```
src/
├── core/config/        # Configuración y temas (colores, logos) por empresa
├── data/
│   ├── mock/            # Datos simulados de autenticación, beneficiarios y beneficios
│   ├── models/           # Interfaces TypeScript del dominio
│   └── services/         # Servicios que simulan llamadas a una API
├── features/
│   ├── auth/screens/          # Login
│   ├── home/screens/          # Inicio / vigencias
│   ├── beneficiaries/screens/ # Familia / beneficiarios
│   ├── benefits/screens/      # Catálogo de beneficios
│   ├── portal/screens/        # Portal de gestión (WebView)
│   └── profile/screens/       # Perfil de usuario
├── navigation/          # Navegación principal (stack + tabs)
├── shared/
│   ├── components/      # Componentes reutilizables (logo de empresa, badges, loading)
│   └── theme/            # Design tokens: espaciado, tipografía, radios, colores base
└── store/                # Estado global (Zustand)
```

## Notas

- Proyecto de uso privado.
- La configuración de cada empresa (colores, logo, nombre) vive en `src/core/config/companies.config.ts`.
