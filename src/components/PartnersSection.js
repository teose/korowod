import React from 'react';
import '../styles/PartnersSection.css';
import { partners } from '../data/content';

const PartnersSection = () => (
    <section id="partnerzy" className="section section--pas partners">
        <div className="container">
            <div className="etykieta">Partnerzy</div>
            <h2>Działamy razem z</h2>
            <div className="partners__grid">
                {partners.map((name) => (
                    <div className="partners__item" key={name}>{name}</div>
                ))}
            </div>
        </div>
    </section>
);

export default PartnersSection;
