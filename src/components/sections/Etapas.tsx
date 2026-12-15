const ETAPAS = [
{
  n: '01',
  titulo: 'Software e dados',
  texto:
  'Protótipo da plataforma com imagens de satélite e bases públicas. Testa a capacidade de cruzar e interpretar dados de áreas distintas e gerar os primeiros diagnósticos.',
  status: 'Em andamento'
},
{
  n: '02',
  titulo: 'Público-alvo e validação',
  texto:
  'Entrevistas com consultorias, empresas executoras, universidades e órgãos ambientais para entender quais informações importam e quanto valem.',
  status: 'Próxima'
},
{
  n: '03',
  titulo: 'Produto mínimo viável',
  texto:
  'Primeira versão comercial: diagnóstico da área, monitoramento por satélite, análise de dados e relatórios — com os indicadores de carbono que forem tecnicamente defensáveis.',
  status: 'Planejada'
},
{
  n: '04',
  titulo: 'Drones Ajudantes Caipora',
  texto:
  'Protótipos para mapeamento e, depois, plantio e irrigação. Só após a validação do software e da demanda.',
  status: 'Planejada'
},
{
  n: '05',
  titulo: 'Testes em campo',
  texto:
  'Sistema e drones testados em área degradada real: precisão do mapeamento, eficiência do plantio, irrigação e acompanhamento da recuperação.',
  status: 'Planejada'
}];


export function Etapas() {
  return (
    <section data-ev-id="ev_e99c0c32a8" id="etapas" className="scroll-mt-20 border-b border-border bg-canopy">
			<div data-ev-id="ev_96b59ffad9" className="mx-auto max-w-7xl px-5 py-24 lg:px-10 lg:py-32">
				<div data-ev-id="ev_90a02a8dd6" className="flex max-w-2xl flex-col gap-6">
					<span data-ev-id="ev_e32b590fc8" className="font-mono text-[11px] uppercase tracking-[0.24em] text-lime">03 — Desenvolvimento</span>
					<h2 data-ev-id="ev_c04ee9971f" className="font-display text-4xl leading-tight text-balance text-bone lg:text-5xl">
						Software primeiro. Hardware depois da prova.
					</h2>
					<p data-ev-id="ev_1f40fcd024" className="text-pretty leading-relaxed text-mist">
						Começar por dados e imagens já existentes reduz o investimento inicial e permite validar a necessidade do
						produto antes de construir drones e sensores.
					</p>
				</div>

				<ol data-ev-id="ev_1bec4c9833" className="mt-16 flex flex-col">
					{ETAPAS.map((e) =>
          <li data-ev-id="ev_d58fb632b3" key={e.n} className="group grid gap-4 border-t border-border py-9 last:border-b md:grid-cols-[6rem_1fr_9rem] md:items-start md:gap-8">
							<span data-ev-id="ev_231db17fbb" className="font-display text-4xl text-fern transition-colors group-hover:text-lime">{e.n}</span>
							<div data-ev-id="ev_bdec79a708" className="flex flex-col gap-2">
								<h3 data-ev-id="ev_b5332cbc81" className="font-display text-2xl text-bone">{e.titulo}</h3>
								<p data-ev-id="ev_0b11e631c3" className="max-w-2xl text-pretty leading-relaxed text-mist">{e.texto}</p>
							</div>
							<span data-ev-id="ev_3aa11a79b1"
            className={`justify-self-start rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider md:justify-self-end ${
            e.status === 'Em andamento' ?
            'border-lime/40 bg-lime/10 text-lime' :
            'border-border text-mist'}`
            }>

								{e.status}
							</span>
						</li>
          )}
				</ol>
			</div>
		</section>);

}