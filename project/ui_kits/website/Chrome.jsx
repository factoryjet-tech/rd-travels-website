import React from 'react';
import { WhatsAppIcon, PhoneIcon } from './Icons.jsx';

// ── Contact constants ─────────────────────────────────────────────────────────
const WA_RAW     = "917021055109";   // WhatsApp number (E.164 without +)
const WA_DISP    = "+91 70210 55109";
const PHONE_RAW  = "919213612377";   // Call number (E.164 without +)
const PHONE_DISP = "+91 92136 12377";
const EMAIL      = "hello@rdbtravels.in";
const ADDRESS    = "A/501, Rajvi Elegance, Nikol, Ahmedabad – 382350";

// ── Global quote trigger (call from any component) ────────────────────────────
export const openQuoteModal = ({route = "", vehicle = ""} = {}) =>
  window.dispatchEvent(new CustomEvent("rdb:openQuote", {
    detail: {route, vehicle}
  }));

export const draftQuote = message =>
  window.open(`https://wa.me/${WA_RAW}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");

// ── Call dropdown (two numbers) ───────────────────────────────────────────────
const CallMenu = ({ btnClass = "btn btn-call nav__btn", style }) => {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const escape = e => {
      if (e.key === "Escape") { setOpen(false); ref.current?.querySelector("button").focus(); }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <div className="call-menu" ref={ref} style={{ position: "relative", ...style }}>
      <button className={btnClass} onClick={() => setOpen(o => !o)} aria-haspopup="true" aria-expanded={open}>
        <PhoneIcon /> Call <span className="nav__caret" aria-hidden="true">▾</span>
      </button>
      {open && (
        <div className="call-menu__panel" role="menu">
          <a href={`tel:+${WA_RAW}`} className="call-menu__item" role="menuitem" onClick={() => setOpen(false)}>
            <PhoneIcon size={15} /> {WA_DISP}
          </a>
          <a href={`tel:+${PHONE_RAW}`} className="call-menu__item" role="menuitem" onClick={() => setOpen(false)}>
            <PhoneIcon size={15} /> {PHONE_DISP}
          </a>
        </div>
      )}
    </div>
  );
};

// ── Quote / Lead Modal ────────────────────────────────────────────────────────
const QuoteModal = () => {
  const [open, setOpen] = React.useState(false);
  const [form, setForm] = React.useState({ name: "", phone: "", route: "", vehicle: "" });
  const firstRef = React.useRef(null);

  React.useEffect(() => {
    const handler = ({detail}) => {
      setForm(old => ({...old, ...detail}));
      setOpen(true);
    };
    window.addEventListener("rdb:openQuote", handler);
    return () => window.removeEventListener("rdb:openQuote", handler);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const origin = document.activeElement;
    const dialog = firstRef.current.closest('[role="dialog"]');
    firstRef.current.focus();
    const trap = event => {
      if (event.key !== 'Tab') return;
      const fields = dialog.querySelectorAll('button, input, select, a[href]');
      const first = fields[0], last = fields[fields.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    dialog.addEventListener('keydown', trap);
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => {
      dialog.removeEventListener('keydown', trap);
      document.body.style.overflow = "";
      origin?.focus({preventScroll: true});
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const msg = [
      "Hi RDB Travels, I'd like a quote.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Route / Requirement: ${form.route}`,
      form.vehicle ? `Vehicle: ${e.currentTarget.querySelector("select").selectedOptions[0].text}` : "",
    ].filter(Boolean).join("\n");
    draftQuote(msg);
    close();
  };

  if (!open) return null;

  return (
    <div className="qmodal-overlay" onClick={(e) => { if (e.target === e.currentTarget) close(); }} role="presentation">
      <div className="qmodal" role="dialog" aria-modal="true" aria-labelledby="qmodal-title">
        <button className="qmodal__close" onClick={close} aria-label="Close quote form">✕</button>

        <p className="qmodal__eyebrow">Direct from operator · No broker markup</p>
        <h2 className="qmodal__title" id="qmodal-title">Request a quote</h2>
        <p className="qmodal__sub">
          Include the date and group size with your route. You can review your message in WhatsApp before you send it.
        </p>

        <form className="qmodal__form" onSubmit={onSubmit}>
          <div className="qmodal__row">
            <div className="qmodal__field">
              <label htmlFor="qm-name">Your name</label>
              <input id="qm-name" type="text" ref={firstRef} placeholder="Ronak Shah"
                value={form.name} onChange={set("name")} required autoComplete="name" />
            </div>
            <div className="qmodal__field">
              <label htmlFor="qm-phone">Mobile number</label>
              <input id="qm-phone" type="tel" pattern="[ ]*[+]?([0-9][ ]*){7,15}" title="Enter 7 to 15 digits, with an optional country code." placeholder="+91 XXXXX XXXXX"
                value={form.phone} onChange={set("phone")} required autoComplete="tel" />
            </div>
          </div>

          <div className="qmodal__field">
            <label htmlFor="qm-route">Route or requirement</label>
            <input id="qm-route" type="text"
              placeholder="e.g. Ahmedabad to Mumbai, 4 passengers, 12 May"
              value={form.route} onChange={set("route")} required />
          </div>

          <div className="qmodal__field">
            <label htmlFor="qm-vehicle">Vehicle preference <span>(optional)</span></label>
            <select id="qm-vehicle" value={form.vehicle} onChange={set("vehicle")}>
              <option value="">Please suggest a vehicle</option>
              <option value="Sedan">Sedan (Dzire / Etios) · up to 4 passengers</option>
              <option value="MPV">MPV Ertiga · up to 6 passengers</option>
              <option value="SUV">SUV Innova / Crysta · up to 7 passengers</option>
              <option value="Tempo Traveller 12-seater">Tempo Traveller 12-seater</option>
              <option value="Tempo Traveller 14-seater">Tempo Traveller 14-seater</option>
              <option value="Tempo Traveller 17-seater">Tempo Traveller 17-seater</option>
              <option value="Maharaja Tempo 26-seater (push-back recliners)">Maharaja Tempo 26-seater (recliners)</option>
              <option value="Mini Bus 32-seater">Mini Bus 32-seater</option>
              <option value="Bus 45-seater">Bus 45-seater</option>
              <option value="Volvo / BharatBenz 56-seater">Volvo / BharatBenz 56-seater</option>
            </select>
          </div>

          <div className="qmodal__actions">
            <button type="submit" className="btn btn-whatsapp">
              <WhatsAppIcon size={18} /> Continue to WhatsApp
            </button>
            <a href={`tel:+${WA_RAW}`} className="btn btn-call">
              <PhoneIcon size={18} /> Call {WA_DISP}
            </a>
            <a href={`tel:+${PHONE_RAW}`} className="btn btn-call">
              <PhoneIcon size={18} /> Call {PHONE_DISP}
            </a>
          </div>
        </form>

        <p className="qmodal__trust">Send your message to start an enquiry. We’ll confirm availability separately.</p>
      </div>
    </div>
  );
};

