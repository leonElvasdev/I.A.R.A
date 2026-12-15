import { Link } from 'react-router-dom';
import { Logo } from '@/components/Logo';

export function SiteFooter() {
  return (
    <footer data-ev-id="ev_640e39d8d3" className="border-t border-border bg-bark">
			<div data-ev-id="ev_a0014ae256" className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-16 lg:flex-row lg:justify-between lg:px-10">
				<div data-ev-id="ev_fb1433fc9a" className="flex max-w-sm flex-col gap-5">
					<Logo />
					<p data-ev-id="ev_e682e097b0" className="text-sm leading-relaxed text-mist">
						Instituto Ambiental de Reflorestamento e Arborização. Tecnologia para diagnosticar, recuperar e acompanhar
						áreas degradadas — com dados verificáveis.
					</p>
				</div>

				<div data-ev-id="ev_4d992269d1" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
					<div data-ev-id="ev_104db32f1d" className="flex flex-col gap-3">
						<h3 data-ev-id="ev_8559972086" className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">Solução</h3>
						<a data-ev-id="ev_5bbcbd2d58" href="#tecnologias" className="cursor-pointer text-sm text-mist hover:text-bone">Tecnologias</a>
						<a data-ev-id="ev_1ce29d86b1" href="#etapas" className="cursor-pointer text-sm text-mist hover:text-bone">Etapas de desenvolvimento</a>
						<Link data-ev-id="ev_3cf1feb776" to="/app" className="cursor-pointer text-sm text-mist hover:text-bone">Plataforma</Link>
						<Link data-ev-id="ev_bc20b54f22" to="/app/relatorios" className="cursor-pointer text-sm text-mist hover:text-bone">Relatórios</Link>
					</div>
					<div data-ev-id="ev_b71dbc7d2f" className="flex flex-col gap-3">
						<h3 data-ev-id="ev_ab50b05e29" className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">Contexto</h3>
						<a data-ev-id="ev_f59edf8481" href="#problema" className="cursor-pointer text-sm text-mist hover:text-bone">O problema</a>
						<a data-ev-id="ev_b86201741c" href="#impacto" className="cursor-pointer text-sm text-mist hover:text-bone">Impacto</a>
						<a data-ev-id="ev_874c070266" href="#modelo" className="cursor-pointer text-sm text-mist hover:text-bone">Modelo de negócio</a>
					</div>
					<div data-ev-id="ev_51e86cf17a" className="flex flex-col gap-3">
						<h3 data-ev-id="ev_3e96456a92" className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">Contato</h3>
						<a data-ev-id="ev_e2fe09c12b" href="mailto:iaraprojetojetoofc@gmail.com" className="cursor-pointer text-sm text-mist hover:text-bone">iaraprojetojetoofc@gmail.com</a>
						<span data-ev-id="ev_4b66959aaa" className="text-sm text-mist">Parcerias e pesquisa</span>
						<span data-ev-id="ev_11aa09a17a" className="text-sm text-mist">Brasil</span>
					</div>
				</div>
			</div>

			<div data-ev-id="ev_be543e95b2" className="border-t border-border/70">
				<div data-ev-id="ev_c37d5fe702" className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-mist sm:flex-row sm:items-center sm:justify-between lg:px-10">
					<span data-ev-id="ev_e70e357510">© {new Date().getFullYear()} I.A.R.A. Projeto em fase de pré-incubação.</span>
					<span data-ev-id="ev_6a2da20c87" className="font-mono">Indicadores apresentados são demonstrativos.</span>
				</div>
			</div>
		</footer>);

}