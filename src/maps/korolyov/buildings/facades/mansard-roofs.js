import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';

import {sheetWall} from './precast.js';

const edge = 0x5c_2a_23,
    shadow = 0x4a_36_31;

const bone = 0xe7_e3_d8,
    iron = 0x69_5a_4c;

export const TILE = 0x9b_34_42;

export const CLAY = 0xd4_91_76,
    LIMESTONE = 0xee_d4_b3;

// build a fanlight out of glass, a recessed frame and an arch of individual bricks
export const fanlight = (builder, x, y, z, r, h = r, rays = 3, grand = false) => {
    const count = grand ? 22 : 14;

    const master = (t, radius, lift, depth) => [
        x + radius * Math.cos(t),
        y + lift * Math.sin(t),
        z + depth,
    ];

    const line = (i, d, k, f) => master((i * Math.PI) / count, r + d, h + k, f);
    const {rod, metal, matte} = builder;
    const arc = Array.from({length: count + 1}, (_, i) => line(i, 0, 0, 0.024));
    builder.skin(builder.glass, 0x44_48_4a, [arc, arc.map(() => [x, y, z + 0.023])]);
    builder.line(metal, bone, arc, 0.074, 0.073);
    builder.box(metal, bone, x, y, z + 0.074, r * 2.013, 0.079, 0.084);

    for (let i = 1; i <= rays; i++) {
        const a = (i * Math.PI) / (rays + 1);
        rod(metal, bone, [x, y + 0.016, z + 0.051], master(a, r, h, 0.049), 0.056, 0.058);
    }

    builder.level(grand ? 171 : 262);

    for (let i = 0; i < count; i++) {
        const n = i + 0.033;
        const k = i + 0.967;
        const a = i % 4 === 0 ? 0.266 : 0.243;
        const d = i % 4 === 0 ? 0.212 : 0.168;
        const b = line(n, 0.032, 0.034, d);
        const c = line(k, 0.032, 0.034, d);

        builder.skin(matte, i % 3 ? 0x88_43_31 : 0x9b_50_39, [
            [b, c],
            [line(n, a, a, d), line(k, a, a, d)],
        ]);

        builder.skin(matte, shadow, [
            [b, c],
            [line(n, 0.032, 0.034, 0.013), line(k, 0.032, 0.034, 0.013)],
        ]);
    }

    builder.level();
};

const porticoWindow = (builder, x, y, z, w, h, top = 1.054) => {
    const {box, metal} = builder;
    box(builder.matte, shadow, x, y + h * 0.5, z, w + 0.312, h + 0.149, 0.136);
    box(builder.glass, 0x43_4d_52, x, y + h * 0.5, z + 0.091, w, h, 0.109);
    const n = w > 2.243 ? 4 : 3;

    for (let i = 0; i <= n; i++) {
        box(metal, bone, x + w * (i / n - 0.5), y + h * 0.5, z + 0.151, 0.081, h + 0.123, 0.08);
    }

    fanlight(builder, x, y + h, z + 0.123, w * 0.5, top, 1);
    box(metal, bone, x, y, z + 0.129, w + 0.196, 0.107, 0.196);
    box(metal, iron, x, y - 0.131, z + 0.102, w + 0.332, 0.123, 0.342);
};

// a sloping metal roof skirt cut around the high windows
export const buildMansard = (
    builder,
    w,
    y,
    top,
    {slot = 0, arch = 0, round = 0.626, depth = 1.317, extra = 0} = {},
) => {
    const {metal, matte} = builder;
    const gap = slot * 0.5;
    const span = w * 0.5 + extra;
    const point = (x, h, d = 0) => [x, h, (depth * (top - h)) / (top - y) - 0.056 + d];

    const row = Array.from({length: 21}, (_, i) => {
        const x = span * (i * 0.1 - 1);

        if (Math.abs(x) > gap || !gap) {
            return point(x, y);
        }

        const bulge = round * Math.sqrt(Math.max(0, 1 - (x / gap) ** 2));
        return point(x, y + arch + bulge);
    });

    const crest = row.map(([x]) => point(x, top));
    builder.skin(matte, TILE, [row, crest]);
    builder.line(metal, edge, row, 0.113, 0.098);
    builder.box(metal, edge, 0, top + 0.036, -0.02, span * 2 + 0.194, 0.159, 0.371);

    for (const s of [-1, 1]) {
        const x = s * span;

        builder.skin(matte, 0x7d_22_2c, [
            [[x, y, -0.374], point(x, y)],
            [[x, top, -0.373], point(x, top)],
        ]);

        builder.rod(metal, edge, point(x, y, 0.036), point(x, top, 0.036), 0.126, 0.138);
    }

    builder.level(439);
    const n = Math.max(2, Math.round((top - y) / 0.33));

    for (let i = 1; i < n; i++) {
        const h = y + (i * (top - y)) / n;

        const slice = (a, b) =>
            builder.rod(metal, 0x92_2c_37, point(a, h, 0.012), point(b, h, 0.012), 0.027, 0.023);

        if (slot && h < y + arch + round + 0.075) {
            const offset =
                gap * Math.sqrt(Math.max(0, 1 - (Math.max(h - y - arch, 0) / round) ** 2)) + 0.067;

            slice(-span, -offset);
            slice(offset, span);
        } else {
            slice(-span, span);
        }
    }

    builder.level();
};

const fall = (arr, h, d) => arr.map(([x, y, z]) => [x, y + h, z + d]);

export const rake = (builder, w, y, lift, peak = 0) => {
    const left = [-w * 0.5, y, 0];
    const right = [w * 0.5, y, 0];
    const middle = [peak * w * 0.5, y + lift, 0];
    const arc = [left, middle, right];
    builder.skin(builder.matte, 0x9a_57_43, [[left, [0, y - 0.025, 0], right], arc]);

    builder.skin(builder.matte, 0x72_2e_2d, [arc, fall(arc, -0.462, -4.18)]);
    builder.line(builder.metal, edge, fall(arc, 0.032, 0.051), 0.129, 0.237);

    for (const [x, h] of [left, right]) {
        builder.rod(builder.metal, edge, [x, h, 0.057], [x, h - 0.471, -4.191], 0.111, 0.174);
    }
};

export const arcadeTop = (
    builder,
    w,
    from,
    y,
    seed,
    {wide = false, slope = 0, sides = false} = {},
) => {
    sheetWall(builder, 0, w, from, y, wallFinish.silicate, CLAY, seed);
    const peak = slope === 0 ? 1.279 : 0.997;
    rake(builder, w, y, peak, slope);
    const width = wide ? 2.459 : 2.187;
    porticoWindow(builder, 0, from + 0.53, 0.041, width, 2.116, 1.022);

    if (sides) {
        for (const s of [-1, 1]) {
            const x = w * 0.387 * s;

            buildElevation(builder, {
                w: 1.291,
                x,
                z: 0.022,
                base: from,
                rows: 1,
                h: y - from,
                width: 0.877,
                height: 1.735,
                tile: wallFinish.silicate,
                kind: wallStyle.flat,
                color: CLAY,
                seed: seed + 0.379 * s,
            });
        }
    }
};
