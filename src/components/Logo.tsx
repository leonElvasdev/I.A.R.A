import { Link } from 'react-router-dom';

export function Logo({ compact = false }: {compact?: boolean;}) {
  return (
    <Link data-ev-id="ev_c7b528c603" to="/" className="group flex items-center gap-3 cursor-pointer" aria-label="I.A.R.A. — página inicial">
			<span data-ev-id="ev_d1d1f4d1fa" className="relative grid size-9 place-items-center rounded-full border border-lime/40 bg-lime/10">
				<span data-ev-id="ev_ecb487ccc4" className="absolute inset-0 rounded-full border border-lime/30 iara-pulse-ring" aria-hidden="true" />
				<svg data-ev-id="ev_ef80d98db4" viewBox="0 0 24 24" className="size-5 text-lime" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
					<path data-ev-id="ev_9771e66986" d="M12 21V9" strokeLinecap="round" />
					<path data-ev-id="ev_6b53b5031e" d="M12 13c0-4 3-7 7-7 0 4-3 7-7 7Z" strokeLinejoin="round" />
					<path data-ev-id="ev_074c6db62c" d="M12 16c0-3-2.4-5.5-5.5-5.5C6.5 13.5 8.9 16 12 16Z" strokeLinejoin="round" />
				</svg>
			</span>
			<span data-ev-id="ev_5346824f3d" className="flex flex-col leading-none">
				<span data-ev-id="ev_136f85e1c2" className="font-mono text-sm tracking-[0.34em] text-bone">I.A.R.A.</span>
				{!compact &&
        <span data-ev-id="ev_502325c2e7" className="mt-1 text-[10px] uppercase tracking-[0.18em] text-mist">Reflorestamento e arborização</span>
        }
			</span>
		</Link>);

}