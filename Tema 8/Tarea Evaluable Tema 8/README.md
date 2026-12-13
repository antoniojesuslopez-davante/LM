# Banco de material · Prueba individual de CSS

**1.º DAM · Lenguajes de Marcas · Tema 8 · 55 minutos · 10 puntos**

La mediateca necesita que el alumnado identifique de un vistazo qué equipos puede pedir. El inventario cambia cada día. Tu diseño debe seguir funcionando si se reordenan los equipos.

Descomprime el ZIP, abre la carpeta en VS Code y carga index.html en el navegador. Escribe tu nombre en estilos.css. Trabaja únicamente en ese archivo, sin cambiar el HTML y sin JavaScript. Elige colores legibles. Guarda y recarga periódicamente.

## 1. Identidad de la mediateca · 7 min · 1,5 puntos

- Aplica al documento una fuente sans serif con alternativa genérica y un interlineado de 1,5.
- Muestra el título principal centrado, en mayúsculas y a 30 px. Destaca la sede en negrita con 2 px entre letras.
- Pon en cursiva solo la introducción. Aumenta el tamaño y cambia el color de su primera letra. El párrafo de reserva debe quedar sin estos efectos.

## 2. Condiciones de préstamo · 8 min · 1,5 puntos

- Usa viñetas cuadradas situadas dentro de la caja de cada elemento.
- Destaca en negrita únicamente la segunda norma por su posición.
- Añade «Importante · » antes del texto de la última norma mediante CSS. El aviso debe seguir al último elemento aunque se añadan normas.

## 3. Inventario interactivo · 17 min · 3 puntos

- La tabla debe ocupar el ancho interior del panel. Une los bordes, aplica líneas de 1 px y deja 8 px de relleno en todas las celdas.
- Alinea el título de la tabla a la izquierda. Usa fondo oscuro y texto claro en la cabecera. Alinea a la derecha la última columna, incluida su cabecera.
- Sombrea las filas pares del cuerpo. Al pasar el ratón, todas las filas de datos deben mostrar el mismo fondo de resaltado. La cabecera debe permanecer igual.
- Añade « (agotado)» en un color destacado tras el nombre de cada equipo cuya fila tenga la clase agotado. Conserva el cero de la última columna. No uses números de fila para identificar los equipos agotados.
- Haz que el enlace cambie de aspecto al pasar el ratón y al recibir el foco con Tab.

**Comprueba** que el trípode y la grabadora muestran el aviso, aunque uno esté en una fila par y el otro en una impar.

## 4. Dimensiones del panel · 10 min · 2 puntos

El panel blanco debe distinguirse del fondo de la página. En una ventana amplia medirá **640 px de ancho exterior**, sin contar márgenes. Declara un ancho de 640 px, un relleno de 24 px y un borde continuo de 2 px en los cuatro lados. Centra el panel horizontalmente y deja 32 px de margen arriba y abajo. Debe encogerse cuando haya menos espacio disponible. Compruébalo con una ventana de unos 480 px.

## 5. Diagnóstico con F12 · 10 min · 2 puntos

Abre el inspector, selecciona main.panel y localiza el modelo de cajas en Calculado / Computed. Usa una ventana amplia con más de 750 px disponibles para la página. Si hace falta, desacopla el inspector.

1. Con el diseño final, captura el diagrama con los valores visibles. Guarda la imagen como final.png.
2. Cambia temporalmente el modelo de caja a content-box desde el inspector. Mantén el resto de las propiedades. Guarda otra captura como prueba.png.
3. En un comentario al final del CSS, anota para cada caso el ancho del contenido, los bordes laterales observados y el ancho exterior sin márgenes. Escribe las operaciones. Si aparecen decimales, usa las cifras que ves.
4. Explica por qué cambia el ancho exterior. Si el relleno subiera a 30 px por lado, ¿cuánto mediría el contenido del diseño final con bordes exactos de 2 px? Justifica la respuesta sin modificar el archivo.

## Entrega · 3 min

Recarga para descartar los cambios temporales y comprueba el panel final. Entrega un ZIP llamado Apellidos_Nombre_T08.zip con index.html original, estilos.css y las dos capturas. No incluyas datos personales ajenos en las imágenes.
