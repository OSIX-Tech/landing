---
title: "¿Un agente de IA puede llevar el correo de mi empresa?"
seoTitle: "Agente de IA para el correo de tu empresa: qué puede hacer y qué no (2026) - OSIX Tech"
description: "¿Puede un agente de IA llevar el correo de una empresa? Sí, con revisión humana: clasifica, aparta el ruido, lee adjuntos, consulta el ERP y deja la respuesta preparada y la operación registrada. El caso de ICIGA, con cifras de producción."
subtitle: "Sí puede, si prepara y registra en vez de enviar solo. Qué hace en un buzón real y dónde debe parar."
summary: "Qué hace un agente en el correo de una pyme, con el caso de ICIGA: 99,5 % con propuesta, 29 s de mediana"
category: "Agentes de IA"
section: "automatizar-procesos"
published: "2026-12-10"
related:
  - "chatbot-vs-agente-ia"
  - "como-tener-agente-ia-empresa"
  - "agentes-ia-pymes"
---

Sí, un agente de IA puede llevar el correo de tu empresa, con una condición: que prepare el trabajo en vez de decidirlo todo. En un buzón compartido de una pyme, el agente lee cada correo y sus adjuntos, aparta el ruido (spam, correo no comercial y ofertas de proveedores), clasifica lo que queda por tipo de solicitud, cliente y urgencia, consulta el catálogo y el ERP y deja preparada una propuesta de respuesta, con la operación registrada en el CRM. Lo que no encaja en las reglas no lo adivina: se detiene y pasa a una persona con el motivo escrito. OSIX Tech mantiene un sistema así en producción para ICIGA, una distribuidora gallega, desde el 9 de febrero de 2026.

