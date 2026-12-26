import React from 'react';
import { Destination } from './src/Destination.jsx';
import { WhatsAppIcon, PhoneIcon } from './Icons.jsx';
import { openQuoteModal } from './Chrome.jsx';
import { VehicleCard, RouteCard } from './Cards.jsx';
import { cars, fleet, routes } from './src/catalog.js';
import { HOME_FAQ_DATA } from './src/home-faq.js';

const HomeFaqItem = ({ n, q, a }) => {
  const [open, setOpen] = React.useState(false);
  return (
    <div className={`hfaq-item${open ? ' hfaq-item--open' : ''}`}>
      <button className="hfaq-item__q" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span className="hfaq-item__num">{String(n).padStart(2, '0')}</span>
        <span className="hfaq-item__text">{q}</span>
        <span className="hfaq-item__icon" aria-hidden="true">{open ? '−' : '+'}</span>
      </button>

        <div className="hfaq-item__a" hidden={!open}>
          <p>{a}</p>
        </div>
    </div>
  );
};

const HomeFaqSection = () => {
  const tabs = Object.keys(HOME_FAQ_DATA);
  const [active, setActive] = React.useState(tabs[0]);
  return (
    <section className="home-faq">
      <div className="container">
        <div className="home-faq__header">
          <h2 className="home-faq__h2">Before you book a cab</h2>
        </div>
        <div className="home-faq__tabs" role="group" aria-label="FAQ categories">
          {tabs.map(tab => (
            <button key={tab}

              aria-pressed={active === tab}
              className={`home-faq__tab${active === tab ? ' home-faq__tab--on' : ''}`}
              onClick={() => setActive(tab)}>
              {tab}
            </button>
          ))}
        </div>
        {tabs.map(tab => (
          <div key={tab} className="home-faq__cols" hidden={active !== tab}>
            {HOME_FAQ_DATA[tab].map(({q, a}, i) => (
              <HomeFaqItem key={q} n={i + 1} q={q} a={a} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

const categories = ['Car with driver','Tempo Traveller','Bus hire'];
const serviceLinks = [
  ['car-rental','Car rental'],['corporate-car-rental','Corporate travel'],['airport-transfer','Airport taxi'],['outstation-cab','Outstation cabs'],
  ['tempo-traveller-hire','Tempo Traveller'],['bus-hire','Bus hire']
];

export function HomePage() {
  const [destination, setDestination] = React.useState("");
  const requestTrip = () => openQuoteModal({ route: destination ? "Ahmedabad to " + destination : "" });
  return <>
    <section className="departure">
      <div className="container departure-grid">
        <div className="departure-copy">
          <span className="eyebrow">Local operator since 2015</span>
          <h1>Car rental and taxi service in Ahmedabad</h1>
          <p className="lead">Book a car with a driver for airport pickups, business meetings or trips to Mumbai, Udaipur and Jaipur. For larger groups, choose a Tempo Traveller or a bus with up to 56 seats.</p>
          <div className="departure-actions">
            <button className="btn btn-whatsapp" onClick={requestTrip}><WhatsAppIcon /> Get a quote</button>
            <a href="tel:+919213612377" className="btn btn-call"><PhoneIcon /> +91 92136 12377</a>
          </div>
          <p className="availability">Your request goes straight to our team in Nikol.</p>
        </div>
        <Destination onSelect={setDestination} />
      </div>
      <nav className="service-links" aria-label="Explore services">
        <div className="container">
          {serviceLinks.map(([slug,label]) => <a key={slug} href={'/'+slug+'-ahmedabad'}>{label} <span aria-hidden="true">↗</span></a>)}
        </div>
      </nav>
    </section>
    <section className="section fleet" id="fleet">
      <div className="container">
        <h2>How many people are travelling?</h2>
        <p className="lead">The seats below are for passengers. If you’re bringing suitcases, tell us how many so we can check the boot space too.</p>
        <div className="grid-auto-260">
          {fleet.map((key,i) => {
            const [name,photo,seats,desc] = cars[key];
            const type = i < 3 ? 0 : i < 6 ? 1 : 2;
            return <VehicleCard key={key} id={'vehicle-'+i} name={name} vehicle={['Sedan','MPV','SUV'][i]}
              category={categories[type]} image={'/public/images/vehicles/'+photo+'.webp'}
              capacity={seats+' passengers'} desc={desc}
              ctaLabel={['Get a quote','Compare Tempo Travellers','Compare buses'][type]}
              ctaHref={[undefined,'/tempo-traveller-hire-ahmedabad','/bus-hire-ahmedabad'][type]} />;
          })}
        </div>
      </div>
    </section>
    <section className="section container business-intro" aria-labelledby="business-title">
      <div className="prose">
        <h2 id="business-title">Corporate car rental and hotel transfers</h2>
        <p>Is a client flying in for a meeting in Gandhinagar? Send us their flight time and office address. If they’re checking into a hotel first, we’ll include that stop in the quote.</p>
        <a href="/corporate-car-rental-ahmedabad">Explore corporate cab services →</a>
      </div>
      <div className="booking-examples">
        <a href="/corporate-car-rental-ahmedabad#monthly">
          <strong>Monthly car rental</strong>
          <span>Compare daily and monthly quotes for a car with a driver.</span>
        </a>
        <a href="/corporate-car-rental-ahmedabad#hotel-transfers">
          <strong>Airport pickups for hotel guests</strong>
          <span>Plan arrivals by flight, luggage and hotel entrance.</span>
        </a>
        <a href="/corporate-car-rental-ahmedabad#vendors">
          <strong>Choosing a cab vendor</strong>
          <span>Check waiting charges and billing terms before you commit.</span>
        </a>
      </div>
    </section>
    <section className="section destinations">
      <div className="container">
        <h2>Outstation cabs from Ahmedabad</h2>
        <p className="lead">Use these drive times as a starting point. Traffic, meal breaks and your final address can change the journey.</p>
        <div className="grid-auto-320">
          {Object.entries(routes).map(([id,[city,meta,desc]]) => <RouteCard key={id} city={id==='rajasthan'?'jaipur':id}
            name={'Ahmedabad to '+city} href={'/routes/ahmedabad-to-'+id} meta={meta} desc={desc} />)}
          <RouteCard name="Going somewhere else?" meta="One way, return or several cities" desc="Send us your itinerary, even if you’re still deciding where to stay." />
        </div>
      </div>
    </section>
    <section className="section reasons">
      <div className="container">
        <div className="reasons-intro"><h2>How to compare taxi services in Ahmedabad</h2></div>
        <div className="prose">
          <p>A drop at Mumbai airport is a different booking from a weekend in Mumbai with the car available both days. Tell us when you’ll last need the driver. That one detail helps us price the right trip.</p>
          <p>When you compare quotes, check the kilometres and hours included, the driver’s allowance and any extra charges for tolls, parking or permits. If you need a GST invoice, let us know before booking.</p>
          <a href="/contact">Send your trip details →</a>
        </div>
      </div>
    </section>
    <HomeFaqSection />
    <section className="section container booking-end">
      <h2>Where should we pick you up?</h2>
      <button className="btn btn-whatsapp" onClick={requestTrip}><WhatsAppIcon /> Request a quote</button>
    </section>
  </>;
}
