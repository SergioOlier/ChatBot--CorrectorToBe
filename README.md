# 🤖 Cessy - Grammar Correction Chatbot

<div align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
</div>

<div align="center">
  <h3>🎯 Tu asistente inteligente para dominar el verbo TO BE en inglés</h3>
  <p>Un chatbot educativo interactivo que ayuda a estudiantes a corregir errores gramaticales específicamente con el verbo TO BE a través de práctica estructurada y retroalimentación instantánea.</p>
</div>

---

## 📋 Tabla de Contenidos

- [🌟 Características](#-características)
- [🚀 Instalación y Ejecución](#-instalación-y-ejecución)
- [💡 Cómo Usar Cessy](#-cómo-usar-cessy)
- [🎮 Ejemplos de Uso](#-ejemplos-de-uso)
- [🛠️ Tecnologías Utilizadas](#️-tecnologías-utilizadas)
- [📁 Estructura del Proyecto](#-estructura-del-proyecto)
- [🤝 Contribuir](#-contribuir)

---

## 🌟 Características

### ✨ **Validación Inteligente de Gramática**
- **Detección avanzada de errores** en oraciones con verbo TO BE
- **Soporte para contracciones** (I'm, you're, he's, she's, etc.)
- **Análisis de múltiples estructuras**: afirmativas, negativas, preguntas WH
- **Validación de tiempos**: presente, pasado y futuro con "going to"

### 🎯 **Práctica Estructurada**
- **Sistema de menús interactivo** para diferentes tipos de ejercicios
- **Retroalimentación específica** con ejemplos correctos
- **Progresión gradual** adaptada al nivel del estudiante
- **Interfaz conversacional** amigable y educativa

### 🎨 **Diseño Moderno**
- **Landing page atractiva** con animaciones suaves
- **Diseño responsive** que funciona en móviles, tablets y desktop
- **Tema claro/oscuro** automático
- **Transiciones fluidas** entre secciones

---

## 🚀 Instalación y Ejecución

### 📋 **Prerrequisitos**
- Node.js 18+ instalado en tu sistema
- npm o yarn como gestor de paquetes

### 🔧 **Opción 1: Instalación Estándar**

1. **Clona o descarga el repositorio**
   \`\`\`bash
   git clone https://github.com/tu-usuario/cessy-chatbot.git
   cd cessy-chatbot
   \`\`\`

2. **Instala las dependencias**
   \`\`\`bash
   npm install
   # o si prefieres yarn
   yarn install
   \`\`\`

3. **Ejecuta el proyecto en modo desarrollo**
   \`\`\`bash
   npm run dev
   # o con yarn
   yarn dev
   \`\`\`

4. **Abre tu navegador**
   \`\`\`
   http://localhost:3000
   \`\`\`

### ⚡ **Opción 2: Instalación con shadcn CLI (Recomendada)**

1. **Instala shadcn CLI globalmente**
   \`\`\`bash
   npm install -g @shadcn/ui
   \`\`\`

2. **Crea el proyecto usando el comando específico**
   \`\`\`bash
   # El comando exacto se encuentra en el archivo de instalación del proyecto
   npx create-next-app@latest cessy-chatbot --typescript --tailwind --eslint
   \`\`\`

3. **Navega al directorio y ejecuta**
   \`\`\`bash
   cd cessy-chatbot
   npm run dev
   \`\`\`

### 🌐 **Opción 3: Despliegue Rápido**

**Deploy en Vercel (1-click)**
1. Haz fork de este repositorio
2. Conecta tu cuenta de GitHub con Vercel
3. Importa el proyecto y despliega automáticamente

---

## 💡 Cómo Usar Cessy

### 🎬 **Inicio de Sesión**
1. **Navega a la sección de chat** en la landing page
2. **Escribe "start"** para comenzar tu sesión de práctica
3. **Sigue las instrucciones** que Cessy te proporciona

### 📚 **Menú de Opciones**

Cessy ofrece diferentes tipos de ejercicios:

#### **1. Oraciones Afirmativas - Presente**
\`\`\`
Ejemplo: "I am a student" ✅
Error común: "i am student" ❌
Corrección: "I am a student." ✅
\`\`\`

#### **2. Oraciones Negativas - Presente**
\`\`\`
Ejemplo: "She is not happy" ✅
Error común: "She not happy" ❌
Corrección: "She is not happy." ✅
\`\`\`

#### **3. Preguntas WH - Presente**
\`\`\`
Ejemplo: "Where are you from?" ✅
Error común: "where you from?" ❌
Corrección: "Where are you from?" ✅
\`\`\`

#### **4. Oraciones Afirmativas - Pasado**
\`\`\`
Ejemplo: "They were at home" ✅
Error común: "They was at home" ❌
Corrección: "They were at home." ✅
\`\`\`

#### **5. Futuro con "going to"**
\`\`\`
Ejemplo: "I am going to study" ✅
Error común: "I going to study" ❌
Corrección: "I am going to study." ✅
\`\`\`

---

## 🎮 Ejemplos de Uso

### 💬 **Conversación Típica con Cessy**

\`\`\`
👤 Usuario: start
🤖 Cessy: ¡Hola! Soy Cessy, tu asistente de gramática. ¿Cuál es tu nombre?

👤 Usuario: Maria
🤖 Cessy: ¡Hola Maria! Selecciona una opción:
         1. Oraciones afirmativas - presente
         2. Oraciones negativas - presente
         3. Preguntas WH - presente
         4. Oraciones afirmativas - pasado
         5. Futuro con "going to"

👤 Usuario: 1
🤖 Cessy: Perfecto! Escribe una oración afirmativa en presente usando el verbo TO BE.

👤 Usuario: i am happy
🤖 Cessy: ❌ Hay algunos errores en tu oración:
         - "i" debe comenzar con mayúscula: "I"
         - Falta el punto final
         ✅ Corrección: "I am happy."
\`\`\`

### 🔍 **Tipos de Errores que Detecta Cessy**

| Error | Ejemplo Incorrecto | Corrección |
|-------|-------------------|------------|
| **Mayúsculas** | `i am student` | `I am a student.` |
| **Artículos faltantes** | `She is teacher` | `She is a teacher.` |
| **Puntuación** | `Are you ready` | `Are you ready?` |
| **Contracciones** | `Im happy` | `I'm happy.` |
| **Concordancia** | `They was here` | `They were here.` |
| **Estructura WH** | `Where you are` | `Where are you?` |

---

## 🛠️ Tecnologías Utilizadas

### 🎨 **Frontend**
- **Next.js 15** - Framework de React para aplicaciones web modernas
- **React 18** - Biblioteca para interfaces de usuario interactivas
- **TypeScript** - JavaScript con tipado estático para mayor seguridad
- **Tailwind CSS v4** - Framework de CSS utilitario para estilos rápidos

### ✨ **UI/UX**
- **shadcn/ui** - Componentes de interfaz modernos y accesibles
- **Framer Motion** - Animaciones suaves y transiciones elegantes
- **Lucide React** - Iconos vectoriales modernos y consistentes

### 🧠 **Lógica del Chatbot**
- **Regex avanzados** - Patrones de validación gramatical sofisticados
- **Estado de conversación** - Manejo inteligente del flujo de diálogo
- **Autocorrección** - Sistema de sugerencias y correcciones automáticas

---

## 📁 Estructura del Proyecto

\`\`\`
cessy-chatbot/
├── 📁 app/
│   ├── 📄 layout.tsx          # Layout principal de la aplicación
│   ├── 📄 page.tsx            # Landing page con secciones animadas
│   └── 📄 globals.css         # Estilos globales y variables CSS
├── 📁 components/
│   ├── 📄 cessy-chat.tsx      # Componente principal del chatbot
│   └── 📁 ui/                 # Componentes de interfaz (shadcn/ui)
├── 📁 lib/
│   └── 📄 utils.ts            # Utilidades y funciones auxiliares
├── 📄 next.config.mjs         # Configuración de Next.js
├── 📄 package.json            # Dependencias y scripts
├── 📄 tailwind.config.js      # Configuración de Tailwind CSS
└── 📄 README.md               # Documentación del proyecto
\`\`\`

### 🔧 **Componentes Clave**

#### **`cessy-chat.tsx`** - El Corazón del Chatbot
- **Estado de conversación** con diferentes fases (saludo, menú, práctica)
- **Validación gramatical** usando regex patterns avanzados
- **Autocorrección inteligente** para contracciones y errores comunes
- **Interfaz de chat** responsive con historial de mensajes

#### **`page.tsx`** - Landing Page Interactiva
- **Sección Hero** con presentación de Cessy
- **Explicación detallada** del funcionamiento del chatbot
- **Chat integrado** en el centro de la página
- **Animaciones de scroll** suaves entre secciones

---

## 🎯 **Características Técnicas Avanzadas**

### 🧮 **Sistema de Validación**
\`\`\`typescript
// Ejemplo de regex para validar oraciones afirmativas
const affirmativeRegex = /^[A-Z][^.!?]*\b(am|is|are)\b[^.!?]*\.$/
\`\`\`

### 🔄 **Estados del Chatbot**
- `GREETING` - Saludo inicial y recolección de nombre
- `MENU` - Presentación de opciones de práctica
- `PRACTICE` - Sesión activa de corrección gramatical
- `FEEDBACK` - Retroalimentación y sugerencias

### 🎨 **Animaciones CSS**
- **Fade-in-up** para elementos que aparecen al hacer scroll
- **Slide-in-left** para la presentación del hero
- **Smooth scroll** entre secciones de la página

---

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Si quieres mejorar Cessy:

1. **Fork** el repositorio
2. **Crea una rama** para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. **Commit** tus cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. **Push** a la rama (`git push origin feature/nueva-funcionalidad`)
5. **Abre un Pull Request**

### 🐛 **Reportar Bugs**
Si encuentras algún error, por favor abre un issue describiendo:
- El comportamiento esperado vs el actual
- Pasos para reproducir el error
- Capturas de pantalla si es necesario

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

## 👨‍💻 Autor

Desarrollado con ❤️ para estudiantes de inglés que quieren dominar el verbo TO BE.

**¿Tienes preguntas?** ¡No dudes en abrir un issue o contactarme!

---

<div align="center">
  <p><strong>⭐ Si te gusta este proyecto, no olvides darle una estrella ⭐</strong></p>
  <p>Hecho con Next.js, React, TypeScript y mucho café ☕</p>
</div>
