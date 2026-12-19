import { useState } from 'react';
import { MessageSquare, Satellite, Brain, Activity, Gauge, FileText, Check, Mail, ArrowRight } from 'lucide-react';

const PASSOS = [
{
  icone: MessageSquare,
  titulo: 'Primeiro contato e definição da área',
  resumo: 'Você nos apresenta a área e o objetivo do projeto.',
  descricao:
  'Entendemos o contexto: localização e tamanho da área, bioma, histórico de uso, exigências legais (como PRAD) e o que você precisa acompanhar. Com isso, definimos o escopo do serviço.',
  entregas: ['Delimitação da área de interesse', 'Escopo do monitoramento', 'Proposta comercial']
},
{
  icone: Satellite,
  titulo: 'Diagnóstico ambiental',
  resumo: 'Avaliamos as condições atuais da área com imagens de satélite e dados ambientais.',
  descricao:
  'Cruzamos imagens de satélite, séries históricas e bases públicas de vegetação, fauna, flora e solo para entender o estado de degradação e o que mudou na cobertura vegetal ao longo dos anos.',
  entregas: ['Mapa da área e da cobertura vegetal', 'Histórico de uso do solo', 'Caracterização ambiental']
},
{
  icone: Brain,
  titulo: 'Estratégia de recuperação',
  resumo: 'A inteligência artificial ajuda a indicar a estratégia mais adequada para aquela área.',
  descricao:
  'Comparando sua área com outras de características parecidas no banco de dados, o sistema apoia a definição das ações de recuperação. As recomendações servem de apoio à decisão técnica da sua equipe.',
  entregas: ['Recomendações técnicas', 'Áreas prioritárias de intervenção', 'Indicadores a acompanhar']
},
{
  icone: Activity,
  titulo: 'Monitoramento recorrente',
  resumo: 'Acompanhamos a evolução da área ao longo do processo de recuperação.',
  descricao:
  'A cada nova imagem de satélite, a plataforma atualiza a cobertura vegetal e emite alertas quando algo foge do esperado. Você acompanha tudo por aqui, neste painel. Futuramente, os drones Ajudantes Caipora complementarão o mapeamento em campo.',
  entregas: ['Acesso ao painel da área', 'Série temporal de cobertura vegetal', 'Alertas de perda de vegetação']
},
{
  icone: Gauge,
  titulo: 'Indicadores de carbono',
  resumo: 'Quando houver dados e metodologia adequados, estimamos o carbono da área.',
  descricao:
  'Acompanhamos indicadores de emissões, armazenamento e remoção de carbono conforme a metodologia aplicável. Importante: o monitoramento não gera créditos de carbono automaticamente — isso depende dos requisitos de cada programa de certificação.',
  entregas: ['Estimativa de estoque de carbono', 'Evolução da remoção ao longo do tempo', 'Memória de cálculo']
},
{
  icone: FileText,
  titulo: 'Relatórios e tomada de decisão',
  resumo: 'Você recebe relatórios com indicadores e recomendações para decidir os próximos passos.',
  descricao:
  'Os relatórios reúnem diagnóstico, mapas, indicadores e recomendações, prontos para apresentar a clientes, órgãos ambientais ou à diretoria. A periodicidade é definida conforme o seu projeto.',
  entregas: ['Relatórios técnicos periódicos', 'Indicadores de sobrevivência e cobertura', 'Recomendações atualizadas']
}];


const CONTRATACAO = [
{ titulo: 'Assinatura mensal', texto: 'Acesso contínuo à plataforma e ao monitoramento.' },
{ titulo: 'Por área monitorada', texto: 'Valor proporcional ao tamanho da área acompanhada.' },
{ titulo: 'Relatórios avulsos', texto: 'Contratação de diagnósticos ou relatórios específicos.' }];


