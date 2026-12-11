function Hero() {
    const clientTypes = ['E-commerce', 'Real Estate', 'Clinics', 'Restaurants', 'Education', 'Recruitment'];

    return (
        <main
            style={{
                position: 'relative',
                paddingTop: '160px',
                paddingBottom: '100px',
                overflow: 'hidden',
                backgroundColor: 'var(--bg)',
            }}
        >
            {/* Signature typographic watermark */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    fontSize: 'clamp(100px, 16vw, 260px)',
                    fontWeight: 900,
                    letterSpacing: '-0.04em',
                    color: '#EBEBEA',
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                    userSelect: 'none',
                    lineHeight: 1,
                    zIndex: 0,
                }}
            >
                FORNEXUS
            </div>

            <div
                style={{
                    position: 'relative',
                    zIndex: 1,
                    maxWidth: '1280px',
                    margin: '0 auto',
                    padding: '0 32px',
                    textAlign: 'center',
                }}
            >
                <span className="eyebrow reveal">AI Automation Company · India</span>

                <h1
                    className="reveal"
                    style={{
                        fontSize: 'clamp(42px, 6vw, 80px)',
                        fontWeight: 800,
                        lineHeight: 1.06,
                        letterSpacing: '-0.035em',
                        color: 'var(--text)',
                        maxWidth: '940px',
                        margin: '0 auto 24px',
                    }}
                >
                    Stop Losing Hours
                    <br />
                    to Manual Work
                    <br />
                    with AI Agents.
                </h1>

                <p
                    className="reveal"
                    style={{
                        fontSize: '17px',
                        lineHeight: 1.75,
                        color: 'var(--text-muted)',
                        maxWidth: '520px',
                        margin: '0 auto 16px',
                    }}
                >
                    We build custom AI agents that handle customer support, data processing,
                    and repetitive workflows — cutting costs and response times without adding
                    headcount.
                </p>

                <div className="reveal" style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a href="#book" className="btn-primary">
                        Start a Project
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                    <a href="#services" className="btn-outline">
                        See What We Build
                    </a>
                </div>

                {/* Who we work with */}
                <div
                    className="reveal"
                    style={{
                        marginTop: '60px',
                        paddingTop: '32px',
                        borderTop: '1px solid var(--border)',
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '8px 24px',
                    }}
                >
                    <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                        Works for
                    </span>
                    {clientTypes.map((type, i) => (
                        <span
                            key={i}
                            style={{
                                fontSize: '13px',
                                fontWeight: 500,
                                color: 'var(--text-muted)',
                                padding: '5px 14px',
                                border: '1px solid var(--border)',
                                borderRadius: '100px',
                                backgroundColor: 'var(--bg)',
                            }}
                        >
                            {type}
                        </span>
                    ))}
                </div>
            </div>
        </main>
    );
}

export default Hero;
