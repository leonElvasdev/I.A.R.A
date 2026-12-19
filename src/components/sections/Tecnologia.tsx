import { Brain, Satellite, Database, MonitorDot, Gauge, Bot } from 'lucide-react';

const sateliteImg = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80';
const droneImg = 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1200&q=80';

const TECH = [
{
  icone: Brain,
  nome: 'Inteligência artificial',
  texto: 'Analisa os dados ambientais e identifica padrões que ajudam a definir a estratégia de recuperação.',
  fase: 'Etapa 1'
},
{
  icone: Satellite,
  nome: 'Satélite e geoprocessamento',
  texto: 'Acompanha a cobertura vegetal ao longo do tempo e compara mudanças entre períodos.',
  fase: 'Etapa 1'
},
{
  icone: Database,
  nome: 'Banco de dados ambiental',
  texto: 'Organiza informações de vegetação, fauna, flora, solo e características regionais.',
  fase: 'Etapa 1'
},
{
  icone: MonitorDot,
  nome: 'Software de monitoramento',
  texto: 'Mapas, indicadores e relatórios que acompanham a evolução de cada área.',
  fase: 'Etapa 1'
},
{
  icone: Gauge,
  nome: 'Mensuração de carbono',
  texto: 'Estimativas de emissões, estoque e remoção conforme metodologia e dados disponíveis.',
  fase: 'Etapa 3'
},
{
  icone: Bot,
  nome: 'Ajudantes Caipora',
  texto: 'Drones para mapeamento, plantio, irrigação e coleta de dados em campo.',
  fase: 'Etapa 4'
}];


export function Tecnologias() {
  return (
    <section data-ev-id="ev_41a54c710b" id="tecnologias" className="scroll-mt-20 border-b border-border bg-bark">
			<div data-ev-id="ev_eaa0fd208f" className="mx-auto max-w-7xl px-5 py-24 lg:px-10 lg:py-32">
				<div data-ev-id="ev_c4272d7620" className="flex max-w-2xl flex-col gap-6">
					<span data-ev-id="ev_d036e26a76" className="font-mono text-[11px] uppercase tracking-[0.24em] text-lime">02 — Tecnologias</span>
					<h2 data-ev-id="ev_4e5154f7d6" className="font-display text-4xl leading-tight text-balance text-bone lg:text-5xl">
						Seis camadas integradas em uma única leitura da área.
					</h2>
					<p data-ev-id="ev_b142901c05" className="text-pretty leading-relaxed text-mist">
						O diferencial não está em usar drone ou IA isoladamente — isso o setor já faz. Está em transformar dado
						coletado em decisão de recuperação rastreável.
					</p>
				</div>

				<div data-ev-id="ev_cf0318d7aa" className="mt-16 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
					{TECH.map((t, i) =>
          <article data-ev-id="ev_84b6d99c3e" key={t.nome} className="group flex flex-col gap-4 bg-bark p-8 transition-colors hover:bg-moss">
							<div data-ev-id="ev_5a3e2579f6" className="flex items-start justify-between">
								<t.icone className="size-6 text-lime" />
								<span data-ev-id="ev_2f745f8c0a" className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-mist">
									Camada {String(i + 1).padStart(2, '0')}
								</span>
							</div>
							<h3 data-ev-id="ev_d2c45acc5c" className="font-display text-xl text-bone">{t.nome}</h3>
							<p data-ev-id="ev_24864db777" className="text-sm leading-relaxed text-mist">{t.texto}</p>
						</article>
          )}
				</div>

				<div data-ev-id="ev_db9fc11d8b" className="mt-6 grid gap-6 lg:grid-cols-2">
					<figure data-ev-id="ev_bd903d5179" className="relative overflow-hidden rounded-xl border border-border">
						<img data-ev-id="ev_369aa79a5e"
            src={sateliteImg}
            width={1184}
            height={880}
            loading="lazy"
            alt="Visão noturna do planeta Terra com luzes das cidades"
            className="aspect-[4/3] w-full object-cover" />

						<figcaption data-ev-id="ev_0ceed3a841" className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-canopy to-transparent p-6 font-mono text-xs text-mist">
							Série temporal de cobertura vegetal · Sentinel-2
						</figcaption>
					</figure>
					<figure data-ev-id="ev_b1d411ec1f" className="relative overflow-hidden rounded-xl border border-border">
						<img data-ev-id="ev_adfee43e46"
            src={droneImg}
            width={1184}
            height={880}
            loading="lazy"
            alt="Drone sobrevoando paisagem natural"
            className="h-auto w-full object-cover" />

						<figcaption data-ev-id="ev_1c5b306d81" className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-canopy to-transparent p-6 font-mono text-xs text-mist">
							Ajudantes Caipora · em desenvolvimento
						</figcaption>
					</figure>
				</div>
			</div>
		</section>);

}