// ── Nav data ──────────────────────────────────────────────────────────────────
const NAV_SERVICES = [
  { label: "Car rental with driver", href: "/car-rental-ahmedabad" },
  { label: "Corporate car rental", href: "/corporate-car-rental-ahmedabad" },
  { label: "Tempo Traveller Hire",  href: "/tempo-traveller-hire-ahmedabad" },
  { label: "Bus with Driver",       href: "/bus-hire-ahmedabad" },
  { label: "Airport Transfer",      href: "/airport-transfer-ahmedabad" },
  { label: "Outstation Cab",        href: "/outstation-cab-ahmedabad" },
];
const NAV_ROUTES = [
  { label: "Ahmedabad → Mumbai",    href: "/routes/ahmedabad-to-mumbai" },
  { label: "Ahmedabad → Surat",     href: "/routes/ahmedabad-to-surat" },
  { label: "Ahmedabad → Vadodara",  href: "/routes/ahmedabad-to-vadodara" },
  { label: "Ahmedabad → Rajasthan", href: "/routes/ahmedabad-to-rajasthan" },
  { label: "Ahmedabad → Pune",      href: "/routes/ahmedabad-to-pune" },
  { label: "Ahmedabad → Rajkot",    href: "/routes/ahmedabad-to-rajkot" },
  { label: "Ahmedabad → Bhuj",      href: "/routes/ahmedabad-to-bhuj" },
  { label: "Ahmedabad → Nashik",    href: "/routes/ahmedabad-to-nashik" },
];

