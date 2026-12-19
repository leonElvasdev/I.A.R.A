const INDICADORES = [
'Área monitorada',
'Área em processo de recuperação',
'Projetos acompanhados',
'Mudas e sementes utilizadas',
'Taxa de sobrevivência da vegetação',
'Evolução da cobertura vegetal',
'Redução de tempo e custo de monitoramento',
'Carbono armazenado ou removido*',
'Emissões de GEE associadas¹'];


export function Impacto() {
  return (
    <section data-ev-id="ev_1c5b69266e" id="impacto" className="scroll-mt-20 border-b border-border bg-bark">
			<div data-ev-id="ev_dd47f01c90" className="mx-auto grid max-w-7xl gap-16 px-5 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
				<div data-ev-id="ev_9ccd9f821d" className="flex flex-col gap-6">
					<span data-ev-id="ev_65fd1dc831" className="font-mono text-[11px] uppercase tracking-[0.24em] text-lime">04 — Impacto</span>
					<h2 data-ev-id="ev_e830202bc7" className="font-display text-4xl leading-tight text-balance text-bone lg:text-5xl">
						Impacto que pode ser conferido, não apenas narrado.
					</h2>
					<p data-ev-id="ev_5823552b63" className="text-pretty leading-relaxed text-mist">
						O objetivo é contribuir para a recuperação de áreas degradadas, a conservação da biodiversidade e o uso mais
						eficiente dos recursos destinados à restauração — com indicadores definidos conforme o tipo de projeto e a
						disponibilidade de dados.
					</p>
					<div data-ev-id="ev_370626cc4e" className="mt-2 flex flex-col gap-3 rounded-xl border border-clay/30 bg-clay/5 p-6">
						<h3 data-ev-id="ev_613100de18" className="font-mono text-[11px] uppercase tracking-[0.2em] text-clay">Nota técnica</h3>
						<p data-ev-id="ev_7fb66cb244" className="text-sm leading-relaxed text-mist">
							* Estimativas de carbono dependem de metodologia e dados adequados. <br data-ev-id="ev_df6984e6b3" />
							¹ Conforme o escopo de mensuração adotado. <br data-ev-id="ev_0b351f767f" />
							A geração de créditos de carbono não é resultado automático do monitoramento: depende dos requisitos de
							cada metodologia e programa de certificação.
						</p>
					</div>
				</div>

				<ul data-ev-id="ev_55da334f35" className="flex flex-col gap-px overflow-hidden rounded-xl border border-border bg-border">
					{INDICADORES.map((i, idx) =>
          <li data-ev-id="ev_e945cf2a58" key={i} className="flex items-center gap-4 bg-bark px-6 py-4 transition-colors hover:bg-moss">
							<span data-ev-id="ev_02dedcd5c9" className="font-mono text-xs text-lime">{String(idx + 1).padStart(2, '0')}</span>
							<span data-ev-id="ev_d8a9f0fa2a" className="text-bone">{i}</span>
						</li>
          )}
				</ul>
			</div>
		</section>);

}