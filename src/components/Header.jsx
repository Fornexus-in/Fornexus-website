import { useState, useEffect } from 'react';

function Header({ pageId }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { label: 'Home', href: '/', page: 'home' },
        { label: 'Products', href: '/products', page: 'products' },
        { label: 'Services', href: '/services', page: 'services' },
        { label: 'Industries', href: '/services#industries' },
        { label: 'About', href: '/#about' },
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
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 var(--gutter)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '72px' }}>
                    <a href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                        <img src="/assests/logo-dark.png" alt="FORNEXUS" width="327" height="138" style={{ height: '40px', width: 'auto' }} />
                    </a>

                    {/* Desktop nav */}
                    <nav style={{ alignItems: 'center', gap: 'clamp(16px, 2.6vw, 36px)' }} className="hidden md:flex">
                        {navLinks.map(link => (
                            <a key={link.href} href={link.href} className="nav-link" aria-current={link.page === pageId ? 'page' : undefined}>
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
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '11px', color: '#111111' }}
                        aria-label="Menu"
                        aria-expanded={mobileMenuOpen}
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
                    padding: '16px var(--gutter) 24px',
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
