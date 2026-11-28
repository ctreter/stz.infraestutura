import { INITIAL_STORES } from '../src/data/initialStores';

type ApiRequest = {
  method?: string;
};

type ApiResponse = {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
};

export default function handler(req: ApiRequest, res: ApiResponse): void {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Somente GET disponível.' });
    return;
  }

  res.status(200).json({
    stores: INITIAL_STORES,
    count: INITIAL_STORES.length,
  });
}

