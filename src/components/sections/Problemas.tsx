import { TriangleAlert, Map, LineChart } from 'lucide-react';

const campoImg = 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200&q=80';

const DORES = [
{
  icone: Map,
  titulo: 'Cada área pede uma estratégia',
  texto:
  'Solo, bioma, histórico de uso e pressão do entorno mudam de um lado da cerca para o outro. A receita que funcionou em um projeto costuma falhar no seguinte.'
},
{
  icone: TriangleAlert,
  titulo: 'O acompanhamento é caro e intermitente',
  texto:
  'Vistorias de campo são pontuais e custosas. Entre uma visita e outra, a área pode perder cobertura sem que ninguém registre.'
},
{
  icone: LineChart,
  titulo: 'Carbono e vegetação em planilhas separadas',
  texto:
  'Quem precisa relatar resultados ambientais e indicadores de carbono junta dados de fontes distintas, sem série histórica comparável.'
}];


export function Problema() {
  return (
    <section data-ev-id="ev_ab9c340c6d" id="problema" className="scroll-mt-20 border-b border-border bg-canopy">
			<div data-ev-id="ev_6793775ad1" className="mx-auto max-w-7xl px-5 py-24 lg:px-10 lg:py-32">
				<div data-ev-id="ev_5a77931139" className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
					<div data-ev-id="ev_c0909d666b" className="flex flex-col gap-6 lg:sticky lg:top-28">
						<span data-ev-id="ev_7f9217e750" className="font-mono text-[11px] uppercase tracking-[0.24em] text-lime">01 — O problema</span>
						<h2 data-ev-id="ev_44459ca632" className="font-display text-4xl leading-tight text-balance text-bone lg:text-5xl">
							Plantar é a parte fácil. Provar que a floresta voltou é que é difícil.
						</h2>
						<p data-ev-id="ev_7173a067cc" className="max-w-md text-pretty leading-relaxed text-mist">
							Projetos de recuperação exigem planejamento, acompanhamento recorrente e evidência técnica. Hoje essas três
							coisas vivem em ferramentas diferentes — e raramente conversam entre si.
						</p>
						<img data-ev-id="ev_92ca439689"
            src={campoImg}
            width={1184}
            height={880}
            loading="lazy"
            alt="Mãos segurando muda de planta com solo"
            className="mt-4 h-auto w-full rounded-xl border border-border object-cover" />

					</div>

					<ul data-ev-id="ev_9ab02aa93b" className="flex flex-col">
						{DORES.map((d, i) =>
            <li data-ev-id="ev_7aedde560c"
            key={d.titulo}
            className="group flex gap-6 border-t border-border py-10 last:border-b">

								<div data-ev-id="ev_6fb423955e" className="flex flex-col items-center gap-4">
									<span data-ev-id="ev_93dc9679d3" className="font-mono text-xs text-mist">0{i + 1}</span>
									<span data-ev-id="ev_bbdea0dc39" className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-moss text-lime transition-colors group-hover:border-lime/50">
										<d.icone className="size-5" />
									</span>
								</div>
								<div data-ev-id="ev_a7f8ee5d92" className="flex flex-col gap-3">
									<h3 data-ev-id="ev_e85db2bd70" className="font-display text-2xl text-bone">{d.titulo}</h3>
									<p data-ev-id="ev_3f244f98a5" className="text-pretty leading-relaxed text-mist">{d.texto}</p>
								</div>
							</li>
            )}
					</ul>
				</div>
			</div>
		</section>);

}