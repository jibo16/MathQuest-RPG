# MathQuest RPG 🔮⚔️

**Domina las matemáticas como un verdadero héroe.**

Una app gamificada para estudiar matemáticas con mecánicas RPG completas: XP, niveles, skill trees, boss fights, misiones, rachas, logros, bestiario de errores, revisiones espaciadas, estadísticas y más.

![MathQuest RPG](https://img.shields.io/badge/Status-v1.0-8b5cf6?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite)

## 🎮 Características

### Core Loop
`Resolver ejercicio → Feedback → XP → Progreso → Misión/Logro → Recompensa → Siguiente`

### 17 Módulos
| Módulo | Descripción |
|--------|-------------|
| 🧙 Perfil | Avatar, nombre, título, marco personalizable |
| 🏠 Dashboard | XP, rachas, acciones rápidas, misiones |
| 📝 Ejercicios | Generación procedural en 8 ramas con dificultad adaptativa |
| ⚡ XP/Niveles | 20 niveles con rangos y XP exponencial |
| 🔥 Rachas | Tracking diario con mensajes motivacionales |
| ⚔️ Misiones | Diarias y semanales con XP extra |
| 🗺️ Mapa | Ramas matemáticas con progreso visual |
| 📊 Resumen | Estadísticas de sesión al terminar |
| 🌳 Skill Tree | Nodos de habilidad por rama |
| 🐉 Boss Fights | Batallas cronometradas contra bosses |
| 🐛 Bestiario | Colección y revisión de errores |
| 🏆 Logros | 25 achievements en 8 categorías |
| 📖 Repaso | Revisión espaciada con SM-2 |
| 🛒 Tienda | Marcos, títulos, potenciadores, temas |
| 🎨 Personalización | Avatar, título, marco |
| 📈 Analytics | Gráficos con Recharts |
| 🧠 Dificultad | Adaptativa por rama |

### 8 Ramas Matemáticas
Aritmética · Fracciones · Porcentajes · Potencias · Álgebra · Geometría · Ecuaciones · Estadística

### 8 Bosses
Calculón · Fracturador · El Porcentista · Exponencio · La Incógnita · Poliedron · Equilibrius · El Aleatorio

## 🛠️ Tech Stack

- **Vite 7** — HMR instantáneo
- **React 19** — UI por componentes
- **Zustand** — Estado global con persistencia localStorage
- **React Router 7** — SPA routing
- **Recharts** — Visualización de datos
- **Lucide React** — Iconos SVG
- **Vanilla CSS** — Diseño premium con glassmorphism y micro-animaciones

## 🚀 Instalación

```bash
git clone https://github.com/tu-usuario/MathQuest-RPG.git
cd MathQuest-RPG
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador.

## 📁 Estructura

```
src/
├── engine/          # Lógica de juego (math, XP, streaks, difficulty, SM-2)
├── data/            # Datos estáticos (branches, missions, achievements, bosses, shop, skill tree)
├── stores/          # Zustand stores con persistencia (player, exercise, mission, achievement, boss, error, shop, review, skill tree)
├── components/      # Componentes reutilizables (XPBar, LevelBadge, StreakFlame, Avatar, MissionCard, Navbar, AchievementPopup)
└── screens/         # 14 pantallas completas
```

## 📄 Licencia

MIT
