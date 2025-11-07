import type { NextApiRequest, NextApiResponse } from 'next';
import products from '../../../data/products.json';
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query as { id?: string };
  const p = products.find((x) => x.id === id);
  if (!p) return res.status(404).json({ error: 'not found' });
  res.status(200).json(p);
}
