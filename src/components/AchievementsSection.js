import React from 'react';
import '../styles/AchievmentsSection.css';
import SectionHeading from './SectionHeading';
import { projects, timeline } from '../data/content';

const AchievementsSection = () => (
    <section id="projekty" className="section projects">
        <div className="container">
            <SectionHeading
                label="Zrealizowane projekty"
                title="Co już zrobiliśmy"
                lead="Wybrane wydarzenia i warsztaty, które przygotowaliśmy sami albo z partnerami."
            />
            <div className="projects__grid">
                {projects.map((p) => (
                    <article className="projects__card" key={p.title}>
                        <img
                            src={p.image}
                            alt={p.alt}
                            loading="lazy"
                            style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
                        />
                        <div className="projects__body">
                            <span className={`projects__tag projects__tag--${p.tone}`}>{p.tag}</span>
                            <h3>{p.title}</h3>
                            <div className="projects__meta">{p.meta}</div>
                            <p>{p.text}</p>
                        </div>
                    </article>
                ))}
            </div>
            <ul className="timeline">
                {timeline.map((t) => (
                    <li key={t.date + t.title}>
                        <span className="timeline__date">{t.date}</span>
                        <span className="timeline__text"><strong>{t.title}</strong> — {t.text}</span>
                    </li>
                ))}
            </ul>
        </div>
    </section>
);

export default AchievementsSection;
