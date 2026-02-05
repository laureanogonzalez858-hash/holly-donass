import React from 'react';

const SubscriptionTiers: React.FC = () => {
    const tiers = [
        { name: 'Individual', price: '$14.99', features: ['4 Agentes Activos', 'Escudo de Atención', 'Garantía Funcional'], focus: 'Profesionales' },
        { name: 'Familia', price: '$29.99', features: ['Hasta 5 Usuarios', 'Biometría Infantil', 'Modo Tutor'], focus: 'Padres' },
        { name: 'B2B', price: 'Consultar', features: ['SLA de Resiliencia', 'Analytics de Burnout', 'Soporte 24/7'], focus: 'Empresas' },
    ];

    return (
        <div style={{ marginTop: '3rem' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', textAlign: 'center', marginBottom: '1.5rem' }}>Estructura de Resiliencia (Suscripción)</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                {tiers.map((tier, i) => (
                    <div key={i} className="calm-panel" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ fontSize: '0.7rem', color: 'var(--lumina-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{tier.focus}</div>
                        <h4 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{tier.name}</h4>
                        <div style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1.5rem' }}>{tier.price}</div>
                        <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.85rem', color: 'var(--lumina-muted)', flex: 1, marginBottom: '1.5rem' }}>
                            {tier.features.map((f, j) => (
                                <li key={j} style={{ marginBottom: '0.5rem' }}>• {f}</li>
                            ))}
                        </ul>
                        <button style={{
                            background: 'var(--lumina-text)',
                            color: 'var(--lumina-bg)',
                            border: 'none',
                            padding: '12px',
                            borderRadius: '12px',
                            fontWeight: 600,
                            cursor: 'pointer'
                        }}>
                            Seleccionar Plan
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SubscriptionTiers;
