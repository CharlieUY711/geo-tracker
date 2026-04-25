export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  const { lat, lng, accuracy, linkId } = req.body || {};

  if (!lat || !lng) {
    return res.status(400).json({ error: "Datos inválidos" });
  }

  console.log("Ubicación:", {
    lat, lng, accuracy, linkId, timestamp: new Date()
  });

  return res.status(200).json({ status: "ok" });
}
