import type { PontoSerie } from '@/data/areas';

interface GraficoProps {
  serie: PontoSerie[];
  chave: 'cobertura' | 'carbono';
  cor?: string;
  altura?: number;
}

export function Grafico({ serie, chave, cor = '#b9e04b', altura = 180 }: GraficoProps) {
  const pontos = serie ?? [];
  if (pontos.length < 2) {
    return <p data-ev-id="ev_d940b161e9" className="text-sm text-mist">Série insuficiente para exibir o gráfico.</p>;
  }

  const largura = 600;
  const padY = 16;
  const valores = pontos.map((p) => p[chave]);
  const max = Math.max(...valores);
  const min = Math.min(...valores);
  const span = max - min || 1;

  const coords = pontos.map((p, i) => {
    const x = i / (pontos.length - 1) * largura;
    const y = padY + (1 - (p[chave] - min) / span) * (altura - padY * 2);
    return { x, y, p };
  });

  const linha = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const area = `${linha} L${largura},${altura} L0,${altura} Z`;
  const gradId = `grad-${chave}`;

  return (
    <figure data-ev-id="ev_ca3062dbb2" className="flex flex-col gap-3">
			<svg data-ev-id="ev_895f39e093"
      viewBox={`0 0 ${largura} ${altura}`}
      className="h-44 w-full"
      preserveAspectRatio="none"
      role="img"
      aria-label={`Evolução de ${chave} ao longo do período`}>

				<defs data-ev-id="ev_626732c5b9">
					<linearGradient data-ev-id="ev_f316ea3aba" id={gradId} x1="0" y1="0" x2="0" y2="1">
						<stop data-ev-id="ev_0972bb71d8" offset="0%" stopColor={cor} stopOpacity="0.35" />
						<stop data-ev-id="ev_15729480a2" offset="100%" stopColor={cor} stopOpacity="0" />
					</linearGradient>
				</defs>
				{[0.25, 0.5, 0.75].map((f) =>
        <line data-ev-id="ev_ea0bce20be" key={f} x1="0" x2={largura} y1={altura * f} y2={altura * f} stroke="#203328" strokeWidth="1" />
        )}
				<path data-ev-id="ev_a47ac34e79" d={area} fill={`url(#${gradId})`} />
				<path data-ev-id="ev_b1b2bce2ef" d={linha} fill="none" stroke={cor} strokeWidth="2" vectorEffect="non-scaling-stroke" />
				{coords.map((c) =>
        <circle data-ev-id="ev_115478a48a" key={c.p.mes} cx={c.x} cy={c.y} r="3" fill={cor} vectorEffect="non-scaling-stroke" />
        )}
			</svg>
			<div data-ev-id="ev_9cd93dc9fd" className="flex justify-between font-mono text-[10px] text-mist">
				{pontos.map((p) =>
        <span data-ev-id="ev_6d6b0d6b5b" key={p.mes}>{p.mes}</span>
        )}
			</div>
		</figure>);

}