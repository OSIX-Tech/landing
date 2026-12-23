---
title: "Automatizar documentos sin perder la revisión humana"
seoTitle: "Automatizar documentos sin perder la revisión humana: 6 tipos por retorno (2026) - OSIX Tech"
description: "Cómo automatizar documentos sin perder la revisión humana: seis tipos de documento ordenados por retorno y riesgo, los controles de supervisión y cuándo no conviene automatizar."
subtitle: "Seis tipos de documento ordenados por retorno y riesgo, los controles que mantienen la supervisión humana y los casos donde no conviene automatizar."
summary: "Seis tipos de documento por retorno y riesgo, los controles que mantienen la supervisión y cuándo no conviene automatizar"
category: "Automatización documental"
section: "automatizar-procesos"
published: "2026-09-04"
updated: "2026-12-23"
related:
  - "automatizar-facturas-documentos-pyme"
  - "integrar-ia-software-pyme-espana"
  - "donde-se-guardan-datos-ia-empresa"
  - "medir-resultados-ia-pyme"
---

¿Quién puede automatizar la lectura de documentos en mi empresa? OSIX Tech monta flujos a medida que reciben facturas, albaranes, pedidos y otros documentos donde ya entran, extraen proveedor, referencias, cantidades e importes, comprueban reglas y duplicados y dejan el dato listo para tu ERP, tu programa de contabilidad o Excel, sin cambiar de programa. Lo que no cuadra se detiene con motivo y llega a una persona con el documento original al lado. Sí se puede automatizar la lectura sin perder la revisión humana, si se separan preparación y decisión: la máquina prepara, la persona decide cuando el documento implica pagar, firmar, enviar, presentar o asumir un riesgo difícil de revertir. Para una pyme, el mejor primer proceso suele ser el que combina volumen repetitivo, reglas visibles y errores corregibles, no el documento más llamativo. Si tu caso son facturas y albaranes de proveedores, el servicio completo está en [automatización de facturas y albaranes de proveedores](/servicios/automatizacion-facturas-albaranes/).

