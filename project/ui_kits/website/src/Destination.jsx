import React from 'react';

const destinations = [
  {name: 'Mumbai', id: 'mumbai', href: '/routes/ahmedabad-to-mumbai', landmark: 'Bandra-Worli Sea Link'},
  {name: 'Jaipur', id: 'jaipur', href: '/routes/ahmedabad-to-rajasthan#jaipur', landmark: 'Hawa Mahal'},
  {name: 'Udaipur', id: 'udaipur', href: '/routes/ahmedabad-to-rajasthan#udaipur', landmark: 'Lake Pichola and City Palace'}
];

export function Destination({onSelect}) {
  const [city, choose] = React.useState(destinations[0]);
  return (
    <div className="departure-art">
      <div className="city-scene" id="city-scene">
        {destinations.map(({id, name, landmark}) => (
          <picture key={id} hidden={city.id !== id}>
            <source media="(max-width: 550px)" srcSet={`/public/images/journeys/small/${id}.webp`} />
            <img className="skyline" width="1902" height="827"
              src={`/public/images/journeys/${id}.webp`}
              srcSet={`/public/images/journeys/small/${id}.webp 1080w, /public/images/journeys/${id}.webp 1902w`}
              sizes="(max-width: 940px) 90vw, (max-width: 1510px) 48vw, 680px" loading={id === city.id ? 'eager' : 'lazy'} fetchpriority={id === city.id ? 'high' : 'low'}
              alt={`Illustrative view of an Innova near ${landmark}, ${name}`} />
          </picture>
        ))}
      </div>
      <div className="journey-picker">
        <span className="journey-start">Ahmedabad</span>
        <svg key={city.id} className="drive" aria-hidden="true" viewBox="0 0 144 32" fill="none">
          <path d="M5 22C46 22 56 11 98 11H138" stroke="currentColor" strokeWidth="2" strokeDasharray="3 5" strokeLinecap="round" />
          <circle cx="5" cy="22" r="4" fill="currentColor" />
          <g className="car">
            <path d="M-14 3v-6l4-1 4-6H4l5 6 5 2v5Z" fill="currentColor"/>
            <path d="M-7-4l3-4h2v4zm7 0v-4h3l3 4z" fill="white"/>
            <circle cx="-8" cy="3" r="3" stroke="white" fill="currentColor"/>
            <circle cx="8" cy="3" r="3" stroke="white" fill="currentColor"/>
          </g>
        </svg>
        <div role="group" aria-label="Preview a destination" className="city-choices">
          {destinations.map(item => (
            <button type="button" key={item.id} aria-pressed={city === item}
              aria-controls="city-scene" onClick={() => { choose(item); onSelect(item.name); }}>{item.name}</button>
          ))}
        </div>
        {destinations.map(({href, id, name}) => (
          <a key={id} href={href} hidden={city.id !== id} className="route-go"
            aria-label={'View Ahmedabad to ' + name + ' route'} title={'Ahmedabad → ' + name}>
            <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3 10H17M10 3l7 7-7 7"/>
            </svg>
          </a>
        ))}
      </div>
    </div>
  );
}
