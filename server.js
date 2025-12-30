const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Protocolo de Seguridad CIEM IA+: Uso de la clave inyectada en Cloud Run
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Latido de Salud (Startup Probe) - Crucial para eliminar el unicornio
app.get('/health', (req, res) => {
  res.status(200).send('Búnker CIEM IA+ Operativo');
});

// Motor de Procesamiento SEM
app.post('/analizar-sem', async (req, res) => {
  try {
    const { datos } = req.body;
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    const prompt = `Actúa como un experto estadístico senior. Analiza los siguientes resultados de un modelo CB-SEM siguiendo el rigor académico de León Darío Bello Parias. Proporciona hallazgos con formato APA y enfoque en investigadores de áreas sociales y salud: ${datos}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    res.json({ reporte: response.text() });
  } catch (error) {
    console.error('Error en el motor CIEM:', error);
    res.status(500).json({ error: 'Fallo en el procesamiento institucional' });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Ecosistema CIEM IA+ corriendo en puerto ${PORT}`);
});