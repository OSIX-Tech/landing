// Markdown twin of the ROI calculator page, generated from the same copy the
// page ships, so agents can read the method and the worked examples without JS.
import type { APIRoute } from 'astro';
import { absolute } from '../../site';

const title = '¿Qué proceso deberías automatizar primero? Calculadora de retorno para pymes';
const description =
  'Calculadora gratuita para pymes: puntúa tus tareas repetitivas por horas liberables, complejidad, riesgo y retorno, y elige tu primer piloto de IA con un método explicado y supuestos a la vista.';

export const GET: APIRoute = async () => {
  const body = `# ${title}

> ${description}

Automatiza primero la tarea repetitiva que más horas te quita cada semana y que puedas medir antes y después. La calculadora de OSIX Tech puntúa de 1 a 8 tareas con tus propios números: volumen por semana y minutos por caso, el tipo de revisión humana que quedaría, los sistemas que toca y qué pasa si hay un error. El cálculo se hace en el navegador; tus datos no se envían a ningún servidor.

## Cómo puntúa

- Horas actuales al año: volumen por semana × minutos por caso × 48 semanas laborables.
- Horas liberables: las horas actuales menos la revisión humana elegida (15 % si solo se revisan excepciones, 40 % con revisión breve de cada caso, 65 % con revisión completa).
- Complejidad (0 a 100): sube con el número de sistemas (1, 2 o 3 o más) y con datos dispersos.
- Riesgo (0 a 100): sube con el coste de un error y baja cuando la revisión es completa.
- Puntuación de orden (0 a 100), relativa entre tus tareas: 40 % horas liberables, 15 % frecuencia, 25 % facilidad y 20 % seguridad.
- Retorno en euros, solo si añades tu coste por hora: horas liberables × coste por hora = valor anual estimado; con un precio orientativo de piloto, precio ÷ valor mensual = meses de retorno simple. Sin licencias, mantenimiento ni formación.

Plazo orientativo por tarea: piloto pequeño y acotado (2 a 4 semanas) con pocos sistemas y datos razonables; piloto medio (4 a 8 semanas) si la complejidad exige recortar; piloto amplio (2 a 4 meses) con 3 o más sistemas, datos dispersos o error caro. En OSIX el alcance y el precio cerrado se acuerdan con cada cliente antes de empezar; un proyecto puede durar desde unas dos semanas hasta seis meses según el alcance.

## Ejemplo 1: albaranes de proveedores

120 albaranes por semana × 6 minutos × 48 semanas = 576 horas al año hoy. Con un 15 % de revisión quedan unas 490 horas liberables al año. Patrón del caso de Roydisa: más de 30.000 ficheros en seis meses y una mediana de 27 segundos de la foto al Excel, sin medir horas ahorradas frente al trabajo manual.

## Ejemplo 2: correo comercial diario

250 correos por semana × 8 minutos × 48 semanas = 1.600 horas al año hoy. Con un 40 % de revisión quedan 960 horas liberables al año. Patrón del caso de ICIGA: 99,5 % de los correos comerciales con propuesta lista y una mediana de 29 segundos de correo a propuesta, con el envío siempre en manos de una persona.

## Ejemplo 3: presupuestos recurrentes

25 presupuestos por semana × 40 minutos × 48 semanas = 800 horas al año hoy. Con un 40 % de revisión quedan 480 horas liberables al año. El riesgo es alto porque un presupuesto mal enviado es dinero: el sistema prepara el borrador y una persona aprueba precio y condiciones antes de enviar.

## El límite honesto

La calculadora ordena tus tareas con tus estimaciones. No ha medido tu empresa y ningún porcentaje de revisión sustituye a una semana de medición. Las horas liberables solo valen si tu equipo las usa en trabajo útil o si procesas más con el mismo coste.

## Enlaces

- Calculadora: ${absolute('/herramientas/que-automatizar-primero/')}
- Caso Roydisa: ${absolute('/casos/roydisa-ocr-documentos-proveedores/')}
- Caso ICIGA: ${absolute('/casos/iciga-correo-crm/')}
- Procesos automatizables: ${absolute('/guias/procesos-pyme-automatizar-con-ia/')}
- Paso a paso: ${absolute('/guias/como-automatizar-proceso-empresa-paso-a-paso/')}
- Piloto por proyecto cerrado: ${absolute('/guias/piloto-ia-proyecto-precio-cerrado/')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
