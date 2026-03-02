import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Aquí es donde conectarías tu API Key de OpenAI o Google Gemini
    // Por ahora, implementamos una lógica dinámica básica que puedes expandir
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      // Respuesta de cortesía si no hay API Key configurada aún
      const lastUserMessage = messages[messages.length - 1].content.toLowerCase();
      let mockResponse = "Soy tu coach Matchy. Para darte consejos reales de pro-player, por favor configura una API Key en el archivo .env.local.";

      if (lastUserMessage.includes("hola")) {
        mockResponse = "¡Hola! Soy Matchy, tu coach personal de MatchPlay. ¿Qué juego estás practicando hoy? (Veo que tienes muchas horas en CS2 y Dota 2)";
      } else if (lastUserMessage.includes("cs2") || lastUserMessage.includes("counter")) {
        mockResponse = "En CS2, el 'crosshair placement' es el 50% de la kill. Intenta mantener la mira siempre a la altura de la cabeza. ¿Querés que hablemos de granadas en Mirage?";
      } else if (lastUserMessage.includes("dota")) {
        mockResponse = "En Dota 2, lo más importante ahora es el control de runas de sabiduría y el posicionamiento en tormentos. ¿Cómo va tu MMR?";
      } else if (lastUserMessage.includes("mejorar")) {
        mockResponse = "Para mejorar rápido, grabá tus partidas y miralas. Vas a ver errores de posicionamiento que no notás mientras jugás. ¡MatchPlay puede ayudarte con eso!";
      }

      return NextResponse.json({
        role: "assistant",
        content: mockResponse
      });
    }

    // Ejemplo de integración con OpenAI (descomentar cuando tengas la key)
    /*
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'Eres Matchy, un coach de esports experto en juegos casuales y competitivos. Das consejos breves y motivadores.' },
          ...messages
        ],
      }),
    });
    const data = await response.json();
    return NextResponse.json(data.choices[0].message);
    */

    return NextResponse.json({ role: "assistant", content: "Integración con IA lista. Descomenta el código en /api/coach/route.ts y añade tu KEY." });

  } catch (error) {
    return NextResponse.json({ error: 'Error processing coach request' }, { status: 500 });
  }
}
