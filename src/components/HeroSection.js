import React from 'react';
import '../styles/HeroSection.css';

const HeroSection = () => (
    <>
        <section id="top" className="hero">
            <div className="hero__inner container">
                <div className="hero__content">
                    <div className="hero__eyebrow">Fundacja Korowód · Lublin</div>
                    <h1>Kultura ludowa jako żywe narzędzie</h1>
                    <p>
                        Tworzymy warsztaty i wydarzenia, które przekazują wartości i umiejętności z tradycji:
                        wspólnotę, pracę głosu i rąk, uważność na przyrodę i rytm roku.
                    </p>
                    <div className="hero__actions">
                        <a className="btn btn--primary" href="#projekty">Poznaj nasze projekty</a>
                        <a className="btn btn--ghost-light" href="#o-nas">O fundacji</a>
                    </div>
                </div>
            </div>
        </section>
        <div className="bordiura-luki" aria-hidden="true"></div>
    </>
);

export default HeroSection;
