# Ejercicios React

Este proyecto es una colección de ejercicios prácticos para aprender React. Incluye componentes básicos que demuestran conceptos fundamentales como el manejo de estado, hooks personalizados, efectos y eventos.

## Características

- **LikeButton**: Un componente de botón de "me gusta" y "no me gusta" que maneja el conteo de likes.
- **AvisoFugaz**: Un mensaje de bienvenida que aparece temporalmente y se desvanece después de 3 segundos.
- **Bombilla**: Un interruptor que simula una bombilla encendida/apagada usando un hook personalizado.
- **useInterruptor**: Un hook personalizado para manejar estados de encendido/apagado.

## Tecnologías Utilizadas

- **React 19**: Biblioteca para construir interfaces de usuario.
- **Vite**: Herramienta de construcción rápida para desarrollo moderno.
- **Tailwind CSS 4**: Framework de CSS utilitario para estilos.
- **ESLint**: Linter para mantener la calidad del código.

## Instalación

1. Clona el repositorio:
   ```bash
   git clone <url-del-repositorio>
   cd ejercicios-react
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Abre tu navegador en `http://localhost:5173` para ver la aplicación.

## Scripts Disponibles

- `npm run dev`: Inicia el servidor de desarrollo con hot reload.
- `npm run build`: Construye la aplicación para producción.
- `npm run lint`: Ejecuta ESLint para verificar el código.
- `npm run preview`: Previsualiza la build de producción.

## Estructura del Proyecto

```
src/
├── App.jsx              # Componente principal
├── main.jsx             # Punto de entrada
├── index.css            # Estilos globales
└── components/
    ├── LikeButton.jsx   # Botón de likes
    ├── AvisoFugaz.jsx   # Mensaje fugaz
    ├── Bombilla.jsx     # Interruptor de bombilla
    └── useInterruptor.jsx # Hook personalizado
```

## Aprendizaje

Este proyecto está diseñado para practicar:
- Uso de hooks como `useState` y `useEffect`.
- Creación de hooks personalizados.
- Manejo de eventos y estado en React.
- Estilos con Tailwind CSS.
- Configuración de Vite para proyectos React.

¡Experimenta modificando los componentes para profundizar en tu aprendizaje de React!
