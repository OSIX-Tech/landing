---
title: "Automatización con IA en pymes españolas: qué pasa en producción (datos 2025-2026)"
seoTitle: "Automatización con IA en pymes españolas: qué pasa en producción (datos 2025-2026) - OSIX Tech"
description: "Qué pasa cuando una pyme española pone la IA en producción: 38.000 documentos y correos procesados, 27-29 segundos por tarea, error técnico bajo y cero horas ahorradas publicadas. Datos medidos en 2026 con metodología, límites y comparación con Banco de España, ONTSI y OCDE."
subtitle: "Estudio de OSIX Tech con cifras medidas en producción en 2026, su metodología y sus límites, frente a los datos públicos de adopción."
summary: "38.000 documentos y correos procesados, 27-29 s por tarea y cero horas ahorradas publicadas: qué mide y qué no mide este estudio"
category: "Estudios"
section: "costes-y-resultados"
published: "2026-12-10"
related:
  - "medir-resultados-ia-pyme"
  - "cuanto-tarda-ia-primeros-resultados-pyme-espana"
  - "piloto-ia-proyecto-precio-cerrado"
figures:
  - id: "tiempo-por-tarea"
    type: "bars"
    title: "Tiempo por tarea en producción, mediana"
    subtitle: "Segundos por tarea terminada: documento a Excel, correo a propuesta lista, plan de estudio y lote de preguntas"
    unit: "s"
    items:
      - label: "Lote de preguntas de test"
        value: 4
      - label: "Plan de estudio"
        value: 12
      - label: "Documento a Excel"
        value: 27
      - label: "Correo a propuesta lista"
        value: 29
  - id: "error-tecnico"
    type: "bars"
    title: "Errores técnicos observados por flujo"
    subtitle: "Fallos del flujo o de lectura registrados, por tipo. No es acierto campo a campo"
    unit: "%"
    items:
      - label: "Error técnico del flujo documental"
        value: 0.04
        display: "0,04 %"
      - label: "Fallos de lectura de adjuntos"
        value: 0.4
        display: "0,4 %"
---

Esta página reúne las cifras medidas en producción por los sistemas de IA que OSIX Tech mantiene en empresas españolas, con su método y su límite, y las pone junto a los datos públicos de adopción del Banco de España, ONTSI y la OCDE. La conclusión principal no es un porcentaje de ahorro: en dos análisis documentales y de correo, una tarea automática completa tarda una mediana de 27 a 29 segundos, y ninguno de los proyectos publica horas ahorradas, porque ninguno midió el tiempo manual anterior con el mismo criterio. El estudio lo publica OSIX Tech, que vende estos sistemas, y por eso cada cifra lleva su ventana de medición, su fuente y lo que no permite concluir.

## Hallazgos clave

Fecha de corte: 8 de septiembre de 2026. Cada hallazgo enlaza a la página del caso donde se publicó medido.

- En Roydisa, un distribuidor industrial, **más de 30.000 documentos** de proveedores se convirtieron en Excel con una mediana de **27 segundos** desde la foto, y el 88 % terminó en menos de un minuto. [Ver el caso de Roydisa](/casos/roydisa-ocr-documentos-proveedores/).
- En ICIGA, una distribuidora de material químico y de laboratorio, la propuesta de respuesta estaba lista para el **99,5 % de los correos comerciales** con una mediana de **29 segundos** desde la recepción, y el 99,3 % estaba listo en menos de cinco minutos. [Ver el caso de ICIGA](/casos/iciga-correo-crm/).
- Las dos cifras anteriores son tiempo hasta el entregable automático (un Excel, una propuesta lista para revisar), no tiempo hasta el trabajo terminado por una persona: en ICIGA nadie envía la respuesta de forma automática, y en Roydisa la cifra no mide la revisión posterior.
- El error técnico observado fue bajo en los dos flujos: **0,04 %** de fallos del flujo documental en Roydisa desde junio de 2026 y **0,4 %** de fallos de lectura en los adjuntos de correo de ICIGA. Ninguna de las dos cifras es una tasa de acierto por campo: medirla exigiría revisar campo a campo contra una referencia.
- **Ninguno de los proyectos publica horas ahorradas.** Sin una medición del tiempo manual antes del sistema, con el mismo criterio, el ahorro no se puede afirmar. Lo que sí está medido es volumen, velocidad y estabilidad del flujo.
- El volumen aguantó el crecimiento dentro de cada ventana: en Roydisa el volumen mensual creció un **49 %** entre marzo y junio con el mismo sistema, y hubo días de más de 1.000 ficheros; en ICIGA entraron unos 50 correos al día, con picos de más de 100, y el 28,9 % llegó fuera de horario y se procesó igual.
- En el plano público, la adopción española sigue baja y muy concentrada por tamaño: el 20,5 % de las empresas de 10 o más empleados usaba IA en 2025 (ONTSI) y el 57,5 % de las grandes, mientras que la mayoría de los usuarios declara un uso experimental o piloto (Banco de España, EBAE).

