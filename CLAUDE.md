# Joinder · página de fans

Página de fans de Joinder, la app de citas *de ficción* de la serie «Al final del arcoíris» (AFA).
Se ve y se usa como una app de celular, en español de México. La voz y el tono están en `VOZ.md`: léelo antes de escribir cualquier texto que vea un fan.

## Cómo está hecha
- `index.html`: todo el sitio en un archivo (HTML, CSS y JS juntos, sin build ni dependencias). Vercel lo publica tal cual.
- `api/match.js` y `api/villa.js`: funciones de Vercel que solo suman contadores anónimos en Redis (Upstash/KV). Si faltan las variables, responden `{off:true}` y la página sigue funcionando.
- `fotos/<id>.jpg`: un retrato por personaje, con el mismo `id` que en `P`.
- **Privacidad, regla dura:** no se pide ni se manda ningún dato personal. Lo del fan vive en `localStorage` (`joinder_me`, `joinder1`, `joinder_codes`, `joinder_talk`, `joinder_villa`, `joinder_order`, `joinder_sent`). Los contadores solo hacen +1 a un personaje o a una flor.
- Las fechas se calculan en hora de CDMX (`T00:00:00-06:00`, función `atD`).

## Dónde vive cada cosa en `index.html`
| Qué | Constante |
|---|---|
| Perfiles | `P` (y `LOLA`, que aparece con el código LOLA) |
| Llegada de cada personaje a Joinder | `ARR` |
| Chats fijos / chats con opciones | `CHATS` / `SCRIPTS` |
| Quiz «¿Quién es tu match?» | `QZ`, `QWHY` |
| Códigos por capítulo e insignias | `EPS`, `EXTRA` |
| Menú de la Sede | `MENU`, `DRINKS` |
| Soundtrack | `SONGS`, `SONG_OF` |
| Nota semanal de La J | `NOTAS` |
| Lugares del multiverso | `openLugares`, `CHISMES`, `TACOS` |
| El Ángel y Mr. D | `ANGEL`, `DIABLO` |
| Villa Arcoíris | `FLO` (+ la lista `FLORES` en `api/villa.js`) |

**Al agregar un personaje:** súmalo a `P`, a la lista `IDS` de `api/match.js` y pon su foto en `fotos/`. Si tiene fecha de llegada, va también en `ARR`. Al agregar una flor: `FLO` **y** `FLORES`.

## Canon (no lo cambies sin que lo pida el usuario)
- **Temporada Azul**: se estrena el **domingo 14 feb 2027** (San Valentín). Hay capítulos nuevos **miércoles y domingos**, 15 en total, hasta el 4 abr 2027. Cada capítulo abre un código (`EPS`): CORONA, CAMIONETA, LOLA, GRITA, BOLETO, FANTASMA, ESTRELLAS, FAROL, CIERVOS, PALETA, TODAVIA, AUDITORIO, CANASTA, PACTO, SOYAZUL.
- **Campaña de presentación** (`ARR`): Nando 10 ene · Beto 13 · Ana y Kevin 17 · Rodrigo 20 · Karla 24 · Adrián 27 · Pako 31 · Joaquín 3 feb · Pepe 7 feb. Cada personaje llega a Joinder el día en que sale su video.
- **Códigos de prueba**: `JOINDERPRUEBA` abre todo (los 15 códigos, las llegadas y las notas); `JOINDERRESET` lo borra. Úsalos para probar, no los quites.
- **Nando** (18, «en el 406») cuenta la historia de Azul. Beto le instaló Joinder en el Cap. 3.
- **Pepe** es de pocas palabras: «¿Estás despierto?», «Va.». Es el novio a escondidas de Nando (Cap. 9, Parque de los Ciervos).
- **Kevin** es el novio de Ana y vive en Canadá. Que exista o no es el chiste: nunca lo confirmes.
- **P.** es anónimo (versos en la pared desde el Cap. 4). **Danny** todavía no sale: llega en la **Temporada Verde**.
- **Jano** (25) es el barista de la Sede Arcoíris y escribe bien tu nombre. Su novio es **Leo** (35). **Leo NO trabaja en la Sede**: solo dice que Jano regala demasiados cafés.
- **Multiverso** (filtro «Multiverso», campo `uni`):
  - «Mi sapo azul» (Mané, Sebastián, Elías, Jano, Leo) y «Los chicos del cole» (Santi, Max, Neto, Ray, Fede, Lalo) llegan en primavera-verano 2027.
  - «Devuélveme el corazón» (La J, La Hotie, Wendy, Anselmo, Eusebio, Rodo) llega cuando salga el **Amarillo** de AFA.
- **El Ángel y Mr. D** son las conciencias de Mané y opinan en cada perfil.
- **La J** (Jacinta) es reportera de la revista **HOMOS**. Rodo es su director. Wendy es su mejor amiga.
- **Música**: es de la artista **AFA**. Dentro de la serie nadie la conoce: «suena solo para ti». «Cierra el Ciclo» aparece hasta el **23 dic 2026**. No hay canciones navideñas.
- **El Dragón** está cerrado («Próximamente»). **Código Rosa** es el equipo de fut del fraccionamiento.
- Todos los perfiles son **mayores de 18**. Los adultos sin edad exacta llevan `"+18"`.

## Reglas de trabajo
- Trabaja en la rama de la sesión y haz commit antes de cada cambio grande.
- El mensaje de commit va en español y describe lo que ve el fan (mira `git log`).
- Respeta el estilo compacto del código (una línea por perfil o entrada). No metas frameworks ni archivos nuevos de JS o CSS.
- Antes de dar algo por hecho, abre la página (Playwright con viewport de celular) y prueba con `JOINDERPRUEBA`.
- Toda fecha nueva lleva hora de CDMX. Revisa que la cuenta regresiva y lo que se desbloquea cuadren con `ARR` y `EPS`.

## Skills del proyecto (`.claude/skills/`)
- `/nuevo-personaje`: agrega un perfil y toca todo lo que depende de su `id`.
- `/nota-la-j`: escribe la nota semanal de HOMOS y la agrega a `NOTAS`.
