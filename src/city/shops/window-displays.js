import * as T from 'three';

import {stores} from './catalog.js';
import {buildShopInterior} from './interior-glass.js';
import {getShopUnitPlan} from './layout.js';
import {buildStorePlate, getPosterRect, getPosterMaterial} from './sign-atlas.js';

const dark = 0x32_3d_45;
const glaze = 0x4e_5e_68;
const bright = 0xf5_eb_df;
const pearl = new T.Color(1.71, 1.63, 1.39);
const orange = new T.Color(2.84, 1.39, 0.548);
const blue = new T.Color(1.11, 2.12, 2.53);

const related = [
    11, 6, 12, 16, 20, 30, 1, 1, 3, 10, 9, 20, 25, 6, 16, 30, 17, 16, 19, 17, 4, 0, 17, 0, 29, 12,
    28, 28, 26, 24, 15, 1,
];

const adverts = [
    7, 0, 4, 1, 6, 2, 5, -1, 2, 0, 2, 6, 3, 5, 0, 7, 1, 1, 1, 1, 6, 1, 5, 1, 2, 4, 5, -1, 1, 3, 2,
    7,
];

const metal = [0x24_34_40, 0xd1_d4_ce, 0x76_57_41, 0x4b_47_46, 0xa5_aa_a2, 0x31_34_31, 0xef_e9_d9];

const siding = [
    0xc9_be_b2, 0xb7_bf_c4, 0x27_3c_48, 0x47_3b_3a, 0x62_47_32, 0xef_e3_c3, 0x6a_6e_70, 0xb0_a5_99,
];

const covered = new Set([0, 3, 4, 8, 11, 20, 21, 22, 23]);

// draw the same elevations in merged buildings and in the streamed street furniture
export const handDisplay = (builder, limit = 146) => ({
    part(type, color, x, y, z, w, h, d, a = 0, tilt = 0) {
        let material;

        if (type === 'steel') {
            material = builder.metal;
        } else {
            material = type === 'bright' ? builder.lamp : builder.matte;
        }

        builder.box(material, color, x, y, z, w, h, d, a, tilt);
    },
    pane(id, x, y, z, w, h, d, tint) {
        buildShopInterior(builder, id, x, y, z, w, h, 0, 0, d, tint);
    },
    brand(shop, ...args) {
        buildStorePlate(builder, shop, ...args);
    },
    poster(id, x, y, z, w, h, a = 0) {
        const mat = getPosterMaterial(builder.w);

        builder.part(mat, 'detail', getPosterRect(id), () =>
            builder.panel(mat, 0xff_ff_ff, x, y, z, w, h, a),
        );
    },
    fine() {
        builder.level(limit);
    },
    done() {
        builder.level();
    },
});

const valance = (draw, base, x, y, z, width, depth, style, d) => {
    const {part} = draw;
    const w = Math.min(width - 0.19, style % 2 ? 7.413 : 12.11);
    const l = Math.min(depth - 0.071, style % 3 ? 1.283 : 1.817);
    const a = style % 2 ? 0.312 : 0.232;

    const drop = Math.sin(a) * l,
        v = z + l * 0.5 * Math.cos(a);

    part('trim', base, x, y - 0.5 * drop, v, w, 0.096, l, 0, a);
    part('trim', base, x, y - drop - 0.087, 2 * v - z, w, 0.215, 0.091);

    if (d > 72 ** 2 || style % 3 === 0) {
        return;
    }

    const stripes = Math.round(w / 1.26);
    const step = w / (2 * stripes);

    for (let i = 1; i < 2 * stripes; i += 2) {
        const u = x + step * (i - stripes);
        part('trim', bright, u, y - 0.5 * drop + 0.049, v, 0.642 * step, 0.026, l, 0, a);
        part('trim', bright, u, y - drop - 0.083, 2 * v - z + 0.048, 0.642 * step, 0.211, 0.021);
    }
};

