
import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.send("Artify API está funcionando");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/generate", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: "Falta configurar la clave de OpenAI"
      });
    }

    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({
        error: "Escribe una descripción para generar la imagen"
      });
    }

    const result = await openai.images.generate({
      model: "gpt-image-1",
      prompt: prompt.trim(),
      size: "1024x1024"
    });

    const image = result.data?.[0]?.b64_json;

    if (!image) {
      throw new Error("OpenAI no devolvió una imagen");
    }

    res.json({
      image: `data:image/png;base64,${image}`
    });

  } catch (error) {
    console.error("Error al generar:", error.message);

    res.status(500).json({
      error: "No se pudo generar la imagen. Inténtalo nuevamente."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Artify API funcionando en el puerto ${PORT}`);
});
