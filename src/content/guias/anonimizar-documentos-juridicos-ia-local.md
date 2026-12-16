---
title: "Cómo anonimizar documentos jurídicos con IA sin que salgan del despacho"
seoTitle: "Anonimizar documentos jurídicos con IA en local, sin subirlos a la nube - OSIX Tech"
description: "Hemos entrenado un modelo que tacha los datos personales de documentos jurídicos y laborales en español y funciona en un ordenador normal, sin enviar nada fuera. En las pruebas tapó el 99,9 % de los nombres de persona."
subtitle: "Un modelo propio, entrenado con documentos jurídicos en español, que trabaja en tu ordenador."
shortTitle: "Anonimizar documentos jurídicos con IA en local"
summary: "Un modelo propio que tacha datos personales en documentos jurídicos en español sin que salgan del despacho, y cómo rinde frente a seis sistemas abiertos."
category: "Anonimización de documentos"
section: "software-y-contratos"
published: "2026-12-13"
updated: "2026-12-16"
author: "guti"
related:
  - "ia-proteccion-datos-pymes"
  - "donde-se-guardan-datos-ia-empresa"
  - "automatizar-documentos-sin-perder-revision-humana"
  - "automatizar-gestoria-asesoria-galicia"
---

Sí. Un modelo pequeño puede tachar los datos personales de una sentencia o de una nómina en tu propio ordenador, sin conexión. En OSIX entrenamos uno con documentos jurídicos y laborales en español y lo probamos con 3.350 documentos. Tapó 24.770 de los 24.788 nombres de persona que contenían, el 99,9 %. En el 99,3 % de las sentencias reales no quedó a la vista ningún nombre, DNI, teléfono, correo, dirección ni cuenta.

## La respuesta en 30 segundos

- El documento se procesa en tu ordenador, sin conexión y sin proveedor externo.
- Tapa el 99,9 % de los nombres de persona: 24.770 de 24.788 en 3.350 documentos.
- El 99,3 % de 597 sentencias y resoluciones reales quedó sin ningún identificador a la vista.
- En nóminas, contratos y cartas de despido, el 99,5 %, con el 100 % de los DNI, IBAN, números de la Seguridad Social, teléfonos y correos tapados.
- En una prueba pública con textos que el modelo no conocía, tapó el 99,7 % de los identificadores.

## Por qué hacerlo en tu ordenador

Para enviar una sentencia a un compañero o reutilizar un contrato como plantilla, antes hay que quitarle los datos. A mano se tarda, y en un documento de treinta páginas es fácil dejarse un apellido.

Si pegas el documento en un chat de IA para que los tache, le estás enviando los datos que querías proteger. Se puede hacer con un contrato de encargo y las garantías adecuadas, pero tienes que comprobarlo con cada proveedor. Con un modelo que funciona en tu equipo no envías nada.

Los modelos abiertos que ya existen para esto se entrenaron sobre todo con textos en inglés y con datos de formulario: nombre, correo, teléfono. Una carta de despido lleva además un número de afiliación, un salario, un diagnóstico y el nombre de una empresa de cuatro empleados. Por eso entrenamos uno propio.

## Qué hace

Le pasamos esta frase, con datos inventados:

> Don Manuel Pérez Souto, con DNI 12345678Z y domicilio en la rúa do Carme 14 de Lalín, impugna su despido disciplinario por faltas de asistencia y reclama una indemnización de 33 días por año trabajado.

Y devolvió esta:

> Don [PERSONA_1], con DNI [DNI_NIE_1] y domicilio en la [DIRECCION_1], impugna su despido disciplinario por faltas de asistencia y reclama una indemnización de 33 días por año trabajado.

Quien la lea sabe de qué va el caso y no sabe de quién.

Lo entrenamos con más de 10.000 sentencias y resoluciones públicas y con varios miles de nóminas, contratos, cartas de despido y partes de baja que generamos con datos inventados. El modelo lee el documento y marca qué palabras son parte de un nombre, de un DNI o de una dirección. Como no escribe, el texto que no tacha queda como estaba.

