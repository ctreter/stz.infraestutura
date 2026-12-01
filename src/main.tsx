import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

interface Store {
  id?: string;
  numero?: string;
  nome?: string;
  cidade?: string;
  estado?: string;
  [key: string]: unknown;
}

function App() {
  const [stores, setStores] = useState<Store[]>([]);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch('/api/stores')
      .then((resposta) => {
        if (!resposta.ok) throw new Error('HTTP ' + resposta.status);
        return resposta.json();
      })
      .then((dados) => {
        setStores(dados.stores ?? []);
        setCarregando(false);
      })
      .catch((e) => {
        setErro(e instanceof Error ? e.message : String(e));
        setCarregando(false);
      });
  }, []);

  return (
    <div className="container">
      <h1>stz - áreas consolidadas</h1>

      {carregando && <p>Carregando dados…</p>}

      {erro && (
        <p className="erro">
          Erro ao buscar /api/stores: {erro}
        </p>
      )}

      {!carregando && !erro && (
        <>
          <p className="contador">
            {stores.length} unidade{stores.length === 1 ? '' : 's'} carregada
            {stores.length === 1 ? '' : 's'}
          </p>

          <table>
            <thead>
              <tr>
                <th>Nº</th>
                <th>Nome</th>
                <th>Cidade</th>
                <th>UF</th>
              </tr>
            </thead>
            <tbody>
              {stores.map((loja, i) => (
                <tr key={String(loja.id ?? loja.numero ?? i)}>
                  <td>{loja.numero ?? '—'}</td>
                  <td>{loja.nome ?? '—'}</td>
                  <td>{loja.cidade ?? '—'}</td>
                  <td>{loja.estado ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
