import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutGrid, FileText, ArrowLeft, Leaf } from 'lucide-react';
import { Logo } from '@/components/Logo';

const NAV = [
{ to: '/app', label: 'Painel de áreas', icon: LayoutGrid },
{ to: '/app/relatorios', label: 'Relatórios', icon: FileText }];


interface AppShellProps {
  titulo: string;
  subtitulo?: string;
  acao?: ReactNode;
  children: ReactNode;
}

export function AppShell({ titulo, subtitulo, acao, children }: AppShellProps) {
  const { pathname } = useLocation();

  return (
    <div data-ev-id="ev_69958ba9db" className="flex min-h-screen flex-col bg-canopy font-sans text-bone antialiased lg:flex-row">
			<aside data-ev-id="ev_dd588721ed" className="flex shrink-0 flex-col gap-8 border-b border-border bg-bark px-5 py-6 lg:w-64 lg:border-r lg:border-b-0 lg:px-6 lg:py-8">
				<Logo compact />

				<nav data-ev-id="ev_5b51d2851a" className="flex gap-2 lg:flex-col" aria-label="Navegação da plataforma">
					{NAV.map((n) => {
            const ativo = pathname === n.to || n.to === '/app' && pathname.startsWith('/app/areas');
            return (
              <Link data-ev-id="ev_6aa058b57f"
              key={n.to}
              to={n.to}
              className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
              ativo ? 'bg-lime/12 text-lime' : 'text-mist hover:bg-moss hover:text-bone'}`
              }
              aria-current={ativo ? 'page' : undefined}>

								<n.icon className="size-4" />
								{n.label}
							</Link>);

          })}
				</nav>

				<div data-ev-id="ev_6a1505e1e8" className="hidden flex-1 flex-col justify-end gap-4 lg:flex">
					<div data-ev-id="ev_578ff96140" className="rounded-lg border border-border bg-moss/50 p-4">
						<Leaf className="size-4 text-lime" />
						<p data-ev-id="ev_96fc20f57a" className="mt-3 text-xs leading-relaxed text-mist">
							Ambiente de demonstração. Os dados exibidos são fictícios e servem para ilustrar a entrega ao usuário.
						</p>
					</div>
					<Link data-ev-id="ev_6328250029" to="/" className="flex cursor-pointer items-center gap-2 text-xs text-mist hover:text-bone">
						<ArrowLeft className="size-3.5" />
						Voltar ao site
					</Link>
				</div>
			</aside>

			<main data-ev-id="ev_5c9a15289f" className="flex-1">
				<header data-ev-id="ev_172bb73025" className="iara-topo border-b border-border bg-bark/40">
					<div data-ev-id="ev_b8eeeacf3e" className="flex flex-col gap-4 px-5 py-8 sm:flex-row sm:items-end sm:justify-between lg:px-10">
						<div data-ev-id="ev_824ed87320" className="flex flex-col gap-2">
							<h1 data-ev-id="ev_098d1c5e54" className="font-display text-3xl text-balance text-bone lg:text-4xl">{titulo}</h1>
							{subtitulo && <p data-ev-id="ev_8ff757ab99" className="max-w-2xl text-sm text-pretty text-mist">{subtitulo}</p>}
						</div>
						{acao}
					</div>
				</header>
				<div data-ev-id="ev_23b77ed278" className="px-5 py-8 lg:px-10 lg:py-10">{children}</div>
			</main>
		</div>);

}