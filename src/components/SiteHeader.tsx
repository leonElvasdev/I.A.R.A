import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Logo } from '@/components/Logo';

const LINKS = [
{ href: '#problema', label: 'O problema' },
{ href: '#tecnologias', label: 'Tecnologias' },
{ href: '#etapas', label: 'Etapas' },
{ href: '#impacto', label: 'Impacto' },
{ href: '#modelo', label: 'Modelo' }];


export function SiteHeader() {
  const [aberto, setAberto] = useState(false);

  return (
    <header data-ev-id="ev_fa48c21ea6" className="sticky top-0 z-50 border-b border-border/70 bg-canopy/85 backdrop-blur-md">
      <div data-ev-id="ev_f32ec2a178" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 lg:px-12">
				<Logo />

				<nav data-ev-id="ev_e68d5e507e" className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
					{LINKS.map((l) =>
          <a data-ev-id="ev_19b21bee69"
          key={l.href}
          href={l.href}
          className="cursor-pointer text-sm text-mist transition-colors hover:text-bone">

							{l.label}
						</a>
          )}
					<Link data-ev-id="ev_94b93d117d"
          to="/app"
          className="group flex cursor-pointer items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-canopy transition-all hover:bg-bone">

						Abrir plataforma
						<ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
					</Link>
				</nav>

				<button data-ev-id="ev_8626a73fed"
        type="button"
        onClick={() => setAberto((v) => !v)}
        className="cursor-pointer rounded-md border border-border p-2 text-bone lg:hidden"
        aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={aberto}>

					{aberto ? <X className="size-5" /> : <Menu className="size-5" />}
				</button>
			</div>

			{aberto &&
      <nav data-ev-id="ev_8ee0eba902" className="flex flex-col gap-1 border-t border-border bg-bark px-5 py-4 lg:hidden" aria-label="Navegação móvel">
					{LINKS.map((l) =>
        <a data-ev-id="ev_f81235f674"
        key={l.href}
        href={l.href}
        onClick={() => setAberto(false)}
        className="cursor-pointer rounded-md px-2 py-3 text-sm text-mist hover:bg-moss hover:text-bone">

							{l.label}
						</a>
        )}
					<Link data-ev-id="ev_6eecaa71c8"
        to="/app"
        className="mt-2 cursor-pointer rounded-full bg-lime px-5 py-3 text-center text-sm font-semibold text-canopy">

						Abrir plataforma
					</Link>
				</nav>
      }
		</header>);

}