const hanger = (draw, shop, x, y, z, size) => {
    const {part, brand} = draw;
    const k = shop.color;
    part('steel', dark, x, y + size * 0.5 + 0.09, z + 0.593, 0.063, 0.071, 1.24);
    part('trim', k, x, y, z + 0.822, 0.164, size + 0.05, size + 0.05);

    for (const s of [-1, 1]) {
        part(
            'steel',
            glaze,
            x,
            y + size * 0.5 + 0.039,
            z + 0.813 + s * size * 0.367,
            0.032,
            0.124,
            0.031,
        );

        brand(shop, x - 0.084 * s, y, z + 0.822, size, size, s * Math.PI * 0.5, true);
    }
};

const entry = (draw, x, y, z, size, h, rim, d, double) => {
    const {part} = draw;
    const header = Math.min(h, 2.255);

    for (const sign of [-1, 1]) {
        part('steel', rim, x + sign * size * 0.5, y + header * 0.5, z, 0.127, header, 0.172);
    }

    part('steel', rim, x, y + header, z, size + 0.122, 0.133, 0.179);

    if (d > 94 ** 2) {
        return;
    }

    part('trim', rim, x, y + 0.121, z, size, 0.162, 0.151);
    part('trim', 0x62_65_68, x, y + 0.047, z + 0.109, size + 0.377, 0.112, 0.427);

    if (double) {
        part('steel', rim, x, y + header * 0.5, z, 0.072, header, 0.119);
    }

    if (d > 57 ** 2) {
        return;
    }

    const off = double ? 0 : size * 0.5;

    for (const sign of [-1, 1]) {
        if (sign === 1 && !double) {
            continue;
        }

        const u = x + off + 0.171 * sign;
        part('steel', bright, u, y + 1.064, z + 0.161, 0.037, 0.532, 0.044);

        for (const dy of [-1, 1]) {
            part('steel', bright, u, y + 1.064 + dy * 0.243, z + 0.073, 0.033, 0.031, 0.189);
        }

        part(
            'trim',
            0xff_d0_34,
            u - sign * off * 0.57 + sign * size * 0.13,
            y + 1.451,
            z + 0.054,
            0.112,
            0.124,
            0.019,
        );
    }
};

const food = new Set([
    'five',
    'magnit',
    'dixy',
    'verny',
    'vkus',
    'auchan',
    'family',
    'lightFood',
    'crossMarket',
    'lenta',
]);

const pickup = new Set(['ozon', 'berries', 'ymarket', 'cdek']);

const doorway = {
    five: 0x22_84_43,
    dixy: 0xe7_5d_28,
    magnit: 0xda_26_32,
    cosmetic: 0xc4_1c_71,
    ozon: 0x22_5c_c1,
    berries: 0x82_28_7b,
    crossMarket: 0x35_68_5c,
    vkus: 0x28_87_5d,
};

// фирменная окантовка входа, полоса на витрине и боковая табличка вблизи
const insignia = (draw, shop, x, y, z, w, h, door, size, d, space, flags) => {
    const k = shop.name;
    const rim = doorway[k] || shop.color;
    const {part, brand} = draw;

    if (food.has(k) || pickup.has(k) || shop.room === 2) {
        if (w > size + 1.23) {
            part('trim', rim, x, y + 0.409, z + 0.116, w - 0.085, 0.173, 0.027);
        }

        if (d > 93 ** 2) {
            return;
        }

        if (space > 1.317) {
            const cover = Math.min(w - 0.114, size + (food.has(k) ? 1.277 : 0.537));
            part('steel', 0x44_46_4a, door, y + h - 0.067, z + 0.423, cover, 0.075, 0.742);
            part('trim', rim, door, y + h - 0.072, z + 0.809, cover + 0.038, 0.112, 0.054);
            part('bright', pearl, door, y + h - 0.121, z + 0.532, cover * 0.587, 0.039, 0.159);
        }

        for (const sign of [-1, 1]) {
            part(
                'steel',
                rim,
                door + sign * (size * 0.5 + 0.086),
                y + h * 0.5,
                z + 0.155,
                0.123,
                h + 0.017,
                0.191,
            );
        }

        if (d > 58 ** 2) {
            return;
        }

        const sx = door <= x ? 1 : -1;
        const panel = Math.min(0.57, Math.max(0.33, w * 0.17));
        const u = door + sx * (size * 0.5 + 0.358 + panel * 0.5);

        if (Math.abs(x - u) + panel * 0.5 < w * 0.5) {
            brand(shop, u, y + 1.417, z + 0.136, panel, panel, 0, true);
            part('steel', 0xbf_c4_c1, u, y + 1.417, z + 0.105, panel + 0.037, panel + 0.032, 0.053);

            if (flags & 1) {
                brand(stores.asna, u, y + 0.974, z + 0.144, 0.785, 0.164);
            }
        }
    }
};

