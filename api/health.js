export default function handler(req, res) {
  res.status(200).json({
    status: 'ok',
    app: 'DealSquad',
    version: '1.0.0',
    ts: Date.now()
  });
}
