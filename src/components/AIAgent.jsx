import { useState, useRef, useEffect } from 'react';

function AIAgent() {
    const generateFallbackResponse = (question) => {
        const responses = {
            product: 'We are building two products:\n\n1. NexLogistics AI — dispatch software for transport companies. It sends loads to drivers on WhatsApp, reads their replies and helps you choose the driver.\n2. NYC (Near You Care) — an app to book AC, fridge and washing machine repairs, with a partner app for technicians.\n\nBoth are still in development. For early access, use the contact form or WhatsApp +91 63805 96859.',
            service: 'As a service, we build four types of AI agents:\n\n1. Customer Support Agents — 24/7 query resolution on WhatsApp, web, and more\n2. Voice Agents — AI that speaks, handles inbound calls and makes outbound follow-ups\n3. Data Analysis Agents — insights and reports from your data, on demand\n4. Workflow Automation — remove manual steps end-to-end\n\nWhich area interests you most?',
            demo: 'The fastest way to see our work is a quick call. Message us on WhatsApp at +91 63805 96859 and we\'ll set one up — usually same day.',
            contact: 'Best ways to reach us:\n\nWhatsApp: +91 63805 96859 (fastest)\nEmail: fornexus94@gmail.com\nInstagram: @for.nexus\nLinkedIn: /company/fornexus\n\nWe\'re available Mon–Sat, 9 AM–8 PM IST.',
            process: 'Our process for custom AI agents has three stages:\n\n01 Discovery — we map your needs and define scope\n02 Build & Train — we develop and train the agent on your data\n03 Deploy & Optimise — we go live and keep improving\n\nMost projects take 2–4 weeks from start to launch.',
            custom: 'Yes. Besides our own products, we build custom AI agents. We don\'t use off-the-shelf templates. Tell us your use case on WhatsApp (+91 63805 96859) and we\'ll assess what\'s possible.',
            price: 'Prices for our products are not announced yet. Custom AI agents are scoped individually — reach out on WhatsApp (+91 63805 96859) and we\'ll have a quick conversation about what\'s involved. We respond within minutes.',
            default: 'Happy to help. For a detailed answer, the fastest route is WhatsApp (+91 63805 96859) — our team typically responds within minutes. You can also email fornexus94@gmail.com.',
        };

        const q = question.toLowerCase();
        if (/product|logistics|dispatch|transport|\bnyc\b|near you care|repair|early access/.test(q)) return responses.product;
        if (q.includes('service') || q.includes('what do') || q.includes('what can')) return responses.service;
        if (q.includes('demo') || q.includes('show') || q.includes('example')) return responses.demo;
        if (q.includes('contact') || q.includes('reach') || q.includes('email') || q.includes('call')) return responses.contact;
        if (q.includes('how') && (q.includes('work') || q.includes('process'))) return responses.process;
        if (q.includes('custom') || q.includes('specific') || q.includes('unique')) return responses.custom;
        if (q.includes('price') || q.includes('cost') || q.includes('pricing')) return responses.price;
        return responses.default;
    };

    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hi, I\'m the FORNEXUS assistant. Ask me about our products, services, or how to get in touch.' }
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!inputMessage.trim() || isLoading) return;

        const userMessage = inputMessage.trim();
        setInputMessage('');
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setIsLoading(true);

        try {
            await new Promise(resolve => setTimeout(resolve, 700));
            const aiResponse = generateFallbackResponse(userMessage);
            setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
        } catch {
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: 'Something went wrong. Please reach us directly on WhatsApp: +91 63805 96859 or email fornexus94@gmail.com.'
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const quickQuestions = [
        'What products are you building?',
        'What services do you offer?',
        'How does your process work?',
        'How do I get started?',
    ];

    return (
        <>
            {/* Floating button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    aria-label="Open chat"
                    style={{
                        position: 'fixed',
                        bottom: '72px', // above the "Powered by Netlify" badge
                        right: '28px',
                        zIndex: 50,
                        width: '52px',
                        height: '52px',
                        borderRadius: '50%',
                        background: 'var(--accent)',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        boxShadow: '0 4px 20px rgba(11, 94, 78, 0.35)',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.08)'; e.currentTarget.style.boxShadow = '0 6px 28px rgba(11, 94, 78, 0.45)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(11, 94, 78, 0.35)'; }}
                >
                    <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                </button>
            )}

            {/* Chat window */}
            {isOpen && (
                <div
                    className="chat-window"
                    style={{
                        position: 'fixed',
                        bottom: '72px', // above the "Powered by Netlify" badge
                        right: '28px',
                        zIndex: 50,
                        width: '360px',
                        maxWidth: 'calc(100vw - 40px)',
                        height: '560px',
                        display: 'flex',
                        flexDirection: 'column',
                    }}
                >
                    {/* Header */}
                    <div className="chat-header">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{
                                width: '36px',
                                height: '36px',
                                borderRadius: '50%',
                                background: 'rgba(255,255,255,0.2)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                overflow: 'hidden',
                            }}>
                                <img src="/assests/favicon.ico" alt="FORNEXUS" style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
                            </div>
                            <div>
                                <p style={{ fontSize: '14px', fontWeight: 700, color: '#fff', margin: 0 }}>FORNEXUS</p>
                                <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)', margin: 0 }}>AI Assistant</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            aria-label="Close chat"
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.8)', padding: '4px', transition: 'color 0.15s' }}
                            onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                        >
                            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Messages */}
                    <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', background: 'var(--bg)' }}>
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                style={{ display: 'flex', justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start' }}
                            >
                                <div className={message.role === 'user' ? 'chat-message-user' : 'chat-message-ai'}>
                                    <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{message.content}</p>
                                </div>
                            </div>
                        ))}

                        {isLoading && (
                            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                                <div className="chat-message-ai" style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                                    {[0, 0.2, 0.4].map((delay, i) => (
                                        <div
                                            key={i}
                                            style={{
                                                width: '7px',
                                                height: '7px',
                                                borderRadius: '50%',
                                                background: 'var(--accent)',
                                                animation: 'bounce 1s infinite',
                                                animationDelay: `${delay}s`,
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick questions */}
                    {messages.length === 1 && (
                        <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', background: 'var(--bg)' }}>
                            <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
                                Quick questions
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                {quickQuestions.map((q, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setInputMessage(q)}
                                        style={{
                                            fontSize: '12px',
                                            fontWeight: 500,
                                            color: 'var(--text)',
                                            background: 'var(--white)',
                                            border: '1px solid var(--border)',
                                            borderRadius: '4px',
                                            padding: '8px 12px',
                                            textAlign: 'left',
                                            cursor: 'pointer',
                                            transition: 'border-color 0.15s',
                                            fontFamily: 'Plus Jakarta Sans, sans-serif',
                                        }}
                                        onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
                                        onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                                    >
                                        {q}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Input */}
                    <form
                        onSubmit={handleSendMessage}
                        style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', background: 'var(--white)', display: 'flex', gap: '8px' }}
                    >
                        <input
                            type="text"
                            value={inputMessage}
                            onChange={e => setInputMessage(e.target.value)}
                            placeholder="Ask a question…"
                            disabled={isLoading}
                            className="chat-input"
                            style={{ flex: 1 }}
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !inputMessage.trim()}
                            className="btn-primary"
                            style={{ padding: '10px 14px', flexShrink: 0 }}
                        >
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                        </button>
                    </form>
                </div>
            )}

            <style>{`
                @keyframes bounce {
                    0%, 80%, 100% { transform: translateY(0); }
                    40% { transform: translateY(-6px); }
                }
            `}</style>
        </>
    );
}

export default AIAgent;
