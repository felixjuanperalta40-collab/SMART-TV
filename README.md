# ECUADOR TV MAX

Aplicación web instalable (PWA) para consultar y reproducir canales ecuatorianos dentro de un reproductor integrado.

## Catálogo y fuentes configuradas

El catálogo muestra 10 canales: Oromar TV, Teleamazonas, Ecuavisa, RTS, TC Televisión, Gamavisión, Ecuador TV, RTU, TVC y Telerama.

Fuentes configuradas en esta versión:
- **Oromar TV:** señal HLS directa `oromar.tv`.
- **Teleamazonas:** reproductor incrustado de YouTube del canal.
- **RTS:** página oficial En Vivo (`rts.com.ec/envivo/`) cargada en el reproductor interno; su inserción puede estar restringida por el sitio.
- **TC Televisión:** página oficial En Vivo (`tctelevision.com/envivo/`) cargada en el reproductor interno; su inserción puede estar restringida por el sitio.
- **Gamavisión:** reproductor Restream enlazado desde la página oficial de Gamavisión.

Los canales Ecuavisa, Ecuador TV, RTU, TVC y Telerama aparecen en la guía, pero siguen pendientes de una fuente que se pueda insertar y cuyo uso esté permitido. No se inventan enlaces HLS ni se extraen señales privadas.

## Avisos importantes

- Estas integraciones usan los reproductores de las plataformas/canales, no copian ni retransmiten una señal HLS propia.
- Que un reproductor esté publicado o incrustado en la página del canal no equivale a una licencia general para retransmisión comercial, redistribución, descarga o monetización. Para esos usos hay que obtener autorización escrita del titular.
- La reproducción depende de que el directo esté activo, de las reglas de inserción, la región, la conexión y las políticas de cada proveedor.
- El proyecto no abre páginas externas automáticamente: las fuentes se cargan en el reproductor integrado. Algunas plataformas pueden mostrar controles, avisos o restricciones propios.
- La inclusión de una fuente no constituye una prueba de que haya sido probada en todos los dispositivos o territorios.

## Publicar en GitHub Pages

1. Descomprime el ZIP.
2. Sube el contenido de la carpeta `ecuador_tv_max` a la raíz de tu repositorio.
3. En GitHub, abre **Settings → Pages**.
4. Selecciona la rama principal y la carpeta `/ (root)` y guarda.
5. Espera a que GitHub Pages publique la aplicación.

## Añadir una fuente

Edita `channels.js`. Para HLS configura `streamUrl` con una URL HTTPS `.m3u8` cuyo uso esté permitido y cuyo servidor acepte reproducción desde el dominio de la app. Para inserciones permitidas configura `embedUrl` con la URL oficial de inserción del proveedor.


Actualización técnica: se reemplazaron los enlaces genéricos de directos de YouTube de RTS y TC por sus páginas oficiales En Vivo, porque el reproductor de YouTube solo funciona cuando el canal mantiene un directo activo y permite inserción. Se incrementó la versión de caché de la PWA para evitar conservar archivos antiguos.


## Mejoras para Smart TV
- Interfaz ampliada para pantallas grandes (televisores 1080p y 4K).
- Botones, tipografía y tarjetas de canales más grandes.
- Navegación de la guía con flechas del control remoto y selección con OK/Enter.
- Botón para ampliar el reproductor a pantalla completa.
- Archivos con versión de caché renovada para evitar que el televisor siga mostrando la interfaz antigua.

Nota: la compatibilidad de reproducción depende del navegador del televisor y de las restricciones de cada proveedor de señal. Para televisores antiguos, se recomienda abrir la app desde un navegador actualizado o un dispositivo Android TV/Google TV.
