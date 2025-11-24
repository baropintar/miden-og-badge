import eligibleData from "../../data/eligible.json";


export default function handler(req, res) {
  const handle = req.query.handle?.toLowerCase();

  const eligible = eligibleData.eligibleHandles
    .map(h => h.toLowerCase())
    .includes(handle);

  res.status(200).json({ eligible });
}
