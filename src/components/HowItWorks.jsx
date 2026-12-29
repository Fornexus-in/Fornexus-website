function HowItWorks() {
    const steps = [
        {
            number: '01',
            phase: 'Week 1',
            title: 'Discovery & Scoping',
            description:
                'A focused call where we map your workflows, understand your tools, and identify exactly where an agent would create the most value. You leave with a clear scope, timeline, and written proposal — no vague "we\'ll figure it out later."',
        },
        {
            number: '02',
            phase: 'Weeks 2–3',
            title: 'Build & Train',
            description:
                'We build the agent, train it on your data and processes, and run it through realistic scenarios before you see it. You review the agent\'s behaviour and request changes — we iterate until it\'s right.',
        },
        {
            number: '03',
            phase: 'Week 4 onwards',
            title: 'Deploy & Improve',
            description:
                'We integrate the agent into your existing systems and go live. After launch, we monitor performance and push improvements monthly. You get a shared dashboard showing exactly how the agent is performing.',
        },
    ];

    return (
        <section
            id="how-it-works"
            style={{ backgroundColor: 'var(--bg)', padding: '100px 0' }}
        >
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 var(--gutter)' }}>
                <div className="reveal" style={{ marginBottom: '64px' }}>
                    <span className="eyebrow">How Our Services Work</span>
                    <h2
                        style={{
                            fontSize: 'clamp(28px, 3.5vw, 42px)',
                            fontWeight: 700,
                            letterSpacing: '-0.025em',
                            lineHeight: 1.15,
                            color: 'var(--text)',
                            maxWidth: '520px',
                            marginBottom: '12px',
                        }}
                    >
                        From brief to a live custom agent in 2–4 weeks.
                    </h2>
                    <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--text-muted)', maxWidth: '460px' }}>
                        A fixed scope, a fixed timeline, and one team who owns it start to finish.
                        No handoffs. No surprises.
                    </p>
                </div>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                        gap: '20px',
                    }}
                >
                    {steps.map((step) => (
                        <div key={step.number} className="step-card reveal">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                                <div
                                    style={{
                                        fontSize: '12px',
                                        fontWeight: 700,
                                        letterSpacing: '0.1em',
                                        color: 'var(--accent)',
                                        fontFamily: 'monospace',
                                    }}
                                >
                                    {step.number}
                                </div>
                                <div
                                    style={{
                                        fontSize: '11px',
                                        fontWeight: 600,
                                        color: 'var(--text-muted)',
                                        background: 'var(--bg-alt)',
                                        padding: '3px 10px',
                                        borderRadius: '100px',
                                        letterSpacing: '0.02em',
                                    }}
                                >
                                    {step.phase}
                                </div>
                            </div>
                            <h3
                                style={{
                                    fontSize: '17px',
                                    fontWeight: 700,
                                    color: 'var(--text)',
                                    marginBottom: '12px',
                                    lineHeight: 1.3,
                                }}
                            >
                                {step.title}
                            </h3>
                            <p
                                style={{
                                    fontSize: '14px',
                                    lineHeight: 1.78,
                                    color: 'var(--text-muted)',
                                    margin: 0,
                                }}
                            >
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="reveal" style={{ marginTop: '52px' }}>
                    <a href="#book" className="btn-primary">
                        Book a Discovery Call
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}

export default HowItWorks;
