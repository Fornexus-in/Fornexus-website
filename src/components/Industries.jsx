import { useState } from 'react';

const industries = [
    {
        id: 'ecommerce',
        label: 'E-commerce & D2C',
        tagline: 'Automate the entire post-purchase experience',
        useCases: [
            'Order status & tracking on WhatsApp — no human needed',
            'Returns and exchange requests handled end-to-end',
            'Abandoned cart recovery with personalised follow-ups',
            'Voice agent calls customers to confirm high-value orders',
        ],
        icon: (
            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
        ),
        waMessage: "Hi! I run an e-commerce / D2C business and I'm interested in automating customer support and order management with an AI agent.",
    },
    {
        id: 'realestate',
        label: 'Real Estate',
        tagline: 'Qualify leads before your team ever picks up the phone',
        useCases: [
            'Instant response to property enquiries on WhatsApp & website',
            'Voice agent qualifies leads over the phone — budget, location, timeline',
            'Site visit scheduling without back-and-forth',
            'Automated follow-up calls for cold leads until they convert',
        ],
        icon: (
            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 22V12h6v10" />
            </svg>
        ),
        waMessage: "Hi! I work in real estate and I want to automate lead qualification and property enquiry responses using an AI agent.",
    },
    {
        id: 'healthcare',
        label: 'Clinics & Healthcare',
        tagline: 'Let patients book and follow up without calling the front desk',
        useCases: [
            'Appointment booking and rescheduling via WhatsApp or voice call',
            'Automated voice reminders 24 hrs before — reduce no-shows by up to 40%',
            'FAQ handling — timings, doctors, test requirements',
            'Post-visit follow-up call for feedback and review requests',
        ],
        icon: (
            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        ),
        waMessage: "Hi! I manage a clinic and I want to automate appointment bookings and patient follow-ups using an AI agent.",
    },
    {
        id: 'restaurant',
        label: 'Restaurants & Food',
        tagline: 'Take reservations and orders without lifting the phone',
        useCases: [
            'Table reservations on WhatsApp, website, and Instagram',
            'Voice agent answers inbound calls and takes bookings automatically',
            'Order confirmations and delivery status updates',
            'Automated post-visit call for feedback and Google review requests',
        ],
        icon: (
            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                <circle cx="12" cy="12" r="9" strokeWidth="1.8" />
            </svg>
        ),
        waMessage: "Hi! I own a restaurant and I want to automate table reservations, menu queries, and customer follow-ups using an AI agent.",
    },
    {
        id: 'education',
        label: 'Education & EdTech',
        tagline: 'Answer every admission query — even at midnight',
        useCases: [
            'Course and admission enquiries answered 24/7',
            'Fee reminders and payment follow-ups automated',
            'Student onboarding and document collection streamlined',
            'Parent communication for schools — updates and queries',
        ],
        icon: (
            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
        ),
        waMessage: "Hi! I work in education and I want to automate admission enquiries, fee follow-ups, and student communication using an AI agent.",
    },
    {
        id: 'recruitment',
        label: 'Recruitment & HR',
        tagline: 'Screen candidates before your team reads a single CV',
        useCases: [
            'Initial candidate screening via WhatsApp or website',
            'Interview scheduling without email back-and-forth',
            'Job application status updates sent automatically',
            'Onboarding document collection for new hires',
        ],
        icon: (
            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        waMessage: "Hi! I work in recruitment / HR and I want to automate candidate screening and interview scheduling using an AI agent.",
    },
    {
        id: 'travel',
        label: 'Travel & Hospitality',
        tagline: 'Handle booking queries at scale without a call centre',
        useCases: [
            'Instant responses to itinerary and availability queries',
            'Booking confirmations and payment reminders automated',
            'Cancellation and modification requests handled seamlessly',
            'Post-trip feedback collection and review requests',
        ],
        icon: (
            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        waMessage: "Hi! I work in travel / hospitality and I want to automate booking queries and customer communication using an AI agent.",
    },
    {
        id: 'finance',
        label: 'Finance & Insurance',
        tagline: 'Collect documents and follow up without chasing clients manually',
        useCases: [
            'Policy / loan enquiries answered instantly on any channel',
            'Document collection requests sent and tracked automatically',
            'Renewal and premium reminders with zero manual effort',
            'Claim status updates delivered proactively to clients',
        ],
        icon: (
            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
        ),
        waMessage: "Hi! I work in finance / insurance and I want to automate client communication, document collection, and follow-ups using an AI agent.",
    },
];

function Industries() {
    const [active, setActive] = useState(industries[0].id);
    const current = industries.find(i => i.id === active);

    const openWhatsApp = (msg) => {
        window.open(`https://wa.me/916380596859?text=${encodeURIComponent(msg)}`, '_blank');
    };

    return (
        <section
            id="industries"
            style={{ backgroundColor: 'var(--bg)', padding: '100px 0' }}
        >
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 var(--gutter)' }}>

                {/* Header */}
                <div className="reveal" style={{ marginBottom: '56px' }}>
                    <span className="eyebrow">Industries We Serve</span>
                    <h2
                        style={{
                            fontSize: 'clamp(28px, 3.5vw, 42px)',
                            fontWeight: 700,
                            letterSpacing: '-0.025em',
                            lineHeight: 1.15,
                            color: 'var(--text)',
                            maxWidth: '560px',
                        }}
                    >
                        Built for your industry, not adapted to it.
                    </h2>
                </div>

                <div
                    className="reveal industry-panel"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '240px 1fr',
                        gap: '0',
                        border: '1.5px solid var(--border)',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        background: 'var(--white)',
                    }}
                >
                    {/* Left — industry tabs */}
                    <div className="industry-sidebar" style={{ borderRight: '1px solid var(--border)' }}>
                        {industries.map((ind) => (
                            <button
                                key={ind.id}
                                className={active === ind.id ? 'is-active' : undefined}
                                onClick={() => setActive(ind.id)}
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '16px 20px',
                                    background: active === ind.id ? 'rgba(11,94,78,0.06)' : 'transparent',
                                    borderLeft: active === ind.id ? '3px solid var(--accent)' : '3px solid transparent',
                                    borderTop: 'none',
                                    borderRight: 'none',
                                    borderBottom: '1px solid var(--border)',
                                    cursor: 'pointer',
                                    textAlign: 'left',
                                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                                    transition: 'background 0.15s ease',
                                }}
                            >
                                <span style={{ color: active === ind.id ? 'var(--accent)' : 'var(--text-muted)', flexShrink: 0 }}>
                                    {ind.icon}
                                </span>
                                <span
                                    style={{
                                        fontSize: '13px',
                                        fontWeight: active === ind.id ? 700 : 500,
                                        color: active === ind.id ? 'var(--text)' : 'var(--text-muted)',
                                        lineHeight: 1.3,
                                    }}
                                >
                                    {ind.label}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Right — detail panel */}
                    <div className="industry-detail" style={{ padding: '44px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '420px' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                                <span style={{ color: 'var(--accent)' }}>{current.icon}</span>
                                <h3
                                    style={{
                                        fontSize: '22px',
                                        fontWeight: 700,
                                        color: 'var(--text)',
                                        letterSpacing: '-0.02em',
                                    }}
                                >
                                    {current.label}
                                </h3>
                            </div>
                            <p
                                style={{
                                    fontSize: '14px',
                                    color: 'var(--text-muted)',
                                    marginBottom: '32px',
                                    fontWeight: 500,
                                }}
                            >
                                {current.tagline}
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                                {current.useCases.map((uc, i) => (
                                    <div
                                        key={i}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'flex-start',
                                            gap: '14px',
                                            padding: '14px 0',
                                            borderTop: '1px solid var(--border)',
                                        }}
                                    >
                                        <span
                                            style={{
                                                width: '20px',
                                                height: '20px',
                                                borderRadius: '50%',
                                                background: 'rgba(11,94,78,0.1)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                flexShrink: 0,
                                                marginTop: '1px',
                                            }}
                                        >
                                            <svg width="10" height="10" fill="none" stroke="var(--accent)" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </span>
                                        <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--text)', margin: 0 }}>
                                            {uc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div style={{ marginTop: '36px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                            <button
                                onClick={() => openWhatsApp(current.waMessage)}
                                className="btn-primary"
                            >
                                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                                Build this for my business
                            </button>
                            <a href="#book" className="btn-outline">
                                Book a discovery call
                            </a>
                        </div>
                    </div>
                </div>

                {/* Mobile fallback — sidebar becomes a horizontal tab strip */}
                <style>{`
                    @media (max-width: 860px) {
                        #industries .industry-panel {
                            grid-template-columns: 1fr !important;
                        }
                        #industries .industry-sidebar {
                            border-right: none !important;
                            border-bottom: 1px solid var(--border);
                            display: flex;
                            overflow-x: auto;
                            -webkit-overflow-scrolling: touch;
                            scrollbar-width: none;
                            gap: 0;
                        }
                        #industries .industry-sidebar::-webkit-scrollbar {
                            display: none;
                        }
                        #industries .industry-sidebar button {
                            flex: 0 0 auto;
                            min-width: 160px;
                            border-bottom: none !important;
                            border-right: 1px solid var(--border) !important;
                            border-left: none !important;
                            border-top: 3px solid transparent !important;
                        }
                        #industries .industry-sidebar button.is-active {
                            border-top-color: var(--accent) !important;
                        }
                        #industries .industry-detail {
                            padding: 32px 24px !important;
                            min-height: 0 !important;
                        }
                    }
                    @media (max-width: 480px) {
                        #industries .industry-detail {
                            padding: 28px 20px !important;
                        }
                    }
                `}</style>

            </div>
        </section>
    );
}

export default Industries;
