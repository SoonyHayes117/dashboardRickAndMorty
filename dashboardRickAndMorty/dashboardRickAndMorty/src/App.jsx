import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import CharactersPage from './pages/CharactersPage.jsx';
import EpisodesPage from './pages/EpisodesPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// Mapa de rotas da aplicação. O Layout envolve todas as telas (cabeçalho + rodapé).
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/personagens" replace />} />
        <Route path="personagens" element={<CharactersPage />} />
        <Route path="episodios" element={<EpisodesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
