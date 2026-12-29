const choices = [
    { href: '/products', title: 'Our products', text: 'Software for transport and home repair' },
    { href: '/services', title: 'Custom AI agents', text: 'Built for the way your business works' },
];

function Hero() {
    return (
        <section className="hero">
            <div className="wrap">
                <div className="hero-head">
                    <h1>AI that takes the <span className="hero-word">busywork</span> off your day.</h1>
                    <ul className="hero-choices">
                        {choices.map(({ href, title, text }) => (
                            <li key={href}>
                                <a href={href}>
                                    <span>
                                        <strong>{title}</strong>
                                        {text}
                                    </span>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M5 12h14M13 6l6 6-6 6" />
                                    </svg>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="tiles">
                    <a href="/products#nexlogistics" className="tile">
                        <div className="tile-text">
                            <h2>NexLogistics AI</h2>
                            <p>For transport companies. Send a load to your drivers, read their replies and choose who takes it.</p>
                            <span className="tile-link">See the product</span>
                        </div>
                        <picture className="tile-screen">
                            <source
                                media="(max-width: 640px)"
                                srcSet="/assests/products/nexlogistics-overview-phone.webp"
                                width="640"
                                height="1247"
                            />
                            <img
                                src="/assests/products/nexlogistics-overview.webp"
                                width="2040"
                                height="1275"
                                fetchPriority="high"
                                alt="NexLogistics AI dashboard with loads, income, profit and the loads that need the dispatcher"
                            />
                        </picture>
                    </a>
                    <a href="/products#nyc" className="tile is-dark">
                        <div className="tile-text">
                            <h2>NYC (Near You Care)</h2>
                            <p>For homes. Book a repair for your AC, fridge or washing machine, and approve the price first.</p>
                            <span className="tile-link">See the product</span>
                        </div>
                        <div className="tile-phones">
                            <img src="/assests/products/nyc-track.webp" width="600" height="1333" alt="NYC app: the technician on the way, on a map" />
                            <img src="/assests/products/nyc-estimate.webp" width="600" height="1333" alt="NYC app: the repair price, waiting for approval" />
                        </div>
                    </a>
                </div>
                <p className="screen-note">Both products are in development. Screens show sample data.</p>
            </div>
        </section>
    );
}

export default Hero;
