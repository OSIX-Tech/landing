// Markdown twin of the assistant demo page, generated from the same copy the
// page ships, so agents can read the method and the handoff rule without JS.
import type { APIRoute } from 'astro';
import { absolute } from '../../site';

const title = 'Demo: un asistente que responde desde tus documentos y pasa a una persona';
const description =
  'Demo gratuita: pregúntale a un asistente montado sobre las guías publicadas de OSIX. Responde con fuente y, cuando no sabe, te lo dice y te pasa a una persona. Sin enviar tus preguntas a ningún servidor.';

export const GET: APIRoute = async () => {
  const body = `# ${title}

> ${description}

Esta demo muestra el patrón que OSIX instala en la web y en el WhatsApp Business de una pyme: un asistente que responde solo desde los documentos de la empresa, cita la fuente de cada respuesta y, cuando la respuesta no está en esos documentos, lo dice y deriva a una persona con la conversación ya recogida. En esta página los documentos son las guías publicadas de OSIX Tech, y la búsqueda se hace en el navegador: nada de lo que escribas se envía a un servidor.

## Cómo decide cada respuesta

- Si la pregunta encaja con un tema de las guías (atención al cliente, chatbot sin programar, agentes de IA, costes, protección de datos, WhatsApp y pedidos), responde con el resumen de esa guía y el enlace para comprobarlo.
- Si no encaja con ninguna guía, o pide algo que ninguna guía contiene (un precio cerrado para un caso concreto, la resolución de una reclamación), responde que no está en sus fuentes, no inventa y sugiere escribir a OSIX. Ese es el handoff: en una empresa real, la conversación llegaría a una persona del equipo en la misma bandeja, con el resumen hecho.

## Fuentes de la demo

- Atención al cliente: ${absolute('/guias/automatizar-atencion-cliente-pyme-espana/')}
- Chatbot sin programar: ${absolute('/guias/chatbot-sin-programar/')}
- Agentes de IA: ${absolute('/guias/agentes-ia-pymes/')}
- Coste de un agente de IA: ${absolute('/guias/cuanto-cuesta-agente-ia-pyme-espana/')}
- Protección de datos: ${absolute('/guias/donde-se-guardan-datos-ia-empresa/')}
- Servicio de asistente para WhatsApp y web: ${absolute('/servicios/asistente-whatsapp-chatbot-web/')}

## El límite honesto

OSIX no ha publicado todavía un chatbot de captación para una web ni un asistente de WhatsApp en producción. Lo más parecido medido es el asistente de Xeración21 dentro de Moodle, en piloto QA: plan de estudio en 12 segundos de mediana y menos de 10 € de IA por alumno y curso en el escenario medido. Esta demo usa el mismo patrón sobre las guías, y enseña el comportamiento cuando no sabe antes de que te toque cobrarlo en producción.

## Enlaces

- Demo: ${absolute('/herramientas/asistente-osix/')}
- Servicio: ${absolute('/servicios/asistente-whatsapp-chatbot-web/')}
- Caso Xeración21: ${absolute('/casos/xeracion21-moodle/')}
- Caso ICIGA: ${absolute('/casos/iciga-correo-crm/')}
- Calculadora de qué automatizar primero: ${absolute('/herramientas/que-automatizar-primero/')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
