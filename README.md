"https://facudev04.github.io/Asistente-Virtual/"

# 🎓 Colegio San José — Secretaría Virtual

Chatbot con IA para la secretaría del Colegio San José. Permite a estudiantes, padres y personal consultar horarios, fechas de exámenes y realizar trámites administrativos de forma rápida a través de un asistente inteligente.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3-06B6D4?style=flat&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite)
![Gemini](https://img.shields.io/badge/Gemini_2.5_Flash-AI-4285F4?style=flat&logo=google)

---

## ✨ Funcionalidades

- 💬 Chat flotante con animación de apertura/cierre
- 🤖 Respuestas en tiempo real con **Google Gemini 2.5 Flash**
- 📋 Número de consulta único generado por sesión
- 👤 Derivación a humano 
- 📞 Proporciona el teléfono de contacto del colegio automáticamente
- 🎓 Iconos con **Lucide React**
- 📱 Diseño responsive para celulares

---

## 🛠 Tecnologías

| Tecnología | Uso |
|---|---|
| React 18 | UI y manejo de estado |
| Vite | Bundler y dev server |
| Tailwind CSS 3 | Estilos con `@apply` |
| Lucide React | Iconografía |
| Google Gemini API | Motor de IA |

---

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/facudev04/Asistente-Virtual
cd chat-bot
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar la API Key

En `src/App.jsx`, reemplazá la variable con tu propia key de Google AI Studio:

```js
const GEMINI_API_KEY = "TU_API_KEY_AQUI";
```

> Obtené tu key gratis en [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey)

### 4. Correr el proyecto

```bash
npm run dev
```

Abrí [http://localhost:5173](http://localhost:5173) en tu navegador.

---

## 📁 Estructura del proyecto

```
chat-bot/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx        # Componente principal + lógica del chat
│   ├── App.css        # Estilos con Tailwind @apply
│   ├── index.css      # Directivas base de Tailwind
│   └── main.jsx       # Entry point
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

---

## 🤖 Configuración del asistente

El asistente está configurado como secretaria virtual del Colegio San José. Puede responder consultas sobre:

- Horarios de clases y actividades
- Fechas de exámenes y evaluaciones
- Trámites administrativos (inscripciones, certificados, constancias)
- Información general del colegio
- Calendario escolar
- Teléfono de contacto: **1189367344**

Para modificar el comportamiento del asistente, editá la constante `SYSTEM_PROMPT` en `src/App.jsx`.

---

## 📦 Build para producción

```bash
npm run build
```

Los archivos compilados se generan en la carpeta `dist/`.

---
