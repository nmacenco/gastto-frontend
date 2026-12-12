# Feature Specification: OAuth Domain and Legal Pages

**Feature Branch**: `specs/002-oauth-domain-legal-pages`

**Created**: 2026-11-16

**Status**: Draft

**Input**: User description: "Agregar el dominio de la app y los vínculos públicos de página principal, Política de Privacidad y Condiciones del Servicio que Google solicita para publicar la aplicación OAuth como producción. La página principal es https://gastto-frontend.vercel.app/."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Revisar Gastto antes de autorizar (Priority: P1)

Como usuario que ve la pantalla de consentimiento de Google, quiero abrir la página principal y los documentos legales públicos de Gastto para entender quién ofrece la aplicación, cómo trata mis datos y qué condiciones aplican antes de conceder acceso.

**Why this priority**: Google requiere que los dominios usados por la aplicación OAuth estén autorizados y que la pantalla de consentimiento presente enlaces públicos válidos para su publicación en producción.

**Independent Test**: Abrir los tres vínculos desde una sesión sin autenticar y confirmar que cargan páginas de Gastto accesibles, legibles y pertinentes.

**Acceptance Scenarios**:

1. **Given** que una persona visita `https://gastto-frontend.vercel.app/`, **When** busca información legal, **Then** encuentra vínculos visibles a la Política de Privacidad y a las Condiciones del Servicio.
2. **Given** que una persona abre cualquiera de los vínculos legales, **When** la página termina de cargar, **Then** puede leer el documento completo sin iniciar sesión ni autorizar Google.
3. **Given** que una persona llega desde la pantalla de consentimiento de Google, **When** abre el vínculo de página principal, **Then** llega a la página pública de Gastto en `https://gastto-frontend.vercel.app/`.

### User Story 2 - Completar la configuración OAuth de producción (Priority: P1)

Como responsable de la aplicación, quiero disponer de un dominio autorizado y de URL públicas estables para la página principal, privacidad y condiciones, para configurar la pantalla de consentimiento de Google y solicitar la publicación en producción.

**Why this priority**: Sin un dominio autorizado y vínculos verificables, la configuración de consentimiento solicitada no está lista para producción.

**Independent Test**: Comprobar que el dominio `gastto-frontend.vercel.app` corresponde al dominio de las tres URL públicas y que las páginas están disponibles externamente sin autenticación.

**Acceptance Scenarios**:

1. **Given** la configuración de OAuth, **When** el responsable registra el dominio de la aplicación, **Then** usa `gastto-frontend.vercel.app` como dominio autorizado y la página principal indicada.
2. **Given** las URL de privacidad y condiciones registradas en Google, **When** Google o un usuario las solicita públicamente, **Then** cada URL devuelve su documento correspondiente sin redireccionamientos a una zona privada ni errores.
3. **Given** que Google revisa la aplicación, **When** compara el producto y los documentos públicos, **Then** el nombre Gastto, el propósito descrito y los usos de datos son coherentes entre ellos.

### Edge Cases

