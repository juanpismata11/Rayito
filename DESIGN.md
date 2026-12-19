# Rayito · Buena vida café — Sistema de diseño

**El alma:** Rayito es el desayuno mexicano dicho con cariño de cuate: chilaquiles en plato de peltre rojo sobre mesa de azulejo verde, un consejito con canción de Juan Luis Guerra y tu perro bienvenido — un rayo de sol en Av. Panorama para empezar el día con el alma en calma.

Todo lo que sigue sirve a esa frase. Si una decisión no se puede rastrear a uno de los cuatro pilares, se quita.

---

## Lo que vimos (investigación)

- **Logo:** sol de picos (como estampa de lámina) con carita serena, "RAYITO" en palo seco pesado y "Buena vida" en caligrafía fina subrayada. En la fachada va en rojo sobre lamas verdes; adentro, neón blanco sobre azulejo rojo.
- **Materiales reales:** platos de peltre blanco con filo rojo (llevan un solecito arriba y "RAYITO" estampado abajo), mesas de azulejo verde y rojo con junta clara, sillas rojas de varilla y sillas mostaza de madera, sombrillas rojas, patio de gravilla con un olivo, fachada de lamas verdes.
- **Portavasos:** "GREEN LAB & ALL DAY BRUNCH" — verde botella con un sol que asoma.
- **Calcomanías:** "¿Y si sale bien?", "Que te vaya chido", "corazón de melón" (en morado, verde nopal y melón); vasos de smoothie llenos de stickers; gorras rojas con el sol bordado.
- **Highlights de IG:** Aquí · Ustedes · Pet Friendly · Novedades · Consejito · Metichea.
- **Consejitos:** historias ilustradas (azul eléctrico + crema + amarillo, o amarillo + ladrillo) con frases como "Un barco no se hunde por el agua que lo rodea, sino por el agua que deja entrar" y "Qué bonita se ve la vida, con el alma en calma", siempre con canción de Juan Luis Guerra.
- **Voz:** bio "Reinventamos el desayuno mexicano · Pura buena vibra · Pide x Uber o WhatsApp". Tutea, abrevia ("x"), mete humor tierno, nunca corporativa.
- **Datos:** Av. Panorama 1205, Valle del Campestre, 37150 León. IG dice Lun–Dom 8:00–2:30 pm (Google dice 8–4: confirmar). Valet parking los fines de semana. Pet friendly. Uber Eats 4.4 (180+ calificaciones). Carta completa con precios de su Uber Eats.

---

## Pilar 1 · Peltre y azulejo
*El sitio se construye con los materiales del lugar, no con "estilo web".*

