import {carNames, carDrivetrains} from '../../vehicles/player-car.js';
import {cityPreviews} from '../garage/previews.js';
import {$, $$, icon} from '../interface.js';

export const updateAudioControls = sound => {
    const preferences = sound.pref;
    const on = sound.enabled;
    const label = on ? sound.title : 'Радио выкл.';
    const radio = $('#radio');
    radio.classList.toggle('playing', Boolean(sound.ctx) && on);
    radio.classList.toggle('muted', !on);
    $('#station').textContent = label;
    radio.setAttribute('aria-pressed', String(Boolean(sound.ctx) && on));
    radio.title = `${label} · M`;
    radio.setAttribute('aria-label', `${label} · включить или выключить музыку`);

    for (const range of $$('[data-vol]')) {
        const part = range.dataset.vol;
        const level = part === 'music' && !on ? 0 : preferences[part];
        range.value = level;
        range.style.setProperty('--volume', `${level}%`);
        range.nextElementSibling.textContent = `${level}%`;
    }
};

const helpPages = [
    [
        ['W / S', 'Газ, тормоз и задний ход'],
        ['A / D', 'Руль влево и вправо'],
        ['Пробел', 'Ручник для заноса'],
        ['Shift', 'Закись азота'],
        ['R', 'На дорогу'],
        ['Tab', 'Карта и телепорт'],
        ['Esc', 'Меню и свободный полёт'],
        ['P', 'Пауза'],
        ['C', 'Погоня или салон'],
        ['Мышь', 'Потянуть для обзора'],
        ['L', 'Ближний или дальний свет'],
        ['E', 'Взмах дворников'],
        ['Z / X', 'Поворотники'],
        ['V / F', 'Аварийка и гудок'],
        ['H', 'Скрыть интерфейс'],
        ['M / N', 'Радио, следующий трек'],
        ['Двойной клик', 'Сброс ракурса в гараже'],
        ['Esc', 'К машине из полёта'],
    ],
    [
        ['Левый стик', 'Руль'],
        ['RT / LT', 'Газ, тормоз и задний ход'],
        ['A / X', 'Ручник, закись азота'],
        ['B', 'На дорогу'],
        ['Вид', 'Карта и телепорт'],
        ['B', 'Назад в меню'],
        ['Меню', 'Пауза или продолжить'],
        ['Y / RS', 'Сменить вид, осмотреться'],
        ['↑ / ↓', 'Фары, дворники'],
        ['← / →', 'Радио, следующий трек'],
        ['LB / RB', 'Поворотники, вместе — аварийка'],
        ['Нажать RS', 'Сигнал'],
        ['LB / RB', 'Сменить машину в гараже'],
        ['Y', 'Выбор времени суток'],
        ['RS', 'Поворот машины в гараже'],
        ['Нажать RS', 'Сброс ракурса в гараже'],
        ['Крестовина', 'Навигация по меню'],
        ['A / B', 'Выбрать или вернуться'],
    ],
    [
        ['‹   ›', 'Поворот руля'],
        ['Газ', 'Ускорение'],
        ['Тормоз', 'Остановка и задний ход'],
        ['Ручник', 'Нажать для заноса'],
        ['boost', 'Закись азота'],
        ['reset', 'Вернуть машину на дорогу'],
        ['camera', 'Сменить камеру'],
        ['Потянуть', 'Осмотреться'],
        ['book', 'Карта и телепорт'],
        ['Карта', 'Касание для выбора места'],
        ['beam', 'Ближний или дальний свет'],
        ['wipe', 'Взмах дворников'],
        ['arrow', 'Поворотники'],
        ['hazard', 'Аварийка'],
        ['horn', 'Сигнал'],
        ['Два пальца', 'Масштаб карты'],
    ],
];

const hints = [
    'Управлять машиной можно и стрелками. В гараже потяните машину вверх, чтобы разглядеть крышу. Двойной щелчок вернёт исходный ракурс.',
    'Обозначения для контроллера Xbox. RS и LS — правый и левый стики. Если геймпад подключён, нажмите на нём любую кнопку, чтобы браузер его увидел.',
    'Нажимайте газ и руль одновременно. Для выбора машины в гараже коснитесь её, для поворота проведите пальцем по кузову.',
];

const section = items =>
    `<div>${items
        .map(
            ([id, text]) =>
                `<p class="key"><kbd>${/^[a-z]+$/.test(id) ? icon(id) : id}</kbd>${text}</p>`,
        )
        .join('')}</div>`;

export const renderAboutMenu = () => `
    <p><strong>Королёв</strong> — любительский проект, созданный ради удовольствия. Просто сесть за руль, покататься по знакомым улицам, посмотреть на город с высоты и немного отвлечься.</p>
    <p>Город воссоздан по общедоступным картам, фотографиям, уличным панорамам и другим открытым источникам. Я стараюсь передать атмосферу и узнаваемые черты города, но не претендую на абсолютную точность. Что-то могло измениться, а что-то пришлось додумать.</p>
    <p>Картографические данные © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a> (ODbL 1.0). Данные рельефа — SRTM (USGS), тайлы Mapzen.</p>
    <p><strong>Никакой рекламы.</strong> Все вывески, названия организаций, торговые марки и модели автомобилей присутствуют исключительно для воссоздания городской среды. Я ничего не рекламирую и не представляю интересы упомянутых компаний. Все права на товарные знаки принадлежат их владельцам.</p>
    <p><strong>Это всего лишь игра.</strong> Проект предоставляется «как есть», без каких-либо гарантий. Автор не несёт ответственности за возможные последствия его использования в пределах, допускаемых законодательством. Игра не предназначена для обучения вождению или навигации.</p>
    <p>Соблюдайте правила дорожного движения в реальной жизни.</p>
    <p><strong>Приятной поездки!</strong></p>`;

