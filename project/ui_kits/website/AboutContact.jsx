import React from 'react';
import { WhatsAppIcon, PlaneIcon, TempleIcon, RingIcon, BuildingIcon } from './Icons.jsx';
import { openQuoteModal, draftQuote } from './Chrome.jsx';
import { ScenarioCard } from './Cards.jsx';

// RDB Travels — About page

// ─── Reveal hook (about) ───────────────────────────────────────────────────────
const useAboutReveal = (threshold = 0.12) => {
  const ref = React.useRef(null);
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
};

const FounderPortraitCard = () => {
  const [ref, visible] = useAboutReveal(0.1);
  return (
    <div ref={ref} className={`about-portrait-card${visible ? " about-portrait-card--in" : ""}`}>
      <div className="about-portrait-card__frame">
        <img
          src="public/images/ronak-portrait-fleet.webp"
          alt="Ronak Dineshbhai Barot, founder of RDB Travels, Ahmedabad"
          className="about-portrait-card__img"
          width="533"
          height="800"
          loading="eager"
          decoding="async"
          fetchpriority="high"
        />

      </div>
      <div className="about-portrait-card__caption">
        <div className="about-portrait-card__name">Ronak Dineshbhai Barot</div>
        <div className="about-portrait-card__role">Founder · RDB Travels · Ahmedabad</div>
      </div>
    </div>
  );
};

const AboutPage = () => (
  <>
    <section className="section container founder">
      <div className="prose">
        <h1>About RDB Travels</h1>
        <p>Ronak Dineshbhai Barot started RDB Travels in Ahmedabad in 2015. Today, our office in Nikol arranges cars, Tempo Travellers and buses with drivers for journeys across Gujarat and neighbouring states.</p>
        <h2>Who handles your booking?</h2>
        <p>You speak to our Ahmedabad team. If a train is running late or a relative needs a second pickup, you can come back to the same WhatsApp chat with the change.</p>
        <a href="/contact">Contact our office →</a>
      </div>
      <FounderPortraitCard />
    </section>
    <section className="section section--alt">
      <div className="container reasons-layout">
        <h2>Planning a group trip</h2>
        <div className="prose">
          <p>For a wedding, start with where guests are staying. A bus can collect the main group from the hotel while a car meets family members arriving later at Ahmedabad airport.</p>
          <p>For an office outing, send us the reporting time, pickup points and expected return. We’ll help you compare the seating options and check the route to the venue.</p>
          <a href="/#fleet">Compare vehicle sizes →</a>
        </div>
      </div>
    </section>
  </>
);

const ContactPage = () => (
  <>
    <section className="section enquiries">
      <div className="container">
        <h1>Contact RDB Travels in Ahmedabad</h1>
        <p className="lead">For a cab booking in Ahmedabad, call <a href="tel:+919213612377">+91 92136 12377</a> or send your trip details on WhatsApp. For a return trip, include the date you’ll be coming back.</p>
        <div className="grid-2" style={{ gap: "var(--space-7)" }}>
          <div>
            <h2>Start with a trip</h2>
            <div style={{ display:"grid", gap:16 }}>
              <ScenarioCard icon={<PlaneIcon />} title="Mumbai airport drop" sub="Include your departure time and terminal." />
              <ScenarioCard icon={<TempleIcon />} title="Somnath and Dwarka" sub="Tell us where you plan to stay each night." />
              <ScenarioCard icon={<RingIcon />} title="Wedding transport" sub="Share guest numbers and venue timings." />
              <ScenarioCard icon={<BuildingIcon />} title="Corporate travel services" sub="Send the office address and pickup schedule." />
            </div>
            <p className="business-link"><a href="/corporate-car-rental-ahmedabad">Compare corporate car rental services in Ahmedabad</a></p>
          </div>
          <div>
            <h2>Request a quote</h2>
            <QuoteForm />
          </div>
        </div>
      </div>
    </section>
    <section className="section section--alt">
      <div className="container">
        <h2>Our office in Nikol</h2>
        <div className="grid-3">
          <div><h3>WhatsApp</h3><a href="https://wa.me/917021055109">+91 70210 55109</a></div>
          <div><h3>Call</h3><a href="tel:+919213612377">+91 92136 12377</a><p>Monday to Saturday, 8 am to 9 pm IST</p></div>
          <div><h3>Address</h3><p>A/501, Rajvi Elegance, Nikol<br/>Ahmedabad 382350, Gujarat</p></div>
        </div>
      </div>
    </section>
  </>
);

const Field = ({ label, value, onChange, placeholder, help, error }) => (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span style={{ fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0", color: "var(--color-ink)" }}>{label}</span>
      <input
        name={label}
        pattern={label === "Phone" ? "[ ]*([+]?91[ ]*)?[6-9]([ ]*[0-9]){9}[ ]*" : undefined}
        type={label === "Phone" ? "tel" : label.startsWith("Email") ? "email" : "text"}
        required={!label.startsWith("Email")}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          background: "#fff",
          border: `1px solid ${error ? "var(--color-error)" : "rgba(26,24,21,0.18)"}`,
          borderRadius: 10,
          padding: "12px 14px",
          fontFamily: "var(--font-sans)",
          fontSize: "0.95rem",
          color: "var(--color-ink)",
        }}
      />
      <span style={{ fontSize: "0.78rem", color: error ? "var(--color-error)" : "var(--color-ink-mute)" }}>
        {error || help}
      </span>
    </label>
  );

const QuoteForm = () => {
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => setReady(true), []);
  const [phone, setPhone] = React.useState("");
  const digits = phone.replace(/\D/g, "");
  const phoneError = digits.length >= 10 && !/^(?:91)?[6-9]\d{9}$/.test(digits);
  const submit = event => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const parts = Array.from(fields).filter(([, value]) => value.trim());
    draftQuote(["Hi RDB Travels, I'd like a quote.", ...parts.map(([k,v]) => k + ": " + v)].join("\n"));
  };
  return (
    <form method="post" onSubmit={submit}>
      <fieldset disabled={!ready} className="trip-form" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
      <Field label="Pickup" placeholder="Satellite, Ahmedabad" help="Your pickup neighbourhood or address." />
      <Field label="Destination" placeholder="Mumbai International Airport" help="Include the final address if you know it." />
      <Field label="Travel date" placeholder="DD / MM / YYYY" help="When do you leave?" />
      <Field label="Group size" placeholder="2 adults, 1 child" help="Helps us pick the right vehicle." />
      <Field label="Phone" placeholder="+91 98xxx xxxxx" value={phone} onChange={(e) => setPhone(e.target.value)}
        help="Use a number we can reach during the trip." error={phoneError && "Indian numbers start with 6, 7, 8, or 9."} />
      <Field label="Email (optional)" placeholder="you@example.com" help="Only if you want a GST invoice copy." />
      <div style={{ gridColumn: "1 / -1", display: "flex", gap: "var(--space-3)", flexWrap: "wrap", marginTop: "var(--space-2)" }}>
        <button className="btn btn-primary" type="submit">Continue to WhatsApp</button>
        <button type="button" className="btn btn-whatsapp" onClick={openQuoteModal}><WhatsAppIcon /> Use the short form</button>
      </div>
      <p style={{ gridColumn: "1 / -1", fontSize: "0.82rem", color: "var(--color-ink-mute)", margin: 0 }}>
        Review the draft in WhatsApp and tap send to reach our team.
      </p>
      </fieldset>
    </form>
  );
};

export { AboutPage, ContactPage, QuoteForm };
