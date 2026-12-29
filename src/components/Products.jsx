import { useEffect, useRef, useState } from 'react';
import Breadcrumb from './Breadcrumb';
import NexLogistics from './NexLogistics';
import Nyc from './Nyc';

// To add a product, make a component for it and add one more entry here.
const products = [
    { id: 'nexlogistics', tab: 'NexLogistics AI', Details: NexLogistics },
    { id: 'nyc', tab: 'NYC', Details: Nyc },
];

function Products() {
    const [active, setActive] = useState(products[0].id);
    const tabsRef = useRef(null);

    // A link like /products#nyc opens that product.
    useEffect(() => {
        const openLinked = () => {
            const linked = products.find((p) => `#${p.id}` === window.location.hash);
            if (linked) setActive(linked.id);
        };
        const frame = requestAnimationFrame(openLinked);
        window.addEventListener('hashchange', openLinked);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('hashchange', openLinked);
        };
    }, []);

    // Tells the CSS where the selected tab is, so the green pill can slide to it.
    // Measured again when a tab changes size, for example when the font has loaded.
    useEffect(() => {
        const tabs = tabsRef.current;
        const movePill = () => {
            const tab = document.getElementById(`${active}-tab`);
            tabs.style.setProperty('--pill-x', `${tab.offsetLeft}px`);
            tabs.style.setProperty('--pill-width', `${tab.offsetWidth}px`);
            tabs.dataset.ready = 'true';
        };
        movePill();
        const observer = new ResizeObserver(movePill);
        [...tabs.children].forEach((tab) => observer.observe(tab));
        return () => observer.disconnect();
    }, [active]);

    // Left and right arrow keys move between the tabs.
    const handleKeyDown = (e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const index = products.findIndex((p) => p.id === active);
        const next = products[(index + step + products.length) % products.length];
        setActive(next.id);
        document.getElementById(`${next.id}-tab`).focus();
    };

    return (
        <section id="products" style={{ backgroundColor: 'var(--bg)', padding: '140px 0 100px' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 var(--gutter)' }}>
                <div className="reveal" style={{ marginBottom: '32px' }}>
                    <Breadcrumb page="Products" />
                    <h1
                        style={{
                            fontSize: 'clamp(28px, 3.5vw, 42px)',
                            fontWeight: 700,
                            letterSpacing: '-0.025em',
                            lineHeight: 1.15,
                            color: 'var(--text)',
                            maxWidth: '560px',
                        }}
                    >
                        Products we are building.
                    </h1>
                    <div ref={tabsRef} role="tablist" aria-label="Products" className="product-tabs" onKeyDown={handleKeyDown}>
                        {products.map((product) => (
                            <button
                                key={product.id}
                                id={`${product.id}-tab`}
                                type="button"
                                role="tab"
                                aria-selected={active === product.id}
                                aria-controls={product.id}
                                tabIndex={active === product.id ? 0 : -1}
                                className="product-tab"
                                onClick={() => setActive(product.id)}
                            >
                                {product.tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Every product stays in the HTML, so search engines can read them all. */}
                {products.map((product) => (
                    <div key={product.id} id={product.id} role="tabpanel" aria-labelledby={`${product.id}-tab`} className={`product-panel${active === product.id ? ' is-active' : ''}`}>
                        <product.Details />
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Products;
