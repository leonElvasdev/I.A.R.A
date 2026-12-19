import { useState } from 'react';
import { FileText, Check, Download } from 'lucide-react';
import { AppShell } from '@/components/app/AppShell';
import { AREAS } from '@/data/areas';

const BLOCOS = [
{ id: 'diagnostico', label: 'Diagnóstico da área', padrao: true },
{ id: 'cobertura', label: 'Série de cobertura vegetal', padrao: true },
{ id: 'carbono', label: 'Indicadores de carbono', padrao: true },
{ id: 'fauna', label: 'Fauna e flora registradas', padrao: false },
{ id: 'solo', label: 'Caracterização do solo', padrao: false },
{ id: 'recomendacoes', label: 'Recomendações técnicas', padrao: true },
{ id: 'ocorrencias', label: 'Linha do tempo de ocorrências', padrao: false }];


const EMITIDOS = [
{ nome: 'Vale do Sabiá — trimestral 3T/2026', data: '05/10/2026', paginas: 24 },
{ nome: 'Serra do Caipora — voo de mapeamento', data: '09/10/2026', paginas: 12 },
{ nome: 'Várzea do Iguape — revisão de carbono', data: '30/09/2026', paginas: 18 },
{ nome: 'Chapada das Aroeiras — diagnóstico preliminar', data: '03/10/2026', paginas: 31 }];


export default function Relatorios() {
  const [areaId, setAreaId] = useState(AREAS[0].id);
  const [selecionados, setSelecionados] = useState<string[]>(BLOCOS.filter((b) => b.padrao).map((b) => b.id));
  const [gerado, setGerado] = useState(false);

  const alternar = (id: string) => {
    setGerado(false);
    setSelecionados((prev) => prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]);
  };

  const area = AREAS.find((a) => a.id === areaId);

  return (
    <AppShell
      titulo="Relatórios"
      subtitulo="Monte o relatório técnico que será entregue ao cliente e consulte o histórico de emissões.">

			<div data-ev-id="ev_05d2c49e74" className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
				<section data-ev-id="ev_4488e7a9c0" className="flex flex-col gap-6 rounded-xl border border-border bg-bark p-7">
					<h2 data-ev-id="ev_1c1416f8f1" className="font-display text-2xl text-bone">Novo relatório</h2>

					<label data-ev-id="ev_c53f2e7e03" className="flex flex-col gap-2">
						<span data-ev-id="ev_5614c98901" className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">Área</span>
						<select data-ev-id="ev_dbf4c020ce"
            value={areaId}
            onChange={(e) => {
              setAreaId(e.target.value);
              setGerado(false);
            }}
            className="cursor-pointer rounded-lg border border-border bg-canopy px-4 py-3 text-sm text-bone focus:border-lime/50 focus:outline-none">

							{AREAS.map((a) =>
              <option data-ev-id="ev_499b91b624" key={a.id} value={a.id}>
									{a.nome} — {a.municipio}
								</option>
              )}
						</select>
					</label>

					<fieldset data-ev-id="ev_e8d57d78d6" className="flex flex-col gap-3">
						<legend data-ev-id="ev_59734f6333" className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-lime">Conteúdo</legend>
						{BLOCOS.map((b) => {
              const ativo = selecionados.includes(b.id);
              return (
                <button data-ev-id="ev_468a812b1f"
                key={b.id}
                type="button"
                onClick={() => alternar(b.id)}
                aria-pressed={ativo}
                className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                ativo ? 'border-lime/40 bg-lime/10 text-bone' : 'border-border text-mist hover:text-bone'}`
                }>

									<span data-ev-id="ev_b7bf72ac07"
                  className={`grid size-5 place-items-center rounded border ${
                  ativo ? 'border-lime bg-lime text-canopy' : 'border-border'}`
                  }>

										{ativo && <Check className="size-3.5" />}
									</span>
									{b.label}
								</button>);

            })}
					</fieldset>

					<button data-ev-id="ev_590e29f1a9"
          type="button"
          onClick={() => setGerado(true)}
          disabled={selecionados.length === 0}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-lime px-6 py-3.5 font-semibold text-canopy transition-colors hover:bg-bone disabled:cursor-not-allowed disabled:opacity-40">

						<FileText className="size-4" />
						Gerar relatório
					</button>

					{gerado && area &&
          <div data-ev-id="ev_ac0f56575a" className="iara-rise flex flex-col gap-2 rounded-lg border border-lime/30 bg-lime/5 p-5">
							<span data-ev-id="ev_c58ef12c86" className="font-mono text-[10px] uppercase tracking-wider text-lime">Pré-visualização</span>
							<p data-ev-id="ev_970f6f6ee9" className="text-sm text-bone">
								Relatório de {area.nome} com {selecionados.length} blocos · estimativa de{' '}
								{selecionados.length * 4 + 6} páginas.
							</p>
							<p data-ev-id="ev_ad37920d55" className="text-xs leading-relaxed text-mist">
								Nesta demonstração o documento não é exportado. Na versão comercial, o relatório é entregue em PDF com
								mapas, séries temporais e memorial de cálculo dos indicadores.
							</p>
						</div>
          }
				</section>

				<section data-ev-id="ev_da9bac8dbf" className="flex flex-col gap-4 rounded-xl border border-border bg-bark p-7">
					<h2 data-ev-id="ev_0a26cd19ed" className="font-display text-2xl text-bone">Emitidos recentemente</h2>
					<ul data-ev-id="ev_f9c6ebb930" className="flex flex-col">
						{EMITIDOS.map((r) =>
            <li data-ev-id="ev_a024c507e1" key={r.nome} className="flex items-center justify-between gap-4 border-b border-border py-4 last:border-b-0">
								<div data-ev-id="ev_0d82c7e181" className="flex flex-col gap-1">
									<span data-ev-id="ev_a1fb67ac1a" className="text-sm text-bone">{r.nome}</span>
									<span data-ev-id="ev_e0e832821b" className="font-mono text-[10px] text-mist">
										{r.data} · {r.paginas} páginas
									</span>
								</div>
								<span data-ev-id="ev_feed56cf65" className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-mist">
									<Download className="size-4" />
								</span>
							</li>
            )}
					</ul>
				</section>
			</div>
		</AppShell>);

}