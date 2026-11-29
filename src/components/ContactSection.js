import React from 'react';
import '../styles/ContactSection.css';
import logo from '../assets/zdjecia/korowod-logo-rozeta.jpg';
import { contact } from '../data/content';

const ContactSection = () => (
    <>
        <div className="bordiura-krzyzykowa" aria-hidden="true"></div>
        <footer id="kontakt" className="footer">
            <div className="footer__grid container">
                <div>
                    <div className="footer__brand">
                        <img src={logo} alt="Rozeta — logo Fundacji Korowód" width="56" height="56" loading="lazy" />
                        <span>Fundacja Korowód</span>
                    </div>
                    <p className="footer__motto">Chronimy tradycję. Budujemy wspólnotę. Tworzymy kulturę.</p>
                    <p className="footer__small">
                        {contact.board.map((line) => <span key={line}>{line}<br /></span>)}
                    </p>
                </div>
                <div>
                    <h3 className="footer__label">Kontakt</h3>
                    <p>
                        <a href={`mailto:${contact.email}`}>{contact.email}</a><br />
                        <a href={contact.phoneHref}>{contact.phone}</a>
                    </p>
                </div>
                <div>
                    <h3 className="footer__label">Obserwuj</h3>
                    <p>
                        <a href={contact.facebook} target="_blank" rel="noopener noreferrer">Facebook</a><br />
                        Instagram: {contact.instagram}
                    </p>
                </div>
                <div>
                    <h3 className="footer__label">Dane fundacji</h3>
                    <p className="footer__muted">
                        {[...contact.address, ...contact.registry].map((line) => <span key={line}>{line}<br /></span>)}
                    </p>
                </div>
            </div>
            <div className="footer__bottom container">© {new Date().getFullYear()} Fundacja Korowód</div>
        </footer>
    </>
);

export default ContactSection;
