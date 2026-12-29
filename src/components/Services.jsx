import { useState } from 'react';
import Breadcrumb from './Breadcrumb';

function Services() {
    const services = [
        {
            number: '01',
            title: 'Customer Support Agents',
            description:
                'Handle queries at any volume, any hour. Our agents understand context, resolve issues, and escalate only what needs a human — cutting overhead without degrading the experience.',
            outcomes: ['Lower support costs', '24/7 availability', 'Faster resolution'],
        },
        {
            number: '02',
            title: 'Data Analysis Agents',
            description:
                'Turn raw business data into clear decisions. Agents pull from spreadsheets, databases, and APIs — surfacing trends, flagging anomalies, and delivering plain-English summaries on demand.',
            outcomes: ['Automated reporting', 'Faster decisions', 'No analyst needed'],
        },
        {
            number: '03',
            title: 'Workflow Automation',
            description:
                'Map the tasks your team does manually every day — data entry, lead routing, invoice processing, follow-up emails — and eliminate them end-to-end.',
            outcomes: ['15–20 hrs saved per week', 'Fewer errors', 'No code to operate'],
        },
        {
            number: '04',
            title: 'Voice Agents',
            description:
                'AI that speaks. Handle inbound calls, make outbound follow-ups, confirm appointments, and qualify leads — all in natural language, without hold times or a human on the line.',
            outcomes: ['Inbound calls handled 24/7', 'Outbound reminders automated', 'No hold times'],
        },
    ];

    return (
        <section
            id="services"
            style={{ backgroundColor: 'var(--bg-alt)', padding: '140px 0 100px' }}
        >
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 var(--gutter)' }}>

                {/* Section header */}
                <div
                    className="reveal"
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        flexWrap: 'wrap',
                        gap: '20px',
                        marginBottom: '48px',
                    }}
                >
                    <div>
                        <Breadcrumb page="Services" />
                        <h1
                            style={{
                                fontSize: 'clamp(28px, 3.5vw, 42px)',
                                fontWeight: 700,
                                letterSpacing: '-0.025em',
                                lineHeight: 1.15,
                                color: 'var(--text)',
                                maxWidth: '500px',
                            }}
                        >
                            Custom AI agents, built for your business.
                        </h1>
                    </div>
                    <a
                        href="#contact"
                        className="btn-outline"
                        style={{ flexShrink: 0 }}
                    >
                        Discuss your use case
                    </a>
                </div>

                {/* 2×2 grid */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
                        gap: '16px',
                    }}
                >
                    {services.map((service) => (
                        <ServiceCard key={service.number} service={service} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ServiceCard({ service }) {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                padding: '36px',
                borderRadius: '10px',
                border: '1.5px solid',
                borderColor: hovered ? 'var(--accent)' : 'var(--border)',
                background: hovered ? 'var(--accent)' : 'var(--white)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0',
                transition: 'background 0.25s ease, border-color 0.25s ease',
                cursor: 'default',
            }}
        >
            {/* Number */}
            <span
                style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    fontFamily: 'monospace',
                    color: hovered ? 'rgba(255,255,255,0.6)' : 'var(--accent)',
                    marginBottom: '20px',
                    display: 'block',
                    transition: 'color 0.25s ease',
                }}
            >
                {service.number}
            </span>

            {/* Title */}
            <h2
                style={{
                    fontSize: '20px',
                    fontWeight: 700,
                    lineHeight: 1.25,
                    letterSpacing: '-0.015em',
                    color: hovered ? '#FFFFFF' : 'var(--text)',
                    marginBottom: '14px',
                    transition: 'color 0.25s ease',
                }}
            >
                {service.title}
            </h2>

            {/* Description */}
            <p
                style={{
                    fontSize: '14px',
                    lineHeight: 1.78,
                    color: hovered ? 'rgba(255,255,255,0.8)' : 'var(--text-muted)',
                    margin: '0 0 28px',
                    flexGrow: 1,
                    transition: 'color 0.25s ease',
                }}
            >
                {service.description}
            </p>

            {/* Outcome chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {service.outcomes.map((o, i) => (
                    <span
                        key={i}
                        style={{
                            fontSize: '11px',
                            fontWeight: 600,
                            padding: '4px 11px',
                            borderRadius: '100px',
                            border: '1px solid',
                            borderColor: hovered ? 'rgba(255,255,255,0.35)' : 'rgba(11,94,78,0.2)',
                            color: hovered ? 'rgba(255,255,255,0.9)' : 'var(--accent)',
                            background: hovered ? 'rgba(255,255,255,0.1)' : 'rgba(11,94,78,0.05)',
                            transition: 'all 0.25s ease',
                        }}
                    >
                        {o}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default Services;