![Tiempo por tarea en producción, mediana en segundos: documento a Excel 27 s, correo a propuesta lista 29 s, plan de estudio 12 s, lote de preguntas de test 4 s](../../assets/figures/guias/automatizacion-ia-pymes-produccion/tiempo-por-tarea.png)

## Qué es este estudio y qué no es

Es una recopilación con método de las cifras ya publicadas, caso por caso, en las páginas de casos de OSIX Tech. No es una encuesta, no es una muestra representativa de las pymes españolas y no es un estudio de rentabilidad: no hay grupo de control, no hay medición antes/después del tiempo manual y no hay conversión a euros. Quien busque un "ahorro medio de una pyme con IA" no lo va a encontrar aquí, porque los datos que tenemos no lo sostienen.

Lo que sí aporta, y lo que las fuentes públicas no dan, es el comportamiento de un sistema concreto en producción: cuánto tarda una tarea completa de principio a fin, qué volumen absorbe sin cambiar de infraestructura, qué parte del ruido se aparta solo y dónde falla. Esa es la información que un gerente necesita para dimensionar un proyecto, y es la que suele faltar en los folletos.

## Metodología

### De dónde salen las cifras

Cada cifra procede de los registros de producción de cada sistema: logs de ejecución, metadatos de los documentos procesados y agregados de la propia aplicación (CRM construido desde Gmail, carpetas de documentos, libro de calificaciones de Moodle). La revisión se hizo en modo de solo lectura sobre esos registros, sin datos personales, y las cifras se publicaron por primera vez en la página de cada caso, con su fecha de corte. Este estudio no añade mediciones nuevas: agrega las ya publicadas y cita la página de origen en cada caso.

### Qué se mide exactamente

- **Mediana foto a Excel (Roydisa, 27 s).** Tiempo desde que una foto o PDF entra en la carpeta vigilada hasta que el Excel estructurado está generado. El 88 % de los documentos terminó en menos de un minuto. Ventana: 12 de marzo a 8 de septiembre de 2026. En el periodo se generaron más de 16.000 Excels (54 % albaranes, 31 % facturas, 15 % confirmaciones de pedido) y se absorbieron más de 7.000 duplicados sin salida repetida.
- **Mediana correo a propuesta lista (ICIGA, 29 s).** Tiempo desde la recepción del correo hasta que hay una propuesta de respuesta clasificada y cruzada con catálogo y ERP, lista para que una persona decida. El 99,3 % quedó listo en menos de cinco minutos. Ventana: desde el 9 de febrero de 2026, siete meses de operación registradas hasta la fecha de corte: más de 8.000 correos trazados, casi 5.000 transacciones creadas y cerca de 2.000 cambios de estado del pipeline, el 100 % automáticos.
- **Error técnico (Roydisa, 0,04 %; adjuntos, 0,4 %).** Fallos del flujo registrados en producción en la ventana indicada. En Roydisa cuenta fallos del flujo desde junio de 2026; en ICIGA, fallos de lectura sobre más de mil adjuntos al mes (PDF, imágenes y hojas de cálculo). Ninguno mide aciertos por campo.
- **Coste de IA por alumno (Xeración21, menos de 10 € por curso).** Gasto de modelos repartido entre el alumnado en el escenario medido, desde el 23 de junio de 2026: una corrección escrita u oral cuesta céntimos y los tests no añaden coste de IA. Es un piloto en fase de QA, con base de alumnado pequeña.
- **Indexación y adopción (Nessie).** Un instituto de investigación educativa consulta un corpus de más de 8.000 páginas equivalentes (unos 4 millones de palabras) y más de 1.400 imágenes descritas en el 99,5 % de los casos. El 100 % de los documentos indexados está descrito por IA sin etiquetado manual; el 100 % de las personas con acceso consultó el sistema y el 92 % volvió en días distintos. Es un piloto B2B desde marzo de 2026: se publica capacidad de indexación y adopción entre quienes tienen acceso, no volumen de uso.

