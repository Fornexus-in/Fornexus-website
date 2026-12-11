import { useState, useEffect } from 'react';

function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { label: 'Services', href: '#services' },
        { label: 'Industries', href: '#industries' },
        { label: 'Process', href: '#how-it-works' },
        { label: 'About', href: '#about' },
        { label: 'FAQ', href: '#faq' },
        { label: 'Contact', href: '#contact' },
    ];

    return (
        <header
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 50,
                backgroundColor: scrolled ? 'rgba(250,250,249,0.96)' : 'transparent',
                backdropFilter: scrolled ? 'blur(14px)' : 'none',
                borderBottom: scrolled ? '1px solid #E2E2DC' : '1px solid transparent',
                transition: 'background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease',
            }}
        >
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '72px' }}>
                    <a href="#" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                        <img src="/assests/logo-dark.png" alt="FORNEXUS" style={{ height: '40px', width: 'auto' }} />
                    </a>

                    {/* Desktop nav */}
                    <nav style={{ alignItems: 'center', gap: '36px' }} className="hidden md:flex">
                        {navLinks.map(link => (
                            <a key={link.href} href={link.href} className="nav-link">
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    <a href="#book" className="btn-primary hidden md:inline-flex">
                        Book a Call
                    </a>

                    {/* Hamburger */}
                    <button
                        className="md:hidden"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', color: '#111111' }}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? (
                            <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div style={{
                    background: 'rgba(250,250,249,0.98)',
                    backdropFilter: 'blur(14px)',
                    borderTop: '1px solid #E2E2DC',
                    padding: '16px 32px 24px',
                }}>
                    {navLinks.map(link => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileMenuOpen(false)}
                            style={{
                                display: 'block',
                                padding: '14px 0',
                                fontSize: '15px',
                                fontWeight: 500,
                                color: '#111111',
                                textDecoration: 'none',
                                borderBottom: '1px solid #E2E2DC',
                            }}
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#book"
                        onClick={() => setMobileMenuOpen(false)}
                        className="btn-primary"
                        style={{ marginTop: '20px', display: 'inline-flex' }}
                    >
                        Book a Call
                    </a>
                </div>
            )}
        </header>
    );
}

export default Header;