export const renderHelpMenu = n => {
    const list = helpPages[n];

    return (
        `<div class="quality">${['Клавиатура', 'Геймпад', 'Сенсор']
            .map(
                (l, i) =>
                    `<button data-keys="${i}" aria-pressed="${i === n}" class="secondary ${
                        n === i ? 'selected' : ''
                    }">${l}</button>`,
            )
            .join('')}</div>` +
        `<div class="twoCols">${section(list.slice(0, list.length / 2))}${section(
            list.slice(list.length / 2),
        )}</div><p class="desc">${hints[n]}</p>` +
        `<div class="flightTip">${icon('flight')}<span><b>Свободный полёт</b> ${
            [
                'В меню Esc выберите полёт. Двигайтесь на WASD, тяните мышью для обзора, колесом меняйте масштаб. E и Q меняют высоту, Shift ускоряет, Z замедляет. R вернёт камеру к машине, Esc вернёт за руль.',
                'В меню выберите полёт. Левый стик управляет движением, правый меняет направление взгляда. RT поднимает, LT опускает, X ускоряет, A замедляет. Нажмите B, чтобы снова сесть за руль.',
                'Выберите полёт в меню паузы. Левый джойстик управляет движением, стрелки справа меняют высоту. Потяните экран для обзора. Молния включает быстрый полёт.',
            ][n]
        }</span></div>`
    );
};

export const renderSettingsMenu = (preferences, running) => {
    const volumes = [
        ['fx', 'Машина'],
        ['ambient', 'Окружение'],
        ['music', 'Радио'],
    ];

    const settings = [
        ['Лёгкая', 'Без динамических теней и сложных отражений.'],
        ['Высокая', 'Игра подстраивает разрешение, чтобы держать 60 кадров/с.'],
        [
            'Ультра',
            'Чёткие тени и отдельные зеркала. Снижение разрешения только при высокой нагрузке.',
        ],
    ];

    const sliders = volumes
        .map(
            ([id, label]) =>
                `<label class="volume"><span>${
                    label
                }</span><input type="range" min="0" max="100" step="1" data-vol="${
                    id
                }" aria-label="${label}"><output></output></label>`,
        )
        .join('');

    const presets = settings
        .map(
            ([title], i) =>
                `<button data-quality="${i}" aria-pressed="${
                    preferences.quality === i
                }" class="secondary ${i === preferences.quality ? 'selected' : ''}">${
                    title
                }</button>`,
        )
        .join('');

    const notes = settings
        .map(
            ([, text], i) =>
                `<span data-preset="${i}"${i === preferences.quality ? '' : ' hidden'}>${
                    text
                }</span>`,
        )
        .join('');

    const change =
        running === undefined
            ? ''
            : `<span class="pendingQuality"${
                  preferences.quality === running ? ' hidden' : ''
              }>Изменения вступят в силу при следующей загрузке города.</span>`;

    return (
        `<section class="mixer"><small>Громкость</small>${sliders}</section>` +
        `<section class="presets"><small>Графика</small><div class="quality">${presets}</div>` +
        `<div class="desc" aria-live="polite">${notes}${change}</div></section>` +
        `<button class="secondary" data-action="help">${icon('keys')} Управление</button>`
    );
};

const button = (action, label, glyph) =>
    `<button class="secondary" data-action="${action}">${glyph ? icon(glyph) : ''}${
        label
    }</button>`;

export const renderPauseMenu = (config, location, canSwitch, flying) => {
    const car = canSwitch ? button('pit', 'Сменить машину') : button('again', 'Начать заново');
    const map = button('map', 'Карта Королёва', 'book');
    const settings = button('settings', 'Настройки', 'settings');

    const actions = flying
        ? `<div class="pair">${button('land', 'К машине', 'car')}${settings}</div>`
        : `<div class="pair">${map}${button(
              'flight',
              'Свободный полёт',
              'flight',
          )}</div><div class="pair">${car}${settings}</div>`;

    return (
        `<div class="trip"><small>Королёв</small><b>${location?.street || config.place}</b>` +
        `<span>${carNames[config.car]} · ${carDrivetrains[config.car]}</span></div>` +
        `<button class="primary" data-action="resume">${
            flying ? 'Продолжить полёт' : 'Продолжить'
        } ${icon('go')}</button>${actions}${button('garage', 'В гараж')}`
    );
};

export const getTripImage = config => {
    const url = cityPreviews[config.area];

    $('.trip').style.backgroundImage =
        `linear-gradient(90deg,#0b0f18ee 0%,#0b0f18a4 53%,#12152011),url("${url}")`;
};