### Reglas de publicación

Las mismas reglas que rigen las páginas de casos: solo se publican cifras medidas de forma directa o derivadas de una suposición declarada; las tasas y los tiempos se dan exactos, los volúmenes se redondean a la baja ("más de 30.000 ficheros", "cientos de tareas") y no se publican datos de negocio del cliente (facturación, plantilla, número de clientes o proveedores), recuentos pequeños de piloto ni los costes de OSIX. El coste de IA se publica como cota superior o como "céntimos". Cada caso lleva además su sección de límite, y este estudio lo reproduce en lugar de suavizarlo.

### Qué no se ha medido

En ninguno de estos proyectos se ha publicado: horas ahorradas frente al trabajo manual, precisión por campo extraído, precisión de clasificación de correos, mejora de resultados académicos, conversión comercial atribuible al sistema ni rentabilidad en euros. No se publican porque no se midieron con un criterio comparable, no porque el resultado fuera malo: no hay cifra, en ningún sentido. La guía [Cómo medir si la IA de tu pyme está dando resultados](/guias/medir-resultados-ia-pyme/) describe el método antes/después que haría falta para publicarlas.

## Los sistemas, sistema a sistema

### Roydisa: documentos de proveedores a Excel

Roydisa es un distribuidor industrial. Los documentos de proveedores (albaranes, facturas y confirmaciones de pedido) llegan como fotos y PDF a carpetas del cliente, y el sistema devuelve un Excel por línea de producto. En seis meses trató más de 30.000 ficheros, con una media de más de 5.000 al mes y días de más de 1.000. El volumen creció un 49 % de marzo a junio con el mismo sistema.

![Errores técnicos observados por flujo: error técnico del flujo documental 0,04 por ciento, fallos de lectura de adjuntos 0,4 por ciento](../../assets/figures/guias/automatizacion-ia-pymes-produccion/error-tecnico.png)

El límite: el 0,04 % es error técnico del flujo, no acierto de lectura campo a campo. Tampoco se publica el tiempo que costaba teclear cada documento a mano, así que no hay un porcentaje de ahorro que defender. [Caso completo de Roydisa](/casos/roydisa-ocr-documentos-proveedores/).

### ICIGA: correo comercial con propuesta lista y CRM automático

ICIGA distribuye material químico y de laboratorio. Su sistema lee cuatro buzones de Gmail, aparta el ruido (el 62,2 % del correo entrante es spam, correo no comercial u ofertas de proveedores) y deja preparada una propuesta de respuesta para el 99,5 % de los correos comerciales. En paralelo construye un CRM de transacciones anclado a los hilos: da de alta clientes, proveedores y contactos y mueve el estado de cada operación sin que nadie la teclee. De los más de 8.000 correos trazados en siete meses, el 28,9 % entró fuera de horario y se procesó igual.

El límite: la métrica mide ingesta, clasificación, propuesta y registro. El envío asistido está construido pero el equipo no lo usa, así que no se publica tiempo de respuesta al cliente ni ventas atribuibles. La precisión de la clasificación tampoco tiene cifra pública: haría falta revisar una muestra a mano y compararla. [Caso completo de ICIGA](/casos/iciga-correo-crm/).