- **Paleta (muestreada de fotos y logo):**
  | Token | Hex | De dónde sale |
  |---|---|---|
  | `--rojo-peltre` | `#C8202B` | letrero de fachada / filo del plato (ajustado para AA con crema) |
  | `--rojo-azulejo` | `#B3161E` | mesa de azulejo rojo |
  | `--ladrillo` | `#8F2C13` | sol del consejito amarillo |
  | `--verde-lama` | `#3F7234` | fachada de lamas / historia de valet |
  | `--verde-azulejo` | `#569264` | mesa de azulejo verde |
  | `--verde-botella` | `#1F4A40` | portavasos Green Lab |
  | `--amarillo-sol` | `#FED74C` | fondo de consejitos / letras de gorras |
  | `--mostaza` | `#D9A441` | sillas de madera |
  | `--azul-consejito` | `#3D5FE0` | historias de consejito (oscurecido de #4B7EFF para AA con crema) |
  | `--crema` | `#FBF3E4` | carita del sol / peltre |
  | `--tinta` | `#1E1B17` | texto |
- **Superficies:** las secciones "mesa" usan una retícula de azulejo hecha en CSS (cuadros de 56–72px con junta clara de 2px). Nunca degradados.
- **Imágenes de comida:** se enmarcan como **plato de peltre**: círculo crema, filo rojo de 6–10px, solecito estampado arriba y "RAYITO" abajo, como los platos reales.
- **Fotos del lugar:** rectángulos sin redondeo excesivo (radio 4px), con sombra dura corta, como foto pegada.

## Pilar 2 · Consejito
*Rayito habla como el amigo que te da un consejo y una canción.*

- **Voz:** tuteo, frases cortas, humor tierno y mexicano ("arma tu plato", "taco o keka", "que te vaya chido", "x" en vez de "por" solo en etiquetas). Nada de "Bienvenidos a nuestro sitio web" ni "experiencia gastronómica".
- **Microcopy de errores:** amable, como mesero: "Nos falta tu nombre para gritarlo cuando esté listo".
- **Tarjeta Consejito:** bloque azul consejito con texto crema y palabras clave en amarillo, barras de progreso como historia de IG, botón "Otro consejito". Sólo frases reales de sus historias y calcomanías.
- **Tipografía (Google Fonts):**
  - Display: **Anybody** (eje de ancho 50–150, peso 400–900) — pesada y redondita como sus historias; usamos el ancho expandido para titulares y condensado para etiquetas.
  - Acento: **Nothing You Could Do** — el trazo fino del "Buena vida" del logo; sólo para firmas y notas al margen (máx. 5 palabras).
  - Texto: **Familjen Grotesk** — cálida, legible a 16px en teléfono.

## Pilar 3 · Sol de las 8
*Todo amanece: energía de mañana, calma de sobremesa.*

- **Movimiento (framer-motion):** los elementos *salen como el sol* — suben 24px con un resorte suave (stiffness 120, damping 18) al entrar al viewport. El sol del header gira lento (60s por vuelta) y da un giro de 90° al cambiar de página. Transición de página: el contenido baja y se desvanece (0.25s) y el nuevo sube (0.45s).
- **Jerarquía:** un solo "sol" por pantalla — un elemento amarillo o rojo dominante, el resto en crema y tinta.
- **Ritmo:** espaciados en base 8 (`--s-1` 8px … `--s-10` 160px). Secciones generosas en escritorio (120–160px), compactas en móvil (64–80px).
- **`prefers-reduced-motion`:** `MotionConfig reducedMotion="user"` + CSS que detiene giros y marquesinas.

## Pilar 4 · Calcomanía
*El sitio se siente pegado a mano, como su vaso de smoothie.*

- **Layout:** retícula de 12 columnas en escritorio (máx. 1280px), 4 en móvil, pero composiciones **asimétricas**: fotos que se enciman, textos que se cargan a un lado, una calcomanía que rompe la retícula.
- **Calcomanías arrastrables:** en el inicio, las calcomanías reales ("¿Y si sale bien?", "Que te vaya chido", el sol) se pueden despegar y mover (drag con rebote). Firma del sitio.
- **Insignias festoneadas** (borde de sol) para precios destacados y etiquetas "favorito".
- **Rotaciones** pequeñas (−4° a 4°) sólo en calcomanías y fotos pegadas; el texto de lectura nunca se rota.
- **Sin** iconos de librería: íconos dibujados a mano en SVG con trazo de 2px redondeado.

---

## Páginas y por qué

1. **Inicio** — la fachada, los favoritos de la gente (datos de Uber Eats), el consejito, el lugar, y la invitación a pedir.
2. **Menú** — la carta real completa, categorías fijas con salto rápido, filtro de "favoritos de ustedes" y botón para agregar a la bolsa. Pensada primero para leer en el teléfono.
3. **Pedir** (conversión) — su bio dice "Pide x Uber o WhatsApp": armamos la bolsa y generamos el mensaje de WhatsApp listo; segunda pestaña para apartar mesa (con "¿vienes con perrito?" y valet en fin de semana).
4. **La casa** — el lugar, los perros, Ustedes/Metichea, la tiendita (gorras, playeras, calcomanías), el valet.
5. **Visítanos** — mapa, horario, cómo llegar, valet, WhatsApp, Instagram y Uber.