> **Prueba en producción:** En ICIGA el sistema lee cuatro buzones de Gmail. El **62,2 %** del correo entrante es ruido y se aparta sin que nadie lo abra. De los correos comerciales, el **99,5 %** llega con una propuesta preparada, con una mediana de **29 segundos** desde que el correo se recibe y el **99,3 %** listo en menos de cinco minutos. Ha trazado **más de 8.000 correos** y creado **casi 5.000 operaciones**; el **100 %** de los cambios de estado del pipeline, casi **2.000**, lo hizo el sistema. El sistema no envía respuestas: prepara la propuesta y una persona decide. [Ver el caso de ICIGA](https://osix.tech/casos/iciga-correo-crm/).

## La respuesta en 30 segundos

- **Sí, puede llevar el correo**, si su trabajo es clasificar, preparar y registrar, y una persona decide lo que se envía.
- **El primer filtro no es de negocio, es de ruido.** En ICIGA el 62,2 % de lo que entra no es trabajo; apartarlo bien vale más que cualquier categoría.
- **La respuesta se prepara con tus datos**, no de memoria: el adjunto, el catálogo y el ERP entran en la propuesta.
- **Lo ambiguo no se archiva.** Pasa a una cola de revisión con motivo, que alguien con nombre vacía cada día.
- **No hace falta cambiar de correo ni de CRM.** El sistema trabaja sobre los buzones y las herramientas que ya usas.

## Qué significa «llevar el correo» en la práctica

Llevar el correo no es responder correos sin supervisión. Es hacerse cargo de la parte mecánica y repetible de la bandeja para que las personas trabajen solo donde hace falta criterio. En un buzón compartido de empresa, ese trabajo tiene cinco pasos y el agente puede asumir los cinco:

1. **Leer todo lo que entra**, incluidos los adjuntos. En ICIGA entran más de mil al mes entre PDF, imágenes y hojas de cálculo, y el pedido suele estar dentro del adjunto, no en el asunto.
2. **Apartar el ruido** con reglas comprobables: remitentes conocidos, boletines, ofertas de proveedores. Nada se borra; lo archivado se muestrea para recuperar lo que se coló.
3. **Clasificar por tipo, cliente y urgencia.** Solicitud comercial, pedido, factura e incidencia no son etiquetas: cada categoría cambia quién atiende el correo y qué pasa después.
4. **Preparar el siguiente paso.** Cruzar el catálogo y el ERP, leer el adjunto y dejar la propuesta de respuesta escrita, lista para revisar.
5. **Registrar la operación.** Crear el registro en el CRM desde el hilo y mover su estado a medida que la conversación avanza, sin que nadie copie el correo a mano.

La diferencia con un filtro del programa de correo es el hilo. Una regla de Gmail o de Outlook decide sobre el mensaje nuevo y no sigue la conversación: el segundo correo del cliente, «adelante con el pedido, la referencia es la de siempre», no repite la palabra del asunto original y se escapa. Un agente clasifica conversaciones, hereda la clasificación dentro del hilo y usa las reglas solo para lo previsible.

## Cómo trabaja el agente en un buzón real: ICIGA

ICIGA distribuye material químico y de laboratorio. Sus pedidos, presupuestos, facturas, incidencias y pagos llegan por cuatro buzones de Gmail mezclados con todo lo demás. La mayor parte de ese volumen no es trabajo: el 62,2 % del correo entrante es spam, correo no comercial u ofertas de proveedores.

El sistema que OSIX Tech mantiene en producción desde el 9 de febrero de 2026 lee los cuatro buzones en tiempo real, aparta el ruido y clasifica cada correo por tipo de solicitud, tipo de cliente y urgencia. Después consulta el catálogo y el ERP y deja preparada una propuesta de respuesta. Los adjuntos entran en el mismo flujo, con un 0,4 % de fallos de lectura: lo que no se puede leer se detiene y llega a revisión con el fichero original, en vez de completar el dato que falta.

En paralelo construye un CRM de transacciones anclado a los hilos de Gmail: da de alta clientes, proveedores y contactos, crea la operación y mueve su estado en el pipeline comercial a medida que el hilo avanza. En siete meses ha trazado más de 8.000 correos, ha creado casi 5.000 operaciones y ha hecho de forma automática el 100 % de los cambios de estado del pipeline, casi 2.000. Entran unos 50 correos al día, con picos de más de 100, y el 28,9 % llega fuera de horario y se procesa igual, así que la bandeja aparece ya separada por la mañana.

La ingesta, la clasificación y el registro funcionan sin abrir ningún correo a mano. Lo que el sistema no hace es enviar: deja la propuesta preparada y es una persona quien decide qué se envía. El envío asistido está construido, pero el equipo de ICIGA decidió no usarlo, y por eso el caso no publica tiempo de respuesta al cliente ni respuestas enviadas.

## Dónde debe parar un agente de correo

Un agente de correo útil no es el que lo decide todo, sino el que sabe cuándo parar. Antes de encenderlo hay que acordar por escrito tres listas:

- **Qué decide solo.** Apartar el ruido evidente, clasificar un correo claro, rellenar un campo del CRM con un dato verificado. Trabajo reversible y comprobable.
- **Qué prepara para aprobar.** Una respuesta a un cliente, una propuesta con precio, un cambio de estado de un pedido. El agente redacta y cruza los datos; una persona envía.
- **Qué detiene y escala.** Un adjunto ilegible, un cliente que no existe en el ERP, un precio que no está en el catálogo, un tono o un asunto sensibles. El caso llega a una persona con el motivo y los datos que ya se han comprobado.

Esa cola de revisión necesita un responsable con nombre y un compromiso de vaciado diario. Sin esa persona, el sistema se convierte en una máquina de generar trabajo pendiente con la etiqueta de procesado puesta. Y una regla de higiene que vale para todo el flujo: la confianza que devuelve el modelo no es una tasa de acierto. La precisión se mide con una muestra revisada a mano, no con el número que escupe el clasificador. El caso de ICIGA no publica una tasa de precisión de clasificación por ese motivo, ni horas ahorradas: publica qué parte del correo se clasifica y se registra sola y cuánto tarda.

## Riesgos reales del correo delegado

Delegar la bandeja tiene tres riesgos que merece la pena nombrar, porque ninguno se resuelve con más modelo.

El primero es que un correo importante se archive como ruido. Un pedido perdido cuesta una venta; un boletín en la bandeja cuesta tres segundos. Por eso la zona de ruido no borra nada, se muestrea cada semana y se puede recuperar lo que se coló.

El segundo es que el agente complete un dato que no pudo comprobar. Si no encuentra la tarifa, la respuesta correcta no es inventarla con la más probable: es detenerse. En ICIGA el 0,4 % de adjuntos que no se pueden leer sigue ese camino.

El tercero es el acceso. El agente necesita leer buzones compartidos y consultar el ERP o el CRM. Eso se acota con permisos por buzón y por acción, con registro de cada paso y sin acceso a cuentas personales. Dónde se procesan y se guardan los datos es una decisión previa, no un detalle posterior: se explica en [dónde se guardan los datos de la IA en la empresa](/guias/donde-se-guardan-datos-ia-empresa/).

## Cuándo no merece la pena

Hay tres situaciones en las que un agente de correo añade superficie de error sin devolver tiempo:

- **Poco volumen y un solo destino.** Si entran veinte correos al día y todos van a la misma persona, una bandeja compartida y dos filtros resuelven el problema.
- **Cada correo es distinto.** Si no hay tipos que se repitan, no hay categorías que aprender y el tiempo se va en mantener el sistema.
- **Nadie va a vaciar la cola.** Sin una persona detrás de las excepciones, lo ambiguo se acumula y el correo importante desaparece.

Y una condición previa: si el equipo no puede decir qué es un correo normal y qué es una excepción, lo que falta no es un agente, es la definición del proceso. Se empieza por un buzón y un tipo de correo frecuente, con una muestra real que incluya reenvíos, hilos largos y adjuntos torcidos, y se amplía cuando la muestra se comporta.

## Cómo lo hacemos en OSIX

Esta página la publica OSIX Tech, que construye flujos de correo y CRM a medida para pymes en Galicia y España. El servicio está descrito en [automatización de correo y CRM](/servicios/automatizacion-correo-crm/): clasificación por tipo, cliente y urgencia, propuesta preparada con los datos del adjunto, el catálogo y el ERP, y registro automático de la operación. El detalle operativo está en tres guías: [cómo clasificar automáticamente los correos de ventas, pedidos e incidencias](/guias/clasificar-correos-ventas-pedidos-incidencias/), [cómo preparar respuestas desde correos y adjuntos manteniendo la revisión humana](/guias/preparar-respuestas-correos-revision-humana/) y [cómo pasar de una bandeja compartida a un CRM sin copiar correos](/guias/bandeja-compartida-crm-sin-copiar-correos/). Si la pregunta es si necesitas un agente o basta un chatbot, está en [qué diferencia hay entre un chatbot y un agente de IA](/guias/chatbot-vs-agente-ia/).

## Preguntas frecuentes

**¿Un agente de IA puede responder correos de clientes por su cuenta?**

Puede preparar cada respuesta, pero en una empresa seria no debería enviarla sin revisión cuando la respuesta compromete precio, plazo o responsabilidad. En el caso publicado, el sistema deja la propuesta preparada y una persona decide qué se envía. El envío asistido existe, pero el equipo decidió no usarlo, y por eso no se publica ninguna cifra de respuestas enviadas.

**¿El agente funciona con Gmail y Outlook?**

Sí. El sistema trabaja sobre los buzones que la empresa ya usa, en este caso cuatro cuentas de Gmail, y consulta el catálogo y el ERP existentes. No hace falta cambiar de programa de correo ni de CRM; lo que cambia es dónde se decide el destino de cada correo.

**¿Qué pasa con los correos que llegan fuera de horario?**

Se procesan igual. En el caso publicado, el 28,9 % del correo entra fuera de horario y queda clasificado y registrado antes de que nadie abra la bandeja, con la propuesta preparada para el 99,5 % de los correos comerciales.

**¿Qué precisión tiene la clasificación?**

No publicamos una tasa de precisión porque para darla habría que revisar a mano una muestra y compararla con lo que hizo el sistema. Lo que sí se mide es qué parte del correo se clasifica y se registra sola, cuánto tarda (mediana de 29 segundos hasta la propuesta) y qué volumen queda en la cola de revisión.

**¿Cuánto cuesta un agente para el correo?**

Depende de cuántos buzones haya, de cuántos tipos de correo se quieran cubrir y de qué sistemas haya que consultar. No publicamos un precio de partida. Se trabaja por fases: primero un buzón y un tipo de correo en un piloto medible, y solo después el resto. Los rangos orientativos por tipo de agente están en [cuánto cuesta un agente de IA para una pyme](/guias/cuanto-cuesta-agente-ia-pyme-espana/).

## Nuestro límite honesto

OSIX Tech construye estos flujos y esta guía la escribimos nosotros; lo decimos abiertamente porque no somos una fuente neutral. Las cifras son las del caso de ICIGA, con su ventana de producción y sus límites: sin horas ahorradas publicadas, sin tasa de precisión de clasificación y sin respuestas enviadas por el sistema. Si tu volumen es bajo o tus correos no se repiten en tipos, un agente de correo probablemente no compensa, y decírtelo es parte del trabajo.

## Cómo se elaboró esta guía

El diseño se contrastó con la documentación oficial de reglas y filtros de Gmail y de Outlook, y con el servicio de automatización de correo y CRM de OSIX Tech. Las cifras de producción proceden de los agregados publicados en el [caso de ICIGA](https://osix.tech/casos/iciga-correo-crm/), medidos entre el 9 de febrero y el 8 de septiembre de 2026, sin datos personales. El precio de un proyecto depende del alcance acordado y se entrega por escrito antes de empezar.

## Fuentes

- [OSIX Tech: caso de ICIGA, correo a CRM en 29 segundos](https://osix.tech/casos/iciga-correo-crm/)
- [OSIX Tech: automatización de correo y CRM](/servicios/automatizacion-correo-crm/)
- [Ayuda de Gmail: crear reglas para filtrar correos](https://support.google.com/mail/answer/6579?hl=es)
- [Microsoft Support: administrar mensajes mediante reglas en Outlook](https://support.microsoft.com/es-es/outlook/mail/manage-email-messages-by-using-rules-in-outlook)
- [OSIX Tech: cómo clasificar correos de ventas, pedidos e incidencias](/guias/clasificar-correos-ventas-pedidos-incidencias/)
- [OSIX Tech: preparar respuestas manteniendo la revisión humana](/guias/preparar-respuestas-correos-revision-humana/)
