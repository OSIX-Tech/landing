---
title: "Protección de datos e IA en una pyme: RGPD y Reglamento de IA"
seoTitle: "Protección de datos con IA en tu pyme: RGPD, Reglamento de IA y checklist - OSIX Tech"
description: "Qué pasa con tus datos si usas ChatGPT, Copilot u otra IA en tu pyme: entrenamiento, RGPD, transferencias, Reglamento de IA y una checklist para empezar sin exponer datos."
subtitle: "Entrenamiento, datos personales, Reglamento de IA y checklist para empezar con seguridad."
shortTitle: "Protección de datos e IA en pymes"
summary: "Qué ocurre con los datos de una pyme al usar IA: si se usan para entrenar, qué exige el RGPD, qué cambia el Reglamento de IA y qué comprobar antes de empezar."
category: "Datos"
section: "software-y-contratos"
published: "2026-12-10"
related:
  - "donde-se-guardan-datos-ia-empresa"
  - "trabajar-con-consultora-ia-sin-perder-control"
  - "integrar-ia-software-pyme-espana"
---

Usar IA en una pyme es seguro si lo haces con la cuenta y los datos adecuados: en los planes empresariales de OpenAI y de Microsoft los datos de negocio no se usan para entrenar modelos por defecto, y ese ajuste se puede verificar antes de subir el primer documento. Aun con esa garantía, el RGPD sigue siendo tu responsabilidad: necesitas base legal para tratar datos personales, un contrato de encargo con el proveedor y controlar qué sale de tu empresa. El Reglamento de IA añade transparencia sobre cuándo una persona habla con una máquina y revisión humana en los casos de alto riesgo. Esta guía reúne esas tres capas y termina con una checklist de diez puntos para empezar.

OSIX Tech desarrolla soluciones con IA, así que esta guía no es independiente. Aplica la misma lista a cualquier proveedor, incluido nosotros. Es información general, no asesoramiento legal.

## La respuesta en 30 segundos

- **La cuenta manda.** En ChatGPT personal, OpenAI puede usar tus conversaciones para entrenar salvo que lo desactivas. En ChatGPT Business, Enterprise y API, por defecto no entrena con tus entradas y salidas.
- **Copilot de empresa sigue la misma lógica.** Microsoft no usa prompts, respuestas ni datos de Microsoft Graph de Copilot para entrenar modelos fundacionales, y aplica tus permisos y políticas de retención.
- **El RGPD no se delega con el contrato.** Si metes datos personales en una IA, necesitas finalidad, base legal, minimización y, cuando actúas como responsable, un encargado con contrato.
- **Dónde se procesa importa, pero no lo resuelve todo.** Residencia en la UE, transferencias fuera del Espacio Económico Europeo, subproveedores y acceso de soporte forman parte de la misma comprobación.
- **El Reglamento de IA ya obliga en transparencia.** Desde agosto de 2026, si tu pyme usa un chatbot, la persona debe saber que interactúa con una máquina. Los casos de alto riesgo tienen obligaciones más estrictas y plazos posteriores.
- **La AEPD pide prudencia práctica.** No subir datos personales ni información confidencial a una IA sin revisar condiciones, y seguir las políticas internas de seguridad de tu organización.

## Qué pasa con tus datos según la cuenta que uses

La pregunta «¿es seguro meter los datos de mi empresa en una IA?» no tiene una respuesta única porque «una IA» no es un solo producto. Lo que ocurre con un prompt depende del plan contratado, de la configuración del espacio de trabajo y de si el proveedor actúa como responsable o como encargado para ese servicio. La diferencia que más se repite en las condiciones públicas es esta:

- **Cuentas personales o gratuitas.** OpenAI indica que en servicios para particulares, como ChatGPT, puede usar el contenido para entrenar modelos, salvo que la persona desactive esa opción o use un chat temporal. La puedes desactivar, pero sigue dependiendo de que cada empleado lo haga en su cuenta.
- **Planes empresariales de OpenAI.** ChatGPT Business, Enterprise y la API no usan por defecto entradas ni salidas para entrenar. OpenAI ofrece además un DPA para apoyar el cumplimiento del RGPD. En Enterprise, el administrador controla la retención y las conversaciones borradas se eliminan de sus sistemas en un plazo de 30 días, salvo obligación legal.
- **Microsoft 365 Copilot y Copilot Chat de empresa.** Microsoft trata prompts, respuestas y datos accesibles por Graph bajo el DPA de Microsoft, con Microsoft como encargado. Copilot respeta tu modelo de identidades y permisos, hereda etiquetas de sensibilidad y aplica políticas de retención según la suscripción. Las consultas web a Bing van por un cauce distinto y no quedan cubiertas por el DPA.
- **Herramienta a medida construida por una consultora.** Aquí hay más piezas: tu aplicación, la consultora, el proveedor del modelo, la nube, los registros y el soporte. Cada una necesita su propia respuesta sobre acceso, subencargados, ubicación, retención y borrado.

