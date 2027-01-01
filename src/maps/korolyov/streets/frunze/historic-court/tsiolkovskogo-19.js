import {corners} from '../../../../../city/architecture/apartments/brick-sections.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildProjectedBay} from '../../karla-marksa/historic-court/corner-balconies.js';

import {buildBayWindow, buildGable} from './bay-windows.js';
import {bayCenters, porchOffset} from './block-plan.js';

const ochre = 0xf2_c3_5d;
const white = 0xf4_f0_e2;
const rail = 0x66_37_39;
const base = 0.621;
const zinc = 0x77_79_77;
const sides = [-1, 1];

const buildEntry = (builder, x, y) => {
    const {box, metal} = builder;

    builder.pose(x, y, 0, 0, () => {
        box(builder.concrete, 0xa5_99_82, 0, -0.116, 0.342, 1.793, 0.486, 0.72);
        box(metal, 0x44_33_2f, 0, 1.319, 0.077, 1.447, 2.427, 0.144);
        box(metal, 0x79_32_31, 0, 1.315, 0.17, 1.367, 2.363, 0.062);
        box(metal, rail, 0.275, 1.318, 0.223, 0.038, 2.37, 0.057);
        box(metal, 0xb0_9d_82, 0.134, 1.29, 0.269, 0.051, 0.23, 0.086);
        box(metal, 0x8e_32_31, 0, 2.945, 0.764, 2.728, 0.083, 1.786, 0, 0.392);
        box(metal, rail, 0, 2.604, 1.579, 2.757, 0.107, 0.079);

        for (const s of sides) {
            builder.rod(metal, rail, [s * 1.194, 1.734, 0.055], [s * 1.194, 2.608, 1.395], 0.047);
        }
    });
};

const buildBalcony = (builder, x, y) => {
    const {box, metal} = builder;
    box(builder.concrete, white, x, y - 0.083, 0.346, 1.726, 0.151, 0.817);
    box(metal, rail, x, y + 0.961, 0.736, 1.634, 0.054, 0.068);
    box(metal, rail, x, y + 0.112, 0.736, 1.634, 0.044, 0.062);
    builder.level(173);

    for (let i = -5; i <= 5; i++) {
        box(metal, rail, x + i * 0.159, y + 0.448, 0.734, 0.024, 0.978, 0.036);
    }

    for (const s of sides) {
        const u = x + s * 0.798;
        box(metal, rail, u, y + 0.953, 0.388, 0.058, 0.056, 0.699);
        box(metal, rail, u, y + 0.094, 0.388, 0.057, 0.058, 0.699);
        const ring = [];

        for (let i = 0; i <= 12; i++) {
            const a = (Math.PI * i) / 6;

            ring.push([
                u - s * 0.091 + 0.083 * Math.cos(a),
                y + 0.807 + 0.118 * Math.sin(a),
                0.748,
            ]);
        }

        builder.line(metal, rail, ring, 0.022, 0.024);

        for (let i = 1; i <= 3; i++) {
            box(metal, rail, u, y + 0.478, 0.735 - i * 0.172, 0.039, 0.918, 0.032);
        }
    }

    builder.level();
};

const buildFanlight = (builder, x, y, r) => {
    const arc = [];

    for (let i = 0; i <= 14; i++) {
        const a = Math.PI * (1 - i / 14);
        arc.push([x + r * Math.cos(a), y + r * Math.sin(a) * 0.887, 0.062]);
    }

    builder.skin(builder.metal, 0x73_80_83, [arc.map(([u]) => [u, y, 0.062]), arc]);
    builder.line(builder.plaster, white, arc, 0.074, 0.072);
    builder.box(builder.metal, white, x, y + r * 0.43, 0.092, 0.057, r * 0.887, 0.064);
    builder.box(builder.metal, white, x, y, 0.095, 2 * r, 0.061, 0.084);
};

