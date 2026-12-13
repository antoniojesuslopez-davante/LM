# Entrenamiento Teórico Tipo Test por Niveles

**Asignatura:** Lenguajes de Marcas y Sistemas de Gestión de Información  
**Tema 8:** Propiedades CSS y Modelo de Cajas  

> **Instrucciones para el alumnado:**  
> Lee atentamente cada pregunta y selecciona la opción que consideres correcta antes de desplegar la solución. En las preguntas de código, analiza el efecto de cada propiedad antes de comprobar la respuesta.

---

## Nivel 1: Básico (Sintaxis y Conceptos Fundamentales)

### Pregunta 1
¿Qué símbolo se utiliza en la sintaxis de CSS para indicar y aplicar un pseudoelemento sobre un elemento HTML?

- **A)** Un solo signo de arroba (`@`), como por ejemplo `@first-letter`
- **B)** Dos signos de puntos dobles consecutivos (`::`), como por ejemplo `::after` o `::first-line`
- **C)** Un solo signo de puntos dobles (`:`), igual que en las pseudoclases
- **D)** Un signo de porcentaje (`%`), como por ejemplo `%first-line`

<details>
<summary>Ver respuesta y explicación</summary>

**Respuesta correcta:** **B**

**Justificación:**  
En CSS3, los pseudoelementos se indican expresamente con dos pares de puntos dobles (`::`) para diferenciarlos sintácticamente de las pseudoclases, las cuales utilizan un único par de puntos (`:`) (por ejemplo, `:hover` o `:first-child`). Las opciones A, C y D presentan símbolos incorrectos o corresponden a otras estructuras CSS (como las *at-rules* `@`).

</details>

---

### Pregunta 2
En el modelo de cajas (*Box Model*) de CSS, ¿cuál es el orden correcto de las capas desde el contenido interior hacia el exterior del elemento?

- **A)** Contenido (`content`) → Margen (`margin`) → Relleno (`padding`) → Borde (`border`)
- **B)** Contenido (`content`) → Relleno (`padding`) → Borde (`border`) → Margen (`margin`)
- **C)** Relleno (`padding`) → Contenido (`content`) → Margen (`margin`) → Borde (`border`)
- **D)** Margen (`margin`) → Borde (`border`) → Relleno (`padding`) → Contenido (`content`)

<details>
<summary>Ver respuesta y explicación</summary>

**Respuesta correcta:** **B**

**Justificación:**  
El modelo de cajas establece una jerarquía de capas estricta desde el centro hacia afuera:
1. Contenido (`content`)
2. Relleno interior transparente (`padding`)
3. Borde (`border`)
4. Margen exterior transparente (`margin`)

Las demás opciones alteran el orden de la estructura envolvente de los elementos HTML.

</details>

---

### Pregunta 3
Para transformar todo el texto de un elemento a letras mayúsculas mediante la propiedad `text-transform`, ¿qué valor debe asignarse?

- **A)** `text-transform: capitalize;`
- **B)** `text-transform: uppercase;`
- **C)** `text-transform: lowercase;`
- **D)** `text-transform: bold;`

<details>
<summary>Ver respuesta y explicación</summary>

**Respuesta correcta:** **B**

**Justificación:**  
El valor `uppercase` convierte todos los caracteres a mayúsculas. El valor `lowercase` los pasa a minúsculas, `capitalize` solo pone en mayúscula la primera letra de cada palabra, y `bold` no es un valor válido para `text-transform` sino para `font-weight`.

</details>

---

### Pregunta 4
¿Qué propiedad de CSS permite sustituir la viñeta estándar de una lista desordenada (`<ul>`) por una imagen personalizada?

- **A)** `list-style-image: url('imagen.png');`
- **B)** `list-style-type: url('imagen.png');`
- **C)** `list-style-position: image('imagen.png');`
- **D)** `background-bullet: url('imagen.png');`

<details>
<summary>Ver respuesta y explicación</summary>

**Respuesta correcta:** **A**

**Justificación:**  
La propiedad `list-style-image` especifica mediante la función `url()` la ruta de la imagen que se empleará como viñeta. `list-style-type` acepta valores predefinidos como `disc`, `circle` o `square`. `list-style-position` controla si la viñeta queda dentro (`inside`) o fuera (`outside`) del bloque. `background-bullet` es una propiedad inexistente.

</details>

---

### Pregunta 5
Si en una tabla CSS se establece la propiedad `border-collapse: collapse;`, ¿qué ocurre con la propiedad `border-spacing`?

- **A)** La separación entre celdas se duplica automáticamente.
- **B)** La propiedad `border-spacing` pierde su efecto y no se aplica ninguna separación entre celdas.
- **C)** El espacio entre celdas se convierte en un margen exterior.
- **D)** Provoca un error de sintaxis que invalida la tabla.

<details>
<summary>Ver respuesta y explicación</summary>

**Respuesta correcta:** **B**

