import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, TrendingUp, TrendingDown, MapPin, X } from 'lucide-react';
import { AppShell } from '@/components/app/AppShell';
import { Grafico } from '@/components/app/Grafico';
import { PassoAPasso } from '@/components/app/PassoAPasso';
import { AREAS, STATUS_CLASS, STATUS_LABEL, TOTAIS, type StatusArea } from '@/data/areas';

const FILTROS: Array<{id: 'todos' | StatusArea;label: string;}> = [
{ id: 'todos', label: 'Todas' },
{ id: 'diagnostico', label: 'Diagnóstico' },
{ id: 'implantacao', label: 'Implantação' },
{ id: 'monitoramento', label: 'Monitoramento' },
{ id: 'alerta', label: 'Alerta' }];


const nf = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });

export default function Painel() {
  const [filtro, setFiltro] = useState<'todos' | StatusArea>('todos');
  const [busca, setBusca] = useState('');

  const areas = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return AREAS.filter((a) => filtro === 'todos' || a.status === filtro).filter(
      (a) =>
      !termo ||
      a.nome.toLowerCase().includes(termo) ||
      a.municipio.toLowerCase().includes(termo) ||
      a.bioma.toLowerCase().includes(termo)
    );
  }, [filtro, busca]);
	const filtrosAtivos = filtro !== 'todos' || busca.trim().length > 0;

  const resumo = [
  { rotulo: 'Área acompanhada', valor: `${nf.format(TOTAIS.hectares)} ha` },
  { rotulo: 'Projetos ativos', valor: String(TOTAIS.projetos) },
  { rotulo: 'Mudas implantadas', valor: nf.format(TOTAIS.mudas) },
  { rotulo: 'Estoque estimado', valor: `${nf.format(TOTAIS.carbono)} tCO₂e` }];


  return (
    <AppShell
      titulo="Painel de áreas"
      subtitulo="Diagnóstico, cobertura vegetal e indicadores de carbono das áreas sob acompanhamento."
      acao={
      <div data-ev-id="ev_f3a050e437" className="relative">
					<Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-mist" />
					<input data-ev-id="ev_e0490beacd"
        type="search"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        placeholder="Buscar área, município ou bioma"
        aria-label="Buscar área"
						className="w-full rounded-full border border-border bg-bark py-2.5 pr-10 pl-10 text-sm text-bone placeholder:text-mist/70 focus:border-lime/50 focus:outline-none sm:w-80" />
					{busca && <button
						type="button"
						onClick={() => setBusca('')}
						aria-label="Limpar busca"
						className="absolute top-1/2 right-3 -translate-y-1/2 text-mist transition-colors hover:text-bone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
					>
						<X className="size-4" />
					</button>}

				</div>
      }>

			<div data-ev-id="ev_3acf50c98d" className="flex flex-col gap-10">
				<PassoAPasso />
				<dl data-ev-id="ev_8a7865f96e" className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
					{resumo.map((r) =>
          <div data-ev-id="ev_7e17af609a" key={r.rotulo} className="flex flex-col gap-1 bg-bark p-6">
							<dt data-ev-id="ev_0dcf8507be" className="order-2 text-xs text-mist">{r.rotulo}</dt>
							<dd data-ev-id="ev_cd7f8ad9ea" className="order-1 font-display text-3xl text-bone">{r.valor}</dd>
						</div>
          )}
				</dl>

				<div data-ev-id="ev_d1ed93c2e9" className="flex flex-wrap gap-2">
					{FILTROS.map((f) =>
          <button data-ev-id="ev_784fd5f581"
          key={f.id}
          type="button"
          onClick={() => setFiltro(f.id)}
							aria-pressed={filtro === f.id}
          className={`cursor-pointer rounded-full border px-4 py-2 text-xs transition-colors ${
          filtro === f.id ?
          'border-lime bg-lime text-canopy' :
          'border-border text-mist hover:border-lime/40 hover:text-bone'}`
          }>

							{f.label}
						</button>
          )}
				</div>
				<p className="-mt-6 text-sm text-mist" aria-live="polite" aria-atomic="true">
					{areas.length} {areas.length === 1 ? 'área encontrada' : 'áreas encontradas'}
				</p>

				{areas.length === 0 ?
				<div data-ev-id="ev_3c2edcadb2" className="rounded-xl border border-border bg-bark px-6 py-12 text-center">
						<p className="font-display text-xl text-bone">Nenhuma área encontrada</p>
						<p className="mt-2 text-sm text-mist">Tente outro termo ou remova os filtros para ver todas as áreas.</p>
						{filtrosAtivos && <button
							type="button"
							onClick={() => { setBusca(''); setFiltro('todos'); }}
							className="mt-5 rounded-full border border-border px-4 py-2 text-sm text-bone transition-colors hover:border-lime/50 hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
						>
							Limpar busca e filtros
						</button>}
					</div> :

        <div data-ev-id="ev_ff7fb7546f" className="grid gap-5 lg:grid-cols-2">
						{areas.map((a) => {
            const delta = Math.round((a.cobertura - a.coberturaInicial) * 10) / 10;
            const subiu = delta >= 0;
            return (
              <Link data-ev-id="ev_3017bc9531"
              key={a.id}
              to={`/app/areas/${a.id}`}
              className="group flex cursor-pointer flex-col gap-5 rounded-xl border border-border bg-bark p-6 transition-colors hover:border-lime/40">

									<div data-ev-id="ev_03eebe84e6" className="flex items-start justify-between gap-4">
										<div data-ev-id="ev_b359cb3711" className="flex flex-col gap-1.5">
											<h2 data-ev-id="ev_419740e00f" className="font-display text-2xl text-bone group-hover:text-lime">{a.nome}</h2>
											<p data-ev-id="ev_369a97f728" className="flex items-center gap-1.5 text-xs text-mist">
												<MapPin className="size-3.5" />
												{a.municipio} · {a.bioma} · {nf.format(a.hectares)} ha
											</p>
										</div>
										<span data-ev-id="ev_225d825699" className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[10px] uppercase ${STATUS_CLASS[a.status]}`}>
											{STATUS_LABEL[a.status]}
										</span>
									</div>

									<Grafico serie={a.serie} chave="cobertura" cor={a.status === 'alerta' ? '#c4593a' : '#b9e04b'} />

									<dl data-ev-id="ev_a165c97135" className="grid grid-cols-3 gap-4 border-t border-border pt-4">
										<div data-ev-id="ev_eee682e8a1" className="flex flex-col gap-0.5">
											<dt data-ev-id="ev_1e16857a0e" className="text-[11px] text-mist">Cobertura</dt>
											<dd data-ev-id="ev_0133d5b823" className="flex items-center gap-1.5 font-mono text-sm text-bone">
												{nf.format(a.cobertura)}%
												<span data-ev-id="ev_3c597bac32" className={subiu ? 'text-lime' : 'text-rust'}>
													{subiu ? <TrendingUp className="size-3.5" /> : <TrendingDown className="size-3.5" />}
												</span>
												<span data-ev-id="ev_9ba38e1f23" className={`text-[11px] ${subiu ? 'text-lime' : 'text-rust'}`}>
													{subiu ? '+' : ''}
													{nf.format(delta)}
												</span>
											</dd>
										</div>
										<div data-ev-id="ev_dd830fee14" className="flex flex-col gap-0.5">
											<dt data-ev-id="ev_76d88f6adc" className="text-[11px] text-mist">Sobrevivência</dt>
											<dd data-ev-id="ev_f5548b686d" className="font-mono text-sm text-bone">{a.sobrevivencia ? `${a.sobrevivencia}%` : '—'}</dd>
										</div>
										<div data-ev-id="ev_20c6bfb72f" className="flex flex-col gap-0.5">
											<dt data-ev-id="ev_a9d88f6002" className="text-[11px] text-mist">Carbono</dt>
											<dd data-ev-id="ev_ce4b0088d5" className="font-mono text-sm text-bone">{nf.format(a.carbonoEstimado)} tCO₂e</dd>
										</div>
									</dl>
								</Link>);

          })}
					</div>
        }
			</div>
		</AppShell>);

}