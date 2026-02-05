import React from 'react';

const AgentCouncil: React.FC = () => {
    const agents = [
        { name: 'Lógica', role: 'Domestic Logistics', accent: 'var(--lumina-accent-logic)', insight: '3 facturas pagas. Bóveda de legado digital: Encriptada.' },
        { name: 'Eudaimonia', role: 'Behavioral Psychology', accent: 'var(--lumina-accent-eudaimonia)', insight: 'Estado Dopamina: Saturado. Sugerencia: 15min de luz solar.' },
        { name: 'Aurelio', role: 'Attention Curation', accent: 'var(--lumina-accent-aurelius)', insight: 'Escudo Activo. 2h de scrolleo interceptadas hoy.' },
        { name: 'Hermes', role: 'Financial Intel', accent: 'var(--lumina-accent-hermes)', insight: 'Ahorro proyectado: $42.00 (Limpieza de suscripciones).' },
    ];

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            {agents.map((agent, i) => (
                <div key={i} className="agent-bubble" style={{ borderLeft: `4px solid ${agent.accent}` }}>
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <strong style={{ fontSize: '0.8rem', color: agent.accent }}>{agent.name}</strong>
                            <span style={{ fontSize: '0.6rem', color: 'var(--lumina-muted)', textTransform: 'uppercase' }}>{agent.role}</span>
                        </div>
                        <p style={{ fontSize: '0.75rem', marginTop: '0.5rem', lineHeight: '1.3' }}>{agent.insight}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default AgentCouncil;
