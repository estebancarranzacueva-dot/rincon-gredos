# PRD — Web de El Rincón de Gredos

## 1. Resumen ejecutivo

Construir una web escaparate para "El Rincón de Gredos", apartamento turístico sostenible en Navaluenga (Sierra de Gredos, Ávila). Su función es **informar y enamorar** al huésped potencial — no gestiona reservas ni pagos en esta primera versión. Más adelante se integrará un **agente de reservas y ventas construido en Relevance AI**, embebido en la web (chat/widget), que sí gestionará la conversación de venta y reserva.

La identidad visual está definida en [Brand_Book.md](Brand_Book.md) y debe aplicarse íntegramente (paleta, tipografía, tono de voz, estilo fotográfico).

---

## 2. Objetivo del producto

- **Objetivo principal:** que un visitante entienda en segundos qué es El Rincón de Gredos, se enamore visualmente del alojamiento y del entorno, y encuentre sin fricción la información práctica que necesita para decidirse (equipamiento, normas, ubicación) y contactar.
- **No objetivo (v1):** reservar y pagar online. No hay motor de reservas ni pasarela de pago en esta fase.
- **Objetivo futuro (fuera de alcance de este PRD):** un agente conversacional de Relevance AI embebido que gestione consultas de reserva y venta directa. La web debe construirse dejando un punto de integración limpio (ej. un slot/contenedor donde insertar el widget) para no tener que rehacer la arquitectura cuando llegue.

---

## 3. Usuarios objetivo

Basado en la base de conocimiento (`Rincon_de_Gredos_Knowledge_Base-v2.md`):

- **Amantes de la naturaleza y turismo activo**: buscan rutas de senderismo, pozas naturales, miradores Starlight.
- **Familias pequeñas** (capacidad máx. 4 personas, 2 habitaciones dobles): buscan comodidad, normas claras (mascotas, descanso) y logística sencilla.
- **Escapadas de desconexión rural**: valoran la autenticidad de la piedra, la calma, el entorno.
- **Nómadas digitales / teletrabajadores**: necesitan confirmar de forma explícita fibra de alta velocidad (600 Mbps simétricos) y espacio de trabajo cómodo.

Todos comparten un momento de decisión en el que comparan alojamientos: la web debe resolver sus dudas prácticas (check-in autónomo, mascotas, aparcamiento, distancia a Ávila) sin que tengan que preguntar.

---

## 4. Alcance v1

### 4.1 Idioma
- Contenido en **español** para el lanzamiento.
- Arquitectura preparada para internacionalización (i18n) desde el inicio (rutas/estructura de contenido separadas por idioma), aunque el inglés no se traduce todavía. Añadir inglés en el futuro no debe requerir rehacer plantillas.

### 4.2 Mapa de sitio
1. **Home** — hero visual (paisaje/entorno a hora dorada), propuesta de valor, resumen de highlights (piedra sostenible, Sierra de Gredos, confort moderno), llamada a explorar habitaciones y contactar.
2. **Habitaciones / Alojamiento** — distribución (2 habitaciones dobles, baño con ducha efecto lluvia, salón-comedor con cocina integrada), tipos de cama, equipamiento (cocina, wifi, TV, textiles), climatización/aerotermia y aislamiento térmico como argumento de confort real (no solo "eco").
3. **Entorno y actividades** — rutas de senderismo del Parque Regional de Gredos, pozas naturales, miradores Starlight, distancia a Ávila (45 min), guía local vía QR.
4. **Reserva / Contacto y FAQ** — contacto directo por email, normas de la casa (check-in 15:00 / check-out 11:00, llegada autónoma con PIN, mascotas máx. 1 perro ≤15kg con suplemento 20€, prohibición de fiestas, horario de descanso 22:00–08:00), preguntas frecuentes.

No habrá página de Galería independiente: las fotos (`hotel.png`, `habitacion_01/02/03.png`, `entorno.png`, `paisaje.png`) se reparten entre Home, Habitaciones y Entorno según corresponda a cada contenido.

