import './Header.css';

function Header() {
    return (
        <header>
            <div className="header">
                <nav className="menu-container">
                    <ul className="menu">
                        <li>
                            <a href="/" className="menu-link menu-link-1">
                                <h2>Inicio</h2>
                            </a>
                        </li>

                        <li>
                            <a href="/carta/" className="menu-link menu-link-2">
                                <h2>Carta</h2>
                            </a>
                        </li>
                        <li>
                            <a href="/nosotros/" className="menu-link menu-link-3">
                                <h2>Nosotros</h2>
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Header;