- Las páginas legales deben seguir siendo accesibles desde enlaces directos, aunque la persona no haya visitado la página principal.
- Las rutas legales deben funcionar al abrirse desde un navegador móvil y desde el navegador integrado usado durante el consentimiento de Google.
- Una URL legal ausente, rota o que requiera autenticación no cuenta como vínculo público válido.
- El documento de privacidad debe explicar claramente los datos vinculados a Google Sheets y los permisos solicitados por Gastto; no debe afirmar prácticas de almacenamiento, retención o eliminación que el producto no cumpla.
- Si cambian el dominio o las URL públicas, los valores configurados en Google deben poder actualizarse para coincidir con las URL activas.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La aplicación MUST usar `https://gastto-frontend.vercel.app/` como página principal pública presentada a los usuarios en el consentimiento OAuth.
- **FR-002**: La aplicación MUST tener como dominio autorizado `gastto-frontend.vercel.app`, coherente con las URL públicas registradas para el consentimiento OAuth.
- **FR-003**: La aplicación MUST publicar una Política de Privacidad accesible mediante una URL HTTPS estable bajo `gastto-frontend.vercel.app`.
- **FR-004**: La aplicación MUST publicar unas Condiciones del Servicio accesibles mediante una URL HTTPS estable bajo `gastto-frontend.vercel.app`.
- **FR-005**: Las páginas de privacidad y condiciones MUST ser accesibles sin autenticación, autorización OAuth, pago ni interacción previa con el chatbot.
- **FR-006**: La página principal MUST incluir vínculos claramente identificados a ambos documentos legales.
- **FR-007**: La Política de Privacidad MUST explicar, en lenguaje comprensible, qué datos recoge o procesa Gastto, con qué fines, cómo se usan los datos obtenidos mediante Google, cómo se comparten, durante cuánto tiempo se conservan y cómo solicitar su eliminación o contactar al responsable.
- **FR-008**: La Política de Privacidad MUST describir el uso de datos de Google de forma coherente con las funciones reales de Gastto y las restricciones aplicables al acceso a datos de Google; MUST NOT declarar que Gastto vende o usa esos datos para publicidad si no es cierto.
- **FR-009**: Las Condiciones del Servicio MUST identificar Gastto y describir el servicio, las responsabilidades básicas del usuario, las limitaciones relevantes y cómo contactar al responsable, sin contradecir el producto disponible.
- **FR-010**: Ambos documentos MUST estar disponibles en español y presentar título, fecha de vigencia y contenido legible en móvil y escritorio.
- **FR-011**: El contenido público MUST identificar de forma consistente el producto como Gastto y no incluir datos personales de prueba, secretos ni afirmaciones no verificadas sobre prácticas legales o técnicas.

### Scope Boundaries

**In scope**:

- Definir el dominio autorizado y los valores de página principal, privacidad y condiciones para el consentimiento OAuth de producción.
- Publicar los dos documentos legales como páginas HTTPS públicas y enlazarlos desde la página principal.
- Revisar la coherencia de la información pública de Gastto con las prácticas reales de datos y el servicio ofrecido.

**Out of scope**:

- Implementar o modificar el flujo de inicio de sesión OAuth, los permisos solicitados o las funciones del chatbot.
- Crear una nueva marca o un segundo dominio para la aplicación.
- Afirmar o decidir prácticas de tratamiento, retención, eliminación o contacto que el responsable no haya confirmado.
- La aprobación de Google, que depende de la revisión y configuración externa de la consola de Google.

### Key Entities

- **Dominio autorizado**: El dominio público bajo el que Google y los usuarios esperan encontrar la aplicación y sus documentos legales.
- **Página principal**: Página pública de Gastto que presenta el servicio y enlaza los documentos legales.
- **Política de Privacidad**: Documento público que comunica las prácticas de tratamiento y los derechos o vías de contacto relevantes para los usuarios.
- **Condiciones del Servicio**: Documento público que describe las reglas y limitaciones para usar Gastto.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100% de las tres URL configuradas en el consentimiento (inicio, privacidad y condiciones) abre una página HTTPS pública bajo `gastto-frontend.vercel.app`.
- **SC-002**: Una persona sin sesión puede abrir y leer cada documento desde un enlace directo en menos de 10 segundos en una conexión normal.
- **SC-003**: Desde la página principal, al menos 9 de cada 10 participantes de una revisión breve pueden encontrar ambos documentos legales en 15 segundos.
- **SC-004**: La revisión previa a producción confirma cero discrepancias entre la descripción del producto, los permisos solicitados y las prácticas de datos descritas en la política.
- **SC-005**: La configuración de consentimiento de Google contiene el dominio autorizado y los tres vínculos públicos activos, sin errores de URL o de acceso.

## Assumptions

- La página principal de producción seguirá siendo `https://gastto-frontend.vercel.app/` durante esta entrega.
- Las páginas legales se publicarán en el mismo dominio; se proponen las rutas `/privacy-policy` y `/terms-of-service` como URL públicas estables.
- La aplicación se presenta en español, por lo que los documentos iniciales también estarán en español.
- El responsable del producto verificará y aprobará el contenido legal y los datos de contacto antes de registrar los vínculos para la revisión de Google.
- La política reflejará las prácticas reales vigentes de Gastto y el alcance de acceso a Google Sheets; esta especificación no asume detalles de retención ni contacto que no estén confirmados.
- La configuración final de la pantalla de consentimiento y la autorización del dominio en Google se realizan en la consola correspondiente como parte del despliegue, no desde la experiencia pública de Gastto.
