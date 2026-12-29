import Questions from './Questions';
import { faqs } from '../faqs';
import { earlyAccessLink } from '../links';

const screens = [
    {
        src: '/assests/products/nyc-book.webp',
        alt: 'NYC booking screen: choose what is wrong with the AC, a day and a time slot',
        title: 'Book a time',
        text: 'Say what is wrong, then pick a day and a time slot.',
    },
    {
        src: '/assests/products/nyc-track.webp',
        alt: 'NYC tracking screen: a map with the technician on the way and a door PIN',
        title: 'See who is coming',
        text: 'Follow the technician on the map. A door PIN confirms it is the right person.',
    },
    {
        src: '/assests/products/nyc-estimate.webp',
        alt: 'NYC estimate screen: the problem found, the price of each part and an approve button',
        title: 'Approve the price',
        text: 'See each part and its price. The repair starts only after you say yes.',
    },
    {
        src: '/assests/products/nyc-partner.webp',
        alt: 'NYC partner app: a new AC repair job with distance, time slot and earnings',
        title: 'For technicians',
        text: 'Their own app shows new jobs, the distance and what they earn.',
    },
];

function Nyc() {
    return (
        <>
            <div className="product-intro">
                <div>
                    <p className="nyc-name">
                        <img src="/assests/products/nyc-logo.png" alt="" width="68" height="72" />
                        NYC (Near You Care)
                    </p>
                    <h2>AC, fridge or washing machine broken? Book the repair from your phone</h2>
                </div>
                <div>
                    <p>
                        An app for homes and a second one for technicians. Starting in and
                        around Neyveli, Tamil Nadu.
                    </p>
                    <div className="feature-actions">
                        <a href={earlyAccessLink('NYC (Near You Care)')} target="_blank" rel="noopener noreferrer" className="btn-primary">
                            Get early access
                        </a>
                        <span className="product-status">In development</span>
                    </div>
                </div>
            </div>
            <ul className="phones" tabIndex={0} aria-label="NYC app screens">
                {screens.map((screen) => (
                    <li key={screen.src}>
                        <img src={screen.src} alt={screen.alt} width="600" height="1333" loading="lazy" />
                        <h3>{screen.title}</h3>
                        <p>{screen.text}</p>
                    </li>
                ))}
            </ul>
            <p className="screen-note">App design with sample data.</p>
            <div className="two-lists">
                <div>
                    <h3>At home</h3>
                    <ul className="ticks">
                        <li>Repairs for AC, fridge and washing machine</li>
                        <li>A day and a time slot that suit you</li>
                        <li>You know who is coming, and when they arrive</li>
                        <li>No repair starts before you approve the price</li>
                    </ul>
                </div>
                <div>
                    <h3>For technicians</h3>
                    <ul className="ticks">
                        <li>New jobs with the distance and the time slot</li>
                        <li>See what a visit pays before accepting it</li>
                        <li>Send the customer an estimate from the app</li>
                        <li>All jobs and earnings in one place</li>
                    </ul>
                </div>
            </div>
            <Questions title="Questions about NYC" items={faqs.nyc} />
        </>
    );
}

export default Nyc;
