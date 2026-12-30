import {licensePlates} from '../../vehicles/exterior/fittings.js';
import {carPaints, carNames, carDrivetrains} from '../../vehicles/player-car.js';
import {$, $$} from '../interface.js';

const renderVehicleCard = (name, i) => {
    const paints = carPaints[i].map(
        ([label, color], j) =>
            `<button style="--color:${color}" title="${label}" aria-label="${label}" data-paint="${j}" data-model="${i}"></button>`,
    );

    return `<div class="vehicle" role="group" aria-label="${name}">
    <button class="pickCar" data-car="${i}"><b></b>
      <span class="vehicleTitle">${name}</span>
      <span class="registration"><span>${licensePlates[i]}</span><span>777</span></span>
      <span class="carFacts"><span>${carDrivetrains[i]}</span><span>7DCT</span></span>
    </button>
    <div class="finishes" role="group" aria-label="Цвет ${name}">
      <div>${paints.join('')}</div>
      <span class="paintLabel" aria-live="polite"></span>
    </div>
  </div>`;
};

export const createGarageMenu = (preferences, sync, proceed) => {
    const fleet = $('#fleet'),
        go = $('#start');

    fleet.innerHTML = carNames.map((name, i) => renderVehicleCard(name, i)).join('');
    const fleetSlots = $$('#fleet .vehicle');
    go.addEventListener('click', proceed);

    fleet.addEventListener('click', event => {
        const button = event.target.closest('[data-paint]');

        if (!button) {
            return;
        }

        const car = Number(button.dataset.model);
        preferences.colors[car] = Number(button.dataset.paint);
        preferences.car = car;
        sync();
    });

    return function () {
        for (const [i, slot] of fleetSlots.entries()) {
            slot.querySelector('.paintLabel').textContent = carPaints[i][preferences.colors[i]][0];
            slot.classList.toggle('driving', i === preferences.car);

            slot.querySelectorAll('[data-paint]').forEach((el, j) =>
                el.setAttribute('aria-pressed', String(j === preferences.colors[i])),
            );
        }
    };
};