Lo ajustamos para que tache ante la duda. Preferimos que quien revisa tenga que destapar una palabra a que tenga que encontrar un apellido que se escapó.

Los DNI, NIE, IBAN, números de la Seguridad Social, teléfonos y correos los comprobamos además con reglas fijas y con su dígito de control. Cuando el modelo detecta un apellido en una página, lo tachamos en todas.

El nombre de una sentencia publicada que se cita en un escrito lo dejamos a la vista, porque quien lee necesita la referencia.

## Cómo rinde

Lo probamos con 597 sentencias y resoluciones reales, 1.258 documentos de una fuente jurídica que no usamos para entrenar y 1.495 documentos laborales. Entre los tres conjuntos había 24.788 nombres de persona y el sistema tapó 24.770. En las sentencias reales se le escapó uno de 3.840.

Lo comparamos con seis sistemas abiertos de detección de datos personales y a cada uno le añadimos nuestras mismas reglas. Contamos un documento como bueno solo si quedan tapados todos sus identificadores: con un apellido a la vista, cuenta como fallo.

- **Documentos jurídicos reales (597):** OSIX **99,3 %** de documentos sin ningún identificador a la vista, frente al 91,1 % del mejor sistema abierto.
- **Fuente jurídica que no usamos para entrenar (1.258):** OSIX **98,8 %**, frente al 95,3 %.
- **Documentos laborales de despacho (1.495):** OSIX **99,5 %**, frente al 45,0 %.
- **Textos de atención al cliente, ai4privacy (2.000):** OSIX tapó el **99,7 %** de los identificadores, frente al 96,4 %.

En las tres primeras pruebas contamos un documento como bueno solo si no queda a la vista ningún nombre, DNI o NIE, número de la Seguridad Social, IBAN, teléfono, correo, dirección, matrícula ni CIF; la cuarta mide el porcentaje de identificadores tapados.

En los documentos laborales, que son los que maneja una asesoría, el desglose por tipo de dato es este:

- **Nombres de persona:** 8.874 en los documentos; tapados el 99,9 %.
- **Correos:** 1.588; tapados el 100 %.
- **Direcciones:** 1.596; tapadas el 100 %.
- **DNI y NIE:** 1.278; tapados el 100 %.
- **Teléfonos:** 959; tapados el 100 %.
- **CIF:** 826; tapados el 100 %.
- **Números de la Seguridad Social:** 465; tapados el 100 %.
- **IBAN:** 292; tapados el 100 %.

La prueba de ai4privacy es pública y de otro tipo de texto, mensajes de atención al cliente, que el modelo no vio al entrenar. Tapó el 99,7 % de los identificadores y los 508 apellidos.

También lo pasamos por 81 historias clínicas de una prueba pública anotada por personas. Tachó los 325 nombres de pacientes y de personal sanitario, los 79 correos y los 9 teléfonos.

### Si se cuentan todos los datos

Un expediente tiene más datos delicados que los identificadores: un diagnóstico, una empresa pequeña, un número de procedimiento. Si exigimos que todo eso quede tapado también, el sistema lo consigue en el 97,9 % de los documentos laborales. En los documentos jurídicos reales deja sin fugas el doble de documentos que el mejor sistema genérico, que no busca ese tipo de dato.

Los documentos laborales los generamos nosotros, igual que parte del entrenamiento, así que sus cifras son las más favorables.

## Para qué le sirve a un despacho o a una asesoría

La persona que revisa empieza con un documento ya tachado y corrige lo que falte o sobre, en vez de leerlo entero buscando datos. Con el documento tachado puedes después resumirlo, traducirlo o analizarlo con otra herramienta de IA sin enviarle los datos de tu cliente.

