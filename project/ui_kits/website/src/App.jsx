import React from 'react';

import { Header, MobileCtaBar, Footer, QuoteModal } from '../Chrome.jsx';
import { HomePage } from '../HomePage.jsx';
import { AboutPage, ContactPage } from '../AboutContact.jsx';

// ── Page meta ─────────────────────────────────────────────────────────────────
const META = {
  home: {
    title: "Car Rental and Taxi Service in Ahmedabad | RDB Travels",
    desc: "Rent a car with a driver in Ahmedabad for airport transfers, office visits or outstation trips. Compare cars, Tempo Travellers and buses. Get a quote on WhatsApp.",
    canonical: "https://www.rdbtravels.com/",
  },
  about: {
    title: "About RDB Travels | Ahmedabad Taxi Operator Since 2015",
    desc: "Meet Ronak Dineshbhai Barot, founder of RDB Travels. Our team in Nikol, Ahmedabad arranges vehicles with drivers for family trips, weddings and work travel.",
    canonical: "https://www.rdbtravels.com/about",
  },
  contact: {
    title: "Ahmedabad Cab Booking | RDB Travels Contact Number",
    desc: "Call +91 92136 12377 or WhatsApp +91 70210 55109 for an Ahmedabad cab quote. Share your pickup, destination and date, or find our office in Nikol.",
    canonical: "https://www.rdbtravels.com/contact",
  }
};

export { META };

export function App({page}) {
  return (
    <>
      <Header active={page} />
      <main id="main-content">
        {page === "home"    && <HomePage />}
        {page === "about"   && <AboutPage />}
        {page === "contact" && <ContactPage />}
      </main>
      <Footer />
      <MobileCtaBar />
      <QuoteModal />
    </>
  );
}
