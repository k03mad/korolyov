import {stores, genericStoreNames} from './catalog.js';

const coast =
    'fruits oven fish tickets florals vision espresso pizza travel lunch evening holiday bouquet sweets bakery farm star dine water'.split(
        ' ',
    );

const rows = genericStoreNames.filter(key => key !== 'avocado');
const service = new Set([2, 6, 17, 24, 25, 29]);

export const getStoreKey = (n, j, beach = false) => {
    if (beach && (n + j) % 3 === 0) {
        return coast[(n * 5 + 7 * j) % coast.length];
    }

    return rows[(n * 31 + j * 19) % rows.length];
};

// use the same coordinates for the door, the room and the walk from the kerb
export const getShopUnitPlan = (key, w, n) => {
    const shop = stores[key],
        simple = service.has(shop.room),
        sx = n % 2 ? -1 : 1;

    let gap;

    if (n % 3 === 0) {
        gap = 0.563;
    } else {
        gap = n % 5 === 3 ? 0.771 : 0.348;
    }

    const pair = w > 12.348;
    const present = pair ? w * 0.596 : w;
    const width = Math.min(present - gap, 8.454 + (n % 4) * 0.658);
    const wall = present - width;
    const cx = sx * ((w - present) * 0.5 + (n % 4 === 0 ? 0.271 : 0) * wall);
    const double = width > 5.33 && (simple || n % 3 === 1);
    const size = double ? 1.914 : 1.113;
    const offset = width > 4.18 && n % 4 !== 1 ? sx * (width - size) * 0.423 : 0;
    return {shop, simple, sx, width, cx, size, double, offset, present, door: cx + offset};
};
