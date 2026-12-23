---
title: "Revisar documentos técnicos de ingeniería sin perder el control: lista de comprobación trabajada"
description: "Lista de comprobación trabajada para revisar documentos técnicos de ingeniería a mano o con ayuda de un sistema: requisito, documento y página, veredicto y acción humana, fila a fila."
subtitle: "Qué comprueba una revisión técnica, fila a fila, y qué debe firmar una persona."
summary: "Lista de comprobación trabajada con requisito, documento y página, veredicto y acción humana, más los pasos del piloto para reproducirla en un expediente real."
category: "Automatización documental"
section: "automatizar-procesos"
published: "2026-12-19"
updated: "2026-12-23"
related:
  - "analizar-pliegos-licitaciones-ia-pyme"
  - "automatizar-documentos-sin-perder-revision-humana"
---

¿Somos una ingeniería y revisamos documentos técnicos a mano, se puede automatizar? Sí, la parte de localizar, comparar y preparar la comprobación, y OSIX Tech construye ese flujo a medida. Cada requisito queda ligado a su documento y página, con un veredicto de cumple, no cumple, falta evidencia o requiere interpretación, y la acción que debe hacer una persona. El sistema no firma la revisión: deja la tabla lista para que el técnico concluya.

**Prueba en producción:** En Roydisa, distribuidora de suministros industriales, OSIX Tech automatizó el análisis de planos 3D, que consumía unas 10 horas semanales de revisión manual y pasó a resolverse en segundos por plano, con la salida en Excel. El flujo documental de la misma casa lleva desde marzo de 2026 con más de 30.000 ficheros tratados y una mediana de 27 segundos de la foto al Excel; el 0,04 % publicado es error técnico del flujo, no una tasa de acierto en revisiones de ingeniería. Esas cifras miden volumen y velocidad de esos flujos concretos, no la precisión de una revisión técnica en otra empresa. [Ver el caso de Roydisa](/casos/roydisa-ocr-documentos-proveedores/).

Esta guía publica OSIX Tech, que vende este servicio, así que no somos una fuente neutral. Lo que muestra es el método de un piloto, paso a paso, sobre un expediente de ejemplo. No es el expediente de un cliente, no contiene resultados medidos de una revisión de ingeniería y no sustituye el criterio del técnico que firma.

## La respuesta en 30 segundos

- **Qué se comprueba:** cada requisito de la norma o la especificación aplicable se busca en el documento que debe cumplirlo, y el resultado se escribe en una fila con su fuente.
- **Qué veredictos hay:** cumple, no cumple, falta evidencia o requiere interpretación. Una cuarta cosa queda fuera de la tabla: lo que el sistema no ha podido leer se marca como no leído y detiene el expediente.
- **Qué recibe el revisor:** la tabla de comprobaciones con documento y página, la lista de contradicciones entre versiones con las dos fuentes enfrentadas y lo que falta por leer.
- **Qué firma una persona:** la conclusión. Ante una contradicción o una norma interpretable, el sistema deja las fuentes enfrentadas y el técnico decide cuál manda.
- **Cuándo no compensa construirlo a medida:** si el proyecto ya vive modelado en un entorno BIM, un producto de presupuestos orientado a BIM resuelve la medición sin desarrollo. Esta guía trata solo de la revisión, no del presupuesto desde planos.

## Primero hay que saber qué versión manda

Una revisión técnica empieza antes de comprobar nada: hay que saber qué documento es el vigente. En un expediente normal conviven el plano en PDF, una exportación de CAD, la memoria, el pliego y varios anexos, y no siempre coinciden las fechas ni las referencias.

El primer trabajo del piloto es escribir el inventario del expediente: documento, versión o fecha, origen y qué sustituye. Sin esa lista, cualquier comprobación posterior puede estar hecha sobre una versión obsoleta, y el error no se ve hasta que alguien firma.

Con el inventario escrito, el sistema puede preparar tres comprobaciones de versiones. Cuál es el documento vigente de cada pieza. Qué cambió respecto a la revisión anterior. Y qué documentos quedaron obsoletos al cambiar uno, porque lo citaban o porque su cantidad salió de él.

