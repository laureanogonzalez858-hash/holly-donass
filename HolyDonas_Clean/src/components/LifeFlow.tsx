import React from 'react';

const LifeFlow: React.FC = () => {
    const flowSteps = [
        { time: '08:00', title: 'Misión: Escape de Cama', desc: 'Reto físico completado. Teléfono bloqueado hasta contacto con luz solar.', icon: '☀️' },
        { time: '10:00', title: 'Foco: Gestión Patrimonial', desc: 'Lógica ha preparado tu declaración. 45s de revisión requeridos.', icon: '📝' },
        { time: '14:00', title: 'Intercepción Aurelio', desc: 'Intento de apertura de YouTube convertido en micro-lección: "Mecánica Básica de Bicicletas".', icon: '🚲' },
        { time: '18:00', title: 'Dopamina Real', desc: 'Sugerencia Eudaimonia: Encuentro IRL con grupo de senderismo local. Nivel de estrés: -15%.', icon: '🌲' },
        { time: '21:00', title: 'Modo Analógico', desc: 'Pantalla en escala de grises. Activación de biometría de calma.', icon: '🌙' },
    ];

    return (
        <div className="calm-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)' }}>Tu Flujo de Vida // 24h</h3>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--lumina-muted)', textTransform: 'uppercase' }}>Estado de Resiliencia</div>
                    <div className="dopamine-meter">
                        <div className="dopamine-level" style={{ width: '65%' }}></div>
                    </div>
                </div>
            </div>

            <div className="time-flow">
                {flowSteps.map((step, i) => (
                    <div key={i} className="time-flow-item">
                        <div className="time-stamp">{step.time}</div>
                        <div className="flow-content">
                            <h4>{step.icon} {step.title}</h4>
                            <p>{step.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LifeFlow;