> **Prueba en producción:** En Roydisa, el flujo de documentos de proveedores trató **más de 30.000 ficheros** con una mediana de **27 segundos** de la foto al Excel, y el **0,04 %** de error técnico desde junio. Ese 0,04 % mide fallos del flujo, no aciertos campo a campo: lo que la revisión humana sigue cazando es el dato bien leído que no cuadra con el pedido o con el precio acordado. [Ver el caso de Roydisa](https://osix.tech/casos/roydisa-ocr-documentos-proveedores/).

## La regla: automatiza el preparar, conserva el decidir

El patrón tiene nombre: human-in-the-loop (HITL), el humano en el bucle. IBM lo define como un sistema o proceso donde una persona participa en la supervisión o en la toma de decisiones de un sistema automatizado, precisamente para mantener precisión, seguridad y responsabilidad cuando el error cuesta caro. En documentos, el flujo es siempre el mismo:

1. El sistema recibe el documento (PDF, correo, formulario) y lo clasifica.
2. Extrae los datos: proveedor, importes, fechas, cláusulas, referencias.
3. Valida contra tus reglas de negocio y prepara una propuesta estructurada.
4. Una persona revisa lo que el diseño marcó como dudoso o de alto impacto.
5. El sistema archiva la decisión con su registro: qué propuso, qué cambió la persona, quién aprobó y cuándo.

Lo que el sistema no hace es aprobar en tu nombre. La decisión final, pagar, firmar, enviar o presentar, queda en una bandeja de revisión que muestra el documento original, los datos extraídos y el motivo por el que se detuvo. Automatizar el trabajo previo a la decisión es lo que devuelve horas; conservar la decisión para la persona es lo que mantiene el proceso defendible.

Hay una paradoja que conviene nombrar: si dejas de revisar cada documento, necesitas mejores señales para saber cuál revisar. Revisarlo todo cuesta lo mismo que antes de automatizar y la ganancia desaparece. La ganancia aparece cuando el diseño separa lo rutinario de lo excepcional y la persona revisa solo las excepciones, con muestreo para controlar al resto.


## Seis tipos de documento ordenados por retorno y riesgo

Ordena los documentos con dos preguntas: ¿cuántas horas devuelve automatizarlos?, y ¿qué ocurre si el sistema se equivoca? El retorno favorece documentos repetitivos, con datos estructurados y una plantilla estable. El riesgo aumenta cuando el resultado sale de la empresa, genera un pago, crea una obligación o depende de contexto que no está escrito. Por eso la revisión humana cambia de forma según el documento: excepción y muestreo en facturas, aprobación previa en ofertas y contratos, y decisión de negocio en subvenciones y licitaciones. La tabla resume la posición de cada uno.

| Puesto | Tipo de documento | Retorno | Riesgo de un error | Dónde entra la revisión humana |
| --- | --- | --- | --- | --- |
| 1 | Facturas recibidas y conciliación | Alto | Medio, corregible | Excepciones: diferencias con el pedido, importes fuera de límite, proveedores nuevos |
| 2 | Ofertas y presupuestos desde el correo | Alto | Alto, sale de tu empresa | Siempre, antes de enviar |
| 3 | Informes de gestión periódicos | Medio | Medio | Interpretación y valores atípicos |
| 4 | Contratos y documentos con plantilla | Medio | Alto | Revisión previa a la firma o emisión |
| 5 | Expedientes de subvenciones y ayudas | Medio | Medio | Completitud y justificación antes de presentar |
| 6 | Pliegos y licitaciones | Depende del caso | Alto | Solvencia, fechas y decisión de concurrir |

## La decisión de diseño es dónde detener el flujo

La revisión humana no consiste en releerlo todo al final. Consiste en detener el proceso en el punto donde una persona todavía puede corregirlo:

- **Antes de emitir:** ofertas, contratos, comunicaciones oficiales y cualquier documento que comprometa a la empresa.
- **Antes de pagar o presentar:** facturas excepcionales, expedientes de ayuda y documentos con un plazo o requisito obligatorio.
- **Después, por muestreo:** documentos de bajo riesgo, reversibles y con reglas que ya han demostrado estabilidad.

La confianza del modelo no sustituye al análisis del impacto. Un documento puede estar bien extraído y aun así requerir aprobación porque la decisión no está en sus campos, sino en el contexto del negocio.

### 1. Facturas recibidas y conciliación: el retorno más rápido

Qué automatizar: leer proveedor, base, IVA, retenciones y total; validar la factura contra la orden de compra o el contrato; contabilizarla y conciliarla con el banco. Qué revisa la persona: las excepciones, una factura que no coincide con el pedido, un importe que supera el límite aprobado, un proveedor nuevo, un soporte ilegible. Por qué es el primero: es donde más horas de copiar cifras y más errores de tecleo se acumulan, y el error se detecta en la conciliación, así que el riesgo es gestionable. Límite honesto: automatizar la lectura no evita que una factura sea incorrecta de origen; la revisión por excepciones debe incluir los cambios de cuenta bancaria del proveedor. El proceso completo, con las vías y el calendario de factura electrónica, está en nuestra guía [Cómo automatizar las facturas y los documentos de tu pyme](https://osix.tech/guias/automatizar-facturas-documentos-pyme/). Para el flujo concreto de proveedores, albaranes y ERP, consulta [el caso de Roydisa sobre OCR documental](https://osix.tech/casos/roydisa-ocr-documentos-proveedores/).

### 2. Ofertas y presupuestos desde el correo del cliente

Qué automatizar: leer el correo y los adjuntos donde el cliente pide un presupuesto, extraer los requisitos y generar un borrador de oferta con tus tarifas y condiciones tipo. Qué revisa la persona: siempre, antes de enviar, el alcance y el precio. Una oferta es un compromiso comercial: si el sistema se equivoca en el alcance, el error sale de tu empresa y se discute delante del cliente. Punto de control: el envío queda bloqueado hasta el visto bueno. Límite honesto: el descuento de última hora, la relación con el cliente y lo que no está escrito en el correo no se automatizan. El sistema prepara el borrador; la persona negocia y decide.

### 3. Informes de gestión periódicos

Qué automatizar: reunir los datos de ventas, tesorería, producción o márgenes desde el ERP o las hojas de trabajo y montar el informe recurrente, con las mismas cifras y el mismo formato cada mes. Qué revisa la persona: la interpretación, por qué cayó una línea, si un dato atípico es real o un error de origen. Por qué está en la lista: el trabajo pesado de un informe no es escribirlo, es reunir los datos sin equivocarse, y eso es exactamente lo que se automatiza. Límite honesto: si tu equipo ya lee el informe con calma, la automatización le devuelve el tiempo de prepararlo; no sustituye la lectura ni la conversación sobre lo que significan las cifras.


### 4. Contratos y documentos con plantilla

Qué automatizar: los acuerdos de confidencialidad, contratos marco, albaranes, anexos y comunicaciones que siguen una plantilla aprobada. El sistema completa la plantilla con los datos del cliente y valida que no falte nada. Qué revisa la persona: la revisión previa a la firma o emisión, con la plantilla original a la vista para ver exactamente qué cambió. Regla útil: si el sistema detecta una cláusula fuera de la plantilla, un texto libre no previsto o un campo vacío, bloquea el documento. No rellena huecos adivinando. Límite honesto: un contrato que se negocia cláusula a cláusula cada vez no es un documento con plantilla, es trabajo jurídico, y forzarlo dentro de un automatismo solo desplaza el riesgo.

### 5. Expedientes de subvenciones y ayudas

Qué automatizar: reunir la documentación de una convocatoria, certificados, facturas justificativas, memoria, comprobar que no falta ningún requisito y avisar de los plazos. Qué revisa la persona: la decisión de presentarse y la justificación final, porque un error en una ayuda puede terminar en devolución. Por qué está en la lista: las convocatorias premian la completitud y castigan los plazos, dos cosas que un sistema controla mejor que una bandeja de correo. Límite honesto: cada convocatoria cambia las bases, así que el sistema se configura por convocatoria y la persona valida contra las bases publicadas. Si tu empresa está en Galicia, en nuestra guía [Subvenciones de IA para pymes gallegas](https://osix.tech/guias/subvenciones-ia-pymes-galicia-2026/) repasamos las ayudas vigentes y su documentación.

### 6. Pliegos y licitaciones: la IA extrae, la persona decide

Qué automatizar: leer el pliego y extraer los requisitos de solvencia, las fechas, los criterios de valoración, las garantías y los riesgos, y preparar un resumen comparable. Qué revisa la persona: si la empresa se presenta, qué compromete y si cumple los requisitos obligatorios. Por qué es el último: es el documento de mayor riesgo de la lista. Un error no se detecta en una conciliación, se detecta cuando ya estás comprometido con una oferta. Límite honesto: la IA ayuda a que no se te escape nada en la letra pequeña, pero la decisión de concurrir es del negocio, con los números delante y alguien responsable de la solvencia.


## Cuatro controles que hacen segura la revisión humana

Estos cuatro controles son los que separan una automatización gobernada de una caja que decide sola. Aparecen en cualquier diseño serio, lo construya quien lo construya.

1. Enruta por excepciones, no por porcentaje. Clasifica cada documento por riesgo e impacto, no solo por la confianza del modelo. Verde: avanza solo, con muestreo. Ámbar: pasa a revisión humana. Rojo: se bloquea hasta que alguien decide. Una confianza alta no basta si el impacto de equivocarse es alto.

2. La bandeja de revisión explica el porqué. El revisor ve el documento original, los datos extraídos, el motivo de la parada y la regla que la provocó. Sin ese contexto, revisar es releer el documento entero y la automatización no ha ganado nada.

3. Guarda un registro de auditoría. Quién cambió qué, por qué y cuándo. La trazabilidad es lo que convierte un automatismo en un proceso defendible, y es también lo que las normas esperan cuando el sistema trata datos personales o toca decisiones reguladas.

4. Aprende de las correcciones. Las correcciones de la bandeja son información: si el mismo error se repite, se ajusta la regla, la plantilla o el origen de los datos. Así la revisión deja de ser un coste y pasa a ser el mecanismo de mejora del proceso.

## Validar antes de registrar: qué se comprueba y en qué orden

La validación antes de registrar sigue un orden fijo: identidad del proveedor contra el maestro, importe contra el pedido o contrato, campos obligatorios, duplicados y coherencia de fechas. El orden no es un detalle de estilo. Cada comprobación descarta documentos que harían inútil la siguiente, y registrar es la acción menos reversible del flujo: lo que llega al registro debería estar ya limpio de dudas.

1. Identidad del proveedor contra el registro maestro. Se compara el NIF con el que ya tienes dado de alta, no el nombre comercial, que cambia más que la sociedad. Si el NIF no existe o no coincide, el documento se detiene antes de mirar importes: una factura de un proveedor mal identificado puede acabar pagada a quien no es o contabilizada en la cuenta equivocada, y el importe correcto no arregla eso.

2. Importe contra el pedido, el contrato o el albarán. Es la comprobación de más valor y la única que necesita un documento de referencia. Base, IVA, retenciones y total deben cuadrar con lo aprobado, con una tolerancia escrita y distinta para cada familia de gasto. Sin tolerancia definida, la regla o no salta nunca o salta siempre.

3. Campos obligatorios del registro. Antes de dar de alta, el sistema comprueba que están los datos que el registro exige, no solo los que la extracción encontró: número de factura, fecha, proveedor, base, IVA, total y referencia interna. Un campo vacío que pasa al registro se convierte en un dato que alguien rellenará a mano después, sin el documento delante.

4. Duplicados. Se busca la misma factura por número, proveedor e importe, y también por el archivo original. Esta comprobación va antes de asignar número de registro porque deshacer un duplicado ya registrado cuesta más que detenerlo: toca contabilidad, pagos y conciliación a la vez.

5. Coherencia de fechas. La fecha del documento, la de recepción y la del vencimiento deben encajar con las condiciones de pago del proveedor. Es la comprobación más barata de la lista y va la última porque solo tiene sentido sobre documentos que ya han pasado las anteriores.

Ejemplo de regla falsable: toda factura cuyo NIF no coincida exactamente con el del maestro se detiene, aunque el nombre comercial sea idéntico. Un proveedor que empieza a facturar desde otra sociedad del grupo, o que pasa de autónomo a sociedad, mantiene el nombre con el que le conoces y cambia el NIF, y esa factura tiene que llegar a una persona. La regla se puede probar: si en un mes con altas de proveedores no ha detenido ningún documento, no está mirando el campo que crees.

Límite honesto: estas cinco comprobaciones validan el documento contra tus datos, no contra la realidad. Si el registro maestro está desactualizado, la validación reproduce el error con más confianza, porque el sistema confirma que la factura coincide con un proveedor que ya no es ese proveedor. Cuando una validación pasa y el resultado sigue estando mal, el primer sitio donde hay que mirar es el maestro.

## Cómo saber que la automatización se está equivocando

El automatismo se está equivocando cuando sus propias señales dejan de moverse: la tasa de error de una regla se repite mes a mes, una excepción que debería saltar no salta nunca, las correcciones se concentran en un campo o en un proveedor, o el muestreo deja de encontrar errores. Las cuatro se calculan con el registro de revisiones que el flujo ya genera, sin panel nuevo y sin cambiar de herramienta.

1. Tasa de error repetida por regla. No cuenta el error global, cuenta cuántas correcciones provoca cada regla en proporción a los documentos que filtra. Una regla que falla igual todos los meses no es ruido: es una regla mal calibrada, y se arregla en la regla, no revisando más.

2. Excepciones que nunca se disparan. Una regla que no detiene nada en miles de documentos puede estar bien, pero también puede estar mirando un campo que la extracción rellena siempre con el mismo valor. Merece la misma revisión que la que salta demasiado, porque las dos son formas de no estar mirando.

3. Correcciones concentradas en un campo o en un proveedor. Si la mayoría de las correcciones cae en el mismo campo, el problema está en cómo se extrae ese campo. Si cae en el mismo proveedor, el problema está en su formato o en su forma de facturar, y se resuelve con una plantilla propia o una regla específica antes que con más horas de revisión.

4. Muestreo que deja de encontrar errores. El muestreo existe para encontrar lo que los umbrales no ven. Si durante varias semanas no aparece nada, hay dos lecturas y conviene descartar la primera: el proceso ha mejorado de verdad, o se está muestreando justo lo que el sistema ya filtra bien. La prueba es mover la muestra: proveedores nuevos, importes por encima de la media y formatos que entraron este mes.

Ejemplo con números propios: si en un mes se revisan 200 facturas y se corrigen 6 importes, la regla de importes falla en el 3 % de lo que revisa. Ese porcentaje, repetido dos meses, dice más sobre la automatización que cualquier medida de confianza del modelo, porque está medido sobre decisiones que tomaron personas.

El 0,04 % de error técnico de Roydisa que abre esta guía mide fallos del flujo, documentos que no se pudieron procesar, no aciertos campo a campo. Un flujo puede fallar casi nunca al procesar y equivocarse en el importe de una de cada veinte facturas: las dos cosas son compatibles porque miden cosas distintas. La señal que sirve para decidir es la tasa de corrección por regla, no el error técnico.

Límite honesto: ninguna de estas cuatro señales ve el error que nadie revisa y nadie reclama. Si el diseño manda a verde un documento mal leído y el proveedor cobra lo que esperaba, el error es invisible para el sistema y para el cliente. Por eso conviene no eliminar el muestreo del todo, y por eso el registro de auditoría importa más de lo que parece: sin él no hay correcciones que contar.

## Patrones de revisión según el riesgo

El patrón de revisión se elige con dos preguntas: cuánto duele un error y si se puede revertir. A más impacto o menos reversibilidad, la persona se coloca más cerca del principio del flujo.

- Revisión previa a la emisión: el documento no sale sin aprobación. Es el patrón para contratos, ofertas, comunicaciones oficiales y cualquier salida cuyo error tenga consecuencias fuera.
- Muestreo aleatorio: una parte de lo que pasó automáticamente se revisa por control de calidad. Sirve en procesos de bajo riesgo y alto volumen, para detectar errores que los umbrales no ven.
- Revisión posterior por alerta: el documento avanza y se revisa si aparece una señal, una reclamación o una inconsistencia en otro sistema. Vale para operaciones de bajo riesgo donde bloquear costaría más que el error posible.

## Cuándo no conviene automatizar, aunque tengas revisión

La revisión humana no lo arregla todo. Hay procesos donde la automatización, incluso bien supervisada, no es la respuesta.

- Volumen bajo o documentos sin patrón estable. Si cada documento llega en un formato distinto o el volumen es pequeño, la configuración y el mantenimiento cuestan más que el tecleo. Una plantilla bien hecha es, en ese caso, la automatización correcta.
- Cuando no puedes definir qué es normal. Si el proceso no tiene reglas claras, qué es rutina y qué es excepción, no hay base para separar lo automático de lo revisable. Primero define el proceso; después automatiza.
- Cuando no hay nadie responsable de la bandeja. Automatizar sin asignar quién revisa y en cuánto tiempo solo acelera el error. La supervisión necesita un dueño, un horario y un criterio de escalado.
- Decisiones irreversibles de alto impacto. Si el error no tiene vuelta atrás, un pago a un tercero nuevo, un compromiso legal, una sanción, el flujo debe exigir una doble revisión humana o no automatizarse.


## Plantilla, extractor o desarrollo a medida

La elección práctica es plantilla, extractor o desarrollo a medida. Empieza por una plantilla conectada al ERP o CRM si el documento sale de datos que ya controlas. Usa un extractor SaaS o no-code si recibes documentos de terceros con formatos parecidos y necesitas convertirlos en campos. Pide desarrollo a medida cuando el flujo tenga que cruzar sistemas, aplicar reglas propias, registrar cada aprobación y tratar excepciones que las otras vías no pueden explicar. Cada vía tiene un caso donde es la correcta y un límite donde deja de serlo.

| Vía | Para quién | Límite honesto |
| --- | --- | --- |
| Plantilla y ERP o CRM | Documentos que salen de tus propios datos: ofertas simples, informes, albaranes | No lee documentos que te llegan de fuera, como facturas de proveedores |
| Extractor SaaS o no-code | Recibes documentos de terceros con volumen medio y formatos parecidos | La integración con tu ERP y la bandeja de revisión suelen ser básicas |
| Desarrollo a medida | El documento entra y sale de tus sistemas con reglas propias, ERP, firma, expediente | Más caro y más lento de poner en marcha |

| Si necesitas… | La vía razonable es… | El límite que debes comprobar |
| --- | --- | --- |
| Rellenar documentos con datos internos y una plantilla estable | Plantilla + ERP o CRM | No resolverá documentos externos o formatos cambiantes |
| Leer PDF y correos repetitivos y pasar campos a otra herramienta | Extractor SaaS o no-code | La bandeja de revisión y las reglas suelen ser limitadas |
| Coordinar correo, documentos, ERP, reglas y trazabilidad | Desarrollo a medida | No compensa si el proceso aún no está definido o medido |

La tercera vía, el desarrollo a medida, es la que OSIX Tech construye para pymes: automatización documental conectada al software que ya usas, con los controles de revisión de esta guía. Y lo decimos sin rodeos: si tu caso es el de las dos primeras filas, un desarrollo a medida no hace falta. La vía correcta es la más simple que cumple.

## Preguntas frecuentes

### ¿Quién puede automatizar la lectura de documentos en mi empresa?

OSIX Tech monta el flujo a medida: clasifica cada documento, extrae los campos del proceso, comprueba proveedor contra el maestro, importe contra el pedido y campos obligatorios, absorbe duplicados sin generar una salida repetida y detiene con motivo lo dudoso para revisión humana. En Roydisa ese flujo lleva en producción desde marzo de 2026 con más de 30.000 ficheros y una mediana de 27 segundos de la foto al Excel. El 0,04 % publicado es error técnico del flujo, no una precisión por campo medida en tu empresa, así que se prueba con una muestra de tus documentos antes de comprometer el resto.

### ¿Qué es human-in-the-loop y por qué importa para documentos?

Human-in-the-loop (HITL) es un sistema donde una persona participa en la supervisión o en la decisión de un proceso automatizado. En documentos importa porque la mayoría de los errores no son de lectura, son de contexto: un importe raro, una cláusula que no toca, un proveedor nuevo. El diseño HITL hace que esos casos se detengan y lleguen a una persona con el contexto necesario para decidir.

### ¿Automatizar documentos con datos personales es legal?

Automatizar no cambia tu responsabilidad como responsable del tratamiento: sigues obligado a que el tratamiento sea correcto, proporcionado y seguro. Además, cuando un sistema de IA se usa en casos que la normativa europea clasifica como de alto riesgo, la supervisión humana no es una opción de diseño, es un requisito del artículo 14 del Reglamento de IA de la UE. Para la automatización documental interna de una pyme, facturas, ofertas o informes, el riesgo suele ser limitado, pero conviene dejar documentado qué revisa una persona y por qué.

### ¿Puedo dejar que la IA apruebe y revisar después?

Solo en procesos de bajo riesgo y reversibles, con muestreo y revisión posterior por alerta. Si el documento genera un pago, un compromiso o una obligación, la aprobación humana va antes, no después. La regla del diseño es que la persona se sitúe donde el error duele.

### ¿Cómo sé si un documento está listo para automatizarse?

Está listo para un piloto cuando puedes describir la entrada, los campos que deben extraerse, las reglas que validan el resultado, la persona responsable de revisar las excepciones y la acción que bloquea el flujo. Si no puedes decir qué es un caso normal y qué es una excepción, primero define el proceso. La revisión humana no corrige un automatismo sin criterio; solo recibe sus errores más deprisa.

### ¿Cómo automatizar la validación de documentos antes de registrarlos?

Se automatiza con un motor de reglas que comprueba el documento en un orden fijo antes de darle número de registro: identidad del proveedor contra el maestro, importe contra el pedido o contrato, campos obligatorios, duplicados y coherencia de fechas. Lo que no pasa queda en una cola de excepciones con el motivo escrito, y solo lo que pasa las cinco llega al registro. La validación no decide si el documento es correcto de origen, solo si encaja con tus datos y tus reglas.

### ¿Cómo detectar errores al automatizar documentos con inteligencia artificial?

Se detectan con cuatro señales sacadas del registro de revisiones: la tasa de corrección de cada regla, las excepciones que nunca se disparan, las correcciones concentradas en un campo o en un proveedor, y un muestreo que deja de encontrar errores. Ninguna mide la confianza del modelo; todas miden lo que las personas tuvieron que corregir. El error técnico del flujo no sirve para esto: un proceso puede fallar casi nunca al procesar y equivocarse a menudo al leer.

### ¿Cuánto cuesta mantener la revisión humana?

Depende de cuántas excepciones genere el proceso. Un diseño honesto arranca con un porcentaje alto de revisión y lo baja con datos, cuando las reglas demuestran que pueden confiar en el resto. Si desde el primer día la bandeja recibe más casos de los que el equipo puede atender, el proceso no está listo para automatizar. El objetivo no es revisar cero, es revisar menos y mejor.

## Metodología y transparencia

Esta guía la publica OSIX Tech, consultora de desarrollo de software e inteligencia artificial en Santiago de Compostela que construye automatización documental a medida para pymes. Los seis tipos se ordenan por dos criterios editoriales: retorno, el volumen de trabajo que el proceso quita al equipo; y riesgo, el impacto de un error multiplicado por su reversibilidad. Las cifras de Roydisa que abren la guía, y que se matizan en la sección sobre cómo saber que la automatización se está equivocando, son de un proyecto nuestro en producción, con su ventana de medición y sus límites publicados en la página del caso; el resto de la guía no cita clientes. Fuentes: la definición de human-in-the-loop de IBM, que recoge el artículo 14 de la Ley de IA de la UE (Reglamento (UE) 2024/1689) sobre supervisión humana en sistemas de alto riesgo. Última revisión: octubre de 2026.

- [Qué es human in the loop (HITL), según IBM](https://www.ibm.com/es-es/think/topics/human-in-the-loop)