// ── Header / Nav ──────────────────────────────────────────────────────────────
const Header = ({ active = "home", tripLink }) => {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [openDrop, setOpenDrop] = React.useState(null); // "services" | "routes" | null

  const toggleDrop = (name) => setOpenDrop(d => d === name ? null : name);

  const link = (id, label) => (
    <a href={id === "home" ? "/" : "/" + id} className="nav__link"
      aria-current={active === id ? "page" : undefined}
    >{label}</a>
  );

  React.useEffect(() => {
    if (!menuOpen && !openDrop) return;
    const close = (e) => { if (!e.target.closest(".nav__inner")) { setMenuOpen(false); setOpenDrop(null); } };
    const escape = e => {
      if (e.key === "Escape") { setMenuOpen(false); setOpenDrop(null); }
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, [menuOpen, openDrop]);

  return (
    <header className="nav">
      <div className="container nav__inner">
        <a href="/" className="brand">
          <span>RDB Travels</span>
        </a>
        <nav id="primary-nav" className={`nav__links${menuOpen ? " nav__links--open" : ""}`} aria-label="Primary navigation">
          {link("home", "Home")}

          {/* Services dropdown */}
          <div className={`nav__dropdown-wrap${openDrop === "services" ? " is-open" : ""}`}>
            <button className="nav__link nav__dropdown-toggle" aria-haspopup="true" aria-expanded={openDrop === "services"} onClick={() => toggleDrop("services")}>
              Services <span className="nav__caret">▾</span>
            </button>
            <div className="nav__dropdown-panel">
              {NAV_SERVICES.map(item => (
                <a key={item.href} className="nav__dropdown-item" href={item.href}>{item.label}</a>
              ))}
            </div>
          </div>

          {/* Routes dropdown */}
          <div className={`nav__dropdown-wrap${openDrop === "routes" ? " is-open" : ""}`}>
            <button className="nav__link nav__dropdown-toggle" aria-haspopup="true" aria-expanded={openDrop === "routes"} onClick={() => toggleDrop("routes")}>
              Routes <span className="nav__caret">▾</span>
            </button>
            <div className="nav__dropdown-panel">
              {NAV_ROUTES.map(item => (
                <a key={item.href} className="nav__dropdown-item" href={item.href}>{item.label}</a>
              ))}
            </div>
          </div>

          {link("about", "About")}
          {link("contact", "Contact")}
          <div className="nav__cta-group">
            <a href={tripLink || `https://wa.me/${WA_RAW}`} className="btn btn-whatsapp nav__btn" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> WhatsApp
            </a>
            {tripLink ? <a className="btn btn-call nav__btn" href={`tel:+${PHONE_RAW}`}><PhoneIcon /> Call</a> : <CallMenu />}
          </div>
        </nav>
        <button
          className={`nav__hamburger${menuOpen ? " nav__hamburger--open" : ""}`}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className="nav__hamburger__line" aria-hidden="true"></span>
          <span className="nav__hamburger__line" aria-hidden="true"></span>
          <span className="nav__hamburger__line" aria-hidden="true"></span>
        </button>
      </div>
    </header>
  );
};

// ── Mobile sticky CTA bar ─────────────────────────────────────────────────────
const MobileCtaBar = ({tripLink}) => (
  <div className="mobile-cta">
    <a href={tripLink || `https://wa.me/${WA_RAW}`} className="btn btn-whatsapp" style={{ flex: 1, justifyContent: "center" }} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon /> WhatsApp us
    </a>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.35rem" }}>
      <a href={`tel:+${WA_RAW}`} className="btn btn-call" style={{ justifyContent: "center", width: "100%" }}>
        <PhoneIcon /> {WA_DISP}
      </a>
      <a href={`tel:+${PHONE_RAW}`} className="btn btn-call" style={{ justifyContent: "center", width: "100%" }}>
        <PhoneIcon /> {PHONE_DISP}
      </a>
    </div>
  </div>
);

// ── Footer ────────────────────────────────────────────────────────────────────
const Footer = ({tripLink}) => (
  <footer className="footer">
    <div className="container">
      <div className="footer__grid">
        <div className="footer__brand">
          <a href="/" className="brand" style={{ color: "var(--color-white)" }}>
            <span style={{ color: "var(--color-white)" }}>RDB Travels</span>
          </a>
          <p style={{ margin: "var(--space-4) 0 0", color: "rgba(255,255,255,0.7)", fontSize: "0.95rem", maxWidth: "36ch" }}>
            Book cars, Tempo Travellers and buses with drivers from our office in Nikol, Ahmedabad.
          </p>
          <p style={{ margin: "var(--space-3) 0 0", color: "rgba(255,255,255,0.45)", fontSize: "0.82rem", lineHeight: 1.5 }}>
            Founded 2015 · Ahmedabad, Gujarat<br />Ronak Dineshbhai Barot, proprietor
          </p>
        </div>
        <div>
          <p className="footer__col-title">Services</p>
          <ul className="footer__list">
            <li><a href="/car-rental-ahmedabad">Car hire with driver</a></li>
            <li><a href="/corporate-car-rental-ahmedabad">Corporate car rental</a></li>
            <li><a href="/corporate-car-rental-ahmedabad#hotel-transfers">Hotel transfers</a></li>
            <li><a href="/tempo-traveller-hire-ahmedabad">Tempo Traveller Hire</a></li>
            <li><a href="/bus-hire-ahmedabad">Bus hire with driver</a></li>
            <li><a href="/airport-transfer-ahmedabad">Ahmedabad airport taxi</a></li>
            <li><a href="/outstation-cab-ahmedabad">Outstation Cab Booking</a></li>
          </ul>
          <p className="footer__col-title" style={{ marginTop: "var(--space-6)" }}>Quick Links</p>
          <ul className="footer__list">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <p className="footer__col-title">Popular Routes</p>
          <ul className="footer__list">
            <li><a href="/routes/ahmedabad-to-mumbai">Ahmedabad → Mumbai</a></li>
            <li><a href="/routes/ahmedabad-to-surat">Ahmedabad → Surat</a></li>
            <li><a href="/routes/ahmedabad-to-vadodara">Ahmedabad → Vadodara</a></li>
            <li><a href="/routes/ahmedabad-to-rajasthan">Ahmedabad → Rajasthan</a></li>
            <li><a href="/routes/ahmedabad-to-pune">Ahmedabad → Pune</a></li>
            <li><a href="/routes/ahmedabad-to-rajkot">Ahmedabad → Rajkot</a></li>
            <li><a href="/routes/ahmedabad-to-bhuj">Ahmedabad → Bhuj / Kutch</a></li>
            <li><a href="/routes/ahmedabad-to-nashik">Ahmedabad → Nashik</a></li>
          </ul>
        </div>
        <div>
          <p className="footer__col-title">Get in Touch</p>
          <ul className="footer__list">
            <li><a href={tripLink || `https://wa.me/${WA_RAW}`} target="_blank" rel="noopener noreferrer">WhatsApp {WA_DISP}</a></li>
            <li><a href={`tel:+${WA_RAW}`}>Call {WA_DISP}</a></li>
            <li><a href={`tel:+${PHONE_RAW}`}>Call {PHONE_DISP}</a></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li style={{ color: "rgba(255,255,255,0.7)" }}>{ADDRESS}</li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <span>© 2026 RDB Travels. All rights reserved.{tripLink && <> Website by <a href="https://factoryjet.com/" rel="noopener" target="_blank">FactoryJet</a></>}</span>
        <span>Nikol, Ahmedabad · Gujarat</span>
      </div>
    </div>
  </footer>
);

export { Header, MobileCtaBar, Footer, QuoteModal };
