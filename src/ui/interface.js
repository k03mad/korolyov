const paths = {
    skip: '<path fill="currentColor" stroke="none" d="M4 5 15 12 4 19V5ZM16 5h3v14h-3z"/>',
    book: '<path d="M3 4l6-2 6 2 6-2v18l-6 2-6-2-6 2zM9 2v18m6-16v18"/>',
    coffee: '<path d="M3 9h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 9h2a3.5 3.5 0 0 1 0 7h-2M6 3v2.5M10 3v2.5M14 3v2.5"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 11v6m0-10v.2"/>',
    settings:
        '<circle cx="12" cy="12" r="3.3"/><path d="M10 2h4l.6 2.4 2.1 1.2 2.4-.7 2 3.4-1.8 1.8v3.8l1.8 1.8-2 3.4-2.4-.7-2.1 1.2L14 22h-4l-.6-2.4-2.1-1.2-2.4.7-2-3.4 1.8-1.8v-3.8L2.9 8.3l2-3.4 2.4.7 2.1-1.2Z"/>',
    screen: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
    exitScreen: '<path d="M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3"/>',
    keys: '<rect x="1" y="5" width="22" height="14" rx="2"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',
    next: '<path d="m9 5 7 7-7 7"/>',
    prev: '<path d="m15 5-7 7 7 7"/>',
    down: '<path d="m5 9 7 7 7-7"/>',
    check: '<path d="m5 12 5 5L20 6" stroke-width="3"/>',
    close: '<path d="m5 5 14 14M5 19 19 5"/>',
    car: '<path d="M3 11 5 6h13l2 5m-17 0h17v6H3zM6 14h2m7 0h2M4 18v1m15-1v1M2 3h7m6 18h7"/>',
    bearing: '<path fill="currentColor" stroke="none" d="M12 1 22 22 12 18 2 22Z"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16 7-2 7-7 3 3-7Z"/>',
    flight: '<path d="M2 12.5 22 3l-6 18-4-7-10-1.5Z"/><path d="m12 14 10-11M9 17l-3 3m0-4-2 2"/>',
    camera: '<rect x="2.5" y="6.5" width="13.5" height="11" rx="2.5"/><path d="m16 10 5.5-3v10L16 14"/>',
    beam: '<path d="M12 5c13 0 13 14 0 14-2-2-2-12 0-14M2 9l5-3M2 13l5-3M2 17l5-3M2 21l5-3"/>',
    arrow: '<path d="M3 12 12 4v5h9v6h-9v5z"/>',
    horn: '<path d="M8 9h3l7-5v16l-7-5H8zM21 7q3 5 0 10M8 12H5M2 12a1.5 2.7 0 1 1 3 0 1.5 2.7 0 1 1-3 0"/>',
    hazard: '<path d="M12 3 2 20h20ZM12 10v4m0 3v.1"/>',
    pause: '<path stroke-width="4" d="M8 5v14m8-14v14"/>',
    reset: '<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
    boost: '<path d="m13 2-9 12h7l-1 8 10-13h-8Z"/>',
};

export const icon = name => {
    if (name === 'go') {
        return '<svg viewBox="0 0 36 24" fill="currentColor"><path d="M0 24 11 12 4 0h8l7 12L8 24zm15 0 11-12-7-12h8l7 12-11 12z"/></svg>';
    }

    return `<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${
        paths[name]
    }</svg>`;
};

export const $ = s => document.querySelector(s);
export const $$ = s => [...document.querySelectorAll(s)];
let timer;

export const notify = msg => {
    $('#notice').textContent = msg;
    clearTimeout(timer);
    timer = setTimeout(() => ($('#notice').textContent = ''), 2400);
};

export const syncFullscreenButtons = () => {
    const isFullscreen = Boolean(document.fullscreenElement);
    const label = isFullscreen ? 'Выйти из полноэкранного режима' : 'На весь экран';

    for (const button of $$('button[data-icon="screen"]')) {
        button.title = label;
        button.setAttribute('aria-label', label);
        button.innerHTML = icon(isFullscreen ? 'exitScreen' : 'screen');
    }
};

export const neighbourhoods = [
    'Дворцовая площадь',
    'Проспект Космонавтов',
    'Подлипки-Дачные',
    'Костино',
    'Болшево',
    'Юбилейный',
    'Валентиновка',
    'Ярославское шоссе',
];