La consecuencia práctica es simple. Para uso diario del equipo, una cuenta personal compartida no es el sitio para pegar un contrato con datos de clientes. Un espacio empresarial con administrador, sin entrenamiento por defecto y con un DPA firmado cambia la posición de partida, aunque no elimina tu parte del RGPD.

## Lo que pide el RGPD cuando una pyme usa IA

El RGPD no prohíbe usar IA. Exige que el tratamiento de datos personales tenga sentido y se pueda demostrar. La guía de la AEPD sobre adecuación al RGPD de tratamientos con IA insiste en legitimación, transparencia, minimización, exactitud, seguridad y evaluación de impacto cuando toca. Traducido a decisiones de una pyme:

- **Finalidad y base legal antes de subir datos.** Si la IA va a tratar nombres, correos, expedientes o imágenes de personas, define para qué y con qué base del artículo 6. Un interés legítimo hay que motivarlo; no vale «porque la herramienta lo pide».
- **Minimiza lo que entra.** Prueba primero con un caso ficticio escrito por ti, sin detalles que identifiquen a nadie. La AEPD recomienda exactamente eso: describir una situación ficticia en lugar de subir el dato real. Si necesitas una muestra real, reduce campos y personas hasta lo imprescindible.
- **Aclara quién es responsable y quién es encargado.** Tu empresa suele decidir finalidad y uso. El proveedor que trata por tus instrucciones es encargado y necesita contrato con instrucciones, confidencialidad, seguridad, subencargados, asistencia ante derechos y brechas, y devolución o borrado al terminar.
- **Datos confidenciales no son solo datos personales.** Un precio, un contrato o una estrategia pueden no identificar a una persona y aun así no deberías pegarlos en una cuenta personal. La AEPD pide seguir las políticas de información y seguridad de la organización en el trabajo.
- **Exactitud y revisión humana.** Una respuesta convincente puede ser falsa. Si la IA prepara una propuesta, un resumen o una clasificación con efectos para una persona, alguien tiene que poder revisarla y corregirla.
- **Derechos y borrado.** Piensa desde el primer día cómo responderías a una solicitud de acceso o supresión si los datos quedaron en prompts, registros o copias del proveedor.

Un DPA firmado no convierte en correcto cualquier uso. Es una pieza del análisis. La otra pieza es el uso real que hace tu equipo cada día.

## Transferencias fuera de Europa y subproveedores

«Está en Europa» puede describir el centro de datos y decir poco sobre el resto del recorrido. Antes de usar la herramienta con datos personales, pide el mapa completo: dónde se procesa, dónde se almacena, dónde quedan registros y copias, quién da soporte y qué subproveedores intervienen.

Si hay transferencia internacional de datos personales, hay que identificar el mecanismo aplicable y su documentación. Pregunta también qué ocurre si el proveedor cambia un subencargado: debe existir un procedimiento para enterarte y, cuando proceda, oponerte.

En Copilot, por ejemplo, las consultas web generadas para Bing se tratan bajo condiciones distintas a los datos de Microsoft 365 y la EU Data Boundary no se aplica a esas consultas web. Es un buen ejemplo de por qué hay que distinguir cada flujo en lugar de aceptar una etiqueta general como «residencia UE».

## Qué significa el Reglamento de IA para una pyme en 2026

El Reglamento (UE) 2024/1689 ordena los sistemas de IA por riesgo. Para la mayoría de pymes que usan IA en oficina, la categoría que manda hoy no es la de alto riesgo, sino la de transparencia.

