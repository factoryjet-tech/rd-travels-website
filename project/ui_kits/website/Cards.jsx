import React from 'react';
import { openQuoteModal } from './Chrome.jsx';

// RDB Travels — Cards (vehicle + route + scenario + faq + chips)

const Chip = ({ children }) => <span className="chip">{children}</span>;

const VehicleCard = ({ id, vehicle, icon, image, altText, category, name, capacity, desc, ctaLabel, ctaHref }) => (
  <article id={id} className="vehicle-card">
    {image
      ? <div className="vehicle-card__photo"><img src={image} alt={altText || name} loading="lazy" width="756" height="500" decoding="async" /><span className="photo-label">Illustrative</span></div>
      : <div className="vehicle-card__icon">{icon}</div>
    }
    <div>
      <div className="vehicle-card__category">{category}</div>
      <h3 className="vehicle-card__name">{name}</h3>
      <div className="vehicle-card__capacity">{capacity}</div>
    </div>
    <p className="vehicle-card__desc">{desc}</p>
    <div className="vehicle-card__includes">Driver included</div>
    {ctaHref
      ? <a className="vehicle-action" href={ctaHref}>{ctaLabel} <span className="arrow">→</span></a>
      : <button className="vehicle-action" onClick={() => openQuoteModal({ vehicle })}>{ctaLabel} <span className="arrow">→</span></button>
    }
  </article>
);

const RouteCard = ({ name, meta, desc, href, city = href?.split('-').pop() || 'ahmedabad' }) => (
  <article className="route-card">
    <img loading="lazy" decoding="async" alt="" width="756" height="500" className="postcard"
      src={'/public/images/cities/' + city + '.webp'} />
    <h3 className="route-card__name">{name}</h3>
    <div className="route-card__meta">{meta}</div>
    <p className="route-card__desc">{desc}</p>
    {href
      ? <a href={href} style={{ fontWeight: 600, color: "var(--color-ink)", textDecoration: "none", fontSize: "0.95rem" }}>Plan this trip →</a>
      : <button className="vehicle-action" onClick={openQuoteModal}>Request a quote →</button>
    }
  </article>
);

const ScenarioCard = ({ icon, title, sub, onClick, href }) => (
  href
    ? <a href={href} className="scenario-card">
        <span className="scenario-card__icon">{icon}</span>
        <div>
          <span className="scenario-card__title">{title}</span>
          <p className="scenario-card__sub">{sub}</p>
        </div>
        <span className="scenario-card__arrow">→</span>
      </a>
    : <button type="button" className="scenario-card" onClick={onClick || (() => openQuoteModal({ route: title }))}>
        <span className="scenario-card__icon">{icon}</span>
        <div>
          <span className="scenario-card__title">{title}</span>
          <p className="scenario-card__sub">{sub}</p>
        </div>
        <span className="scenario-card__arrow">→</span>
      </button>
);

// Channel card — contact page (WhatsApp / Phone / Email)
const ChannelCard = ({ icon, eyebrow, title, value, desc, ctaLabel, ctaHref, featured }) => (
  <article className={"channel-card" + (featured ? " channel-card--featured" : "")}>
    <div className="channel-card__icon">{icon}</div>
    <div className="channel-card__eyebrow">{eyebrow}</div>
    <h3 className="channel-card__title">{title}</h3>
    <div className="channel-card__value">{value}</div>
    <p className="channel-card__desc">{desc}</p>
    {ctaHref
      ? <a href={ctaHref} className="channel-card__cta">{ctaLabel} <span className="arrow">→</span></a>
      : <span className="channel-card__cta" aria-hidden="true">{ctaLabel} <span className="arrow">→</span></span>
    }
  </article>
);

// Credential card — about page (✓ tile + title + body)
const CredentialCard = ({ title, body }) => (
  <article className="credential-card">
    <div className="credential-card__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7"/></svg>
    </div>
    <h4 className="credential-card__title">{title}</h4>
    <p className="credential-card__body">{body}</p>
  </article>
);

const FaqItem = ({ q, a, defaultOpen = false }) => {
  const [open, setOpen] = React.useState(defaultOpen);
  const id = React.useId();
  return (
    <div className="faq-item">
      <button
        id={`faq-btn-${id}`}
        className="faq-item__q"
        aria-expanded={open}
        aria-controls={`faq-answer-${id}`}
        onClick={() => setOpen(o => !o)}
      >
        <span>{q}</span>
        <span className="faq-item__icon" aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      <div
        id={`faq-answer-${id}`}
        role="region"
        aria-labelledby={`faq-btn-${id}`}
        hidden={!open}
      >
        <p className="faq-item__a">{a}</p>
      </div>
    </div>
  );
};

const Pillar = ({ n, title, body }) => (
  <div className="pillar">
    <div className="pillar__numeral">{n}</div>
    <div>
      <h3 className="pillar__title">{title}</h3>
      <p className="pillar__body">{body}</p>
    </div>
  </div>
);

export { Chip, VehicleCard, RouteCard, ScenarioCard, ChannelCard, CredentialCard, FaqItem, Pillar };
