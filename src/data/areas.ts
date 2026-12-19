export type StatusArea = 'diagnostico' | 'implantacao' | 'monitoramento' | 'alerta';

export interface PontoSerie {
	mes: string;
	cobertura: number;
	carbono: number;
}

export interface Ocorrencia {
	data: string;
	tipo: 'satelite' | 'campo' | 'drone' | 'relatorio';
	texto: string;
}

export interface Area {
	id: string;
	nome: string;
	municipio: string;
	bioma: string;
	hectares: number;
	status: StatusArea;
	cobertura: number;
	coberturaInicial: number;
	sobrevivencia: number;
	carbonoEstimado: number;
	mudas: number;
	solo: string;
	ultimaPassagem: string;
	cliente: string;
	diagnostico: string;
	recomendacoes: string[];
	serie: PontoSerie[];
	ocorrencias: Ocorrencia[];
}

export const STATUS_LABEL: Record<StatusArea, string> = {
	diagnostico: 'Diagnóstico',
	implantacao: 'Implantação',
	monitoramento: 'Monitoramento',
	alerta: 'Alerta',
};

export const STATUS_CLASS: Record<StatusArea, string> = {
	diagnostico: 'bg-water/15 text-water border-water/30',
	implantacao: 'bg-clay/15 text-clay border-clay/30',
	monitoramento: 'bg-lime/15 text-lime border-lime/30',
	alerta: 'bg-rust/15 text-rust border-rust/40',
};

const serie = (base: number, passo: number, carbonoBase: number): PontoSerie[] =>
	['Fev', 'Abr', 'Jun', 'Ago', 'Out', 'Dez'].map((mes, i) => ({
		mes,
		cobertura: Math.round((base + passo * i) * 10) / 10,
		carbono: Math.round((carbonoBase + carbonoBase * 0.18 * i) * 10) / 10,
	}));

