import React from 'react';
import { Header, MobileCtaBar, Footer } from '../Chrome.jsx';
import { WhatsAppIcon, PhoneIcon } from '../Icons.jsx';
import { routes, cars } from './catalog.js';
import { services } from './services.js';
import { guides } from './route-guides.js';

export const trips = {};
for (const [id, entry] of Object.entries(services)) {
  trips[id+'-ahmedabad'] = {...entry, id, canonical:'https://www.rdbtravels.com/'+id+'-ahmedabad'};
}
for (const [id, entry] of Object.entries(guides)) {
  const path = 'routes/ahmedabad-to-'+id;
  trips[path] = {...entry, id, route:true, canonical:'https://www.rdbtravels.com/'+path};
}

const cities = ['Jaipur','Udaipur','Jodhpur','Mount Abu','Jaisalmer','Bikaner'];
const slug = city => city.toLowerCase().replace(' ','-');

function Scene({trip}) {
  const {route,photo,id} = trip;
  if (!route) return <div className="service-scene">
    <img className="service-car" src={'/public/images/vehicles/'+photo+'.webp'} alt="" width="756" height="500"/>
    <span className="photo-label">Illustrative</span>
  </div>;
  return <div className="rp-quote-card">
    {id !== 'rajasthan' ? <img className="postcard" alt="" width="756" height="500" src={'/public/images/cities/'+id+'.webp'}/> : <>
      <div id="rajasthan-view">
        {cities.map((city,i) => <img className="postcard" key={city} data-city={slug(city)} hidden={i!==0} alt={city}
          src={'/public/images/cities/'+slug(city)+'.webp'} width="756" height="500" loading={i===0?'eager':'lazy'} />)}
      </div>
      <div hidden className="city-choices" role="group" aria-label="Choose a city for your quote">
        {cities.map((city,i) => <button type="button" key={city} id={slug(city)} aria-pressed={i===0} aria-controls="rajasthan-view">{city}</button>)}
      </div>
    </>}
    <div className="trip-line">Ahmedabad
      <svg className="trip-track" aria-hidden="true" viewBox="0 0 310 57" fill="none">
        <path d="M12 40C62 -15 105 68 158 30S234 61 298 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 6"/>
        <circle cx="12" cy="40" r="6" fill="currentColor"/><circle cx="298" cy="14" r="7" fill="currentColor"/>
        <circle cx="298" cy="14" r="11" stroke="currentColor"/>
      </svg>
      <span data-destination="">{routes[id][0]}</span>
    </div>
  </div>;
}

function TripFleet({trip}) {
  const {route, vehicles} = trip;
  const choices = vehicles || ['sedan','ertiga','innova','t12','t17','t26'];
  return <section className="section container" id="fleet">
    <h2 id="fleet-heading">{route?'Vehicle options for '+routes[trip.id][0]:'Compare passenger seats'}</h2>
    <div className={route?'trip-list':'trip-comparison'}>
      {choices.map(id=>{
        const [name,image,seats,desc] = cars[id];
        return <article key={id}>
          {!route && <div className="vehicle-card__photo"><img src={'/public/images/vehicles/'+image+'.webp'} loading="lazy" alt="" width="756" height="500"/><span className="photo-label">Illustrative</span></div>}
          <h3>{name}</h3><span>{seats} passengers</span>{!route && <p>{desc}</p>}
        </article>;
      })}
    </div>
    <p className="trip-tip">These counts exclude the driver. Let us know about large bags or mobility equipment so we can check space before you book.</p>
  </section>;
}

function BookingSection({section}) {
  const {id, heading, intro, items, action, request} = section;
  return <section className="section container booking-guide" id={id}>
    <div className="reasons-layout">
      <div className="prose">
        <h2>{heading}</h2>
        <p>{intro}</p>
        <a className="btn btn-whatsapp" href={'https://wa.me/917021055109?text='+encodeURIComponent(request.trim())}>
          <WhatsAppIcon/> {action}
        </a>
        {section.related && <p><a href={section.related[0]}>{section.related[1]}</a></p>}
      </div>
      <div className="prose">
        {items.map(([name, body]) => <div key={name}><h3>{name}</h3><p>{body}</p></div>)}
      </div>
    </div>
  </section>;
}

