import { Link } from 'react-router-dom';
import { ArrowRight, Satellite } from 'lucide-react';

const heroImg = 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80';

const METRICAS = [
{ valor: '1.041', unidade: 'ha', rotulo: 'em acompanhamento' },
{ valor: '4', unidade: 'projetos', rotulo: 'ativos na plataforma' },
{ valor: '921', unidade: 'tCO₂e', rotulo: 'estimativa de estoque' }];


export function Hero() {
  return (
    <section data-ev-id="ev_7c507cbad1" className="relative overflow-hidden border-b border-border">
			<img data-ev-id="ev_0da5c61d9f"
      src={heroImg}
      width={1920}
      height={1088}
      alt="Vista aérea da fronteira entre área desmatada e floresta preservada"
      loading="eager"
      className="absolute inset-0 size-full object-cover opacity-55" />

			<div data-ev-id="ev_3b9f441385" className="absolute inset-0 bg-gradient-to-b from-canopy/85 via-canopy/70 to-canopy" aria-hidden="true" />
			<div data-ev-id="ev_260544b401" className="iara-topo absolute inset-0 opacity-60" aria-hidden="true" />
			<div data-ev-id="ev_cdd813377c" className="absolute inset-x-0 top-0 h-28 overflow-hidden" aria-hidden="true">
				<div data-ev-id="ev_6ed3725c62" className="iara-scan h-px w-full bg-gradient-to-r from-transparent via-lime/60 to-transparent" />
			</div>

			<div data-ev-id="ev_cefe333380" className="relative mx-auto flex max-w-6xl flex-col gap-16 px-5 pt-20 pb-20 lg:px-12 lg:pt-24 lg:pb-24">
				<div data-ev-id="ev_2d4f6899fb" className="max-w-2xl">
					<span data-ev-id="ev_8961574c98" className="iara-rise inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-lime">
						<Satellite className="size-3.5" />
						Desmatamento · Diagnóstico · Restauração
					</span>

					<h1 data-ev-id="ev_35a7a2f4eb"
						className="iara-rise mt-7 font-display text-4xl leading-[1.02] text-balance text-bone sm:text-5xl lg:text-6xl"
          style={{ animationDelay: '120ms' }}>

						Recuperar uma área começa por{' '}
						<em data-ev-id="ev_b501cafe28" className="not-italic text-lime">enxergar</em> o que aconteceu com ela.
					</h1>

					<p data-ev-id="ev_9b7daa98e8"
						className="iara-rise mt-7 max-w-2xl text-base leading-relaxed text-pretty text-mist"
          style={{ animationDelay: '240ms' }}>

						O I.A.R.A. reúne imagens de satélite, bases ambientais e inteligência artificial para diagnosticar áreas
						degradadas, indicar a estratégia de recuperação mais adequada a cada bioma e acompanhar a evolução —
						incluindo indicadores de carbono.
					</p>

					<div data-ev-id="ev_d37bdd8c1b" className="iara-rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '340ms' }}>
						<Link data-ev-id="ev_1d41f84843"
            to="/app"
							className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-lime px-6 py-3.5 font-semibold text-canopy transition-colors hover:bg-bone">

							Explorar a plataforma
							<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
						</Link>
						<a data-ev-id="ev_2b1e07f70e"
            href="#problema"
							className="inline-flex cursor-pointer items-center justify-center rounded-full border border-border px-6 py-3.5 font-medium text-bone transition-colors hover:border-lime/50 hover:text-lime">

							Entender o problema
						</a>
					</div>
				</div>

				<dl data-ev-id="ev_acb9ecc9ca" className="iara-rise grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3" style={{ animationDelay: '460ms' }}>
					{METRICAS.map((m) =>
          <div data-ev-id="ev_4f835d69ad" key={m.rotulo} className="flex flex-col gap-1 bg-bark/80 p-6 backdrop-blur-sm">
							<dt data-ev-id="ev_5808c91965" className="order-2 text-sm text-mist">{m.rotulo}</dt>
							<dd data-ev-id="ev_fba06b3394" className="order-1 font-display text-4xl text-bone">
								{m.valor} <span data-ev-id="ev_c7e562d5b7" className="font-mono text-sm text-lime">{m.unidade}</span>
							</dd>
						</div>
          )}
				</dl>
			</div>
		</section>);

}