# 🌲 Gravity Falls App

Aplicación Angular 17 que consume la [Gravity Falls API](https://gravity-falls-api.vercel.app/documentation) y muestra los 143 personajes de la serie en un diseño oscuro y elegante.

## 🚀 Cómo ejecutar

### 1. Instalar dependencias
```bash
npm install
```

### 2. Correr el servidor de desarrollo
```bash
ng serve
```

Abre tu navegador en `http://localhost:4200`

---

## 📁 Estructura del proyecto

```
src/app/
├── core/
│   ├── models/
│   │   └── character.model.ts       # Interfaz Character
│   ├── services/
│   │   └── characters.service.ts    # Llamadas a la API
│   └── core.module.ts
├── shared/
│   ├── components/
│   │   ├── character-card/          # Tarjeta de personaje
│   │   └── character-modal/         # Modal de detalle
│   └── shared.module.ts
├── characters/
│   ├── characters.component.*       # Vista principal (grid)
│   └── characters.module.ts
├── app.module.ts
└── app-routing.module.ts
```

---

## ✨ Funcionalidades

- ✅ Lista de 143 personajes en tarjetas (grid responsive)
- ✅ Modal emergente con detalle al hacer clic en una card
- ✅ Imagen, nombre, episodio y frase del personaje
- ✅ Tema oscuro con SCSS
- ✅ Arquitectura modular Angular 17
- ✅ Lazy loading del módulo de personajes
