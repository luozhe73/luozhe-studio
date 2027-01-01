import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource/space-grotesk/latin-400.css';
import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-600.css';
import { createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import AboutPage from './AboutPage.tsx';
import './about.css';

const container = document.getElementById('about-root');
if (container) {
  hydrateRoot(container, createElement(AboutPage, { initialLocale: 'zh' }));
}

const light = document.querySelector('.about-light');
if (light) {
  void import('./light-field').then(({ mountLightField }) => mountLightField(light));
}
