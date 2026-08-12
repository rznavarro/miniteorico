import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "15mb" }));

  // Initialize Gemini AI Client (server-side only)
  let ai: GoogleGenAI | null = null;
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }

  // Health endpoint
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      app: "Mini Teórico Chile",
      airtableConfigured: Boolean(process.env.AIRTABLE_TOKEN && process.env.AIRTABLE_BASE_ID),
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
      timestamp: new Date().toISOString(),
    });
  });

  // Airtable status & proxy endpoint
  app.get("/api/airtable/config", (_req, res) => {
    res.json({
      configuredOnServer: Boolean(process.env.AIRTABLE_TOKEN && process.env.AIRTABLE_BASE_ID),
      tokenPrefix: process.env.AIRTABLE_TOKEN ? `${process.env.AIRTABLE_TOKEN.slice(0, 4)}...` : null,
      baseId: process.env.AIRTABLE_BASE_ID || null,
    });
  });

  // Proxy endpoint for Airtable API to avoid browser CORS and protect tokens
  app.post("/api/airtable/proxy", async (req, res) => {
    try {
      const { endpoint, method = "GET", body, overrideToken, overrideBaseId } = req.body;

      const token = overrideToken || process.env.AIRTABLE_TOKEN;
      const baseId = overrideBaseId || process.env.AIRTABLE_BASE_ID;

      if (!token || !baseId) {
        return res.status(400).json({
          error: "Credenciales de Airtable no configuradas.",
          message: "No se encontró un Token o Base ID de Airtable ni en el servidor ni en la petición.",
        });
      }

      const url = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(endpoint)}`;
      const options: RequestInit = {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      };

      if (body && (method === "POST" || method === "PATCH" || method === "PUT")) {
        options.body = JSON.stringify(body);
      }

      const airtableRes = await fetch(url, options);
      const data = await airtableRes.json();

      if (!airtableRes.ok) {
        return res.status(airtableRes.status).json({
          error: "Error de la API de Airtable",
          airtableError: data,
        });
      }

      res.json(data);
    } catch (err: any) {
      console.error("Airtable proxy error:", err);
      res.status(500).json({ error: "Error en servidor proxy de Airtable", details: err?.message });
    }
  });

  // Book ingestion endpoint via Gemini AI
  app.post("/api/ingest-book", async (req, res) => {
    try {
      if (!ai) {
        // Fallback gracefully if no key is present
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
          return res.status(400).json({
            error: "GEMINI_API_KEY no encontrada en las variables de entorno.",
          });
        }
        ai = new GoogleGenAI({
          apiKey,
          httpOptions: { headers: { "User-Agent": "aistudio-build" } },
        });
      }

      const { bookText, chapterName, pageRange } = req.body;

      if (!bookText || typeof bookText !== "string" || bookText.trim().length < 20) {
        return res.status(400).json({
          error: "Por favor proporciona un texto válido del Libro del Conductor.",
        });
      }

      const prompt = `Eres un experto pedagogía vial y en la normativa oficial de la Ley de Tránsito de Chile (CONASET y Libro del Conductor para Licencia Clase B).
Analiza el siguiente extracto del Libro del Conductor ${chapterName ? `(Capítulo/Tema: ${chapterName})` : ""} ${pageRange ? `(Páginas: ${pageRange})` : ""}:

"""
${bookText.slice(0, 15000)}
"""

Genera contenido estructurado para la app "Mini Teórico":
1. Clasifica el contenido en uno de los 8 temas oficiales de CONASET:
   - "Señalización de Tránsito"
   - "Prioridad de Paso"
   - "Límites de Velocidad"
   - "Conducción Segura"
   - "Convivencia Vial"
   - "Funcionamiento del Vehículo"
   - "Alcohol, Drogas y Cansancio"
   - "Situaciones Hipotéticas y Leyes"

2. Crea de 1 a 3 lecciones cortas (de 2-3 minutos de lectura cada una) con títulos claros, resúmenes concisos, puntos clave y origen.
3. Para cada lección, genera entre 3 y 5 preguntas de opción múltiple tipo examen CONASET Clase B:
   - Pregunta desafiante basada en el texto
   - 3 alternativas plausibles (alternativa_1, alternativa_2, alternativa_3)
   - Índice de la respuesta correcta (1, 2 o 3)
   - Explicación fundamentada en la ley vial chilena
   - Marca 'doble_puntuacion' = true si trata de velocidad, alcohol/drogas, cinturón o sistemas de retención infantil (como en el examen real).
   - Origen con número de página o sección.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              tema: {
                type: Type.STRING,
                description: "Uno de los 8 temas oficiales de CONASET Chile",
              },
              lecciones: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    titulo: { type: Type.STRING },
                    contenido: { type: Type.STRING, description: "Texto breve y didáctico de la lección" },
                    orden: { type: Type.INTEGER },
                    duracion_min: { type: Type.INTEGER },
                    preguntas: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          pregunta: { type: Type.STRING },
                          alternativa_1: { type: Type.STRING },
                          alternativa_2: { type: Type.STRING },
                          alternativa_3: { type: Type.STRING },
                          correcta: { type: Type.INTEGER, description: "1, 2 o 3" },
                          explicacion: { type: Type.STRING },
                          doble_puntuacion: { type: Type.BOOLEAN },
                          origen: { type: Type.STRING, description: "Página o sección del Libro del Conductor" },
                        },
                        required: ["pregunta", "alternativa_1", "alternativa_2", "alternativa_3", "correcta", "explicacion"],
                      },
                    },
                  },
                  required: ["titulo", "contenido", "preguntas"],
                },
              },
            },
            required: ["tema", "lecciones"],
          },
        },
      });

      const parsedData = JSON.parse(response.text || "{}");
      res.json({
        success: true,
        data: parsedData,
      });
    } catch (err: any) {
      console.error("Error al procesar libro con Gemini:", err);
      res.status(500).json({
        error: "Error al procesar el extracto del libro con IA",
        details: err?.message,
      });
    }
  });

  // Vite middleware in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Mini Teórico Chile] Servidor ejecutándose en http://0.0.0.0:${PORT}`);
  });
}

startServer();
