const header = document.querySelector('header.nav');
const hamburger = header.querySelector('.nav__hamburger');
const links = header.querySelector('.nav__links');
const menus = header.querySelectorAll('.nav__dropdown-wrap');

function toggleMenu(open) {
  links.classList.toggle('nav__links--open', open);
  hamburger.classList.toggle('nav__hamburger--open', open);
  hamburger.setAttribute('aria-expanded', open);
  hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

function expand(selected) {
  menus.forEach(menu => {
    menu.classList.toggle('is-open', menu === selected);
    menu.querySelector('button').setAttribute('aria-expanded', menu === selected);
  });
}

hamburger.addEventListener('click', () => toggleMenu(!links.classList.contains('nav__links--open')));
document.addEventListener('click', event => {
  const button = event.target.closest('.nav__dropdown-toggle');
  expand(button?.getAttribute('aria-expanded') === 'false' ? button.closest('.nav__dropdown-wrap') : null);
  if (!header.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const trigger = header.querySelector('.is-open button');
  if (trigger) {
    trigger.focus();
    expand(null);
  } else if (links.classList.contains('nav__links--open')) {
    hamburger.focus();
    toggleMenu(false);
  }
});

// Keep the existing Rajasthan URL and make a chosen city shareable.
const chooser = document.querySelector('.rp-quote-card .city-choices');
if (chooser) {
  const choices = Array.from(chooser.querySelectorAll('button'));
  const scenes = document.querySelectorAll('#rajasthan-view img');
  const drafts = Array.from(document.querySelectorAll('a[href^="https://wa.me/"][href$="to%20rajasthan"]'),
    link => ({link, original:link.href}));
  function selectCity(id) {
    const selected = choices.find(button => button.id === id) || choices[0];
    document.querySelector('[data-destination]').textContent = id === selected.id ? selected.textContent : 'Rajasthan';
    choices.forEach(button => button.setAttribute('aria-pressed', button === selected));
    scenes.forEach(image => {
      image.hidden = image.dataset.city !== selected.id;
      if (!image.hidden) image.loading = 'eager';
    });
    // A default picture alone does not imply that the visitor chose Jaipur.
    drafts.forEach(({link, original}) => {
      link.href = id === selected.id
        ? original.replace(/rajasthan$/, encodeURIComponent(selected.textContent + ', Rajasthan'))
        : original;
    });
  }
  chooser.hidden = false;
  selectCity(location.hash.slice(1));
  window.addEventListener('hashchange', () => selectCity(location.hash.slice(1)));
  choices.forEach(button => button.addEventListener('click', () => {
    selectCity(button.id);
    history.replaceState(null, '', '#' + button.id);
  }));
}

const comparison = document.querySelector('#monthly-comparison');
if (comparison) {
  const [days, daily, monthly] = comparison.querySelectorAll('input');
  const result = comparison.querySelector('output');
  const currency = new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 2
  });
  const money = paise => currency.format(paise / 100);
  function compareQuotes() {
    if (!days.validity.valid) {
      result.textContent = 'Use a whole number of working days from 1 to 31.';
    } else if (!daily.validity.valid || !monthly.validity.valid) {
      result.textContent = daily.validity.valueMissing || monthly.validity.valueMissing
        ? 'Enter both costs to compare your quotes.'
        : 'Use positive costs of at least one rupee with up to two decimal places.';
    } else {
      const total = days.valueAsNumber * Math.round(daily.valueAsNumber * 100);
      const difference = total - Math.round(monthly.valueAsNumber * 100);
      result.textContent = difference === 0
        ? 'Both options cost the same at ' + money(total) + '.'
        : 'Daily bookings total ' + money(total) + '. ' +
          (difference > 0 ? 'Monthly hire' : 'Daily bookings') + ' would cost ' +
          money(Math.abs(difference)) + ' less.';
    }
  }
  comparison.addEventListener('input', compareQuotes);
  compareQuotes();
  comparison.hidden = false;
}