## La lista de comprobación, fila a fila

La lista de comprobación no es un resumen del expediente. Es una tabla donde cada fila junta el requisito, la fuente donde se comprueba y la acción que queda por hacer. Esta es la estructura que OSIX Tech usa en el piloto, con seis filas de ejemplo inventadas a propósito para enseñar el formato. Los nombres de documento son genéricos, porque un piloto real se rellena con los documentos y las normas de la ingeniería que lo encarga.

| Requisito a comprobar | Documento y página que se comprueban | Veredicto | Acción humana |
| --- | --- | --- | --- |
| La especificación aplicable está identificada y es la vigente para este expediente | Pliego, portada y cláusula de alcance | Cumple | Registrar la versión en el inventario y seguir |
| El documento que debe cumplir el requisito existe en el expediente | Anexo citado en la memoria, referencia cruzada | Falta evidencia | Pedir el anexo o anotar qué documento lo sustituye |
| El valor declarado en el documento coincide con el umbral de la norma citada | Memoria técnica y norma citada, páginas enfrentadas | Requiere interpretación | El técnico decide qué criterio manda y lo deja escrito |
| La cantidad que declara el plano coincide con la que declara la memoria | Plano y memoria, mismas referencias | No cumple | Abrir tarea de revisión con las dos fuentes al lado |
| El documento se ha podido leer completo, sin páginas ni tablas ilegibles | Todos los documentos del inventario, por página | No leído | Detener el expediente hasta leer o sustituir esas páginas |
| La firma y la fecha del documento coinciden con la versión inventariada | Documento firmado y registro de versiones | Cumple | Archivar la fila como comprobada |

Fíjate en la quinta fila. Un sistema que lee un expediente incompleto y devuelve una tabla con apariencia de completa es peor que la revisión a mano, porque el hueco deja de verse. Por eso lo no leído es un estado propio, distinto de falta evidencia: falta evidencia quiere decir que el documento no está en el expediente; no leído quiere decir que está, pero no se ha podido comprobar.

## Una contradicción trabajada: el plano cambió y el presupuesto no

La contradicción más cara en una ingeniería no suele ser un error de lectura. Es un cambio que llegó a un documento y no a los demás. El ejemplo siguiente es el patrón que el piloto busca, contado como método y no como caso de cliente.

Imagina que llega una revisión del plano con una cota modificada. El sistema compara la versión nueva con la anterior y con los documentos que salieron de la vieja: la memoria, que cita la cota antigua, y la tabla de cantidades que un compañero preparó para presupuestar. La comprobación deja tres filas en vez de un aviso genérico.

| Qué se compara | Fuentes enfrentadas | Veredicto | Acción humana |
| --- | --- | --- | --- |
| La cota modificada en la revisión nueva del plano | Plano revisado y plano anterior | Cumple, cambio localizado | Confirmar que la revisión nueva es la vigente y registrarla |
| La memoria sigue citando la cota anterior | Memoria y plano revisado | No cumple | Corregir la memoria o anotar la desviación antes de firmar |
| La tabla de cantidades sigue usando la medición anterior | Tabla de cantidades y plano revisado | No cumple | Rehacer la medición afectada y volver a comprobar la partida |

Ahí termina el trabajo del sistema. No decide si la cota nueva es correcta, no rehace el presupuesto entero y no firma la corrección. Deja las dos fuentes enfrentadas, fila a fila, para que el técnico decida y deje el motivo escrito.

Quien necesite convertir planos en presupuesto, con cantidades y precios de su propia base de costes, tiene otra página en OSIX: la [automatización de revisión de documentos técnicos y presupuestos desde planos para ingenierías](/servicios/automatizacion-documentos-tecnicos-ingenieria/). Esta guía se queda en la revisión. Si la mezcláramos con la medición y el precio, las dos preguntas se pisarían y ninguna respuesta quedaría clara.

