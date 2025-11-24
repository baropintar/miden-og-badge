export default async function handler(req, res) {
  const { handle } = req.query;

  try {
    const url = `https://unavatar.vercel.app/x/${handle}?fallback=false`;

    // Cek apakah URL valid
    const head = await fetch(url, { method: "HEAD" });

    if (!head.ok) {
      return res.status(200).json({ avatar: null });
    }

    res.status(200).json({ avatar: url });
  } catch (e) {
    res.status(500).json({ avatar: null });
  }
}
