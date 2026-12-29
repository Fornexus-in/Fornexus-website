import { useState } from 'react';

const services = [
    {
        name: 'Customer support',
        text: 'Answers common questions at any hour, and passes the difficult ones to your team.',
        example: (
            <>
                <p className="say">Where is my order?</p>
                <p className="say is-agent">It left our store this morning. You will get it tomorrow.</p>
            </>
        ),
    },
    {
        name: 'Voice calls',
        text: 'Picks up calls, confirms appointments and follows up with leads.',
        example: (
            <>
                <p className="say is-agent">Your visit is tomorrow at 10 am. Does that still suit you?</p>
                <p className="say">Yes, I will be there.</p>
            </>
        ),
    },
    {
        name: 'Data and reports',
        text: 'Reads your spreadsheets and databases, and tells you what changed in plain words.',
        example: (
            <>
                <p className="say">Why are sales lower this week?</p>
                <p className="say is-agent">Most of the drop is from one shop. It was closed for two days.</p>
            </>
        ),
    },
    {
        name: 'Daily workflows',
        text: 'Takes over data entry, lead routing, invoices and follow-up emails.',
        example: (
            <ol className="flow">
                <li>Invoice arrives by email</li>
                <li>Details go into your sheet</li>
                <li>Your team gets a message</li>
            </ol>
        ),
    },
];

const steps = [
    ['Week 1', 'We agree on the job', 'We look at how you work today. You get a clear scope, a timeline and a written proposal.'],
    ['Weeks 2 to 3', 'We build and test it', 'We train the agent on your data and try it on real situations. You review it and ask for changes.'],
    ['From week 4', 'It starts working', 'We connect it to the tools you use, watch how it does and improve it every month.'],
];

const industries = [
    'online shops', 'real estate', 'clinics', 'restaurants', 'education', 'recruitment', 'travel', 'finance and insurance',
];

function HomeServices() {
    const [active, setActive] = useState(0);

    return (
        <>
            <section className="home-services">
                <div className="wrap">
                    <div className="services-head reveal">
                        <h2>Need something of your own? We build it.</h2>
                        <p>
                            Tell us which work takes too much of your day. We build an AI agent for
                            that job and connect it to the tools you already use.
                        </p>
                    </div>
                    <div className="service-panel reveal">
                        <ul className="service-list">
                            {services.map((service, i) => (
                                <li key={service.name} className={i === active ? 'is-active' : undefined}>
                                    <h3>
                                        <button type="button" aria-expanded={i === active} aria-controls={`service-${i}`} onClick={() => setActive(i)}>
                                            {service.name}
                                        </button>
                                    </h3>
                                    <div id={`service-${i}`} className="service-text">
                                        <p>{service.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className="service-stage">
                            {services.map((service, i) => (
                                <div
                                    key={service.name}
                                    className={`service-example${i === active ? ' is-active' : ''}`}
                                    role="group"
                                    aria-label={`Example of ${service.name.toLowerCase()}`}
                                >
                                    {service.example}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="home-industries reveal">
                        <p><strong>Works well for</strong> {industries.join(', ')}.</p>
                        <a href="/services#industries" className="text-link">See examples for your industry</a>
                    </div>
                </div>
            </section>
            <section className="home-section is-alt">
                <div className="wrap">
                    <h2 className="reveal">From first call to a working agent in about a month</h2>
                    <ol className="steps reveal">
                        {steps.map(([when, title, text]) => (
                            <li key={when}>
                                <span className="step-when">{when}</span>
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </li>
                        ))}
                    </ol>
                    <a href="/services" className="btn-primary">See our services</a>
                </div>
            </section>
        </>
    );
}

export default HomeServices;
