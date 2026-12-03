// api/types/store.ts
export interface IndicatorMeta {
  key: string;
  label: string;
  shortLabel: string;
  group: string;
  description: string;
  unit?: string;
}

export interface StoreAreaRecord {
  id: string;
  numero: string;
  nome: string;
  cidade?: string;
  estado?: string;
  cnpj?: string;
  endereco?: string;
  bairro?: string;
  cep?: string;
  regiao?: string;
  tipoLoja?: string;
  gerenteResponsavel?: string;
  ramal?: string;
  telComerciais?: string;
  regionalResponsavel?: string;
  abreDom?: string;
  horarioSemana?: string;
  horarioSabado?: string;
  horarioDomingo?: string;
  observacoes?: string;
  estacionamentoObs?: string;
  sanitPneObs?: string;

  areaTotal: number | null;
  areaVendas: number | null;
  copa: number | null;
  salaTi: number | null;
  salaVm: number | null;
  almox: number | null;
  casaMaq: number | null;
  subestacao: number | null;
  deposito: number | null;
  areaTecnica: number | null;
  sanitFem: number | null;
  sanitMasc: number | null;
  sanitPne: number | null;
  areaTerreo: number | null;
  areaMezanino: number | null;
  area1Pav: number | null;
  area2Pav: number | null;
  areaTotalConstruida: number | null;
  estacionamento: number | null;

  escadaRolante: string | null;
  escada: string | null;
  elevador: string | null;
  plataformaPne: string | null;

  acSplit: number | null;
  acSplitaoSelf: number | null;
  acFancoil: number | null;
  acVrf: number | null;

  [key: string]: unknown;
}