Si quieres ver qué resultado da con tus documentos, [cuéntanos tu caso](/contacto/) y lo probamos con una muestra. Quien quiera tachar documentos de forma recurrente en su propio ordenador tiene el servicio concreto en [anonimización de documentos con IA en local para empresas](/servicios/anonimizacion-documentos-ia-local-empresas/).

## Preguntas frecuentes

**¿Se puede anonimizar un documento con IA sin subirlo a la nube?**

Sí. Un modelo pequeño de clasificación funciona en un ordenador normal, sin conexión, y el documento no sale de él.

**¿Qué datos tacha?**

Nombres, DNI y NIE, números de la Seguridad Social, cuentas bancarias, teléfonos, correos, direcciones, matrículas, CIF y nombres de empresas, datos de salud, importes, fechas, y números de expediente, de procedimiento y de colegiado.

**¿Sirve un chat de IA para anonimizar un contrato o una sentencia?**

Puede tachar los datos, pero para eso tienes que enviarle el documento con los datos dentro, y eso es un tratamiento de datos personales con un proveedor externo. Además, un modelo de chat puede cambiar una frase del texto al devolverlo.

**¿Hay que revisar el resultado?**

Sí. En nuestras pruebas, 593 de los 597 documentos jurídicos salieron sin ningún identificador a la vista y 4 no. Una persona tiene que repasar cada documento antes de compartirlo.

**¿Es lo mismo anonimizar que seudonimizar?**

No. Tachar nombres y números suele ser seudonimizar: con contexto suficiente todavía puede saberse de quién se habla. Si el documento queda anónimo depende también de lo que cuenta, y eso hay que valorarlo en cada caso.

**¿Se puede usar ya?**

Buscamos despachos y asesorías con los que probarlo. Lo ejecutamos sobre una muestra de tus documentos y te enseñamos el resultado.

## Nuestro límite honesto

Tachar nombres y números suele ser seudonimizar, no anonimizar: con contexto suficiente todavía puede saberse de quién se habla, así que si el documento queda anónimo depende también de lo que cuenta y hay que valorarlo en cada caso. Ninguna cifra de esta guía vale sin revisión humana: en las sentencias reales, 4 de 597 documentos salieron con algún identificador a la vista. Y los documentos laborales los generamos nosotros, igual que parte del entrenamiento, así que son las cifras más favorables; por eso la comparación con los seis sistemas abiertos se hizo con el mismo código para todos y la prueba pública de ai4privacy usa textos que el modelo no vio al entrenar.

## Cómo se elaboró esta guía

Hicimos la comparación en diciembre de 2026, en un portátil y con el mismo código para todos los sistemas. En la prueba de informes clínicos usamos el script oficial de evaluación y solo los documentos que el modelo no había visto al entrenar. De la prueba de textos de atención al cliente tomamos una muestra al azar de 2.000 textos en español.

## Fuentes

- [MEDDOCAN: script oficial de evaluación](https://github.com/PlanTL-GOB-ES/MEDDOCAN-Evaluation-Script), Plan de Tecnologías del Lenguaje.
- [Corpus MAPA](https://huggingface.co/datasets/joelniklaus/mapa), anonimización multilingüe para administraciones públicas (proyecto de la UE).
- [open-pii-masking-500k](https://huggingface.co/datasets/ai4privacy/open-pii-masking-500k-ai4privacy), de ai4privacy, licencia CC BY 4.0.
- [mmBERT](https://huggingface.co/jhu-clsp/mmBERT-base), el modelo de partida.
- [GLiNER multi PII](https://huggingface.co/urchade/gliner_multi_pii-v1) y [Microsoft Presidio](https://github.com/microsoft/presidio), dos de los sistemas comparados.
- [Guía de la AEPD sobre anonimización](https://www.aepd.es/guias/guia-orientaciones-procedimientos-anonimizacion.pdf).
- [IA y protección de datos en una pyme](/guias/ia-proteccion-datos-pymes/).
