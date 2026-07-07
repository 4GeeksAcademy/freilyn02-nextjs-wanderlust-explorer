# Wanderlust Labs

## Descripcion
Wanderlust Labs es una plataforma de exploracion de experiencias de viaje. Su objetivo es ayudar a descubrir actividades de forma rapida, visual y personalizada mediante busqueda por texto, filtros por categoria y un sistema de favoritos.

## Tecnologias Usadas
- React
- Next.js (App Router)
- Tailwind CSS

## Design References
- Airbnb: tomamos como base su exploracion visual con tarjetas consistentes, filtros visibles y jerarquia clara para facilitar el escaneo rapido de opciones.
- Viator: usamos su enfoque de descubrimiento de actividades con informacion clave (categoria, precio, rating y ubicacion) para apoyar decisiones de reserva con menos friccion.
- Por que este estilo: combinar patron de marketplace visual + filtros accionables mejora usabilidad, conversion y confianza para un MVP de experiencias turisticas.

## Instalacion y Ejecucion
1. Clona el repositorio.
2. Entra a la carpeta del proyecto:

```bash
cd nextjs-wanderlust-explorer
```

3. Instala dependencias:

```bash
npm install
```

4. Corre el servidor de desarrollo:

```bash
npm run dev
```

5. Abre la aplicacion en:

```text
http://localhost:3000
```

## Retos Superados
- Filtrado dinamico: implementacion de filtros combinados por texto y categoria sin recargar la pagina, mejorando la experiencia de exploracion en tiempo real.
- Optimizacion de imagenes: migracion a `next/image`, ajuste de carga prioritaria para tarjetas superiores (LCP) y configuracion responsiva para mejorar rendimiento y estabilidad visual.