const buildSash = (builder, x, i, wall, balcony, closed) => {
    const {box, metal} = builder;
    const y = wall.base + wall.h * i;
    const width = balcony ? 1.245 : 1.482;
    const low = balcony ? y + 0.061 : y + 0.791;
    const height = balcony ? 2.468 : 1.738;

    buildElevation(builder, {
        ...wall,
        x,
        w: width + 0.358,
        z: 0.041,
        base: low - 0.791,
        width,
        height,
    });

    if (closed) {
        buildProjectedBay(builder, x, y, 1.781, 0.756, 2.896, 0xca_c0_a6);
        return;
    }

    if (balcony) {
        buildBalcony(builder, x, y);
    } else {
        box(metal, zinc, x, low, 0.146, width + 0.124, 0.073, 0.206);
    }

    box(metal, white, x, low + height * 0.72, 0.104, width, 0.063, 0.071);
    box(metal, white, x, low + height * 0.5, 0.087, 0.059, height, 0.063);

    if (i === 3) {
        buildFanlight(builder, x, low + height, width * 0.5);
    }
};

const buildStreetWall = (builder, b, edge, w, ground) => {
    const {box, metal, plaster} = builder;
    const top = b.height;

    const front = edge === 1,
        yard = edge === 3;

    const wall = {
        base,
        h: (top - base) / 4,
        kind: wallStyle.sash,
        tile: wallFinish.stucco,
        color: ochre,
        seed: 0.184 + 0.143 * edge,
    };

    buildElevation(builder, {...wall, w, width: 0, rows: 4});
    box(builder.concrete, 0x90_37_2f, 0, base - 0.716, -0.046, w + 0.176, 1.447, 0.175);
    box(metal, 0x83_44_43, 0, base - 0.043, 0.112, w + 0.211, 0.087, 0.156);

    for (const x of bayCenters(edge)) {
        const isGlazed = yard || x < 0;
        builder.pose(0, 0, 0.048, 0, () => buildBayWindow(builder, x, wall, top, isGlazed));

        if (front || yard) {
            buildGable(builder, x, top + 0.274, white, false);
        }
    }

    for (const s of sides) {
        const normal = front ? [5.174, 15.444] : [16.362];
        const positions = yard ? [1.594, 13.512] : [1.664];

        if (!front && !yard) {
            for (let i = 0; i < 4; i++) {
                buildSash(builder, s * w * 0.345, i, wall, false, false);
            }

            continue;
        }

        for (let i = 0; i < 4; i++) {
            for (const x of normal) {
                buildSash(builder, s * x, i, wall, false, false);
            }

            for (const x of positions) {
                const closed = i === 3 && (front ? s < 0 : s < 0 && x > 10);
                buildSash(builder, s * x, i, wall, i > 0, closed);
            }

            if (yard && i > 0) {
                buildSash(builder, s * porchOffset, i, wall, false, false);
            }
        }

        if (yard) {
            const x = s * porchOffset;
            buildEntry(builder, x, ground(x));
            box(metal, 0x8b_96_96, x, top - 3.815, 0.077, 1.442, 1.331, 0.059);
            box(metal, white, x, top - 3.777, 0.119, 0.062, 1.474, 0.062);
        }
    }

    for (const [dy, width, depth] of [
        [-0.491, 0.103, 0.188],
        [-0.273, 0.322, 0.269],
        [-0.057, 0.115, 0.437],
    ]) {
        box(plaster, white, 0, top + dy, 0.055, w + depth, width, depth);
    }

    if (front) {
        buildGable(builder, 0, top, ochre, true);
    }

    if (yard) {
        builder.level(219);

        for (const x of [-14.996, -14.307]) {
            box(metal, zinc, x, top * 0.5 + 1.384, 0.241, 0.043, top - 0.538, 0.052);
        }

        for (let i = 0; i <= 40; i++) {
            box(metal, zinc, -14.652, 1.939 + i * 0.338, 0.241, 0.715, 0.036, 0.036);
        }

        builder.level();
    }
};

export const buildTsiolkovskogo19 = (builder, b) => {
    const loop = corners(b, builder.f);

    buildArcadeShell(
        builder,
        loop,
        b.height,
        ochre,
        (edge, w, _, a) => {
            const [u, v] = loop[edge];

            const ground = x =>
                builder.ground(
                    u + Math.cos(a) * (x - w * 0.5) - Math.sin(a) * 0.576,
                    v + Math.sin(a) * (x - w * 0.5) + Math.cos(a) * 0.576,
                );

            builder.pose(0, 0, 0.077, 0, () => buildStreetWall(builder, b, edge, w, ground));
        },
        white,
    );

    buildHippedRoof(builder, b.w, b.l, b.height + 0.077, {
        hip: 6.733,
        lift: 3.34,
        tint: 0x93_99_98,
        flues: 4,
        flue: white,
        flueMaterial: builder.plaster,
    });
};