export function PassoAPasso() {
  const [ativo, setAtivo] = useState(0);
  const passo = PASSOS[ativo];

  return (
    <section data-ev-id="ev_230ce2dd2b" className="flex flex-col gap-8 rounded-xl border border-border bg-bark p-6 lg:p-8" aria-labelledby="passo-a-passo-titulo">
			<div data-ev-id="ev_6df5e15772" className="flex flex-col gap-3">
				<span data-ev-id="ev_6066b6c5e6" className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">Para clientes interessados</span>
				<h2 data-ev-id="ev_bea6f513cd" id="passo-a-passo-titulo" className="font-display text-2xl text-balance text-bone lg:text-3xl">
					Como funciona o acompanhamento da sua área
				</h2>
				<p data-ev-id="ev_5734c02d7b" className="max-w-2xl text-sm leading-relaxed text-pretty text-mist">
					Do primeiro contato ao relatório final, veja o que acontece em cada etapa e o que você recebe. Clique em uma
					etapa para ver os detalhes.
				</p>
			</div>

			<div data-ev-id="ev_bc4cee82df" className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
				<ol data-ev-id="ev_24a5c6e892" className="flex flex-col gap-2">
					{PASSOS.map((p, i) => {
            const selecionado = i === ativo;
            const concluido = i < ativo;
            return (
              <li data-ev-id="ev_5650b7e247" key={p.titulo}>
								<button data-ev-id="ev_456057741e"
                type="button"
                onClick={() => setAtivo(i)}
                aria-current={selecionado ? 'step' : undefined}
                className={`flex w-full cursor-pointer items-center gap-4 rounded-lg border px-4 py-3.5 text-left transition-colors ${
                selecionado ?
                'border-lime/50 bg-lime/10' :
                'border-border hover:border-lime/30 hover:bg-moss/60'}`
                }>
                  
									<span data-ev-id="ev_e0bffe5e11"
                  className={`grid size-8 shrink-0 place-items-center rounded-full border font-mono text-xs ${
                  selecionado ?
                  'border-lime bg-lime text-canopy' :
                  concluido ?
                  'border-lime/40 text-lime' :
                  'border-border text-mist'}`
                  }>
                    
										{concluido ? <Check className="size-3.5" /> : i + 1}
									</span>
									<span data-ev-id="ev_218a2b2041" className="flex flex-col gap-0.5">
										<span data-ev-id="ev_00d02d0995" className={`text-sm font-medium ${selecionado ? 'text-bone' : 'text-bone/85'}`}>{p.titulo}</span>
										<span data-ev-id="ev_2c68de1707" className="text-xs text-mist">{p.resumo}</span>
									</span>
								</button>
							</li>);

          })}
				</ol>

				<div data-ev-id="ev_1ee313ca20" key={ativo} className="iara-rise flex flex-col gap-6 rounded-lg border border-border bg-moss/40 p-6">
					<div data-ev-id="ev_4910271257" className="flex items-center gap-4">
						<span data-ev-id="ev_f1fa28b58a" className="grid size-12 place-items-center rounded-full border border-lime/40 bg-lime/10 text-lime">
							<passo.icone className="size-5" />
						</span>
						<div data-ev-id="ev_ea716a3a8f" className="flex flex-col gap-1">
							<span data-ev-id="ev_2640682ad3" className="font-mono text-[10px] uppercase tracking-wider text-mist">
								Etapa {ativo + 1} de {PASSOS.length}
							</span>
							<h3 data-ev-id="ev_30884c6e30" className="font-display text-xl text-bone">{passo.titulo}</h3>
						</div>
					</div>

					<p data-ev-id="ev_9b4482cc9b" className="text-sm leading-relaxed text-pretty text-mist">{passo.descricao}</p>

					<div data-ev-id="ev_387156749f" className="flex flex-col gap-3">
						<h4 data-ev-id="ev_9285c75f76" className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">O que você recebe</h4>
						<ul data-ev-id="ev_578024f14a" className="flex flex-col gap-2">
							{passo.entregas.map((e) =>
              <li data-ev-id="ev_1331a9a237" key={e} className="flex items-start gap-2.5 text-sm text-bone">
									<Check className="mt-0.5 size-4 shrink-0 text-lime" />
									{e}
								</li>
              )}
						</ul>
					</div>

					<div data-ev-id="ev_14da16960b" className="mt-auto flex gap-3 border-t border-border pt-5">
						<button data-ev-id="ev_e9e704b17c"
            type="button"
            onClick={() => setAtivo((a) => Math.max(0, a - 1))}
            disabled={ativo === 0}
            className="cursor-pointer rounded-full border border-border px-4 py-2 text-xs text-mist transition-colors hover:text-bone disabled:cursor-not-allowed disabled:opacity-40">
              
							Anterior
						</button>
						{ativo < PASSOS.length - 1 ?
            <button data-ev-id="ev_26ebba4d20"
            type="button"
            onClick={() => setAtivo((a) => Math.min(PASSOS.length - 1, a + 1))}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-lime px-4 py-2 text-xs font-semibold text-canopy transition-colors hover:bg-bone">
              
								Próxima etapa
								<ArrowRight className="size-3.5" />
							</button> :

            <a data-ev-id="ev_8e3b6eea3a"
            href="mailto:iara.projeto.ofc14@gmail.com?subject=Quero%20acompanhar%20minha%20%C3%A1rea"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-lime px-4 py-2 text-xs font-semibold text-canopy transition-colors hover:bg-bone">
              
								<Mail className="size-3.5" />
								Falar com a equipe
							</a>
            }
					</div>
				</div>
			</div>

			<div data-ev-id="ev_758baef24c" className="flex flex-col gap-4 border-t border-border pt-6">
				<h3 data-ev-id="ev_4fd50d7ee3" className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">Formas de contratação</h3>
				<div data-ev-id="ev_39350c0b7c" className="grid gap-3 sm:grid-cols-3">
					{CONTRATACAO.map((c) =>
          <div data-ev-id="ev_1d0799f5e4" key={c.titulo} className="flex flex-col gap-1 rounded-lg border border-border p-4">
							<span data-ev-id="ev_2806bf38d6" className="text-sm font-medium text-bone">{c.titulo}</span>
							<span data-ev-id="ev_e25503803d" className="text-xs leading-relaxed text-mist">{c.texto}</span>
						</div>
          )}
				</div>
				<p data-ev-id="ev_3f67288167" className="text-xs text-mist">
					O modelo mais adequado é definido junto com você, conforme o tamanho da área e a necessidade do projeto.
				</p>
			</div>
		</section>);

}