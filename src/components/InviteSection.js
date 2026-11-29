import React from 'react';
import '../styles/InviteSection.css';
import rozeta from '../assets/ornamenty/rozeta-jasna.svg';
import { contact } from '../data/content';

const InviteSection = () => (
    <section className="invite">
        <img className="invite__rozeta" src={rozeta} alt="" aria-hidden="true" />
        <div className="invite__inner container">
            <div className="invite__text">
                <h2>Zaproś nas do swojego projektu</h2>
                <p>
                    Przygotujemy warsztat lub wydarzenie dla szkoły, muzeum, festiwalu czy firmy.
                    Napisz, czego potrzebujesz.
                </p>
            </div>
            <a className="btn btn--primary invite__btn" href={`mailto:${contact.email}`}>Napisz do nas</a>
        </div>
    </section>
);

export default InviteSection;
