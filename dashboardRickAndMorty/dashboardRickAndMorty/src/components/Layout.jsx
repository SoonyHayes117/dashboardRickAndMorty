import { NavLink, Outlet } from 'react-router-dom';
import { Tv, Users } from 'lucide-react';
import portalLogo from '../assets/portal.svg';
import './Layout.css';

const NAV_ITEMS = [
  { to: '/personagens', label: 'Personagens', icon: Users },
  { to: '/episodios', label: 'Episódios', icon: Tv },
];

// Estrutura comum às telas: cabeçalho com navegação, conteúdo (Outlet) e rodapé.
export default function Layout() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="topbar">
        <div className="topbar__inner container">
          <NavLink to="/personagens" className="brand" aria-label="Rick and Morty Dashboard — início">
            <img src={portalLogo} alt="" className="brand__logo" width="40" height="40" />
            <span className="brand__text">
              <span className="brand__title">Rick and Morty</span>
              <span className="brand__subtitle">Dashboard multiversal</span>
            </span>
          </NavLink>

          <nav aria-label="Navegação principal">
            <ul className="nav">
              {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                <li key={to}>
                  <NavLink to={to} className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}>
                    <Icon size={18} aria-hidden="true" />
                    <span>{label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="conteudo" className="container main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <span>
            Dados fornecidos em tempo real pela{' '}
            <a href="https://rickandmortyapi.com/" target="_blank" rel="noreferrer">
              Rick and Morty API
            </a>
            .
          </span>
          <span className="footer__muted">Projeto acadêmico sem fins comerciais.</span>
        </div>
      </footer>
    </div>
  );
}