function MonthlyComparison() {
  return <div id="monthly-comparison" hidden>
    <p>Compare two quotes for the same car, route and hours. Include the driver and fuel in both figures, along with expected overtime, extra kilometres and tax. A self-drive quote leaves out the driver.</p>
    <div className="compare-inputs">
      <label>Working days<input id="days" type="number" min="1" max="31" required defaultValue="22" inputMode="numeric"/></label>
      <label>Cost per day (₹)<input id="daily-rate" type="number" min="1" max="9999999" step="0.01" required inputMode="decimal"/></label>
      <label>Monthly cost (₹)<input id="month-total" type="number" min="1" max="99999999" step="0.01" required inputMode="decimal"/></label>
    </div>
    <output htmlFor="days daily-rate month-total" aria-live="polite">Enter both costs to compare your quotes.</output>
  </div>;
}

export function TripPage({trip}) {
  const {id, route, heading, lead, guide, notes, faq} = trip;
  const request = route ? 'a cab from Ahmedabad to '+(id === 'rajasthan' ? id : routes[id][0]) : heading;
  const tripLink = 'https://wa.me/917021055109?text='+encodeURIComponent('Hi RDB Travels, please quote for '+request);
  const quote = <a href={tripLink} className="btn btn-whatsapp"><WhatsAppIcon/> Get a quote</a>;
  const related = route ? ['outstation-cab','car-rental','tempo-traveller-hire'] : Object.keys(services).filter(key=>key!==id);
  return <>
    <Header active={route?'routes':'services'} tripLink={tripLink} />
    <main id="main">
      <section className="container trip-intro">
        <div>
          <a className="trip-parent" href={route?'/outstation-cab-ahmedabad':'/'}>{route?'Outstation cabs':'RDB Travels'}</a>
          <h1>{heading}</h1>
          {route && <p className="trip-length">{routes[id][1]}</p>}
          <p className="lead">{lead}</p>
          <div className={route?'rp-hero__ctas':'sp-ctas'}>{quote}<a href="tel:+919213612377" className="btn btn-call"><PhoneIcon/> +91 92136 12377</a></div>
        </div>
        <Scene trip={trip}/>
      </section>
      <section className="section section--alt" id="use-cases">
        <div className="container reasons-layout" id="how-it-works">
          <div id="why-rdb"><h2 id="why-heading">{guide}</h2></div>
          <div className="prose" id="hiw-heading">
            {notes.map(([label,body,anchor])=><div key={label} id={anchor}><h3>{label}</h3><p>{body}</p>
              {anchor === 'monthly' && <MonthlyComparison/>}
            </div>)}
          </div>
        </div>
      </section>
      {trip.sections?.map(section => <BookingSection key={section.id} section={section}/>)}
      <div id="comparison"><TripFleet trip={trip}/></div>
      <section className="section section--alt" id="faq">
        <div className="container reasons-layout" id="pricing">
          <h2 id="faq-heading">{route?'Questions about the trip to '+routes[id][0]:'Fares and booking questions'}</h2>
          <div>{faq.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>
      <section className="section container" id="related">
        <div className="reasons-layout" id="coverage">
          <div id="cov-heading"><h2 id="related-heading">More trips from Ahmedabad</h2></div>
          <div className="trip-links" id="services">
            {related.map(key=><a key={key} href={'/'+key+'-ahmedabad'}>{services[key].heading}</a>)}
            {Object.entries(routes).filter(([key])=>key!==id).map(([key,[name]])=><a key={key} href={'/routes/ahmedabad-to-'+key}>Ahmedabad to {name}</a>)}
            <a href="/routes/ahmedabad-to-rajkot#dwarka">Jamnagar and Dwarka</a>
          </div>
        </div>
      </section>
      <section className="section container booking-end" id="book">
        <div id="book-now"><h2 id="cta-heading">Get a fare for your dates</h2><p>Include your pickup point, last stop and number of passengers.</p></div>
        {quote}
      </section>
    </main>
    <Footer tripLink={tripLink}/><MobileCtaBar tripLink={tripLink}/>
  </>;
}
