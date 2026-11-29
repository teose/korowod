import React from 'react';
import separator from '../assets/ornamenty/separator.svg';

const SectionHeading = ({ label, title, lead, center = false }) => (
    <div className={`section-heading${center ? ' section-heading--center' : ''}`}>
        <img className="section-heading__separator" src={separator} alt="" aria-hidden="true" />
        <div className="etykieta">{label}</div>
        <h2>{title}</h2>
        {lead && <p className="lead">{lead}</p>}
    </div>
);

export default SectionHeading;