### Nessie: preguntar a la documentación propia con fuente

Nessie sincroniza las unidades compartidas de Google Drive de un instituto de investigación, describe documentos e imágenes con IA y responde preguntas en lenguaje natural citando el documento de origen. El 54 % de las consultas fueron conversaciones de varias turnos, y ninguna quedó truncada.

El límite: es un piloto con un cliente externo y volúmenes pequeños de usuarios y consultas; por eso no se presentan como resultado. Tampoco hay tasa de precisión publicada: existe un benchmark interno pendiente de reejecución y contraste con un experto. [Caso completo de Nessie](/casos/nessie-documentos/).

### Xeración21: corregir dentro de Moodle por céntimos

Xeración21 es la plataforma de una academia de oposiciones integrada en su Moodle: corrige simulacros, genera planes de estudio (12 s de mediana), informes de seguimiento (9 s) y lotes de preguntas de test (4 s), y devuelve las notas al libro de calificaciones. El 66 % del banco de preguntas lo ha generado la IA a partir del temario oficial, y el coste de IA es de menos de 10 € por alumno y curso en el escenario medido.

El límite: sigue siendo un piloto en QA con base pequeña de alumnado. No se publican usuarios activos, concurrencia ni concordancia con un preparador, porque el conjunto de correcciones revisadas todavía no existe. [Caso completo de Xeración21](/casos/xeracion21-moodle/).

## Qué dicen los datos públicos, y cómo encajan con esto

Las fuentes públicas describen la adopción en conjunto; este estudio describe el interior de unos pocos sistemas que ya entraron en producción. Puestas juntas, las dos fotos se complementan y no se contradicen:

- **Uso experimental mayoritario.** Según la Encuesta del Banco de España sobre la Actividad Empresarial (EBAE, cuarto trimestre de 2024, unas 6.300 empresas), el 19,9 % de las empresas encuestadas usaba algún sistema de IA, y el 60 % de las usuarias lo hacía de forma experimental o en piloto; solo un 6 % declaraba uso intenso. Es el contexto en el que encajan nuestros pilotos: llegar a producción estable es el paso que la mayoría aún no ha dado.
- **Adopción creciente, con brecha por tamaño.** ONTSI sitúa en 2025 el uso de IA en el 20,5 % de las empresas españolas de 10 o más personas empleadas, 9,1 puntos más que en 2024, con un 57,5 % en las grandes compañías. Las empresas la emplean sobre todo en marketing y ventas y en procesos de administración o gestión, que es donde sitúa también este estudio sus dos sistemas de mayor volumen (documentos y correo comercial).
- **El beneficio declarado es rendimiento, no resultados contables.** La OCDE, en su estudio sobre IA generativa y pymes, encuentra que el 65 % de las pymes usuarias declara una mejora del rendimiento de las personas empleadas, por encima de escalar (35 %), competir con empresas mayores (29 %) o aumentar ingresos (26 %); el 83 % declara ningún efecto sobre la plantilla total. Y advierte de que a las empresas no se les preguntó por la magnitud de la mejora, así que ese 65 % no dice cuánto mejoraron. Nuestro límite es el mismo por la otra cara: medimos segundos y volúmenes, no rendimiento ni euros, y lo decimos en cada caso.
- **Los obstáculos coinciden con lo que retrasa los proyectos.** Banco de España señala como principales obstáculos la falta de mano de obra cualificada, los altos costes de implantación y la indisponibilidad de datos. Son los tres factores que también aparecen al dimensionar un proyecto real: datos repartidos que hay que ordenar antes de automatizar, alcance que hay que cerrar por escrito y un responsable interno que mantenga el sistema.

La lectura honesta para un gerente es doble. A favor: cuando el alcance es un proceso concreto y repetible, el sistema llega a producción en semanas y procesa a un ritmo que ningún equipo iguala de forma sostenida. En contra: la rentabilidad no se puede prometer sin medir el antes, y la mayoría de las empresas españolas está todavía en fase experimental o de piloto, así que los resultados publicados por proveedores deben leerse pidiendo siempre la ventana, la definición y el límite.

