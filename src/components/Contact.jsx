import { useState } from 'react';

function Contact() {
    const whatsappNumber = '916380596859';
    const [formState, setFormState] = useState({ name: '', company: '', message: '' });
    const [status, setStatus] = useState('idle'); // idle | submitting | success | error

    const handleChange = (e) => {
        setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        try {
            await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams({
                    'form-name': 'contact',
                    ...formState,
                }).toString(),
            });
            setStatus('success');
            setFormState({ name: '', company: '', message: '' });
        } catch {
            setStatus('error');
        }
    };

    const channels = [
        {
            label: 'WhatsApp',
            detail: '+91 63805 96859',
            note: 'Typically responds within minutes',
            icon: (
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
            ),
            onClick: () => window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi! I'd like to discuss a project with FORNEXUS.")}`, '_blank'),
        },
        {
            label: 'Email',
            detail: 'fornexus94@gmail.com',
            note: 'For detailed briefs and formal inquiries',
            icon: (
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            onClick: () => window.open('mailto:fornexus94@gmail.com?subject=Project Inquiry', '_self'),
        },
        {
            label: 'Instagram',
            detail: '@for.nexus',
            note: 'Work samples and project updates',
            icon: (
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
            ),
            onClick: () => window.open('https://instagram.com/for.nexus', '_blank'),
        },
        {
            label: 'LinkedIn',
            detail: '/company/fornexus',
            note: 'Professional network and updates',
            icon: (
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            ),
            onClick: () => window.open('https://linkedin.com/company/fornexus', '_blank'),
        },
    ];

    const inputStyle = {
        display: 'block',
        width: '100%',
        padding: '11px 14px',
        fontSize: '14px',
        fontFamily: 'Plus Jakarta Sans, sans-serif',
        color: 'var(--text)',
        background: 'var(--bg)',
        border: '1.5px solid var(--border)',
        borderRadius: '5px',
        outline: 'none',
        transition: 'border-color 0.2s',
        boxSizing: 'border-box',
    };

    const labelStyle = {
        display: 'block',
        fontSize: '12px',
        fontWeight: 600,
        color: 'var(--text-muted)',
        marginBottom: '6px',
        letterSpacing: '0.03em',
    };

    return (
        <section
            id="contact"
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
                    {/* Left — form */}
                    <div className="reveal">
                        <span className="eyebrow">Get In Touch</span>
                        <h2
                            style={{
                                fontSize: 'clamp(26px, 3vw, 38px)',
                                fontWeight: 700,
                                letterSpacing: '-0.025em',
                                lineHeight: 1.2,
                                color: 'var(--text)',
                                marginBottom: '16px',
                            }}
                        >
                            Let's work together.
                        </h2>
                        <p
                            style={{
                                fontSize: '15px',
                                lineHeight: 1.75,
                                color: 'var(--text-muted)',
                                marginBottom: '32px',
                            }}
                        >
                            Tell us what you're trying to automate — rough idea is enough.
                            We'll assess feasibility and get back to you within the hour.
                        </p>

                        {status === 'success' ? (
                            <div
                                style={{
                                    padding: '28px',
                                    background: 'rgba(11,94,78,0.06)',
                                    border: '1.5px solid rgba(11,94,78,0.2)',
                                    borderRadius: '6px',
                                }}
                            >
                                <p style={{ fontSize: '16px', fontWeight: 700, color: 'var(--accent)', marginBottom: '8px' }}>
                                    Message sent.
                                </p>
                                <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--text-muted)', margin: '0 0 16px' }}>
                                    We'll reply within the hour during business hours (Mon–Sat,
                                    9 AM–8 PM IST). For faster response, message us on WhatsApp.
                                </p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                                >
                                    Send another message →
                                </button>
                            </div>
                        ) : (
                            <form
                                name="contact"
                                method="POST"
                                data-netlify="true"
                                data-netlify-honeypot="bot-field"
                                onSubmit={handleSubmit}
                                style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}
                            >
                                <input type="hidden" name="form-name" value="contact" />
                                <input name="bot-field" style={{ display: 'none' }} aria-hidden="true" />

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                                    <div>
                                        <label htmlFor="name" style={labelStyle}>Your name</label>
                                        <input
                                            id="name"
                                            type="text"
                                            name="name"
                                            required
                                            value={formState.name}
                                            onChange={handleChange}
                                            placeholder="Raj Sharma"
                                            style={inputStyle}
                                            onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                                            onBlur={e => e.target.style.borderColor = 'var(--border)'}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="company" style={labelStyle}>Company / Business type</label>
                                        <input
                                            id="company"
                                            type="text"
                                            name="company"
                                            value={formState.company}
                                            onChange={handleChange}
                                            placeholder="D2C brand, agency…"
                                            style={inputStyle}
                                            onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                                            onBlur={e => e.target.style.borderColor = 'var(--border)'}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="message" style={labelStyle}>What would you like to automate?</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        required
                                        rows={5}
                                        value={formState.message}
                                        onChange={handleChange}
                                        placeholder="e.g. We handle 200+ customer support messages a day on WhatsApp. Most are repeat questions about orders and returns. We want to automate those."
                                        style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
                                        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                                        onBlur={e => e.target.style.borderColor = 'var(--border)'}
                                    />
                                </div>

                                {status === 'error' && (
                                    <p style={{ fontSize: '13px', color: '#c0392b', margin: 0 }}>
                                        Something went wrong. Please try WhatsApp or email instead.
                                    </p>
                                )}

                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                                    <button
                                        type="submit"
                                        disabled={status === 'submitting'}
                                        className="btn-primary"
                                        style={{ flexShrink: 0 }}
                                    >
                                        {status === 'submitting' ? 'Sending…' : 'Send Message'}
                                        {status !== 'submitting' && (
                                            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M12 5l7 7-7 7" />
                                            </svg>
                                        )}
                                    </button>
                                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>
                                        We reply within 1 hour during business hours.
                                    </p>
                                </div>
                            </form>
                        )}

                    </div>

                    {/* Right — channels + what happens next */}
                    <div className="reveal">
                        {/* What happens next */}
                        <div style={{ marginBottom: '48px' }}>
                            <span className="eyebrow">What Happens Next</span>
                            {[
                                { step: '01', label: 'We reply', detail: 'Within 1 hour on business days. Same day on WhatsApp.' },
                                { step: '02', label: '30-min discovery call', detail: 'We map your workflow and confirm if an AI agent is the right fit.' },
                                { step: '03', label: 'Clear proposal', detail: 'You receive a written scope and timeline within 48 hours. No obligation to proceed.' },
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    style={{
                                        display: 'flex',
                                        gap: '16px',
                                        padding: '18px 0',
                                        borderTop: '1px solid var(--border)',
                                        ...(i === 2 ? { borderBottom: '1px solid var(--border)' } : {}),
                                    }}
                                >
                                    <span style={{ fontSize: '11px', fontWeight: 700, fontFamily: 'monospace', color: 'var(--accent)', paddingTop: '2px', minWidth: '20px' }}>
                                        {item.step}
                                    </span>
                                    <div>
                                        <p style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)', margin: '0 0 4px' }}>{item.label}</p>
                                        <p style={{ fontSize: '13px', lineHeight: 1.6, color: 'var(--text-muted)', margin: 0 }}>{item.detail}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Channels */}
                        <span className="eyebrow">Or Reach Us Directly</span>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {channels.map((ch, i) => (
                                <button
                                    key={i}
                                    onClick={ch.onClick}
                                    className="contact-channel"
                                >
                                    <span style={{ color: 'var(--accent)', flexShrink: 0 }}>{ch.icon}</span>
                                    <div style={{ textAlign: 'left' }}>
                                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                                            <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)' }}>{ch.label}</span>
                                            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{ch.detail}</span>
                                        </div>
                                        <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: '2px 0 0', lineHeight: 1.4 }}>{ch.note}</p>
                                    </div>
                                </button>
                            ))}
                        </div>

                        <p style={{ marginTop: '20px', fontSize: '12px', color: 'var(--text-muted)' }}>
                            Mon–Sat, 9 AM–8 PM IST · Based in India
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
