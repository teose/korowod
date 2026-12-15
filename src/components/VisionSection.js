import React from 'react';
import '../styles/VisionSection.css';
import SectionHeading from './SectionHeading';
import romb from '../assets/ornamenty/romb-kratka.svg';
import { ways } from '../data/content';

const VisionSection = () => (
    <section id="jak-dzialamy" className="section section--pas ways">
        <div className="container">
            <SectionHeading
                center
                label="Jak działamy"
                title="Cztery drogi do tradycji"
                lead="Każdy projekt łączy kilka z tych form. Dobieramy je do miejsca, grupy i celu: od jednodniowego warsztatu po wielodniowe wydarzenie."
            />
            <div className="ways__grid">
                {ways.map((w) => (
                    <div className="ways__card" key={w.title}>
                        <img src={romb} alt="" aria-hidden="true" />
                        <h3>{w.title}</h3>
                        <p>{w.text}</p>
                        {w.link && <a className="ways__link" href={w.link.href}>{w.link.label} →</a>}
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default VisionSection;