// the back plane is continuous so the room does not restart at every mullion
export const buildShopfront = (
    draw,
    key,
    originX,
    y,
    z,
    w,
    h,
    n,
    d = 0,
    space = 1.94,
    flags = 0,
) => {
    let x = originX;

    const {
        shop,
        simple,
        sx,
        width,
        cx,
        size,
        double,
        offset: doorOffset,
        present,
    } = getShopUnitPlan(key, w, n);

    const {part, pane, brand, poster} = draw;
    const kind = shop.room;
    const named = shop.type === 'chain';
    let trim;

    if (named) {
        trim = 0x53_5f_64;
    } else {
        trim = simple ? metal[n % 2 ? 1 : 0] : metal[n % metal.length];
    }

    const frame = siding[(n + shop.i * 5) % siding.length];
    const {color} = shop;
    const wide = named || n % 4 === 0 || simple;
    const height = Math.min(h - 0.23, Math.max(2.128, h - (n % 5 === 1 ? 1.161 : 0.858)));
    const band = h - height;
    const sill = n % 4 === 1 ? 0.051 : 0.172;
    let lamp;

    if (simple) {
        lamp = blue;
    } else {
        lamp = n % 2 ? pearl : orange;
    }

    const length = Math.min(w - 0.324, Math.min(0.988, band - 0.067) * (wide ? 7.7 : 5.683));
    const center = wide || n % 3 === 0 ? 0 : sx * (w - length) * 0.337;
    let lit;

    if (kind === 7) {
        lit = 0x93_8e_7c;
    } else {
        lit = n % 6 === 2 ? 0xe6_e1_d9 : 0xff_ff_ff;
    }

    const side = w - present;
    const extra = side - 0.418;

    if (extra > 0) {
        const u = x - sx * present * 0.5;
        const base = height * (n % 2 ? 0.127 : 0.214);

        pane(
            n % 8 === 7 ? 7 : related[kind],
            u,
            y + (height + base) * 0.5,
            z + 0.02,
            extra,
            height - base,
            1.704,
            lit,
        );

        part('trim', frame, u, y + base * 0.5, z, side - 0.014, base, 0.177);

        if (d < 145 ** 2) {
            for (const sign of [-1, 1]) {
                part(
                    'trim',
                    frame,
                    u + sign * (extra * 0.5 + 0.107),
                    y + height * 0.5,
                    z,
                    0.197,
                    height,
                    0.241,
                );
            }

            const count = Math.max(2, Math.round(extra / 1.557));

            for (let j = 1; j < count; j++) {
                part(
                    'steel',
                    trim,
                    u + extra * (j / count - 0.5),
                    y + (base + height) * 0.5,
                    z + 0.03,
                    0.075,
                    height - base,
                    0.117,
                );
            }
        }
    }

    pane(
        kind,
        x + cx,
        y + (height + sill) * 0.5,
        z + 0.019,
        width,
        height - sill,
        1.279 + (n % 7) * 0.164,
        lit,
    );

    part('trim', named ? color : frame, x, y + h - band * 0.5, z, w - 0.027, band, 0.234);
    const signZ = z + 0.267;
    const actualHeight = Math.min(band - 0.058, length * 0.213);
    brand(shop, x + center, y + height + band * 0.5, signZ, length, actualHeight);

    if (d > 197 ** 2) {
        return;
    }

    part(
        'trim',
        wide ? color : trim,
        x + center,
        y + height + band * 0.5,
        signZ - 0.101,
        length + 0.091,
        actualHeight + 0.052,
        0.158,
    );

    const delta = cx - sx * side * 0.5;
    const ad = adverts[kind];
    let cabinet = false;

    for (const s of [-1, 1]) {
        const span = (present - width) * 0.5 - s * delta;
        const u = x + cx + s * (width + span) * 0.5;
        part('trim', frame, u, y + height * 0.5, z, span + 0.007, height, 0.227);

        if (d > 111 ** 2 || span < 0.44) {
            continue;
        }

        for (let i = 1; i < Math.round(span / 0.39); i++) {
            part(
                'trim',
                n % 5 ? trim : dark,
                u - span * 0.5 + i * 0.39,
                y + height * 0.5,
                z + 0.122,
                0.019,
                height,
                0.024,
            );
        }

        if (!cabinet && ad >= 0 && span > 0.921) {
            part('steel', dark, u, y + 1.269, z + 0.156, 0.806, 1.274, 0.077);
            poster(ad, u, y + 1.269, z + 0.201, 0.756, 1.212);
            cabinet = true;
        }
    }

    const lampX = x + center;
    x += cx;
    part('trim', trim, x, y + sill * 0.5, z + 0.065, width + 0.025, sill + 0.066, 0.208);
    const lean = space > 1.167 && height >= 2.396 && covered.has(kind) && n % 5 !== 3;

    if (named && d < 143 ** 2) {
        insignia(draw, shop, x, y, z, width, height, x + doorOffset, size, d, space, flags);
    }

    if (lean && !named) {
        valance(draw, color, x, y + height + 0.05, z + 0.137, width, space - 0.07, n, d);
    } else if (!named && space > 1 && n % 4 === 3) {
        part('steel', frame, x + doorOffset, y + 2.366, z + 0.381, size + 0.785, 0.101, 0.766);
    }

    if (d > 135 ** 2) {
        return;
    }

    const step = Math.max(2, Math.round(width / (n % 3 === 1 ? 1.527 : 2.119)));

    for (let i = 1; i < step; i++) {
        const u = width * (i / step - 0.5);

        if (Math.abs(u - doorOffset) < size * 0.5 + 0.19) {
            continue;
        }

        part('steel', trim, x + u, y + height * 0.5, z + 0.052, 0.072, height, 0.089);
    }

    if (height > 2.56 && n % 4 !== 2) {
        part('steel', trim, x, y + height * 0.805, z + 0.077, width, 0.074, 0.083);
    }

    const crossing =
        space > 1.5 &&
        w > 5 &&
        (n % 7 === 2 || shop.room === 2 || shop.icon === 'key' || pickup.has(key));

    if (crossing) {
        hanger(draw, shop, x + sx * (width * 0.5 - 0.11), y + height + 0.287, z + 0.037, 0.711);
    }

    if (d > 111 ** 2) {
        return;
    }

    draw.fine?.();
    entry(draw, x + doorOffset, y, z + 0.035, size, height - 0.098, trim, d, double);

    if (n % 4 !== 1 || simple) {
        part('bright', lamp, lampX, y + height - 0.022, z + 0.143, length * 0.914, 0.032, 0.046);
    }

    if (ad >= 0 && !cabinet && n % 3 && width >= 4.92) {
        const u = x - sx * (width * 0.5 - 0.749);
        part('steel', dark, u, y + 1.229, z + 0.137, 0.803, 1.243, 0.053);
        poster(ad, u, y + 1.229, z + 0.173, 0.755, 1.181);
    }

    if (n % 2 === 0 && d < 68 ** 2) {
        part('trim', trim, x, y + 1.821, z + 0.052, width, 0.038, 0.053);
    }

    draw.done?.();
};
