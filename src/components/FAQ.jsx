import { useState } from 'react';

const faqs = [
    {
        q: 'How do I know if my business is a good fit?',
        a: 'If your team is spending several hours a week on a repetitive, rule-based task — answering the same customer questions, copying data between tools, generating the same report — you\'re a good fit. We\'ll confirm this in the discovery call and tell you honestly if AI is the wrong tool for your situation.',
    },
    {
        q: 'How long does deployment actually take?',
        a: 'Most projects go from the first call to a live agent in 2–4 weeks. Simple automations (e.g., a single-workflow agent or a support bot) can be faster. Complex, multi-system integrations take longer — but we agree on a timeline before we start and hold to it.',
    },
    {
        q: 'Do I need technical knowledge to manage the agent?',
        a: 'No. You explain the business problem in plain language — we handle everything technical. Once it\'s live, you interact with the agent like you would a team member. We provide a simple dashboard so you can monitor performance without touching any code.',
    },
    {
        q: 'How is this different from Zapier, ChatGPT, or a basic chatbot?',
        a: 'Zapier connects apps but cannot handle context or decisions. ChatGPT is general-purpose with no knowledge of your business. A basic chatbot follows a fixed script. Our agents are trained on your data, understand your workflow, make decisions, and take actions — including voice calls, CRM updates, ticket routing, and report generation. They get better over time, not stuck at launch quality.',
    },
    {
        q: 'What tools and platforms do you integrate with?',
        a: 'We work with most major platforms: Shopify, WhatsApp Business API, Google Workspace (Sheets, Gmail, Drive), CRM tools (HubSpot, Zoho, Salesforce), ticketing systems, spreadsheets, and custom APIs. If you\'re unsure whether your stack is compatible, just ask — we\'ll check in the discovery call.',
    },
    {
        q: 'What happens after the agent goes live?',
        a: 'We monitor performance, fix any issues, and push monthly improvements based on real usage data. You get a shared dashboard, a monthly review, and direct access to our team. We don\'t hand over and disappear — ongoing support is included in every plan.',
    },
];

function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

    return (
        <section
            id="faq"
            style={{ backgroundColor: 'var(--bg)', padding: '100px 0' }}
        >
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
                <div
                    className="faq-grid"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '80px',
                        alignItems: 'start',
                    }}
                >
                    {/* Left — heading */}
                    <div className="reveal faq-intro" style={{ position: 'sticky', top: '100px' }}>
                        <span className="eyebrow">Common Questions</span>
                        <h2
                            style={{
                                fontSize: 'clamp(26px, 3vw, 38px)',
                                fontWeight: 700,
                                letterSpacing: '-0.025em',
                                lineHeight: 1.2,
                                color: 'var(--text)',
                                marginBottom: '20px',
                            }}
                        >
                            Everything you want to know before reaching out.
                        </h2>
                        <p style={{ fontSize: '15px', lineHeight: 1.75, color: 'var(--text-muted)', marginBottom: '32px' }}>
                            Still have a question we haven't answered? Message us on WhatsApp —
                            we typically respond within minutes.
                        </p>
                        <button
                            onClick={() => window.open('https://wa.me/916380596859?text=' + encodeURIComponent("Hi! I have a question about FORNEXUS."), '_blank')}
                            className="btn-outline"
                        >
                            Ask on WhatsApp
                            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>

                    {/* Right — accordion */}
                    <div className="reveal">
                        {faqs.map((faq, i) => (
                            <div
                                key={i}
                                style={{
                                    borderTop: '1px solid var(--border)',
                                    ...(i === faqs.length - 1 ? { borderBottom: '1px solid var(--border)' } : {}),
                                }}
                            >
                                <button
                                    onClick={() => toggle(i)}
                                    style={{
                                        width: '100%',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '22px 0',
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        textAlign: 'left',
                                        gap: '16px',
                                        fontFamily: 'Plus Jakarta Sans, sans-serif',
                                    }}
                                >
                                    <span
                                        style={{
                                            fontSize: '15px',
                                            fontWeight: 600,
                                            color: 'var(--text)',
                                            lineHeight: 1.4,
                                        }}
                                    >
                                        {faq.q}
                                    </span>
                                    <span
                                        style={{
                                            flexShrink: 0,
                                            width: '22px',
                                            height: '22px',
                                            borderRadius: '50%',
                                            border: '1.5px solid var(--border)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--text-muted)',
                                            transition: 'transform 0.2s ease, border-color 0.2s ease',
                                            transform: openIndex === i ? 'rotate(45deg)' : 'rotate(0deg)',
                                            borderColor: openIndex === i ? 'var(--accent)' : 'var(--border)',
                                        }}
                                    >
                                        <svg width="10" height="10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 5v14M5 12h14" />
                                        </svg>
                                    </span>
                                </button>

                                {openIndex === i && (
                                    <p
                                        style={{
                                            fontSize: '14px',
                                            lineHeight: 1.8,
                                            color: 'var(--text-muted)',
                                            paddingBottom: '24px',
                                            margin: 0,
                                        }}
                                    >
                                        {faq.a}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Mobile — grid stacks, so the heading must stop sticking */}
            <style>{`
                @media (max-width: 860px) {
                    #faq .faq-intro {
                        position: static !important;
                        top: auto !important;
                    }
                    #faq .faq-grid {
                        gap: 40px;
                    }
                }
            `}</style>
        </section>
    );
}

export default FAQ;
