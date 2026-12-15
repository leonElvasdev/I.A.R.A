import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const RECEITAS = [
{ titulo: 'Assinatura da plataforma', texto: 'Acesso ao software e às ferramentas de análise de dados ambientais.' },
{ titulo: 'Serviços de análise ambiental', texto: 'Diagnósticos, mapas e relatórios técnicos sob demanda.' },
{ titulo: 'Projetos personalizados', texto: 'Acompanhamento de áreas conforme a necessidade de cada cliente.' },
{ titulo: 'Serviços de mapeamento', texto: 'Monitoramento por satélite e, futuramente, por drones.' },
{ titulo: 'Relatórios de carbono', texto: 'Mensuração de emissões, estoque e remoção conforme metodologia aplicável.' },
{ titulo: 'Parcerias de pesquisa', texto: 'Desenvolvimento e validação de tecnologias com universidades e centros de pesquisa.' }];


const PUBLICOS = [
{ fase: 'Inicial', itens: ['Consultorias ambientais', 'Empresas executoras de PRAD'] },
{ fase: 'Expansão', itens: ['Empresas com metas de descarbonização', 'Órgãos públicos', 'Instituições de pesquisa'] },
{ fase: 'Futuro', itens: ['Produtores rurais', 'ONGs e organizações de conservação'] }];


export function Modelo() {
  return (
    <section data-ev-id="ev_4553675f86" id="modelo" className="scroll-mt-20 bg-canopy">
			<div data-ev-id="ev_0500766444" className="mx-auto max-w-7xl px-5 py-24 lg:px-10 lg:py-32">
				<div data-ev-id="ev_5863171989" className="flex max-w-2xl flex-col gap-6">
					<span data-ev-id="ev_743e156aec" className="font-mono text-[11px] uppercase tracking-[0.24em] text-lime">05 — Modelo de negócio</span>
					<h2 data-ev-id="ev_5236825666" className="font-display text-4xl leading-tight text-balance text-bone lg:text-5xl">
						B2B e B2G, começando por quem já monitora áreas todo mês.
					</h2>
				</div>

				<div data-ev-id="ev_4e8ee2ab05" className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
					<div data-ev-id="ev_c4b5a81f60" className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
						{RECEITAS.map((r) =>
            <div data-ev-id="ev_a70e945eb7" key={r.titulo} className="flex flex-col gap-2 bg-bark p-7">
								<h3 data-ev-id="ev_93c76cdcbd" className="text-bone">{r.titulo}</h3>
								<p data-ev-id="ev_146708f012" className="text-sm leading-relaxed text-mist">{r.texto}</p>
							</div>
            )}
					</div>

					<div data-ev-id="ev_e932fb4a07" className="flex flex-col gap-4">
						{PUBLICOS.map((p) =>
            <div data-ev-id="ev_f8b519dd5d" key={p.fase} className="rounded-xl border border-border bg-moss/50 p-7">
								<span data-ev-id="ev_c01026899d" className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime">{p.fase}</span>
								<ul data-ev-id="ev_2b5c2fcc74" className="mt-4 flex flex-col gap-2">
									{p.itens.map((i) =>
                <li data-ev-id="ev_c17ac0a8ca" key={i} className="text-sm text-bone">
											{i}
										</li>
                )}
								</ul>
							</div>
            )}
					</div>
				</div>

				<div data-ev-id="ev_a2559ca7f5" className="iara-grain mt-20 overflow-hidden rounded-2xl border border-lime/25 bg-gradient-to-br from-fern via-moss to-canopy">
					<div data-ev-id="ev_10ad7b56ea" className="flex flex-col gap-8 p-10 lg:flex-row lg:items-center lg:justify-between lg:p-16">
						<div data-ev-id="ev_5598403782" className="flex max-w-xl flex-col gap-4">
							<h2 data-ev-id="ev_c4e24a6001" className="font-display text-3xl leading-tight text-balance text-bone lg:text-4xl">
								Veja como fica o acompanhamento de uma área real.
							</h2>
							<p data-ev-id="ev_9d02d3cf42" className="leading-relaxed text-mist">
								A plataforma de demonstração reúne quatro projetos em biomas diferentes, com diagnóstico, série de
								cobertura vegetal, indicadores de carbono e relatórios.
							</p>
						</div>
						<Link data-ev-id="ev_1fe00ad03b"
            to="/app"
            className="group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-lime px-8 py-4 font-semibold text-canopy transition-colors hover:bg-bone">

							Abrir plataforma
							<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
						</Link>
					</div>
				</div>
			</div>
		</section>);

}