import React from 'react';

const SkillsAcademy: React.FC = () => {
    const skills = [
        { title: 'Gestión de Impuestos', icon: '📝', level: 'Básico', desc: 'Domina tu declaración sin morir en el intento.' },
        { title: 'Reparación de Hogar', icon: '🔧', level: 'Manual', desc: 'Todo lo que necesitas saber antes de llamar al técnico.' },
        { title: 'Primeros Auxilios', icon: '🚑', level: 'Vital', desc: 'Protocolos RCP y manejo de emergencias reales.' },
        { title: 'Cocina de Supervivencia', icon: '🍳', level: 'Nutrición', desc: 'Comidas nutritivas en menos de 15 minutos.' },
    ];

    return (
        <div className="glass-panel" style={{ padding: '1.5rem', gridColumn: 'span 2' }}>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: 'var(--primary)' }}>◈</span> Adulting Academy
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                {skills.map((skill, i) => (
                    <div key={i} className="skill-item" style={{
                        background: 'var(--glass-bg)',
                        padding: '1rem',
                        borderRadius: '12px',
                        border: '1px solid var(--glass-border)',
                        transition: 'var(--transition-smooth)',
                        cursor: 'pointer'
                    }}>
                        <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{skill.icon}</div>
                        <h4 style={{ fontSize: '1rem', marginBottom: '0.2rem' }}>{skill.title}</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{skill.desc}</p>
                        <div style={{
                            marginTop: '0.8rem',
                            fontSize: '0.7rem',
                            color: 'var(--primary)',
                            fontWeight: 600,
                            textTransform: 'uppercase'
                        }}>
                            {skill.level}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SkillsAcademy;
