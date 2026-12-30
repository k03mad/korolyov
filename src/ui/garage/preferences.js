import {carPaints} from '../../vehicles/player-car.js';

const DEFAULT_PAINTS = [1, 2],
    PREFERENCES_STORAGE_KEY = '19b23e17-a7bd-4a84-884f-386efc56ce1c';

const validateIndex = (value, max, fallback = 0) =>
    Number.isInteger(value) && value >= 0 && value <= max ? value : fallback;

export const loadPreferences = () => {
    const preferences = {
        car: 1,
        colors: [...DEFAULT_PAINTS],
        quality: 1,
        music: 36,
        fx: 65,
        ambient: 72,
        muted: false,
    };

    let saved;

    try {
        saved = JSON.parse(localStorage.getItem(PREFERENCES_STORAGE_KEY));
    } catch {}

    if (!saved || typeof saved !== 'object') {
        return preferences;
    }

    if (typeof saved.muted === 'boolean') {
        preferences.muted = saved.muted;
    }

    for (const [k, max] of Object.entries({
        car: 1,
        quality: 2,
        music: 100,
        fx: 100,
        ambient: 100,
    })) {
        preferences[k] = validateIndex(saved[k], max, preferences[k]);
    }

    const {colors} = saved;

    preferences.colors = carPaints.map((list, i) =>
        validateIndex(colors?.[i], list.length - 1, DEFAULT_PAINTS[i]),
    );

    return preferences;
};

export const savePreferences = preferences => {
    try {
        localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(preferences));
    } catch {}
};
