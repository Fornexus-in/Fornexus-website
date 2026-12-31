import { useState } from 'react';

// ─── SETUP INSTRUCTIONS ────────────────────────────────────────────────────
// To generate real Google Meet links when someone books:
//
// 1. Go to calendar.google.com
// 2. Click "+ Create" → "Appointment schedule"
// 3. Set title: "Discovery Call — FORNEXUS"
// 4. Duration: 30 minutes
// 5. Under "Video conferencing" → select "Google Meet"
// 6. Set your available hours (Mon–Sat, 9AM–8PM)
// 7. Click "Save" → "Open booking page"
// 8. Copy that URL and paste it below as CALENDAR_BOOKING_URL
//
// Until then, the button falls back to Google Calendar event creation.
// ──────────────────────────────────────────────────────────────────────────

// Your real Google Calendar appointment scheduling URL — used as-is, no extra params
const CALENDAR_BOOKING_URL = 'https://calendar.app.google/yVavnsZWgAZPpJYx9';

// Fallback: opens Google Calendar event creation (used only if CALENDAR_BOOKING_URL is empty)
const FALLBACK_URL =
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    '&text=' + encodeURIComponent('Discovery Call — FORNEXUS') +
    '&details=' + encodeURIComponent(
        '30-minute discovery call to explore AI automation for your business.\n\n' +
        'We will map your workflow, identify automation opportunities, and give you ' +
        'an honest assessment of what\'s possible and what it would take.\n\n' +
        'FORNEXUS team will be in touch to confirm the time.'
    ) +
    '&add=' + encodeURIComponent('fornexus94@gmail.com') +
    '&crm=AVAILABLE';

const BOOKING_HREF = CALENDAR_BOOKING_URL || FALLBACK_URL;

function Booking() {
    const [copied, setCopied] = useState(false);

    const handleBook = () => {
        window.open(BOOKING_HREF, '_blank');
    };

    const copyMeet = () => {
        navigator.clipboard.writeText('fornexus94@gmail.com').then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <section
            id="book"
            style={{
                backgroundColor: 'var(--accent)',
                padding: 'clamp(72px, 9vw, 128px) 0',
            }}
        >
            <div
                style={{
                    maxWidth: '1280px',
                    margin: '0 auto',
                    padding: '0 var(--gutter)',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '48px',
                    alignItems: 'center',
                }}
            >
                {/* Left — heading */}
                <div className="reveal">
                    <span
                        style={{
                            display: 'block',
                            fontSize: '11px',
                            fontWeight: 700,
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                            color: 'rgba(255,255,255,0.85)',
                            marginBottom: '16px',
                        }}
                    >
                        Free Discovery Call
                    </span>
                    <h2
                        style={{
                            fontSize: 'clamp(30px, 4.2vw, 54px)',
                            fontWeight: 700,
                            letterSpacing: '-0.025em',
                            lineHeight: 1.2,
                            color: '#FFFFFF',
                            marginBottom: '16px',
                        }}
                    >
                        Book a 30-minute call.
                        <br />
                        Get a Google Meet link instantly.
                    </h2>
                    <p
                        style={{
                            fontSize: '15px',
                            lineHeight: 1.75,
                            color: 'rgba(255,255,255,0.75)',
                            maxWidth: '420px',
                        }}
                    >
                        No commitment. Ask about early access to our products, or tell us about
                        your workflow and we will say honestly whether a custom AI agent
                        would help.
                    </p>
                </div>

                {/* Right — CTAs */}
                <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '340px' }}>

                    {/* Primary — Google Meet booking */}
                    <button
                        onClick={handleBook}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '16px 22px',
                            background: '#FFFFFF',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontFamily: 'Plus Jakarta Sans, sans-serif',
                            transition: 'opacity 0.2s, transform 0.15s',
                            textAlign: 'left',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.opacity = '0.92'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                        onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)'; }}
                    >
                        {/* Google Meet icon */}
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                            <rect width="24" height="24" rx="5" fill="#00897B" />
                            <path d="M13.5 12c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5.67-1.5 1.5-1.5 1.5.67 1.5 1.5z" fill="white"/>
                            <path d="M8 8.5h5c1.1 0 2 .9 2 2v3c0 1.1-.9 2-2 2H8c-1.1 0-2-.9-2-2v-3c0-1.1.9-2 2-2z" fill="white"/>
                            <path d="M15.5 10.25l2.5-1.5v6.5l-2.5-1.5v-3.5z" fill="white"/>
                        </svg>
                        <div>
                            <p style={{ fontSize: '14px', fontWeight: 700, color: '#111111', margin: 0 }}>
                                Book on Google Meet
                            </p>
                            <p style={{ fontSize: '12px', color: '#6B6B65', margin: '2px 0 0' }}>
                                Pick a time · Get instant Meet link
                            </p>
                        </div>
                        <svg
                            width="14" height="14" fill="none" stroke="#6B6B65" viewBox="0 0 24 24"
                            style={{ marginLeft: 'auto', flexShrink: 0 }}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </button>

                    {/* WhatsApp fallback */}
                    <button
                        onClick={() => window.open(
                            `https://wa.me/916380596859?text=${encodeURIComponent("Hi! I'd like to book a discovery call. Please share your available slots.")}`,
                            '_blank'
                        )}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '14px 22px',
                            background: 'rgba(255,255,255,0.1)',
                            border: '1.5px solid rgba(255,255,255,0.25)',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontFamily: 'Plus Jakarta Sans, sans-serif',
                            transition: 'background 0.2s, border-color 0.2s',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'; }}
                    >
                        <svg width="18" height="18" fill="white" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        <span style={{ fontSize: '14px', fontWeight: 600, color: '#FFFFFF' }}>
                            Book via WhatsApp instead
                        </span>
                    </button>

                    <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.85)', textAlign: 'center' }}>
                        Mon–Sat, 9 AM–8 PM IST · No spam, no sales calls
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Booking;