export const AREAS: Area[] = [
	{
		id: 'vale-do-sabia',
		nome: 'Vale do Sabiá',
		municipio: 'Botucatu / SP',
		bioma: 'Mata Atlântica',
		hectares: 142.5,
		status: 'monitoramento',
		cobertura: 61.4,
		coberturaInicial: 23.8,
		sobrevivencia: 87,
		carbonoEstimado: 412.8,
		mudas: 18400,
		solo: 'Latossolo vermelho, compactação moderada',
		ultimaPassagem: '12/10/2026',
		cliente: 'Consultoria Verdeflora',
		diagnostico:
			'Área de pastagem abandonada com processo erosivo em encosta. A regeneração natural avança nas bordas do fragmento, mas o centro exige plantio de enriquecimento com espécies pioneiras de rápido recobrimento.',
		recomendacoes: [
			'Plantio de enriquecimento com 22 espécies nativas nas glebas C e D',
			'Controle de gramíneas exóticas em faixa de 6 m ao redor das mudas',
			'Reavaliação do índice de cobertura a cada 60 dias por satélite',
		],
		serie: serie(23.8, 7.6, 118),
		ocorrencias: [
			{ data: '12/10/2026', tipo: 'satelite', texto: 'Nova passagem Sentinel-2: NDVI médio subiu de 0,48 para 0,54.' },
			{ data: '28/09/2026', tipo: 'campo', texto: 'Vistoria de campo confirmou 87% de sobrevivência na gleba B.' },
			{ data: '05/09/2026', tipo: 'relatorio', texto: 'Relatório trimestral emitido para a Consultoria Verdeflora.' },
		],
	},
	{
		id: 'serra-do-caipora',
		nome: 'Serra do Caipora',
		municipio: 'Ouro Preto / MG',
		bioma: 'Cerrado',
		hectares: 318.0,
		status: 'implantacao',
		cobertura: 34.2,
		coberturaInicial: 19.1,
		sobrevivencia: 72,
		carbonoEstimado: 268.5,
		mudas: 41200,
		solo: 'Cambissolo raso, baixa retenção hídrica',
		ultimaPassagem: '09/10/2026',
		cliente: 'Mineradora Horizonte — PRAD',
		diagnostico:
			'Área sob Projeto de Recuperação de Área Degradada. Substrato raso e déficit hídrico no período seco limitam o pegamento das mudas; recomenda-se irrigação assistida nos primeiros 18 meses.',
		recomendacoes: [
			'Irrigação assistida quinzenal entre maio e setembro',
			'Substituição de 12% das mudas do lote 4 por espécies mais rústicas',
			'Teste piloto dos Ajudantes Caipora para semeadura em talude',
		],
		serie: serie(19.1, 3.0, 74),
		ocorrencias: [
			{ data: '09/10/2026', tipo: 'drone', texto: 'Voo de mapeamento concluído: 318 ha ortorretificados em 4 cm/px.' },
			{ data: '21/09/2026', tipo: 'campo', texto: 'Mortalidade concentrada no lote 4 — solo exposto e sol pleno.' },
			{ data: '02/09/2026', tipo: 'satelite', texto: 'Cicatriz de queimada descartada após checagem de pontos quentes.' },
		],
	},
	{
		id: 'varzea-do-iguape',
		nome: 'Várzea do Iguape',
		municipio: 'Registro / SP',
		bioma: 'Mata Atlântica',
		hectares: 76.3,
		status: 'alerta',
		cobertura: 44.9,
		coberturaInicial: 48.2,
		sobrevivencia: 58,
		carbonoEstimado: 151.2,
		mudas: 9100,
		solo: 'Gleissolo hidromórfico, saturação sazonal',
		ultimaPassagem: '14/10/2026',
		cliente: 'Prefeitura de Registro',
		diagnostico:
			'Queda de 3,3 pontos na cobertura vegetal entre agosto e outubro. A série temporal indica supressão em faixa linear de 1,4 km, compatível com abertura de acesso não autorizado.',
		recomendacoes: [
			'Vistoria de campo prioritária na faixa norte em até 7 dias',
			'Registro fotográfico georreferenciado para notificação ao órgão ambiental',
			'Replantio emergencial de 1.800 mudas após contenção',
		],
		serie: [
			{ mes: 'Fev', cobertura: 48.2, carbono: 96.4 },
			{ mes: 'Abr', cobertura: 50.1, carbono: 104.2 },
			{ mes: 'Jun', cobertura: 51.6, carbono: 112.8 },
			{ mes: 'Ago', cobertura: 48.2, carbono: 138.1 },
			{ mes: 'Out', cobertura: 44.9, carbono: 151.2 },
			{ mes: 'Dez', cobertura: 45.4, carbono: 154.0 },
		],
		ocorrencias: [
			{ data: '14/10/2026', tipo: 'satelite', texto: 'Alerta automático: perda de 2,1 ha de cobertura na faixa norte.' },
			{ data: '30/09/2026', tipo: 'relatorio', texto: 'Indicadores de carbono revisados com metodologia IPCC Tier 1.' },
			{ data: '11/08/2026', tipo: 'campo', texto: 'Saturação hídrica elevada comprometeu 18% das mudas da gleba A.' },
		],
	},
	{
		id: 'chapada-das-aroeiras',
		nome: 'Chapada das Aroeiras',
		municipio: 'Barreiras / BA',
		bioma: 'Cerrado',
		hectares: 504.7,
		status: 'diagnostico',
		cobertura: 17.5,
		coberturaInicial: 17.5,
		sobrevivencia: 0,
		carbonoEstimado: 88.4,
		mudas: 0,
		solo: 'Neossolo quartzarênico, alta erodibilidade',
		ultimaPassagem: '15/10/2026',
		cliente: 'Agro Serra do Oeste',
		diagnostico:
			'Diagnóstico inicial em andamento. Série histórica de 2016 a 2026 mostra conversão progressiva de savana arbórea em solo exposto. Linha de base de carbono em construção.',
		recomendacoes: [
			'Concluir levantamento de flora remanescente e banco de sementes',
			'Definir linha de base de carbono antes de qualquer meta de remoção',
			'Priorizar contenção de erosão antes do plantio',
		],
		serie: serie(17.5, 0.4, 62),
		ocorrencias: [
			{ data: '15/10/2026', tipo: 'satelite', texto: 'Série histórica 2016–2026 processada (41 cenas Landsat/Sentinel).' },
			{ data: '03/10/2026', tipo: 'relatorio', texto: 'Diagnóstico preliminar compartilhado com o cliente.' },
		],
	},
];

export const getArea = (id?: string): Area | undefined => AREAS.find((a) => a.id === id);

export const TOTAIS = {
	hectares: AREAS.reduce((s, a) => s + a.hectares, 0),
	projetos: AREAS.length,
	mudas: AREAS.reduce((s, a) => s + a.mudas, 0),
	carbono: AREAS.reduce((s, a) => s + a.carbonoEstimado, 0),
};