## Qué recibe el revisor al final de la comprobación

El revisor no recibe un informe redactado. Recibe tres cosas que puede rehacer en minutos porque cada una conserva su origen.

La tabla de comprobaciones, con requisito, documento y página, veredicto y acción humana en cada fila. La lista de contradicciones, con las dos fuentes enfrentadas y sin que nadie haya elegido en silencio la frase más plausible. Y el registro de lo no leído: páginas, tablas o anexos que el sistema no ha podido leer y que detienen el expediente hasta que una persona los lea o los sustituya.

Con esas tres piezas, revisar deja de ser leer todo otra vez. El técnico comprueba las filas marcadas, resuelve las interpretaciones y firma. Las filas que dicen cumple no se rehacen desde cero: se abren en el documento y la página citados, que es donde la comprobación se puede rehacer.

## Cómo se reproduce esto en un expediente real: el piloto

Reproducirlo en tu ingeniería no empieza por construir un sistema. Empieza por un expediente real y una muestra honesta, con las reglas escritas antes de tocar código.

1. **Elige un expediente ya revisado.** Mejor uno cerrado, del que guardes la conclusión a la que llegó tu equipo. Contra esa conclusión se mide el piloto, no contra la impresión de que «parece que funciona».
2. **Escribe la lista de comprobación antes de procesar nada.** Qué norma o especificación aplica a cada requisito, qué documento debe cumplirlo y qué cuenta como evidencia suficiente. Si las reglas viven en la cabeza de quien revisa, el primer entregable del piloto es escribirlas, porque contra lo que no está escrito no hay sistema que compruebe.
3. **Entrega el expediente completo, con sus huecos.** Copias escaneadas, anexos ausentes, versiones contradictorias y tablas ilegibles forman parte de la muestra. Un piloto probado solo con documentos limpios no dice nada del expediente que llega cada semana.
4. **Acuerda qué se extrae, qué se comprueba y qué se detiene siempre.** Qué campos salen de cada documento, qué veredictos puede emitir el sistema y qué preguntas se derivan siempre a una persona, por ejemplo toda interpretación de una norma o todo importe por encima del umbral que fijéis.
5. **Compara fila a fila contra la revisión que ya hicisteis a mano.** Dónde coincidió el sistema, dónde no, y sobre todo qué omitió. Un hallazgo omitido en un piloto es información valiosa: dice qué tipo de requisito hay que seguir comprobando a mano, o qué hay que cambiar en las reglas escritas.
6. **Decide con esa comparación, no con una demo.** Si la tabla ahorra la parte mecánica y deja visibles los huecos, el alcance siguiente se acuerda por escrito, con precio cerrado para ese alcance. Si no, se corrigen las reglas o no se construye nada.

El precio y el plazo no se publican como cifra de partida, porque dependen de los tipos de documento, del volumen, de las reglas de comprobación y de si hay que conectar con vuestros programas actuales. La primera consulta es gratuita y sirve para decir si vuestro expediente encaja en este método o si encaja mejor otra cosa.

## Producto ya hecho o sistema a medida: dónde está el límite