## Cuándo merece la pena, y cuándo no

**Merece la pena probarlo cuando** el proceso es repetible y medible (documentos que entran cada día, un buzón comercial con volumen), hay datos suficientes para probar con riesgo bajo y alguien del equipo puede revisar el resultado y decir si sirve. El formato sensato es el de [un piloto con precio cerrado y alcance acordado](/guias/piloto-ia-proyecto-precio-cerrado/), empezando por una parte de los documentos, como hizo Roydisa antes de ampliar al conjunto.

**No merece la pena construirlo cuando** una herramienta que la empresa ya tiene resuelve el problema y el equipo puede mantenerla, cuando no hay volumen que amortice el desarrollo, o cuando el objetivo es genérico ("poner IA en la empresa") sin un KPI que medir. Tampoco cuando la promesa es un ahorro calculado sin línea base: si nadie midió cuánto costaba el proceso antes, el porcentaje de ahorro posterior no es comprobable.

Los plazos realistas por tipo de proyecto están en [cuánto se tarda en ver resultados al implantar IA](/guias/cuanto-tarda-ia-primeros-resultados-pyme-espana/), y el método para comprobar resultados, en [cómo medir si la IA de tu pyme está dando resultados](/guias/medir-resultados-ia-pyme/). Este estudio es la evidencia de producción que esas dos guías presuponen.

## Descargar el estudio

La versión en PDF de esta página, con las mismas cifras, fechas y límites, está en [Automatización con IA en pymes españolas: qué pasa en producción (PDF)](/estudios/automatizacion-ia-pymes-produccion.pdf). Es una fotografía con fecha de corte de 8 de septiembre de 2026: si una cifra cambia, cambiará primero en la página de su caso y después aquí, con la fecha de actualización.

## Preguntas frecuentes

**¿Cuánto ahorra una pyme con IA, en horas o en euros?**

Con los datos de este estudio, no se puede decir. Ningún proyecto midió el tiempo manual anterior con el mismo criterio que el sistema automático, así que no publicamos horas ni euros ahorrados. Lo que sí está medido es el tiempo por tarea automática (27 s por documento, 29 s por correo comercial) y el volumen procesado. Para publicar un ahorro haría falta la línea base: medir el proceso antes, implantar y volver a medir igual.

**¿La automatización con IA sale rentable en una empresa pequeña?**

Depende del proceso, del volumen y del coste total (implantación, licencias, mantenimiento y horas del equipo), no de la tecnología en abstracto. A nivel de población, el Banco de España encuentra que en 2024 solo el 19,9 % de las empresas españolas usaba IA y la mayoría de forma experimental, y la OCDE encuentra que el beneficio más declarado por las pymes es la mejora del rendimiento de las personas, sin magnitud medida. La respuesta práctica es medir tu propio proceso antes de pedir presupuesto: con la línea base, el cálculo es tuyo.

**¿Qué precisión tiene el OCR de documentos de proveedores?**

Este estudio no publica una precisión por campo. La cifra de Roydisa, 0,04 %, mide fallos técnicos del flujo desde junio de 2026, no aciertos de lectura. Publicar una tasa de acierto por campo exigiría revisar cada campo extraído contra el documento original en una muestra definida; ese trabajo no está hecho y, mientras tanto, no se convierte en cifra de venta.

**¿Cuánto se tarda en poner una automatización con IA en producción?**

Depende del camino: una automatización de un proceso concreto tarda de 2 a 4 semanas hasta el primer flujo en producción, un copiloto sobre la documentación propia de 4 a 6 semanas y una aplicación a medida integrada con el ERP de 6 a 10 semanas. Los dos sistemas de este estudio llegaron a producción tras un piloto acotado: Roydisa empezó con una parte de sus documentos y amplió después. El detalle por camino está en la guía de plazos enlazada arriba.

**¿Estos resultados se pueden extrapolar a mi empresa?**