**Justificación:**  
La propiedad `border-collapse: collapse` une los bordes de las celdas adyacentes en un único borde compartido. Por tanto, la separación entre celdas (`border-spacing`) carece de efecto práctico. Para que `border-spacing` funcione, `border-collapse` debe tener el valor `separate`.

</details>

---

## Nivel 2: Intermedio (Aplicación Sintáctica y Estados)

### Pregunta 6
Queremos dar un color de fondo diferente a las filas pares de una tabla para facilitar la lectura. ¿Qué pseudoclase de acceso a hijos debemos aplicar sobre las etiquetas `<tr>`?

- **A)** `tr:nth-child(even) { background-color: #f2f2f2; }`
- **B)** `tr:nth-child(odd) { background-color: #f2f2f2; }`
- **C)** `tr:pair-child { background-color: #f2f2f2; }`
- **D)** `tr::nth-line(2n) { background-color: #f2f2f2; }`

<details>
<summary>Ver respuesta y explicación</summary>

**Respuesta correcta:** **A**

**Justificación:**  
La pseudoclase `:nth-child(even)` selecciona las posiciones pares (2, 4, 6...). La opción B (`odd`) selecciona las posiciones impares (1, 3, 5...). La opción C inventa un nombre (`pair-child`) y la opción D usa sintaxis de pseudoelemento errónea (`::`).

</details>

---

### Pregunta 7
¿Cuál es la diferencia fundamental entre la regla `display: none;` y la regla `visibility: hidden;` al ocultar un elemento HTML?

- **A)** `display: none` oculta el elemento pero este sigue ocupando su espacio visual en la página; `visibility: hidden` lo elimina del flujo por completo.
- **B)** `display: none` elimina el elemento del flujo visual y no reserva su espacio; `visibility: hidden` lo hace invisible pero preserva el espacio que ocupaba.
- **C)** Ambas propiedades realizan exactamente la misma función sin ninguna diferencia práctica.
- **D)** `visibility: hidden` solo funciona en imágenes, mientras que `display: none` solo funciona en textos.

<details>
<summary>Ver respuesta y explicación</summary>

**Respuesta correcta:** **B**

**Justificación:**  
Con `display: none`, la caja del elemento se elimina totalmente de la representación visual del documento sin reservar espacio. En cambio, con `visibility: hidden`, el elemento no es visible pero conserva intactas sus dimensiones y su posición en la maquetación.

</details>

---

### Pregunta 8
En el ciclo de interacción de un enlace HTML (`<a>`), ¿en qué momento exacto se activa la pseudoclase de estado `:active`?

- **A)** Cuando el usuario pasa el cursor por encima del enlace sin hacer clic.
- **B)** Cuando el usuario ya ha visitado la página de destino con anterioridad.
- **C)** En el instante preciso en que el usuario mantiene pulsado el botón del ratón sobre el enlace.
- **D)** Cuando el usuario selecciona el enlace mediante la tecla `TAB` del teclado.

<details>
<summary>Ver respuesta y explicación</summary>

**Respuesta correcta:** **C**

**Justificación:**  
La pseudoclase `:active` responde al evento de pulsar/hacer clic activo sobre el elemento. El paso del ratón activa `:hover`, la selección por teclado activa `:focus`, y haber visitado la URL previamente activa `:visited`.

</details>

---

### Pregunta 9
Al utilizar los pseudoelementos `::before` y `::after` para insertar elementos generados en el documento, ¿qué propiedad es **imprescindible** incluir en la regla CSS?

- **A)** `text-append: 'texto';`
- **B)** `content: 'texto';`
- **C)** `insert-data: 'texto';`
- **D)** `background-text: 'texto';`

<details>
<summary>Ver respuesta y explicación</summary>

**Respuesta correcta:** **B**

**Justificación:**  
Los pseudoelementos `::before` y `::after` requieren obligatoriamente la propiedad `content` para definir la cadena de texto, imagen o valor generado que se añadirá antes o después del contenido del elemento. Sin la propiedad `content`, el pseudoelemento no se renderizará.

</details>

---

### Pregunta 10
Si en un elemento HTML se definen simultáneamente un color de fondo (`background-color`) y una imagen de fondo (`background-image`), ¿cómo se resuelve la prioridad visual según la jerarquía de capas del modelo de cajas?

- **A)** El color de fondo se superpone y oculta por completo la imagen de fondo.
- **B)** La imagen de fondo tiene prioridad visual y se sitúa por delante del color de fondo.
- **C)** El navegador genera un error y no muestra ni la imagen ni el color.
- **D)** La imagen de fondo solo se muestra si el color de fondo se declara con el valor `transparent`.

<details>
<summary>Ver respuesta y explicación</summary>

**Respuesta correcta:** **B**

**Justificación:**  
En el modelo de cajas, la capa de la imagen de fondo (`background-image`) se sitúa por delante del color de fondo (`background-color`). Por ello, la imagen tiene prioridad visual. Si la imagen contiene zonas transparentes o no cubre la totalidad de la caja, el color de fondo será visible por detrás.

