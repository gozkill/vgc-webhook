export default async function handler(req, res) {
  // Solo aceptamos peticiones POST desde la app
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // El token que creaste en el paso 1 (se guarda como variable de entorno, nunca en el código)
  const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

  try {
    // Hacemos el POST a tu repositorio específico
    const response = await fetch('https://api.github.com/repos/gozkill/vgc_champs_data/dispatches', {
      method: 'POST',
      headers: {
        'Accept': 'application/vnd.github+json',
        'Authorization': `Bearer ${GITHUB_TOKEN}`,
        'Content-Type': 'application/json',
        'User-Agent': 'VGC-Champs-Webhook-Proxy'
      },
      body: JSON.stringify({
        event_type: 'wiki_suggestion', // Este es el nombre que despierta tu Action
        client_payload: req.body       // Aquí pasamos intacto el JSON que mande tu app
      })
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => 'No response body');
      throw new Error(`Error de comunicación con GitHub API (Status ${response.status}): ${errorText}`);
    }

    return res.status(200).json({ success: true, message: 'Action disparada en GitHub con éxito' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
