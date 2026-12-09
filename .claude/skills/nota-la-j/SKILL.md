---
name: nota-la-j
description: Escribe la nota semanal de La J en HOMOS y la agrega a NOTAS en index.html. Úsala cuando el usuario pida «la nota de La J», «la nota de la semana», «escribe la de HOMOS» o al preparar la siguiente semana de la campaña.
---

# La nota de La J · HOMOS

Lee la sección «La nota de La J» de `VOZ.md` y el canon de `CLAUDE.md`. Después revisa las notas que ya existen en `NOTAS` (`index.html`), para no repetir chistes y para seguir los que ya corren.

## 1. ¿Qué fecha y de qué se trata?
- La fecha va en domingo, 7 días después de la última nota de `NOTAS`, salvo que el usuario diga otra.
- Busca en `ARR` qué personaje llega a Joinder esa semana. Ese es el tema.
- Del 14 feb al 4 abr 2027 se emite Azul. Si la semana tiene capítulo (`EPS`), La J puede comentarlo **sin spoilers**, solo con el título y el ambiente. Lo que pasa en la serie no se revela.
- Si no hay llegada ni capítulo, usa algo de la página: el Top de la semana, la Villa, la Sede, los tacos de la Wendy o los chicles de Eusebio.
- Si el usuario trae su propio tema, ese manda.

## 2. Escribe dos opciones y deja que el usuario elija
Cada opción tiene:
- **Título**: corto y con gancho, como un encabezado de revista de chismes («Alerta roja: llegó Pepe»).
- **Cuerpo**: un párrafo de 4 a 6 frases (~70 a 110 palabras), en primera persona.
  - Abre con «Darlings», «Mis gatitas», «Mis amores» o «Preciosas», sin repetir el apodo de la nota anterior.
  - Cuenta el chisme del personaje en su voz; si lo cita, con su forma de hablar.
  - Mete a alguien del mundo de La J (Wendy, Rodo, La Hotie, Eusebio, Jano).
  - Cierra con un remate sobre ella misma.
- **No pongas** «¡Esta J continuará! XOXO»: la página lo agrega sola.
- Pásala por la lista anti estilo IA de `VOZ.md`: nada de rayas, de exclamaciones en cada frase ni de muletillas de IA.

## 3. Agrégala
Añade la entrada al final de `NOTAS`, en orden de fecha:
```
["AAAA-MM-DD","Título","Cuerpo."],
```
- Cuidado con las comillas: dentro del texto usa «» o ’, nunca `"`.
- La nota sale sola a las 00:00 (CDMX) de su fecha. Las anteriores quedan en «Notas anteriores».

## 4. Revisa
Abre la página en Playwright (viewport de celular). Con `JOINDERPRUEBA` debe verse como la nota actual. Sin el código, la nota de hoy debe seguir siendo la misma de antes. La consola no debe tener errores.

## 5. Commit
«La nota de La J del <fecha>: <título>».
