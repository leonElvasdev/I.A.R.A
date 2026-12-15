import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Satellite, Sprout, FileText, Bot, CircleAlert } from 'lucide-react';
import { AppShell } from '@/components/app/AppShell';
import { Grafico } from '@/components/app/Grafico';
import { getArea, STATUS_CLASS, STATUS_LABEL, type Ocorrencia } from '@/data/areas';

const nf = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });

const ICONE_OCORRENCIA: Record<Ocorrencia['tipo'], typeof Satellite> = {
  satelite: Satellite,
  campo: Sprout,
  drone: Bot,
  relatorio: FileText
};

export default function DetalheArea() {
  const { id } = useParams();
  const area = getArea(id);

  if (!area) {
    return (
      <AppShell titulo="Área não encontrada" subtitulo="O identificador informado não corresponde a nenhuma área.">
				<Link data-ev-id="ev_2d35ea9acc" to="/app" className="inline-flex cursor-pointer items-center gap-2 text-sm text-lime hover:underline">
					<ArrowLeft className="size-4" />
					Voltar ao painel
				</Link>
			</AppShell>);

  }

  const delta = Math.round((area.cobertura - area.coberturaInicial) * 10) / 10;

  const indicadores = [
  { rotulo: 'Área total', valor: `${nf.format(area.hectares)} ha` },
  { rotulo: 'Cobertura atual', valor: `${nf.format(area.cobertura)}%`, nota: `${delta >= 0 ? '+' : ''}${nf.format(delta)} pp no ano` },
  { rotulo: 'Sobrevivência', valor: area.sobrevivencia ? `${area.sobrevivencia}%` : '—' },
  { rotulo: 'Mudas implantadas', valor: area.mudas ? nf.format(area.mudas) : '—' },
  { rotulo: 'Estoque estimado', valor: `${nf.format(area.carbonoEstimado)} tCO₂e` },
  { rotulo: 'Última passagem', valor: area.ultimaPassagem }];


  return (
    <AppShell
      titulo={area.nome}
      subtitulo={`${area.municipio} · ${area.bioma} · ${area.cliente}`}
      acao={
      <div data-ev-id="ev_062b523ece" className="flex items-center gap-3">
					<span data-ev-id="ev_588eb636dd" className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase ${STATUS_CLASS[area.status]}`}>
						{STATUS_LABEL[area.status]}
					</span>
					<Link data-ev-id="ev_793a3cc11a"
        to="/app"
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-mist hover:border-lime/40 hover:text-bone">

						<ArrowLeft className="size-3.5" />
						Painel
					</Link>
				</div>
      }>

			<div data-ev-id="ev_bb73041211" className="flex flex-col gap-8">
				{area.status === 'alerta' &&
        <div data-ev-id="ev_a90ef531f7" className="flex items-start gap-4 rounded-xl border border-rust/40 bg-rust/10 p-5">
						<CircleAlert className="mt-0.5 size-5 shrink-0 text-rust" />
						<div data-ev-id="ev_03dcbcedb4" className="flex flex-col gap-1">
							<h2 data-ev-id="ev_e34bdca727" className="text-sm font-semibold text-bone">Alerta de perda de cobertura</h2>
							<p data-ev-id="ev_b7332d3d07" className="text-sm leading-relaxed text-mist">
								A série temporal indica redução da cobertura vegetal desde agosto. Vistoria de campo recomendada em até
								7 dias.
							</p>
						</div>
					</div>
        }

				<dl data-ev-id="ev_64556f9f7b" className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
					{indicadores.map((i) =>
          <div data-ev-id="ev_fedc8f2664" key={i.rotulo} className="flex flex-col gap-1 bg-bark p-5">
							<dt data-ev-id="ev_1a13ff765b" className="text-[11px] text-mist">{i.rotulo}</dt>
							<dd data-ev-id="ev_06dc32ba76" className="font-mono text-lg text-bone">{i.valor}</dd>
							{i.nota && <span data-ev-id="ev_4d2cb2124c" className="font-mono text-[10px] text-lime">{i.nota}</span>}
						</div>
          )}
				</dl>

				<div data-ev-id="ev_ee9724682a" className="grid gap-6 lg:grid-cols-2">
					<section data-ev-id="ev_245922e224" className="flex flex-col gap-5 rounded-xl border border-border bg-bark p-6">
						<h2 data-ev-id="ev_f30834b958" className="font-display text-xl text-bone">Cobertura vegetal (%)</h2>
						<Grafico serie={area.serie} chave="cobertura" cor={area.status === 'alerta' ? '#c4593a' : '#b9e04b'} />
					</section>
					<section data-ev-id="ev_fecd717575" className="flex flex-col gap-5 rounded-xl border border-border bg-bark p-6">
						<h2 data-ev-id="ev_e0b802d949" className="font-display text-xl text-bone">Estoque de carbono (tCO₂e)</h2>
						<Grafico serie={area.serie} chave="carbono" cor="#e2a04a" />
						<p data-ev-id="ev_a8baf3d16b" className="text-[11px] leading-relaxed text-mist">
							Estimativa baseada em fatores de expansão de biomassa. Não equivale a crédito de carbono certificado.
						</p>
					</section>
				</div>

				<div data-ev-id="ev_18167497ba" className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
					<section data-ev-id="ev_8bf0f31d6f" className="flex flex-col gap-5 rounded-xl border border-border bg-bark p-6">
						<h2 data-ev-id="ev_071715c179" className="font-display text-xl text-bone">Diagnóstico</h2>
						<p data-ev-id="ev_bc1195f5e3" className="leading-relaxed text-pretty text-mist">{area.diagnostico}</p>
						<div data-ev-id="ev_4c88006d5b" className="rounded-lg border border-border bg-moss/40 p-4">
							<span data-ev-id="ev_7794b08f81" className="font-mono text-[10px] uppercase tracking-wider text-lime">Solo</span>
							<p data-ev-id="ev_a95d6a9f6a" className="mt-1 text-sm text-bone">{area.solo}</p>
						</div>
						<h3 data-ev-id="ev_9f32296b42" className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-lime">Recomendações</h3>
						<ul data-ev-id="ev_1c175f4290" className="flex flex-col gap-3">
							{(area.recomendacoes ?? []).map((r, i) =>
              <li data-ev-id="ev_71ee4483c0" key={r} className="flex gap-3 text-sm leading-relaxed text-bone">
									<span data-ev-id="ev_b6e3dacaa9" className="font-mono text-xs text-mist">{String(i + 1).padStart(2, '0')}</span>
									{r}
								</li>
              )}
						</ul>
					</section>

					<section data-ev-id="ev_b657c4fccf" className="flex flex-col gap-5 rounded-xl border border-border bg-bark p-6">
						<h2 data-ev-id="ev_e446f56af9" className="font-display text-xl text-bone">Linha do tempo</h2>
						<ol data-ev-id="ev_db44c8f9a1" className="flex flex-col">
							{(area.ocorrencias ?? []).map((o) => {
                const Icone = ICONE_OCORRENCIA[o.tipo];
                return (
                  <li data-ev-id="ev_372fd21dd4" key={o.data + o.texto} className="flex gap-4 border-b border-border py-4 last:border-b-0">
										<span data-ev-id="ev_1981f8c0d2" className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-moss text-lime">
											<Icone className="size-4" />
										</span>
										<div data-ev-id="ev_73ea97ea7c" className="flex flex-col gap-1">
											<span data-ev-id="ev_355d4ecb0c" className="font-mono text-[10px] text-mist">{o.data}</span>
											<p data-ev-id="ev_a85411b6d7" className="text-sm leading-relaxed text-bone">{o.texto}</p>
										</div>
									</li>);

              })}
						</ol>
						<Link data-ev-id="ev_3d6fe77c06"
            to="/app/relatorios"
            className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-canopy transition-colors hover:bg-bone">

							<FileText className="size-4" />
							Gerar relatório da área
						</Link>
					</section>
				</div>
			</div>
		</AppShell>);

}