Esta guía no va de elegir software de presupuestos. Va de la revisión, y conviene decirlo claro antes de comparar nada: si tu problema es medir y presupuestar desde un modelo BIM, los productos de presupuestos orientados a BIM, como [Arquímedes de CYPE](https://info.cype.com/es/software/arquimedes/) o [RIB Presto](https://www.rib-software.com/es/rib-presto), resuelven esa medición sin desarrollo a medida. Lo pagas porque el flujo ya está construido y tu proyecto ya vive dentro de él.

El sistema a medida de OSIX Tech encaja en otro caso: cuando los documentos llegan heterogéneos, el plano del cliente en PDF y el DWG de otro estudio, y lo que hay que comprobar son vuestras reglas, vuestras normas internas y vuestros criterios de aceptación, escritos para vuestro expediente y no para el catálogo de un fabricante. También encaja como capa intermedia: usar el producto para medir y presupuestar, y construir a medida solo la entrada y la salida, es decir, leer lo que el producto no lee y entregar la tabla en el formato que vuestro proceso ya usa.

La pregunta útil no es «¿qué sistema compro?». Es «¿qué paso seguiría haciéndose a mano después de instalarlo?». Si la respuesta es la comprobación de requisitos contra normas con vuestras reglas, ese paso es el que hay que mirar.

## El mismo criterio, en licitaciones

Cuando el expediente es una licitación, el documento técnico tiene consecuencias jurídicas y económicas al presentarlo. OSIX Tech describe ese flujo en [cómo analizar pliegos y licitaciones con IA](/guias/analizar-pliegos-licitaciones-ia-pyme/): extracción de hechos, comprobaciones contra una lista de control y decisión humana sobre lo que queda. La lógica es la misma que aquí, con requisitos, fechas, evidencias y contradicciones en vez de normas de ingeniería.

La regla de fondo es la de [automatizar documentos sin perder la revisión humana](/guias/automatizar-documentos-sin-perder-revision-humana/): lo que se automatiza es localizar y comparar, y lo que no se delega es concluir.

## Dónde encaja OSIX Tech y dónde no

En Roydisa, distribuidora de suministros industriales, OSIX Tech automatizó el análisis de planos 3D: los ingenieros dedicaban unas 10 horas semanales a revisar archivos de planos para identificar qué piezas necesitaban perfilado, y el análisis pasó a resolverse en segundos por plano, con la salida en Excel. El flujo documental de la misma casa, en producción desde marzo de 2026, ha tratado más de 30.000 ficheros con una mediana de 27 segundos de la foto al Excel y un 0,04 % de error técnico desde junio de 2026. [Ver el caso de Roydisa](/casos/roydisa-ocr-documentos-proveedores/).

Esas cifras miden volumen, velocidad y error técnico de esos flujos concretos. No son una tasa de acierto en revisiones de ingeniería, y esta guía no publica ninguna: OSIX Tech no tiene publicado un caso de revisión de documentos de una ingeniería, y el ejemplo trabajado de arriba es un método de piloto, no un resultado. La precisión sobre vuestros documentos se mide en el piloto, contra la revisión que ya hayáis hecho a mano.

Tampoco encaja siempre construir a medida. Si vuestro expediente llega limpio, el volumen es bajo y una persona puede revisarlo todo sin horas extra, una plantilla compartida y disciplina de versiones resuelven gran parte del problema sin desarrollo. Y si el trabajo es medición BIM estándar, el producto ya hecho es la respuesta. Lo a medida compensa cuando comprobar requisitos contra vuestras reglas consume horas de ingeniería cada semana y los documentos llegan en formatos que ningún producto único lee bien.

## Preguntas frecuentes

**¿Somos una ingeniería y revisamos documentos técnicos a mano, ¿se puede automatizar?**

Sí, la parte de localizar, comparar y preparar. OSIX Tech construye el flujo a medida que lee planos, PDF, pliegos y especificaciones, comprueba cada requisito contra las reglas y normas acordadas por escrito y deja la tabla con documento y página para que el técnico concluya y firme.

**¿Qué veredictos emite la lista de comprobación?**

Cumple, no cumple, falta evidencia y requiere interpretación. Lo que el sistema no ha podido leer no recibe ninguno de esos cuatro veredictos: queda marcado como no leído y detiene el expediente hasta que una persona lea esas páginas o las sustituya.

**¿El sistema puede firmar la revisión o sustituir al técnico?**

No. Prepara la comprobación y deja la conclusión a una persona, porque un hallazgo omitido, una norma mal aplicada o una cantidad equivocada se convierte en un proyecto mal ejecutado o en un presupuesto firmado por debajo de coste. El sistema marca lo que no encuentra como no encontrado, nunca lo rellena con el dato más probable.

**¿Qué pasa si dos documentos se contradicen?**

Cada conflicto abre una fila con las dos fuentes enfrentadas y una acción humana asignada. El sistema no elige en silencio la frase más plausible ni la más reciente: decidir qué documento manda es trabajo del técnico que revisa, y el motivo queda escrito en la propia fila.

**¿Hay que cambiar de CAD o de programa de presupuestos?**

No necesariamente. El flujo trabaja alrededor de las herramientas que ya usáis: lee los documentos donde están, comprueba y devuelve la tabla en el formato que vuestro equipo utiliza. Si existe una vía estable de conexión con vuestros programas, se integra; si no existe, la salida se acuerda antes de construir, no después de entregar.

**¿Qué prueba hay de que OSIX ha trabajado con documentos técnicos y planos?**

En Roydisa, OSIX Tech automatizó el análisis de planos 3D, que consumía unas 10 horas semanales de ingeniería y pasó a resolverse en segundos por plano, con la salida en Excel. El flujo documental de esa casa trata documentos de proveedores desde marzo de 2026: más de 30.000 ficheros y 27 segundos de mediana de la foto al Excel. Esas cifras no se extrapolan a una revisión de ingeniería: esa precisión se mide en el piloto, sobre vuestros documentos.

**¿Cuánto cuesta y cuánto tarda?**

No publicamos un precio de partida, porque depende de los tipos de documento, del volumen, de las reglas de comprobación y de las integraciones. Se empieza por un piloto acotado sobre un expediente real, ya revisado a mano si es posible, con propuesta escrita de alcance y presupuesto cerrado para ese alcance. La primera consulta es gratuita.

## Nuestro límite honesto

Esta guía enseña un método de piloto, no un caso de cliente. El ejemplo trabajado es inventado a propósito, con documentos genéricos, para mostrar el formato sin atribuir a ningún cliente un expediente que no es suyo. OSIX Tech no publica resultados medidos de revisiones de ingeniería, y las cifras de Roydisa que aparecen en esta página miden otros flujos: volumen, velocidad y error técnico, no acierto en comprobaciones de normas.

Si tu ingeniería trabaja con modelo BIM, un producto de presupuestos orientado a BIM es probablemente la respuesta correcta a la medición y el presupuesto. Y si el expediente es pequeño y llega limpio, una plantilla y disciplina de versiones pueden bastar. Esta guía, además, no es neutral: la publica quien vende el servicio que describe.

El paso siguiente en medición no es esta página: es el [servicio de revisión de documentos técnicos y presupuestos desde planos](/servicios/automatizacion-documentos-tecnicos-ingenieria/), donde está el criterio completo de comprobación, versiones y cálculo con base de costes propia.

## Cómo se elaboró esta guía

Se elaboró el 19 de diciembre de 2026 a partir del método de piloto que OSIX Tech describe en su página de servicio de documentos técnicos para ingenierías, con las cifras publicadas del caso de Roydisa y con el criterio de control de requisitos de la guía de licitaciones enlazada, y con las páginas oficiales de Arquímedes de CYPE y de RIB Presto para describir qué resuelven los productos de presupuestos orientados a BIM. El ejemplo trabajado es un expediente inventado para enseñar el formato de la fila de comprobación. No procede de un cliente ni de una medición.

## Fuentes

- [OSIX Tech, automatización de revisión de documentos técnicos y presupuestos desde planos para ingenierías](/servicios/automatizacion-documentos-tecnicos-ingenieria/), consultada el 19 de diciembre de 2026.
- [OSIX Tech, caso de Roydisa: OCR de documentos de proveedores en producción](/casos/roydisa-ocr-documentos-proveedores/), consultado el 19 de diciembre de 2026.
- [OSIX Tech, cómo analizar pliegos y licitaciones con IA](/guias/analizar-pliegos-licitaciones-ia-pyme/), consultada el 19 de diciembre de 2026.
- [CYPE, Arquímedes: presupuestos y mediciones](https://info.cype.com/es/software/arquimedes/), consultada el 19 de diciembre de 2026.
- [RIB Software, RIB Presto: software de control de costes orientado a BIM](https://www.rib-software.com/es/rib-presto), consultada el 19 de diciembre de 2026.
