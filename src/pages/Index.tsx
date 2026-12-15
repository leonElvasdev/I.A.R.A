import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { Hero } from '@/components/sections/Hero';
import { Problema } from '@/components/sections/Problemas';
import { Tecnologias } from '@/components/sections/Tecnologia';
import { Etapas } from '@/components/sections/Etapas';
import { Impacto } from '@/components/sections/Impacto';
import { Modelo } from '@/components/sections/Modelo';

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'I.A.R.A. — Instituto Ambiental de Reflorestamento e Arborização',
  alternateName: 'I.A.R.A.',
  description:
  'Plataforma de monitoramento e recuperação de áreas degradadas que integra imagens de satélite, bases de dados ambientais, inteligência artificial e indicadores de carbono.',
  areaServed: 'BR',
  knowsAbout: ['Restauração ecológica', 'Monitoramento por satélite', 'Áreas degradadas', 'Pegada de carbono']
};

export default function Index() {
  return (
    <div data-ev-id="ev_e436f418fc" className="min-h-screen bg-canopy font-sans text-bone antialiased">
			<script data-ev-id="ev_85c15a2c2b" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
			<SiteHeader />
			<main data-ev-id="ev_088be1c77b">
				<Hero />
				<Problema />
				<Tecnologias />
				<Etapas />
				<Impacto />
				<Modelo />
			</main>
			<SiteFooter />
		</div>);

}