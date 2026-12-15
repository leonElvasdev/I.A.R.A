/**
 * ⚠️ ROUTING RULES:
 * - Router is in main.tsx. Do NOT add another <BrowserRouter> here or anywhere.
 * - Use <Routes> + <Route> components ONLY. Do NOT use useRoutes().
 * - STATIC IMPORTS ONLY — no React.lazy() or dynamic import().
 */
import { Routes, Route } from 'react-router-dom';
import Index from '@/pages/Index';
import Painel from '@/pages/app/Painel';
import DetalheArea from '@/pages/app/DetalheArea';
import Relatorios from '@/pages/app/Relatorios';

export default function App() {
	return (
		<Routes>
			<Route path="/" element={<Index />} />
			<Route path="/app" element={<Painel />} />
			<Route path="/app/areas/:id" element={<DetalheArea />} />
			<Route path="/app/relatorios" element={<Relatorios />} />
		</Routes>
	);
}
