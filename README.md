# Rick & Morty Characters App

Aplicación web desarrollada con **React 19**, **Next.js**, **TypeScript**, **Redux Saga** y **CSS Modules** que permite explorar personajes del universo de Rick & Morty y gestionar favoritos.

## 🚀 Instalación

### 1. Instalar dependencias
```bash
npm install
```

### 2. Iniciar JSON Server (Terminal 1)
```bash
npm run json-server
```
*El servidor JSON correrá en `http://localhost:3001`*

### 3. Iniciar Next.js (Terminal 2)
```bash
npm run dev
```
*La aplicación estará disponible en `http://localhost:3000`*

## 📱 Funcionalidades

- ✅ Explorar personajes de Rick & Morty
- ✅ Búsqueda en tiempo real
- ✅ Sistema de favoritos persistente
- ✅ Página dedicada de favoritos (`/favorites`)
- ✅ Estados de carga y manejo de errores
- ✅ Diseño responsive

## 🛠️ Tecnologías Utilizadas

- **Next.js 15** - Framework React
- **React 19** - Biblioteca UI
- **TypeScript** - Tipado estático
- **Redux Toolkit + Saga** - Gestión de estado
- **CSS Modules** - Estilos modulares
- **JSON Server** - API local para favoritos
- **Axios** - Cliente HTTP

## 📂 Estructura del Proyecto

```
src/
├── app/                    # Páginas (App Router)
├── components/             # Componentes React
├── store/                  # Redux store y sagas
├── services/               # APIs y servicios
├── types/                  # Tipos TypeScript
└── styles/                 # Estilos globales
```

---

## Comentarios de desarrollo
Tuve un tiempo muy limitado, de haber tenido más tiempo habría mejorado significativamente la UI, los problemas que tuve durante el desarrollo fue que no tuve oportunidad de agregar la función de dislike y un correcto diseño responsivo, dejando de lado los temas de tiempo me gustó bastante trabajar en este desarrollo y lo complementaré en un siguiente commit después de la entrega, gracias por su confianza y la oportunidad.
