// api/stores.ts
import { INITIAL_STORES } from './_data/initialStores';

export default function handler(req: { method?: string }, res: any) {
  if (req.method === 'GET') {
    res.status(200).json({
      stores: INITIAL_STORES,
      count: INITIAL_STORES.length,
      lastModified: new Date().toISOString(),
    });
    return;
  }

  res.status(405).json({ error: 'Somente consulta (GET) disponível.' });
}

