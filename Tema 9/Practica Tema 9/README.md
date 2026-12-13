# Rumbo Sur · Tema 9 de Lenguajes de Marcas

**1.º DAM · Sesión de 60 a 90 minutos · VS Code y navegador**

La agencia quiere destacar tres escapadas. Cada oferta debe permanecer dentro de su tarjeta y el botón «Inicio» debe seguir visible al desplazarte. ¿Pueden usar ambos la misma referencia?

## 0–12 min · Observa y predice

Abre en VS Code la carpeta que contiene index.html y estilos.css. Carga index.html en el navegador. El HTML de las tres rutas ya está listo. Trabaja a unos 960 px de ancho hasta el reto móvil. Guarda y recarga tras cada cambio.

| Propiedad | Qué observar |
|---|---|
| static | La caja sigue el flujo normal. Los desplazamientos top y right no actúan. |
| relative | Conserva su hueco y puede servir de referencia a sus descendientes. |
| absolute | Sale del flujo. En este proyecto busca el ancestro posicionado más cercano. |
| fixed | Aquí toma la ventana como referencia y permanece visible al hacer scroll. |
| float y clear | Un elemento flota a un lado. El siguiente bloque con clear puede situarse debajo. |
| z-index | Compara el orden de las capas en un mismo contexto de apilamiento. |
| transform y transition | La primera cambia el aspecto o la posición visual. La segunda suaviza el cambio entre estados. |

En [W3Schools · Position](https://www.w3schools.com/css/css_positioning.asp) abre un ejemplo con **Try it Yourself**. Cambia relative por static en el contenedor de un elemento absoluto. Predice el resultado antes de ejecutar.

## 12–30 min · Programa con el profesor

### 1. Menú horizontal · 7 min

Añade al final de estilos.css la primera regla y observa el fondo oscuro. Después añade la segunda.

```css
nav li { float: left; }
nav ul::after { content: ""; display: block; clear: both; }
```

El bloque generado al final de la lista queda bajo los flotantes. Comprueba que el fondo del menú vuelve a cubrir toda la fila.

### 2. Sellos y botón fijo · 11 min

Escribe primero la regla de .sello. ¿Por qué parece que solo hay un sello? Añade después las otras dos reglas.

```css
.ruta { position: relative; }
.sello { position: absolute; top: 10px; right: 12px; }
.volver { position: fixed; bottom: 14px; right: 14px; }
```

Desplázate hacia abajo. Si no tienes suficiente recorrido, reduce la altura de la ventana. Comprueba que cada sello viaja con su tarjeta y que el botón permanece visible.

## 30–55 min · Cuatro retos individuales

1. **Tres tarjetas en fila · 9 min.** Usa float en .ruta. Cada tarjeta debe ocupar un 32 % y cada separación un 2 %. Quita el margen derecho de la última con :last-of-type. Adapta el cierre del menú a #rutas. Al alargar una descripción, los consejos deben empezar debajo de la tarjeta más alta.
2. **Identidad visual · 5 min.** Redondea las tres tarjetas, añade sombra y cambia solo el fondo del sello de la segunda mediante :nth-of-type(2). Comprueba que el h2 anterior no altera la selección.
3. **Movimiento · 5 min.** Eleva cada tarjeta 4 px con translateY al pasar el ratón o al enfocar su enlace con Tab. Usa :hover y :focus-within. Define una transición de 0,25 s en el estado normal para suavizar también la vuelta.
4. **Investiga con F12 · 6 min.** Pulsa Ctrl + Mayús + C y selecciona Córdoba. En Elementos sube al tercer article.ruta. En Estilos escribe únicamente `position: static;` dentro de `element.style`. Deja el ratón en el inspector y quita el foco del enlace. Sube al inicio de la página. Anota dónde aparece «Cultura». Pasa el ratón sobre la tarjeta y observa qué cambia. Desmarca la declaración añadida para restaurar el diseño. Si editas la regla compartida .ruta, cambiarán las tres.

**Ayuda** · [Float](https://www.w3schools.com/css/css_float.asp) · [Sombras](https://www.w3schools.com/css/css3_shadows.asp) · [Transiciones](https://www.w3schools.com/css/css3_transitions.asp)

## Ampliación · Solo si lo indica el profesor

5. **55–65 min · Cabecera y lectura.** Crea un degradado con dos colores oscuros y aplica text-shadow al h1. Distribuye .texto en dos columnas con 32 px de separación y una línea divisoria. El título debe seguir ocupando todo el ancho.
6. **65–75 min · Aviso animado.** Con [@keyframes](https://www.w3schools.com/css/css3_animations.asp), inclina el sello de la segunda tarjeta 9 grados a mitad del recorrido. Debe volver a su posición inicial y repetir el ciclo de un segundo dos veces al recargar.
7. **75–85 min · Vista móvil.** Dentro de `@media (max-width: 700px)` elimina la flotación y el margen derecho de las tarjetas, dales el 100 % del ancho y devuelve .texto a una columna. En F12 pulsa Ctrl + Mayús + M y compara 390 px con 960 px.

## Últimos 5 minutos · Cierre

Guarda index.html y estilos.css. En notas.md explica en dos frases dónde terminó «Cultura» durante la prueba y por qué «Inicio» se comporta de otra manera. Comprueba que los tres sellos vuelven a su sitio al recargar.
