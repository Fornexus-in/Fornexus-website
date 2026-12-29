import Questions from './Questions';
import { faqs } from '../faqs';
import { earlyAccessLink } from '../links';

function NexLogistics() {
    return (
        <>
            <div className="product-intro">
                <div>
                    <img src="/assests/products/nexlogistics-logo.svg" alt="NexLogistics AI" width="209" height="29" />
                    <h2>Find a driver for every load without calling around</h2>
                </div>
                <div>
                    <p>
                        Dispatch software for transport companies. One screen for your loads,
                        your drivers and what you earn.
                    </p>
                    <div className="feature-actions">
                        <a href={earlyAccessLink('NexLogistics AI')} target="_blank" rel="noopener noreferrer" className="btn-primary">
                            Get early access
                        </a>
                        <span className="product-status">In development</span>
                    </div>
                </div>
            </div>
            <figure className="product-screen">
                <picture>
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
                        alt="NexLogistics AI dashboard: three loads that need the dispatcher, with loads, income, profit and free drivers at the top"
                    />
                </picture>
                <figcaption className="screen-note">The NexLogistics AI dashboard, shown with sample data.</figcaption>
            </figure>
                <div className="feature">
                    <div className="feature-text">
                        <h3>Send once. Drivers answer in their own language.</h3>
                        <p>
                            A load goes to your WhatsApp driver groups. NexLogistics AI reads the
                            replies and shows you who said yes and at what price.
                        </p>
                        <ul className="ticks">
                            <li>Understands replies in English, Tamil and Hindi</li>
                            <li>Free drivers are listed first, then those with the most trips with you</li>
                            <li>You always make the final choice</li>
                            <li>Drivers never see the customer’s name, phone number or price</li>
                        </ul>
                    </div>
                    <div className="feature-screen">
                        <img
                            src="/assests/products/nexlogistics-choose.webp"
                            width="916"
                            height="1484"
                            loading="lazy"
                            alt="Three drivers said yes to a load. Each one is shown with truck, trips and their own reply, and a Choose button"
                        />
                    </div>
                </div>

                <div className="feature is-flipped">
                    <div className="feature-text">
                        <h3>Customers stop calling to ask where the truck is</h3>
                        <p>
                            Send them a link. It shows if a truck is booked, on the road or
                            delivered. They do not need an app or a login.
                        </p>
                        <ul className="ticks">
                            <li>An AI voice agent can take bookings by phone</li>
                            <li>Or add a load yourself in the dashboard</li>
                            <li>Reports show loads, income and profit</li>
                        </ul>
                    </div>
                    <div className="feature-screen">
                        <img
                            src="/assests/products/nexlogistics-track.webp"
                            width="640"
                            height="985"
                            loading="lazy"
                            className="is-phone"
                            alt="The customer’s tracking page: Chennai to Hyderabad, on the road, with the finished steps marked"
                        />
                    </div>
                </div>
            <Questions title="Questions about NexLogistics AI" items={faqs.nexlogistics} />
        </>
    );
}

export default NexLogistics;
