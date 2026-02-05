import React from 'react';

const FrictionManager: React.FC = () => {
    const subs = [
        { name: 'Streaming Bundle', cost: 15.99, status: 'Active' },
        { name: 'Gym Membership', cost: 45.00, status: 'Idle' },
        { name: 'Cloud Storage', cost: 2.99, status: 'Active' },
    ];

    const totalNoise = subs.reduce((acc, curr) => acc + curr.cost, 0);

    return (
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: 'var(--accent)' }}>󱐋</span> Friction Manager
            </h3>
            <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Fuga de Capital Mensual</div>
                <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent)' }}>${totalNoise.toFixed(2)}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {subs.map((sub, i) => (
                    <div key={i} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.8rem',
                        background: 'rgba(255,255,255,0.02)',
                        borderRadius: '8px'
                    }}>
                        <div>
                            <div style={{ fontSize: '0.9rem' }}>{sub.name}</div>
                            <div style={{ fontSize: '0.7rem', color: sub.status === 'Idle' ? '#ff4d4d' : 'var(--text-muted)' }}>
                                {sub.status === 'Idle' ? '⚠️ Sin uso detectado' : 'Uso optimizado'}
                            </div>
                        </div>
                        <div style={{ fontWeight: 600 }}>${sub.cost}</div>
                    </div>
                ))}
            </div>
            <button className="glow-btn" style={{ width: '100%', marginTop: '1.5rem', borderColor: 'var(--accent)', color: 'var(--accent)' }}>
                Limpiar Ruido Digital
            </button>
        </div>
    );
};

export default FrictionManager;
