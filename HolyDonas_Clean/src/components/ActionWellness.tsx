import React from 'react';

const ActionWellness: React.FC = () => {
    return (
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: '#00ff88' }}>🌿</span> Touch Grass Protocol
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Combatiendo el burnout digital mediante acción física real.
            </p>

            <div style={{
                padding: '1.2rem',
                background: 'linear-gradient(135deg, rgba(0, 255, 136, 0.1), rgba(0, 242, 255, 0.05))',
                borderLeft: '4px solid #00ff88',
                borderRadius: '8px',
                marginBottom: '1rem'
            }}>
                <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 800, marginBottom: '0.3rem', color: '#00ff88' }}>
                    Misión Actual
                </div>
                <div style={{ fontWeight: 600 }}>15 min de luz solar directa</div>
                <div style={{ fontSize: '0.8rem', marginTop: '0.4rem', color: 'var(--text-main)' }}>
                    Deja el teléfono en modo "Nodus Sync" y sal al exterior.
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
                <div style={{ background: 'var(--glass-bg)', padding: '1rem', borderRadius: '12px', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.2rem' }}>📵</div>
                    <div style={{ fontSize: '0.7rem', marginTop: '0.5rem' }}>Dopamine Detox</div>
                </div>
                <div style={{ background: 'var(--glass-bg)', padding: '1rem', borderRadius: '12px', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.2rem' }}>🧘</div>
                    <div style={{ fontSize: '0.7rem', marginTop: '0.5rem' }}>Respiro Profundo</div>
                </div>
            </div>
        </div>
    );
};

export default ActionWellness;
