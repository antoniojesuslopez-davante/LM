# Festival de cortos · Taller de CSS

**1.º DAM · Lenguajes de Marcas · Tema 8 · 45 minutos**

El club de cine quiere publicar su programa. El HTML ya está aprobado. Tu trabajo consiste en convertirlo en un cartel legible modificando únicamente `estilos.css`. Puedes elegir los colores siempre que el texto se lea con claridad.

Abre la carpeta descomprimida en VS Code y abre `index.html` en el navegador. Guarda con Ctrl+S y recarga con Ctrl+R después de cada cambio.

## 1. Arranque en grupo · 5 min

Añade esta regla y comprueba que cambia toda la página.

```css
body {
  font-family: Arial, sans-serif;
  color: #17243b;
  background-color: #edf2f7;
  line-height: 1.5;
}
```

Antes de seguir, predice qué pasará si cambias el color de `body`. ¿El enlace se comporta igual que el título? Compruébalo y recupera el color inicial.

## 2. Da jerarquía al cartel · 8 min

- Centra el título principal, ponlo a 32 px y muéstralo en mayúsculas desde CSS.
- Destaca la edición en negrita con 2 px de separación entre letras.
- Aplica cursiva solo a la introducción. Aumenta el tamaño de su primera letra y dale otro color.

**Comprueba** que el texto sobre cómo votar sigue en redonda y que la primera letra de la edición no ha cambiado.

## 3. Destaca las instrucciones · 7 min

- Usa viñetas cuadradas y coloca los marcadores dentro de la lista.
- Pon en negrita solo la primera instrucción.
- Añade « ✓» al final de la última mediante CSS.

**Prueba de cambio.** Con F12, en Elementos, mueve el último `li` al principio arrastrándolo. ¿Qué elemento recibe ahora la marca? Recarga para recuperar el orden original.

## 4. Haz que el programa se pueda consultar · 12 min

- Ocupa el ancho disponible con la tabla. Une los bordes y aplica a todas las celdas un borde de 1 px y un relleno de 8 px.
- Alinea a la izquierda el título de la tabla y dale negrita. Usa fondo oscuro y texto blanco en la cabecera.
- Colorea las filas impares del cuerpo. Alinea a la derecha toda la columna de duración, incluida su cabecera.
- Al pasar el ratón, cualquier fila de datos debe adquirir el mismo color de resaltado. La cabecera debe conservar su aspecto.
- Haz que el enlace cambie de aspecto tanto con el ratón como al recibir el foco mediante Tab.

**Comprueba** las tres filas por separado. Si solo se resalta la segunda, revisa el orden y la especificidad de tus reglas.

## 5. Reto individual sin copiar · 10 min

El cartel blanco debe medir **600 px de ancho total**, incluidos 20 px de relleno y 2 px de borde en cada lado. Céntralo horizontalmente y deja 24 px de margen arriba y abajo. Debe encogerse si la ventana es más estrecha.

1. Prueba primero con `width: 600px` y el modelo de caja por defecto. Usa una ventana amplia. Predice el ancho exterior sin contar márgenes.
2. Pulsa F12, activa Ctrl+Mayús+C y selecciona `main.cartel`. En **Calculado / Computed**, busca el diagrama de caja. Suma el contenido, los dos rellenos y los dos bordes horizontales.
3. Corrige el ancho total sin cambiar los 600 px declarados. Comprueba el nuevo ancho del contenido y estrecha la ventana.

## 6. Salida · 3 min

Enseña tu cartel y responde en un comentario al final del CSS.

- ¿Cuánto medía la caja antes y cuánto mide el contenido después?
- ¿Qué diferencia hay entre seleccionar la última instrucción y añadirle la marca?
- ¿Qué selector cambiarías para sombrear solo la segunda fila de datos?

Antes de cerrar, recarga la página. Los cambios hechos exclusivamente en F12 se pierden.

<details>
<summary>Pistas si te bloqueas</summary>

Busca `::first-letter`, `:first-child`, `:last-child`, `::after` y `content`. En la tabla empieza por `tbody` para excluir la cabecera. Para la caja combina `box-sizing` y `max-width`.

</details>