- **Riesgo inaceptable prohibido.** Manipulación dañina, explotación de vulnerabilidades, puntuación social y otras prácticas están prohibidas. La mayor parte de esas prohibiciones entró en vigor en febrero de 2025. Una pyme no necesita un proyecto para esto: necesita no montar esos usos.
- **Transparencia desde agosto de 2026.** Si una persona interactúa con un chatbot o un asistente, debe ser informada de que está hablando con una máquina. El contenido generado por IA que se publica debe poder identificarse, y hay etiquetado reforzado para deepfakes y para textos sobre asuntos de interés público. La Comisión Europea indica que las reglas de transparencia entran en vigor en agosto de 2026.
- **Alto riesgo con obligaciones estrictas.** Entran usos como selección de personal, puntuación crediticia, acceso a servicios esenciales, educación que determina el acceso o componentes de productos regulados. Para esos casos se exigen evaluación de riesgo, datos de calidad, registro, documentación, supervisión humana, robustez y ciberseguridad. La Comisión sitúa la aplicación de las obligaciones de alto riesgo el 2 de diciembre de 2027 en los casos sensibles del anexo III, con un plazo más largo, hasta agosto de 2028, para los integrados en productos regulados del anexo I.
- **Riesgo mínimo o nulo.** La mayoría de usos actuales en una pyme (resumir, redactar, clasificar documentos internos, atender dudas frecuentes) cae aquí. El Reglamento no impone un régimen especial, pero el RGPD sigue aplicando si hay datos personales.

La lectura práctica es esta: un chatbot de atención al cliente debe decir que es un bot y dejar derivar a una persona. Un sistema que ordena currículos o decide un crédito es otra categoría y necesita revisión jurídica y técnica antes de ponerse en marcha. No mezcles ambas situaciones en una misma aprobación.

## Checklist: diez comprobaciones antes de empezar

Descarga la checklist en PDF y úsala como primera revisión de cualquier herramienta de IA que el equipo vaya a usar con datos de la empresa:

- [Descargar la checklist de protección de datos con IA (PDF)](/descargas/checklist-proteccion-datos-ia-pymes.pdf)
- [Descargar la plantilla de evaluación de impacto para un caso de IA (PDF)](/descargas/plantilla-evaluacion-impacto-ia-pyme.pdf)

1. **Cuenta correcta.** El equipo trabaja en un espacio empresarial o en la API contratada, no en cuentas personales con el correo de la empresa.
2. **Entrenamiento desactivado por contrato.** Las condiciones del plan dicen, por defecto, que tus entradas y salidas no entrenan modelos. Guarda esa página o cláusula.
3. **DPA y papeles en orden.** Existe contrato de encargo si el proveedor trata datos personales por tu cuenta, con subencargados identificados.
4. **Mapa de datos.** Sabes qué datos entran, dónde se procesan y almacenan, qué registros quedan y quién puede acceder desde soporte.
5. **Transferencias claras.** Si hay salida del Espacio Económico Europeo, el mecanismo y la documentación están identificados.
6. **Base legal y finalidad escritas.** El uso de IA tiene una finalidad concreta y una base del RGPD cuando hay datos personales.
7. **Datos mínimos en la prueba.** La primera prueba usa un caso ficticio o una muestra reducida, sin secretos ni expedientes completos.
8. **Retención y borrado.** Sabes cuánto se conserva cada cosa y cómo pedir el borrado o la devolución al terminar.
9. **Transparencia visible.** Si hay chatbot o contenido generado publicado, la persona sabe que es IA y puede llegar a una persona.
10. **Revisión humana y registro.** Alguien revisa las salidas con efectos y queda registro de qué herramienta, qué versión y qué datos se usaron.

Si un punto no se puede responder, no significa que la herramienta sea mala. Significa que todavía no tienes evidencia para meter datos reales. Empieza con el caso ficticio y pide la respuesta por escrito.

## Dónde construye OSIX Tech y dónde no

OSIX Tech construye sistemas de IA conectados a las herramientas que la empresa ya usa: un asistente documental sobre carpetas del cliente, un flujo de correo a propuesta con revisión, o un proceso que lee documentos en el ERP existente y deja el borrador donde el equipo lo revisa. En esos proyectos el recorrido de datos se acuerda por escrito: qué se lee, qué se escribe, qué proveedor de modelo interviene, cuánto se conserva y quién revisa la salida.

Dónde no somos la opción: si buscas una auditoría legal completa de RGPD o una certificación de cumplimiento, necesitas un despacho especializado además de quien construye el sistema. Si solo quieres que el equipo escriba correos más rápido, probablemente no necesitas un proyecto a medida: necesitas la cuenta adecuada y unas reglas internas claras. Te lo decimos en el diagnóstico cuando es el caso.

