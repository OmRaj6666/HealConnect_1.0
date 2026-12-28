export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = process.env.BLYNK_AUTH_TOKEN;
  if (!token) {
    return res.status(500).json({ error: 'BLYNK_AUTH_TOKEN is not configured' });
  }

  try {
    const response = await fetch(
      `https://blynk.cloud/external/api/get?token=${encodeURIComponent(token)}&V0&V1&V2&V3&V4`
    );

    if (!response.ok) {
      return res.status(502).json({ error: 'Failed to fetch vitals from Blynk' });
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    console.error('Error fetching Blynk vitals:', error);
    return res.status(500).json({ error: 'Failed to fetch vitals' });
  }
}
