import {licensePlates} from '../../vehicles/exterior/fittings.js';
import {carNames, carPaints, carDrivetrains} from '../../vehicles/player-car.js';
import {$, icon} from '../interface.js';

import {cityPreviews, paintPreviews} from './previews.js';

export const renderCarSwitcher = preferences => {
    const seats = carNames.map((name, i) => {
        const active = preferences.car === i;

        return `<button data-seat="${i}" aria-pressed="${active}">
      <img alt="" width="660" height="333">
      <span><strong>${name}</strong><small>${carDrivetrains[i]}<br>${carPaints[i][preferences.colors[i]][0]}</small><em>${licensePlates[i]} 777</em></span>
      ${active ? `<b class="tick">${icon('check')}</b>` : ''}
    </button>`;
    });

    return (
        `<div class="fleetLine" role="group" aria-label="Автомобиль">${seats.join('')}</div>` +
        `<div class="roadsideFooter"><button class="primary" data-action="apply-roadside">Дальше ${icon(
            'go',
        )}</button></div>`
    );
};

export const showCarPreviews = (modal, preferences) => {
    modal
        .querySelectorAll('[data-seat] img')
        .forEach((el, i) => (el.src = paintPreviews[i][preferences.colors[i]]));
};

const isGoogleChrome = () => {
    const {userAgentData, userAgent} = navigator;

    return (
        userAgentData?.brands?.some(({brand}) => brand === 'Google Chrome') ??
        (/\b(?:Chrome|CriOS)\//.test(userAgent) &&
            !/\b(?:EdgA?|OPR|YaBrowser|SamsungBrowser)\//.test(userAgent))
    );
};

export const showLoadingScreen = config => {
    const tray = $('#departure');
    const {place, area} = config;

    const tip =
        config.startPoint?.goal?.name ||
        (isGoogleChrome()
            ? 'На мини-карте можно выбрать место, проложить маршрут или перенестись туда.'
            : 'Для лучшей производительности используйте Google Chrome.');

    tray.innerHTML = `<div class="backdrop"></div><div class="location">
    <small>Королёв</small>
    <strong>${place}</strong><div><i></i></div><span class="step" role="status">Загрузка города</span><p>${tip}</p>
  </div>`;

    tray.firstElementChild.style.backgroundImage = `url("${cityPreviews[area]}")`;
    tray.classList.remove('leaving');
    tray.hidden = false;

    const bar = tray.querySelector('i'),
        phase = tray.querySelector('.step');

    let updated = performance.now();

    const reveal = () => {
        bar.style.transform = 'scaleX(1)';
        tray.classList.add('leaving');

        setTimeout(() => {
            if (tray.classList.contains('leaving')) {
                tray.hidden = true;
                tray.replaceChildren();
            }
        }, 444);
    };

    reveal.progress = async (progress, label) => {
        bar.style.transform = `scaleX(${progress})`;

        if (phase.textContent !== label) {
            phase.textContent = label;
        }

        if (performance.now() - updated < 31) {
            return;
        }

        await (globalThis.scheduler?.yield
            ? globalThis.scheduler.yield()
            : new Promise(resolve => setTimeout(resolve, 0)));

        updated = performance.now();
    };

    return reveal;
};