### 4.3 Contacto
- Enlace directo `mailto:` al email del propietario como único canal en la web. Sin formulario ni botón de WhatsApp.
- **Decisión actualizada:** se descarta el formulario de contacto — la gestión de consultas y reservas la asumirá el futuro agente de Relevance AI, así que no tiene sentido duplicar canal ni backend de envío mientras tanto.

---

## 5. Identidad visual y contenidos

- **Diseño**: aplicar íntegramente [Brand_Book.md](Brand_Book.md) — paleta (Azul Sierra, Verde Pinar, Piedra Granito, Terracota Teja, Ocre Atardecer, Crema Piedra), tipografía (Fraunces para titulares, Work Sans para cuerpo, Caveat solo como acento puntual), tono de voz cercano/claro/sin superlativos vacíos.
- **Fotografía**: las imágenes existentes en `Imagenes/` son **definitivas**, no placeholders. Se usan tal cual, respetando el estilo ya fijado (hora dorada, tres planos, materiales en primer término).
- **Logo**: `logo.png` (versión completa) en header/hero, `logo_seal.png` (versión compacta) en favicon y espacios reducidos.
- **Copy/textos**: redactados por Claude Code a partir del Brand_Book y de la base de conocimiento, como primer borrador entregado para revisión del propietario antes de publicar.

---

## 6. Requisitos no funcionales

- **Rendimiento, prioridad #1**: la web debe cargar rápido en móvil (mayoría de huéspedes buscarán desde el teléfono). Optimización de imágenes (formatos modernos, lazy loading), Lighthouse mobile en verde en Performance.
- **Mobile-first**: diseño y maquetación pensados primero para móvil, con adaptación a tablet/escritorio.
- **SEO y analítica**: no son prioridad para v1 (se podrán añadir después), pero no se debe tomar ninguna decisión técnica que las bloquee a futuro (URLs limpias, metadatos básicos, estructura semántica correcta).
- **Accesibilidad básica**: contraste de color conforme a la paleta del Brand_Book, textos alternativos en imágenes, HTML semántico.

---

## 7. Stack técnico y despliegue

- **Framework**: Next.js (elegido para tener margen de flexibilidad de cara a integrar en el futuro el widget del agente de Relevance AI, formularios dinámicos, y una eventual internacionalización).
- **Hosting/Despliegue**: Vercel.
- **Dominio**: pendiente de decidir/adquirir — **decisión abierta**, no bloquea el desarrollo (se puede desplegar en subdominio de Vercel mientras tanto).
- **Gestión de contenido (CMS)**: el propietario debe poder editar textos y fotos sin tocar código. Se propone un CMS headless integrado con Next.js/Vercel (ej. Sanity) — **a confirmar** con el propietario antes de implementarlo, dado que condiciona parte de la arquitectura del proyecto.
- **Contacto**: enlace `mailto:` directo, sin backend de envío (se descartó el formulario, ver sección 4.3).

---

## 8. Fuera de alcance (v1) / Roadmap futuro

- Motor de reservas y pago online.
- Agente de reservas/ventas de Relevance AI (se integrará más adelante como widget embebido; la web debe dejar un punto de integración preparado).
- Traducción a inglés (arquitectura sí preparada, contenido no).
- Página de Galería independiente.
- Botón/integración de WhatsApp.
- SEO avanzado y analítica (Google Analytics, etc.) — revisar tras el lanzamiento.

---

## 9. Plazos

Sin fecha límite fija. Prioridad: calidad sobre velocidad de entrega.

---

## 10. Decisiones abiertas (a confirmar antes o durante la implementación)

- [ ] Dominio definitivo de la web.
- [ ] CMS headless concreto a usar (propuesta: Sanity).
- [ ] Punto/formato exacto de integración futura del widget de Relevance AI.

---

## 11. Criterios de éxito (v1)

- La web refleja fielmente el Brand_Book (paleta, tipografía, tono, fotografía).
- Un visitante puede entender la propuesta de valor, ver el alojamiento y el entorno, y resolver sus dudas prácticas (check-in, mascotas, normas) sin salir de la web.
- Rendimiento mobile alto (carga rápida, imágenes optimizadas).
- El propietario puede editar contenidos sin ayuda técnica.
- La arquitectura permite añadir después, sin rehacer la web: inglés, agente de Relevance AI, y eventualmente motor de reservas.
