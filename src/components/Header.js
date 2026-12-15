import React, { useState } from 'react';
import '../styles/Header.css';
import logo from '../assets/zdjecia/korowod-logo-rozeta.jpg';
import { navLinks } from '../data/content';

const Header = () => {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);

    return (
        <>
            <div className="wstazki" aria-hidden="true"></div>
            <header className="header">
                <div className="header__inner container">
                    <a className="header__brand" href="#top" onClick={close}>
                        <img src={logo} alt="Rozeta — logo Fundacji Korowód" width="52" height="52" />
                        <span>Fundacja Korowód</span>
                    </a>
                    <button
                        className="header__toggle"
                        type="button"
                        aria-expanded={open}
                        aria-controls="menu-glowne"
                        aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
                        onClick={() => setOpen(!open)}
                    >
                        <span className="header__toggle-bars" aria-hidden="true"></span>
                        <span className="header__toggle-text">{open ? 'Zamknij' : 'Menu'}</span>
                    </button>
                    <nav
                        id="menu-glowne"
                        className={`header__nav${open ? ' header__nav--open' : ''}`}
                        aria-label="Menu główne"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                className={`header__link${link.highlight ? ' header__link--highlight' : ''}`}
                                href={link.href}
                                onClick={close}
                            >
                                {link.label}
                            </a>
                        ))}
                        <a className="btn btn--primary header__cta" href="#kontakt" onClick={close}>
                            Współpraca
                        </a>
                    </nav>
                </div>
            </header>
        </>
    );
};

export default Header;
