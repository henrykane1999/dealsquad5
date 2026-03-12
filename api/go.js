const FIREBASE_URL = 'https://sneakerai-c96f0-default-rtdb.firebaseio.com';

const STORE_PARAMS = {
  'jumia': 'tag',
  'konga': 'utm_source',
  'slot': 'ref',
  'jiji': 'ref',
  'kara': 'ref',
  '3c hub': 'ref',
  'pointek': 'ref',
  'fouani': 'ref',
  'garmspot': 'ref',
  'sims nigeria': 'ref'
};

const STORE_KEYS = {
  'jumia': 'jumia',
  'konga': 'konga',
  'slot': 'slot',
  'jiji': 'jiji'
};

export default async function handler(req, res) {
  const { store = '', url = '', name = '', price = '' } = req.query;

  let destUrl = '';
  try {
    destUrl = decodeURIComponent(url);
    if (!destUrl.startsWith('http')) throw new Error('bad url');
    new URL(destUrl);
  } catch (e) {
    res.setHeader('Cache-Control', 'no-store');
    return res.redirect(302, '/');
  }

  const sl = (store || '').toLowerCase();

  try {
    const sk = STORE_KEYS[sl];
    if (sk) {
      const fbRes = await fetch(`${FIREBASE_URL}/settings/affiliate_links/${sk}.json`);
      const tag = await fbRes.json();
      if (tag && typeof tag === 'string' && tag.trim()) {
        const param = STORE_PARAMS[sl] || 'ref';
        try {
          const parsed = new URL(destUrl);
          parsed.searchParams.set(param, tag.trim());
          destUrl = parsed.toString();
        } catch (e) {
          destUrl += (destUrl.includes('?') ? '&' : '?') + param + '=' + encodeURIComponent(tag.trim());
        }
      }
    }

    // Fire-and-forget click tracking
    fetch(`${FIREBASE_URL}/ds_affiliate_clicks.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        store: decodeURIComponent(store),
        name: decodeURIComponent(name),
        price: Number(price) || 0,
        ts: Date.now()
      })
    }).catch(() => {});

  } catch (e) {
    console.error('go.js error:', e.message);
  }

  res.setHeader('Cache-Control', 'no-store, no-cache');
  return res.redirect(302, destUrl);
}
