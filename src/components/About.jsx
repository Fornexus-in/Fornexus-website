function About() {
    const differentiators = [
        {
            label: 'We own the full build',
            description:
                'Strategy, development, training, integration, and post-launch support — all under one team. You deal with one point of contact, not a chain of contractors.',
        },
        {
            label: 'No templates. Ever.',
            description:
                'We don\'t take a generic chatbot and slap your branding on it. Every agent is built from scratch for your workflow, trained on your actual data, and tested against your real scenarios.',
        },
        {
            label: 'Fixed scope, no surprises',
            description:
                'We agree on scope before we start. The proposal you receive is what gets built. No scope creep, no surprise additions, no moving goalposts.',
        },
    ];

    return (
        <section
            id="about"
            style={{ backgroundColor: 'var(--bg-alt)', padding: '100px 0' }}
        >
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '80px',
                        alignItems: 'start',
                    }}
                >
                    {/* Left column */}
                    <div className="reveal">
                        <span className="eyebrow">Who We Are</span>
                        <h2
                            style={{
                                fontSize: 'clamp(26px, 3vw, 38px)',
                                fontWeight: 700,
                                letterSpacing: '-0.025em',
                                lineHeight: 1.2,
                                color: 'var(--text)',
                                marginBottom: '24px',
                            }}
                        >
                            A small team that ships fast and stays accountable.
                        </h2>
                        <p
                            style={{
                                fontSize: '15px',
                                lineHeight: 1.8,
                                color: 'var(--text-muted)',
                                marginBottom: '20px',
                            }}
                        >
                            FORNEXUS is an AI automation company based in India. We work
                            with startups, D2C brands, agencies, and service businesses
                            that want to move faster without scaling headcount.
                        </p>
                        <p
                            style={{
                                fontSize: '15px',
                                lineHeight: 1.8,
                                color: 'var(--text-muted)',
                                marginBottom: '32px',
                            }}
                        >
                            Most of our clients come to us after trying to automate with
                            off-the-shelf tools and hitting a ceiling. We pick up where
                            those tools stop — custom agents that understand your business
                            context, not just generic workflows.
                        </p>

                        <div
                            style={{
                                padding: '20px 24px',
                                border: '1.5px solid var(--border)',
                                borderLeft: '3px solid var(--accent)',
                                borderRadius: '4px',
                                background: 'var(--white)',
                            }}
                        >
                            <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text)', margin: '0 0 6px' }}>
                                Based in India. Available globally.
                            </p>
                            <p style={{ fontSize: '13px', lineHeight: 1.6, color: 'var(--text-muted)', margin: 0 }}>
                                We work with clients across India, Southeast Asia, the Middle East, and
                                beyond. Time zones are not a barrier — most discovery calls run over
                                WhatsApp or Google Meet.
                            </p>
                        </div>
                    </div>

                    {/* Right column — differentiators */}
                    <div className="reveal">
                        <span className="eyebrow">Why Clients Choose Us</span>
                        <div>
                            {differentiators.map((item, index) => (
                                <div key={index} className="value-item">
                                    <h4
                                        style={{
                                            fontSize: '15px',
                                            fontWeight: 700,
                                            color: 'var(--text)',
                                            marginBottom: '8px',
                                        }}
                                    >
                                        {item.label}
                                    </h4>
                                    <p
                                        style={{
                                            fontSize: '14px',
                                            lineHeight: 1.75,
                                            color: 'var(--text-muted)',
                                            margin: 0,
                                        }}
                                    >
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div style={{ marginTop: '36px', padding: '20px 24px', background: 'var(--white)', borderRadius: '6px', border: '1px solid var(--border)' }}>
                            <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '10px' }}>
                                We work with
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {['Shopify stores', 'WhatsApp Business', 'Google Workspace', 'CRM tools', 'Custom APIs', 'Spreadsheets'].map((tool, i) => (
                                    <span
                                        key={i}
                                        style={{
                                            fontSize: '12px',
                                            fontWeight: 500,
                                            color: 'var(--text-muted)',
                                            background: 'var(--bg-alt)',
                                            padding: '4px 12px',
                                            borderRadius: '100px',
                                            border: '1px solid var(--border)',
                                        }}
                                    >
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