Si ya tienes una herramienta en mente y no sabes si empezar por la cuenta personal, la empresarial o un sistema a medida, [cuéntanos tu proceso y lo revisamos](/contacto/).

## Preguntas frecuentes

**¿Qué pasa con la protección de datos si uso IA en mi empresa?**

Tus datos siguen bajo el RGPD y la responsabilidad principal no cambia: tu empresa decide para qué y con qué datos se usa la IA. El proveedor puede actuar como encargado si trata datos por tus instrucciones, y entonces necesita contrato de encargo. En los planes empresariales de OpenAI y Microsoft, los datos de negocio no se usan para entrenar por defecto. En una cuenta personal de ChatGPT, OpenAI puede usar las conversaciones para entrenar salvo que lo desactivas.

**Me da miedo meter los datos de la empresa en una IA, ¿es seguro?**

Puede ser seguro con la cuenta y el uso adecuados, y arriesgado con una cuenta personal y datos reales sin revisión. Empieza con un espacio empresarial, sin entrenamiento por defecto, con DPA y permisos por persona. Prueba primero con un caso ficticio. La AEPD recomienda no subir datos personales ni información confidencial sin revisar las condiciones del servicio.

**¿ChatGPT entrena con los datos de mi empresa?**

Depende del plan. En servicios para particulares, OpenAI puede usar el contenido para entrenar salvo que la persona lo desactive. En ChatGPT Business, Enterprise y API, por defecto no entrena con entradas ni salidas, salvo que la organización opte expresamente por compartir datos para mejorar el servicio.

**¿Copilot usa mis correos y documentos para entrenar?**

Microsoft indica que los prompts, las respuestas y los datos accedidos por Microsoft Graph en Copilot no se usan para entrenar modelos fundacionales. Copilot trabaja con tus permisos, etiquetas de sensibilidad y políticas de retención según tu suscripción. Las consultas web a Bing tienen un tratamiento separado.

**¿Necesito una evaluación de impacto para usar IA?**

No por el hecho de usar IA. La evaluación de impacto del artículo 35 del RGPD hace falta cuando el tratamiento es probable que entrañe un alto riesgo, por ejemplo por volumen, datos sensibles o decisiones automatizadas con efectos sobre personas. La plantilla descargable de esta guía te ayuda a decidir si tu caso entra en ese terreno.

**¿El Reglamento de IA me obliga a algo si solo uso un chatbot?**

Sí, en transparencia. Desde agosto de 2026, la persona debe saber que interactúa con un sistema de IA. Además conviene dejar una vía visible hacia una persona y registrar qué responde el sistema en los casos que importan.

## Nuestro límite honesto

Esta guía resume condiciones públicas de proveedores y orientaciones de la AEPD y de la Comisión Europea consultadas el 10 de diciembre de 2026. Las condiciones cambian por producto, plan y fecha, y un resumen no sustituye la revisión de tu contrato ni el consejo de tu responsable de protección de datos o de una asesoría jurídica. Si tu caso implica menores, datos de salud, decisiones sobre empleo o crédito, pide revisión especializada antes de poner datos reales en producción.

## Cómo se elaboró esta guía

OSIX Tech desarrolla software con IA, por lo que tiene interés comercial en este tema. Las afirmaciones sobre entrenamiento, DPA, retención y permisos se basan en las páginas públicas de OpenAI y Microsoft Learn leídas el 10 de diciembre de 2026. Las obligaciones de RGPD y evaluación de impacto se apoyan en las guías de la AEPD. Los niveles de riesgo y fechas del Reglamento de IA proceden de la página oficial de la Comisión Europea.

## Fuentes

- [OpenAI: cómo se usan tus datos para mejorar el rendimiento de los modelos](https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/)
- [OpenAI: privacidad empresarial](https://openai.com/enterprise-privacy/)
- [Microsoft Learn: protección de datos empresarial en Copilot](https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection)
- [AEPD: recomendaciones para proteger la privacidad al usar herramientas de IA](https://www.aepd.es/guias/recomendaciones-ia-aepd.pdf)
- [AEPD: adecuación al RGPD de tratamientos que incorporan inteligencia artificial](https://www.aepd.es/guias/adecuacion-rgpd-ia.pdf)
- [AEPD: orientaciones sobre inteligencia artificial agéntica y protección de datos](https://www.aepd.es/guias/orientaciones-ia-agentica.pdf)
- [Comisión Europea: Reglamento de IA, niveles de riesgo y calendario](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
