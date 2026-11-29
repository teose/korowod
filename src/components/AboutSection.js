import React from 'react';
import '../styles/AboutSection.css';
import SectionHeading from './SectionHeading';
import spirala from '../assets/ornamenty/spirala.svg';
import obrzedWiosna from '../assets/zdjecia/obrzed-wiosna.jpg';
import { pillars } from '../data/content';

const AboutSection = () => (
    <section id="o-nas" className="section about">
        <div className="about__inner container">
            <div className="about__text">
                <SectionHeading
                    label="O nas"
                    title="Tradycja, z której można korzystać dziś"
                    lead="Fundacja Korowód realizuje projekty, w których dziedzictwo ludowe Słowian staje się źródłem wartości i praktycznych narzędzi: do budowania wspólnoty, wyrażania siebie i życia bliżej natury."
                />
                <ul className="about__pillars">
                    {pillars.map((p) => (
                        <li key={p.title}>
                            <img src={spirala} alt="" aria-hidden="true" />
                            <span><strong>{p.title}</strong> — {p.text}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="about__photo">
                <img
                    src={obrzedWiosna}
                    alt="Uczestniczka obrzędu wiosennego rzuca ziarno, za nią krąg ludzi w wiankach"
                    loading="lazy"
                />
            </div>
        </div>
    </section>
);

export default AboutSection;
