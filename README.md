# Rick & Morty App - Expo & React Native

Una aplicación móvil moderna e interactiva para explorar los personajes de la serie **Rick and Morty**. Este proyecto fue desarrollado desde cero con el ecosistema de **Expo** y **React Native** como una práctica integral para dominar el desarrollo móvil moderno, la navegación dinámica, el consumo de APIs externas y la estilización fluida con Tailwind CSS.

---

## 📸 Capturas de Pantalla

|                                         Pantalla de Inicio                                         |                                   Detalle de Personaje                                   |                            Pantalla "Sobre el proyecto"                            |
| :------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------: |
| ![Inicio](./capturas/home.png) | ![Detalle](./capturas/details.png) | ![About](./capturas/about.png) |
|                                  _Listado completo de personajes_                                  |                           _Información detallada e individual_                           |                          _Objetivos y stack del proyecto_                          |

---

## Características Principales

- **Navegación Basada en Archivos**: Implementación de **Expo Router** utilizando navegación por pestañas (**Tab Navigation**) para la navegación principal e interfaz de pila (**Stack Navigation**) para acceder al detalle dinámico de cada personaje.
- **Consumo de API en Tiempo Real**: Integración asíncrona mediante `fetch` para consumir la API de **Rick & Morty**, administrando estados de carga y errores de conexión.
- **Estilo Moderno e Interfaces Oscuras**: Diseño de interfaz premium oscura ("Dark Mode") implementado con **NativeWind v4** (Tailwind CSS adaptado para React Native).
- **Microanimaciones**: Tarjetas de personajes animadas individualmente en su entrada mediante la API nativa de animaciones de React Native (`Animated.View`) para un efecto visual progresivo.
- **Componentes Reutilizables**: Modularización limpia del código con componentes desacoplados (`CharacterCard`, `Status`, `Screen`, `Logo`, `Icons`).

---

## Stack Tecnológico

- **Framework**: [Expo](https://expo.dev/) (v54) & [React Native](https://reactnative.dev/)
- **Enrutamiento**: [Expo Router](https://docs.expo.dev/router/introduction/) (v6)
- **Estilización**: [NativeWind v4](https://www.nativewind.dev/) (Tailwind CSS v3)
- **Fuente de Datos**: [The Rick and Morty API](https://rickandmortyapi.com/)

---

## Estructura del Proyecto

```text
├── app/
│   ├── (tabs)/
│   │   ├── _layout.js      # Layout de navegación por pestañas (Home, About)
│   │   ├── about.js        # Información del proyecto y stack aprendido
│   │   └── index.js        # Punto de entrada de las pestañas (Main.jsx)
│   ├── _layout.js          # Stack de navegación principal (Header, Logos, etc.)
│   └── [id].js             # Pantalla de detalle dinámica de cada personaje (Fetch individual)
├── components/
│   ├── CharacterCard.jsx   # Tarjeta con animación progresiva
│   ├── Icons.jsx           # Colección de iconos en SVG
│   ├── Logo.jsx            # Logo de la app en SVG
│   ├── Main.jsx            # Lógica de carga y listado de la pantalla principal
│   ├── Screen.jsx          # Wrapper con diseño base de pantalla (Fondo negro)
│   └── Status.jsx          # Etiqueta de estado del personaje (Vivo, Muerto, Desconocido)
├── tailwind.config.js      # Configuración de Tailwind CSS
├── global.css              # Estilos CSS globales
├── babel.config.js         # Configuración de Babel (Preset de NativeWind)
└── package.json            # Scripts y dependencias del proyecto
```

---

## Notas de Desarrollo & Pendientes (TODO)

- **Límites de Carga**: Actualmente solo se realiza el fetch a la primera lista de personajes (primera página de 20 personajes) de la API.
- **Demora / Retraso de Animación**: Se está utilizando un delay fijo (`setTimeout` y retraso de índice en la animación) para poder apreciar la animación progresiva de entrada de las tarjetas y el indicador de carga (`ActivityIndicator`).
- **Paginación (A futuro)**: Pendiente implementar paginación o Scroll Infinito (`onEndReached` en `FlatList`) para cargar dinámicamente el resto de las páginas de personajes de la API de manera fluida.

---
