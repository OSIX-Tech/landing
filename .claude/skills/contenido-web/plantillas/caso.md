---
# The H1: client, measured result and what was built. Only figures graded A or B in the metrics audit (AGENTS.md, "Editorial rules for cases").
title: "<Cliente consigue X medido: qué se construyó>"
seoTitle: "<Cliente: X con Y | OSIX Tech>"
description: "<70–320 caracteres: qué hace el cliente y qué construyó OSIX.>"
# One paragraph under the H1: what the client does and what OSIX built.
lead: "<Qué hace el cliente y qué construyó OSIX, en una o dos frases.>"
category: "<Automatización documental y OCR>"
# Existing service ids. A new id has to be added to the enum in src/content.config.ts first.
services:
  - "<desarrollo-a-medida>"
# Position on /casos/ and the home, lower first.
order: <8>
status: "<En producción desde el D de mes de AAAA.>"
published: "<AAAA-MM-DD>"
# 1–4 headline figures, drawn on the cover. Results exact, volumes rounded down ("+30.000").
metrics:
  - value: "<27 s>"
    label: "<mediana por documento>"
    note: "<de la foto al Excel>"
metricsNote: "<Una o dos frases que expliquen las cifras de portada, con el nombre del cliente.>"
# Cover style: pick the first row of the table in AGENTS.md ("Case covers") that fits the
# headline figure (the one in the title, else the first metric). Leave it out for plain counters.
coverStyle:
  type: "<before-after | flow | stopwatch | calendar | graph | gauge | people | mosaic | slope | bars | board | icons>"
# Optional charts. Only numbers the body already states. Delete the block if there are none.
figures:
  - id: "<nombre-del-grafico>"
    type: "bars"
    title: "<Título del gráfico>"
    subtitle: "<Qué mide y sobre qué total>"
    items:
      - label: "<Etiqueta>"
        value: <78>
        display: "<78 %>"
relatedGuides:
  - "<slug-de-guia>"
---

## <El cliente y el problema>

<Narrativa con las cifras en **negrita**. Nombra al cliente y la cifra en la misma frase.>

## <Qué construyó OSIX>

<Texto.>

## <Los resultados en producción>

<Texto con cifras. Coloca aquí el gráfico, donde el texto da los números:>

![<Texto alternativo que repite los números del gráfico>](../../assets/figures/casos/<slug>/<nombre-del-grafico>.png)

## Desglose de producción

| Indicador | Valor |
| --- | --- |
| <Indicador> | <Valor> |

## El límite que mantenemos visible

<Qué no demuestran estas cifras y qué no está medido.>

## Ficha del proyecto

| | |
| --- | --- |
| **Cliente** | <Nombre, ciudad> |
| **Sector** | <Sector> |
| **En producción desde** | <Fecha> |
| **Entrada** | <Qué entra> |
| **Salida** | <Qué sale y adónde> |
| **Despliegue** | <Dónde corre> |
| **Fuente de las cifras** | <Agregados de producción, logs…, sin datos personales> |
| **Fecha de corte** | <Fecha> |

## Preguntas frecuentes

**<¿Pregunta 1?>**
<Respuesta.>

**<¿Pregunta 2?>**
<Respuesta.>

## ¿Tienes un proceso parecido?

<Una o dos frases y enlace al servicio relacionado: [nombre del servicio](/servicios/<id>/).>

[Cuéntanos tu proceso](/contacto/)