Solo como orden de magnitud del comportamiento de un flujo, no como promesa. Cada cifra describe un sistema concreto, con su entrada, su salida y su ventana. Antes de extrapolar conviene probar una muestra propia: tus documentos, tu correo, tus excepciones. Por eso el primer paso sensato es una prueba acotada con criterio de éxito escrito, no una compra por analogía con el caso de otro.

**¿Son representativas de las pymes españolas?**

No. Son cinco sistemas que OSIX Tech mantiene en clientes concretos desde 2026, elegidos porque entraron en producción y pudieron medirse, no por muestreo. Describen lo que pasa dentro de un flujo cuando funciona; la foto de conjunto de la adopción española la dan el Banco de España (EBAE), ONTSI y la OCDE, y este estudio la cita sin sustituirla.

## Nuestro límite honesto

Este estudio lo publica OSIX Tech, que diseña, vende y mantiene los sistemas que describe. Esa posición da acceso a los registros de producción, y también un incentivo a publicar lo favorable: por eso cada cifra conserva el límite que su página de caso ya declara (qué no mide, qué ventana cubre, qué falta medir) y por eso no hay ningún ahorro en horas ni en euros en todo el documento. Si un número de aquí se usa para decidir una compra, debe usarse con su definición y su fecha, no como titular suelto.

## Cómo se elaboró este estudio

Las cifras de producción proceden de las páginas de casos de Roydisa, ICIGA, Nessie y Xeración21 de esta misma web, publicadas con fecha de corte de 8 de septiembre de 2026 a partir de agregados de producción, logs y repositorios de cada sistema, revisados en solo lectura y sin datos personales. Los datos públicos se tomaron de las fuentes primarias, leídas el 10 de diciembre de 2026: el artículo del Banco de España basado en la EBAE (Boletín Económico 2025/T2), los Indicadores de uso de inteligencia artificial en España 2025 de ONTSI y el estudio Generative AI and the SME Workforce de la OCDE. No se ha hecho ninguna estimación nueva: donde una fuente no mide la magnitud de un efecto, este estudio lo dice en lugar de calcularla.

## Fuentes

- [Banco de España, "La adopción de la inteligencia artificial en las empresas españolas: un primer análisis basado en la EBAE" (Boletín Económico 2025/T2, artículo 06, 7 de mayo de 2025)](https://www.bde.es/f/webbe/SES/Secciones/Publicaciones/InformesBoletinesRevistas/BoletinEconomico/25/T2/Fich/be2502-art06.pdf). Encuesta EBAE del cuarto trimestre de 2024, unas 6.300 empresas: 19,9 % de uso de IA; 60 % de las usuarias en uso experimental o piloto; principales obstáculos, mano de obra cualificada, coste de implantación y disponibilidad de datos.
- [ONTSI, "Indicadores de uso de inteligencia artificial en España" (edición 2025)](https://www.ontsi.es/es/publicaciones/indicadores-de-uso-de-inteligencia-artificial-en-espana-2025). En 2025, el 20,5 % de las empresas de 10 o más personas empleadas utilizaba tecnologías de IA (57,5 % en las grandes), con uso principal en marketing y ventas y en administración y gestión.
- [OECD, "Generative AI and the SME Workforce" (2025)](https://www.oecd.org/en/publications/generative-ai-and-the-sme-workforce_2d08b99d-en.html). El 65 % de las pymes usuarias declara mejora del rendimiento de las personas empleadas; el estudio no midió la magnitud de la mejora y el 83 % declara ningún efecto sobre la plantilla total.
- [Caso Roydisa: documentos de proveedores a Excel en 27 segundos](/casos/roydisa-ocr-documentos-proveedores/). Ventana del 12 de marzo al 8 de septiembre de 2026.
- [Caso ICIGA: propuesta de respuesta en 29 segundos y CRM automático](/casos/iciga-correo-crm/). En producción desde el 9 de febrero de 2026.
- [Caso Nessie: preguntar a la documentación con fuente](/casos/nessie-documentos/). Piloto B2B desde marzo de 2026.
- [Caso Xeración21: corrección con IA dentro de Moodle](/casos/xeracion21-moodle/). Piloto y QA desde el 23 de junio de 2026.