</details>

---

## Nivel 3: Avanzado (Análisis de Código y Modelo de Cajas)

### Pregunta 11
Un elemento `<div>` tiene asignado un ancho `width: 200px;`, un relleno `padding: 20px;` en todos los lados y un borde `border: 5px solid black;`. ¿Cuál será el ancho total renderizado de la caja según el valor de `box-sizing`?

- **A)** Con `content-box` medirá `200px`; con `border-box` medirá `250px`.
- **B)** Con `content-box` medirá `250px`; con `border-box` medirá `200px`.
- **C)** Con `content-box` medirá `200px`; con `border-box` medirá `200px`.
- **D)** Con `content-box` medirá `250px`; con `border-box` medirá `250px`.

<details>
<summary>Ver respuesta y explicación</summary>

**Respuesta correcta:** **B**

**Justificación:**  
Con el valor por defecto `box-sizing: content-box`, la propiedad `width` aplica solo al contenido, por lo que el ancho total es: `200` (contenido) + `20 × 2` (padding) + `5 × 2` (borde) = `250px`. Con `box-sizing: border-box`, la propiedad `width: 200px` incluye el contenido, el padding y el borde dentro de los `200px` absolutos.

</details>

---

### Pregunta 12
Dado el siguiente código CSS, si el contenedor padre (o la ventana del navegador) tiene una anchura de `800px`, ¿qué ancho final adoptará la caja del párrafo?

```css
p {
  width: 50%;
  max-width: 300px;
}
```

- **A)** `400px`, porque el 50% de `800px` es `400px`.
- **B)** `300px`, porque la propiedad `max-width` limita la expansión máxima a `300px` aunque el 50% sea superior.
- **C)** `800px`, porque hereda la totalidad del contenedor principal.
- **D)** `150px`, porque calcula el 50% del límite `max-width`.

<details>
<summary>Ver respuesta y explicación</summary>

**Respuesta correcta:** **B**

**Justificación:**  
El cálculo porcentual inicial daría `50%` de `800px` = `400px`. Sin embargo, la propiedad `max-width: 300px` establece un techo infranqueable. Por lo tanto, el navegador restringe el tamaño final del elemento a exactamente `300px`.

</details>

---

### Pregunta 13
¿Qué valor de la propiedad `overflow` fuerza al navegador a mostrar **siempre** barras de desplazamiento en una caja, incluso cuando el contenido interior no desborde las dimensiones fijadas?

- **A)** `overflow: auto;`
- **B)** `overflow: visible;`
- **C)** `overflow: scroll;`
- **D)** `overflow: hidden;`

<details>
<summary>Ver respuesta y explicación</summary>

**Respuesta correcta:** **C**

**Justificación:**  
El valor `scroll` genera de forma permanente las barras de desplazamiento horizontal y/o vertical en el contenedor, sin importar si el contenido sobresale o no. El valor `auto` solo muestra las barras de scroll dinámicamente cuando el contenido realmente sobrepasa el espacio.

</details>

---

### Pregunta 14
Analiza las siguientes reglas CSS aplicadas a enlaces:

```css
a:link { color: blue; }
a:visited { color: red; }
a:hover { background-color: yellow; }
```

¿Qué ocurre visualmente si un alumno pasa el ratón por encima de un enlace que ya ha visitado con anterioridad?

- **A)** El enlace se muestra con texto azul y fondo amarillo.
- **B)** El enlace se muestra con texto rojo y fondo amarillo.
- **C)** El enlace ignora la regla `:hover` porque ya ha sido visitado (`:visited`).
- **D)** El texto del enlace se vuelve amarillo y el fondo transparente.

<details>
<summary>Ver respuesta y explicación</summary>

**Respuesta correcta:** **B**

**Justificación:**  
Dado que el enlace ha sido visitado previamente, su propiedad de color de texto responde a `a:visited` (texto rojo). Al pasar el cursor por encima, la pseudoclase de estado `:hover` se activa de forma superpuesta, aplicando la propiedad declarada: `background-color: yellow`. El resultado es texto rojo sobre fondo amarillo.

</details>

---

### Pregunta 15
Se requiere maquetar una tabla de datos donde el título (`<caption>`) aparezca situado justo por debajo de la estructura de la tabla. ¿Qué regla CSS es la adecuada?

- **A)** `caption { caption-side: bottom; }`
- **B)** `caption { table-position: bottom; }`
- **C)** `table { title-align: bottom; }`
- **D)** `caption { vertical-align: bottom; }`

<details>
<summary>Ver respuesta y explicación</summary>

**Respuesta correcta:** **A**

**Justificación:**  
La propiedad `caption-side` controla la ubicación de la etiqueta `<caption>` en una tabla HTML. Sus valores principales son `top` (ubicación por defecto encima de la tabla) y `bottom` (ubicación justo debajo de la tabla). Las opciones B y C emplean propiedades inexistentes, y `vertical-align` alinea el contenido dentro de las celdas `<td>`/`<th>`.

</details>
