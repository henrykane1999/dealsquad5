export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  // Deal logic is handled client-side via Firebase
  // This endpoint is reserved for future server-side deal operations
  res.status(200).json({ deals: [], message: 'Deals are managed via Firebase realtime database.' });
}
