import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';

export const brick = 0xf7_df_c0;
export const trim = 0xe7_e6_dc;
export const deck = 3.658;
export const storey = 3.372;
export const top = 16.241;

const iron = 0x4f_38_30;
const timber = 0x55_41_34;
const sides = [-1, 1];
const depth = 1.932;

const balustrade = (builder, x, y, w) => {
    const {box, matte, drum} = builder;
    box(matte, trim, x, y + 0.942, depth, w, 0.137, 0.263);
    box(matte, trim, x, y + 0.118, depth, w, 0.21, 0.214);
    builder.level(307);
    const n = Math.round(w / 0.338);

    for (let i = 0; i < n; i++) {
        const u = x + w * ((i + 0.5) / n - 0.5);
        drum(matte, trim, u, y + 0.389, depth, 0.078, 0.379, 0.122, 6);
        drum(matte, trim, u, y + 0.721, depth, 0.123, 0.307, 0.061, 6);
    }

    builder.level();
};

// the small semicircle under the eaves sits directly over the main entrance
const buildLookout = (builder, x) => {
    const {matte, metal, rod, box} = builder;
    const y = 13.869;
    const rim = [];
    box(matte, trim, x, y + 0.882, 0.046, 2.139, 1.948, 0.164);

    buildElevation(builder, {
        x,
        z: 0.138,
        w: 2.08,
        base: y,
        h: 1.824,
        width: 1.837,
        height: 1.705,
        color: trim,
    });

    for (let i = 0; i <= 16; i++) {
        const a = (Math.PI * i) / 16;
        const u = x - 1.228 * Math.cos(a);
        const v = 0.168 + 1.228 * Math.sin(a);
        rim.push([u, y, v]);
        rod(metal, iron, [u, y, v], [u, y + 0.83, v], 0.039);
    }

    const lift = h => rim.map(([u, t, v]) => [u, t + h, v]);
    builder.skin(matte, trim, [rim, lift(-0.194)], true);
    builder.skin(matte, trim, [rim, rim.map(([u, t]) => [u, t, 0.055])], true);

    for (const h of [0.194, 0.838]) {
        builder.line(metal, iron, lift(h), 0.048, 0.053);
    }
};

const cornice = (builder, left, right) => {
    const {box, metal, matte} = builder;
    const w = right - left;
    const x = (left + right) * 0.5;
    box(matte, trim, x, top - 0.404, 0.125, w, 0.439, 0.321);
    box(matte, timber, x, top - 0.113, 1.196, w, 0.161, 2.628);
    box(metal, 0x4e_4d_4d, x, top + 0.001, 1.228, w, 0.081, 2.656);
    builder.level(492);
    const n = Math.round(w / 1.26);

    for (let i = 0; i < n; i++) {
        const u = left + ((i + 0.5) * w) / n;
        box(matte, timber, u, top - 0.314, 1.278, 0.14, 0.212, 2.359, 0, -0.045);
        box(matte, timber, u, top - 0.505, 0.462, 0.153, 0.174, 0.992, 0, -0.342);
    }

    builder.level();
};

const rail = (builder, l, r, y, color) => {
    const {metal, matte, box} = builder;
    const x = (l + r) * 0.5;
    box(matte, color, x, y + 0.513, depth, r - l, 0.932, 0.11);
    box(metal, iron, x, y + 1.028, depth, r - l, 0.059, 0.084);
};

const buildFrontRail = (builder, y, i) => {
    const {metal, matte, box} = builder;
    const color = i === 2 ? 0xa4_50_40 : 0x81_53_4c;

    for (const s of sides) {
        const x = 1.472 + s * 5.563;
        const from = i === 1 ? s * 27.971 : s * 37.246;
        rail(builder, Math.min(x, from), Math.max(x, from), y, color);

        if (i === 1) {
            balustrade(builder, s * 32.608, y, 9.276);
        }

        box(matte, trim, x, y + 0.514, 2.087, 0.564, 0.971, 0.373);
        builder.level(169);

        for (let n = 0; n < 10; n++) {
            box(metal, 0xab_a8_9d, x, y + 0.133 + n * 0.089, 2.279, 0.571, 0.021, 0.053);
        }

        builder.level();
    }

    const accent = i === 2 ? color : trim;
    box(matte, accent, 1.472, y + 0.504, 2.165, 10.916, 0.984, 0.124);
    box(matte, trim, 1.472, y - 0.026, 2.114, 11.738, 0.162, 0.384);
    box(metal, 0xb6_b3_a6, 1.472, y + 1.014, 2.18, 11.562, 0.073, 0.198);
};

// local x along the east facade increases towards the back, and on the west towards the front
export const buildGallery = (builder, w, side, columns) => {
    const {matte, box} = builder;
    const front = side === 0;
    const left = side === -1 ? -w * 0.5 : -w * 0.5 - depth;
    const right = side === 1 ? w * 0.5 : w * 0.5 + depth;
    const span = front ? right - left : w;
    const style = {color: brick, tile: wallFinish.whiteBrick, w, n: columns, base: deck, h: storey};

    buildElevation(builder, {
        ...style,
        rows: 3,
        width: 1.897,
        height: 1.905,
        seed: 0.451 + side * 0.37,
    });

    buildElevation(builder, {
        ...style,
        base: deck + 3 * storey,
        h: top - deck - 3 * storey,
        width: 0,
    });

    for (let i = 0; i < columns; i++) {
        const u = w * ((i + 0.5) / columns - 0.5);

        if (i % 2 === 1 && (!front || Math.abs(u - 1.472) > 1.662)) {
            buildElevation(builder, {
                ...style,
                x: u,
                z: 0.019,
                n: 1,
                w: 1.401,
                base: 14.325,
                h: 1.147,
                width: 0.724,
                height: 0.692,
            });
        }
    }

    for (let i = 0; i <= columns; i++) {
        const u = w * (i / columns - 0.5);
        box(matte, trim, u, (deck + top) * 0.5, 0.072, 0.325, top - deck, 0.189);

        if ((i === 0 && side !== -1) || (i === columns && side !== 1)) {
            continue;
        }

        for (let k = 0; k < 3; k++) {
            box(matte, trim, u, deck + k * storey + 0.853, 0.945, 0.062, 1.593, 1.79);
        }
    }

    for (let i = 0; i < 3; i++) {
        const y = deck + i * storey;
        box(matte, trim, 0, y - 0.057, 0.976, span, 0.177, 2.091);

        if (front) {
            buildFrontRail(builder, y, i);
        } else {
            rail(builder, left, right, y, i === 2 ? 0xa4_50_40 : 0x81_53_4c);
        }

        builder.level(261);
        const n = Math.round(w / 1.628);

        for (let j = 0; j < n; j++) {
            box(
                matte,
                0xcf_cc_be,
                w * ((j + 0.5) / n - 0.5),
                y - 0.179,
                0.996,
                0.087,
                0.114,
                1.943,
            );
        }

        builder.level();
    }

    cornice(builder, front ? left - 0.62 : -w * 0.5, front ? right + 0.62 : w * 0.5);

    if (front) {
        buildLookout(builder, 1.472);
    }
};
