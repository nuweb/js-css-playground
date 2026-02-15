import { NavLink, Outlet } from 'react-router-dom';
import styles from './layout.module.css';

export default function Layout() {
  return (
    <div id="layout" className={styles.layout}>
      <header className={styles['header']}>
        <nav aria-label="Primary">
          <ul>
            <li>
              <NavLink to="/">Grid Layout</NavLink>
            </li>
            <li>
              <NavLink to="/flexbox">Flexbox Layout</NavLink>
            </li>
          </ul>
        </nav>
      </header>
      <main id="main-content" className={styles['main']}>
        <Outlet />
      </main>
      <footer className={styles['footer']}>
        <small>Welcome js-css-playground</small>
      </footer>
    </div>
  );
}
