import {buildRainPipe} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildIronBalcony} from '../../../../../city/architecture/corner-houses.js';
import {
    buildInsetBay,
    buildProjectedBay,
    getInsetBay,
} from '../../karla-marksa/historic-court/corner-balconies.js';
import {buildCornerHouse} from '../../karla-marksa/historic-court/corner-houses.js';

import {annexDepth, annexWidth, annexOffset} from './block-plan.js';

const iron = 0x49_36_34;
const trim = 0xf2_ee_e3;
const wood = 0x63_42_37;
const base = 0.515;
const sides = [-1, 1];

const buildFrunzePlate = builder => {
    const plaque = builder.graphic('frunze-18', 384, 131, (c, w, h) => {
        c.fillStyle = '#eeeae5';
        c.fillRect(0, 0, w, h);
        c.strokeStyle = '#314978';
        c.lineWidth = 5;
        c.strokeRect(4, 4, w - 8, h - 8);
        c.fillStyle = '#314978';
        c.fillRect(251, 4, 5, h - 8);
        c.textAlign = 'center';
        c.font = 'bold 30px Arial';
        c.fillText('УЛИЦА', 127, 46);
        c.font = 'bold 44px Arial';
        c.fillText('ФРУНЗЕ', 127, 99);
        c.font = 'bold 84px Arial';
        c.fillText('18', 316, 94);
    });

    builder.panel(plaque, 0xff_ff_ff, 1.036, 3.456, 0.117, 1.178, 0.403);
};

const buildBarredWindow = (builder, x, y, width, hasBars) => {
    const {box, metal} = builder;
    box(metal, trim, x, y, 0.088, width + 0.151, 0.081, 0.19);
    box(metal, trim, x, y + 0.842, 0.046, 0.057, 1.687, 0.046);

    if (!hasBars) {
        return;
    }

    builder.level(172);

    for (let i = 0; i < 6; i++) {
        const u = x + width * (i / 6 - 0.5);

        for (const s of sides) {
            builder.rod(
                metal,
                iron,
                [u, y + 0.842, 0.136],
                [u + width / 6, y + 0.842 + s * 0.499, 0.136],
                0.019,
            );

            builder.rod(
                metal,
                iron,
                [u + width / 6, y + 0.842, 0.136],
                [u, y + 0.842 + s * 0.499, 0.136],
                0.019,
            );
        }
    }

    for (const t of [0.093, 1.594]) {
        box(metal, iron, x, y + t, 0.138, width, 0.024, 0.022);
    }

    builder.level();
};

const buildWoodenAnnex = (builder, w, baseY, top, color, plinth) => {
    const {box, metal} = builder;
    const h = (top - base) * 0.5;
    const y = base + h;
    const bottom = baseY + 0.213;

    const run = annexDepth,
        span = annexWidth;

    const corner = w * 0.5 + annexOffset;
    const rear = run - 5.978;

    builder.pose(corner - span * 0.5, 0, (rear + run) * 0.5, 0, () => {
        box(builder.plaster, color, 0, y * 0.5, 0, span, y, 5.978);
        box(builder.concrete, plinth, 0, -0.179, 0, span + 0.066, 1.424, 6.037);

        box(
            builder.matte,
            wood,
            0,
            (y + top) * 0.5 - 0.123,
            0,
            span + 0.094,
            top - y - 0.162,
            6.082,
        );

        box(metal, 0x64_5c_55, 0, top - 0.179, 0, span + 0.479, 0.149, 6.531, 0, 0.026);
    });

    const wall = {base, h, kind: wallStyle.sash, height: 1.689, seed: 0.773};

    const draw = (len, hasDoor) => {
        const n = hasDoor ? 2 : 3;
        const windows = {...wall, w: len + 0.064, n, z: 0.081, width: 1.369};

        if (hasDoor) {
            box(metal, iron, 0, bottom + 1.238, 0.066, 1.094, 2.447, 0.134);
            box(metal, 0x77_70_69, 0, bottom + 1.223, 0.139, 0.982, 2.342, 0.054);
            box(metal, iron, 0.362, bottom + 1.12, 0.183, 0.043, 0.229, 0.074);
            box(builder.concrete, 0xa7_95_86, 0, baseY - 0.018, 0.258, 1.818, 0.471, 0.571);

            for (const s of sides) {
                box(
                    metal,
                    0x79_67_5c,
                    s * 0.544,
                    bottom + 2.754,
                    0.58,
                    1.234,
                    0.09,
                    1.27,
                    0,
                    0,
                    -s * 0.426,
                );

                builder.rod(
                    metal,
                    iron,
                    [s * 1.029, bottom + 1.561, -0.025],
                    [s * 1.029, bottom + 2.499, 1.088],
                    0.043,
                );

                box(metal, iron, s * 1.029, bottom + 2.041, 0.033, 0.049, 1.052, 0.085);
                box(metal, iron, s * 1.029, bottom + 2.499, 0.569, 0.049, 0.043, 1.176);
            }
        } else {
            buildElevation(builder, {...windows, color, n: 1, x: -len / 3, w: len / 3});
            buildElevation(builder, {...windows, color, n: 1, w: len / 3});

            buildElevation(builder, {
                ...windows,
                color,
                n: 1,
                w: len / 3,
                x: len / 3,
                width: 0.949,
                base: base + 0.751,
                height: 0.87,
                h: h - 0.751,
            });

            buildElevation(builder, {
                ...windows,
                color,
                n: 1,
                x: len / 3,
                w: len / 3,
                h: 0.751,
                width: 0,
            });

            box(metal, trim, len / 3, base + 1.564, 0.142, 1.076, 0.071, 0.188);

            for (let i = -1; i <= 0; i++) {
                builder.pose((i * len) / 3, 0, 0.081, 0, () =>
                    buildBarredWindow(builder, 0, base + 0.791, 1.369, true),
                );
            }
        }

        buildElevation(builder, {
            ...windows,
            base: y,
            color: wood,
            tile: wallFinish.siding,
            h: h - 0.231,
        });

        if (!hasDoor) {
            box(metal, 0xb7_b2_aa, len / 3, y + 1.559, 0.122, 1.368, 1.601, 0.112);
            builder.level(123);

            for (let j = 0; j < 14; j++) {
                box(metal, 0x94_8e_84, len / 3, y + 0.871 + j * 0.104, 0.186, 1.341, 0.021, 0.022);
            }

            builder.level();
        }

        box(metal, 0xd3_a0_3d, 0, y - 0.21, 0.142, len + 0.248, 0.071, 0.074);
        box(metal, trim, 0, y + 0.021, 0.094, len + 0.136, 0.087, 0.116);
    };

    builder.pose(corner - span * 0.5, 0, run, 0, () => draw(span, false));
    builder.pose(corner, 0, (rear + run) * 0.5, -Math.PI * 0.5, () => draw(5.978, true));
};

const buildOuterWall = (builder, b, edge, w, ground, color, plinth) => {
    const {metal, plaster, box} = builder;
    const top = b.height;
    const side = edge === 4;
    const main = edge === 5;
    const bay = edge === 0 || main;
    const step = (top - base) * 0.5;
    const y = base + step;
    const skip = bay ? getInsetBay(edge).span : 0;
    const span = w - skip;
    const n = [2, 0, 0, 2, 9, 8][edge];

    box(builder.concrete, plinth, 0, base - 0.778, -0.028, w + 0.172, 1.556, 0.168);
    box(plaster, plinth, 0, base - 0.049, 0.037, w + 0.243, 0.117, 0.144);

    for (let i = 0; i < n; i++) {
        const x = span * ((i + 0.5) / n - 0.5) + (main ? skip : -skip) * 0.5;
        const hidden = (main && i > 5) || (side && i === 0);

        const wall = {
            base,
            w: span / n + 0.001,
            x,
            h: step,
            width: hidden ? 0 : 1.329,
            height: 1.681,
            kind: wallStyle.sash,
            color,
            seed: 0.372 + 0.126 * edge,
        };

        const pink = main && i === 1;

        if (pink) {
            buildElevation(builder, wall);
            buildElevation(builder, {...wall, base: y, color: 0xdf_c3_b4, tile: wallFinish.siding});
        } else {
            buildElevation(builder, {...wall, rows: 2});
        }

        if (hidden) {
            continue;
        }

        buildBarredWindow(builder, x, base + 0.791, 1.329, edge === 0 || main);
        buildBarredWindow(builder, x, y + 0.791, 1.329, false);
    }

    if (bay) {
        buildInsetBay(builder, b, edge, w, color, y, base, plinth);
    }

    if (edge === 0) {
        buildFrunzePlate(builder);
        const sill = ground(-1.76);
        box(builder.concrete, plinth, -1.76, sill - 0.067, 0.443, 1.963, 0.329, 1.044);

        for (const s of sides) {
            box(
                metal,
                0x98_54_44,
                -1.76 + 0.467 * s,
                sill + 0.233,
                0.488,
                0.926,
                0.106,
                1.176,
                0,
                0.371,
            );

            box(metal, iron, -1.76 + s * 0.089, sill + 0.223, 0.741, 0.061, 0.084, 0.162, 0, 0.371);
        }
    }

    if (main) {
        buildWoodenAnnex(builder, w, ground(w * 0.5), top, color, plinth);
        buildProjectedBay(builder, -0.42, y, 2.418, 1.181, 2.887, 0x85_64_51);
        buildIronBalcony(builder, 2.717, 2.135, y, trim, false, iron);
        buildRainPipe(builder, -3.509, top, 0.166);
    }

    if (side) {
        for (const x of [-4.711, -1.433, 9.78]) {
            buildIronBalcony(builder, x, 2.245, y, trim, false, iron);
        }

        buildRainPipe(builder, 6.741, top, 0.166);
        box(plaster, color, -3.092, 0.543, 0.357, 5.55, 1.127, 0.783);
        box(plaster, trim, -3.092, 1.151, 0.357, 5.633, 0.102, 0.858);
        box(builder.concrete, plinth, -3.092, -0.198, 0.357, 5.593, 1.136, 0.821);
    }

    if (side || main) {
        box(metal, 0xd7_aa_37, 0, y - 0.207, 0.177, w, 0.066, 0.079);
    }

    box(plaster, trim, 0, top - 0.219, 0.058, w + 0.492, 0.242, 0.337);
    box(plaster, trim, 0, top - 0.072, 0.138, w + 0.559, 0.099, 0.441);
    builder.level(276);
    const count = Math.ceil(w / 2.187);

    for (let j = 0; j <= count; j++) {
        box(metal, iron, w * (j / count - 0.5), top + 0.31, 0.255, 0.039, 0.622, 0.043);
    }

    for (const t of [0.271, 0.591]) {
        box(metal, iron, 0, top + t, 0.255, w + 0.597, 0.034, 0.045);
    }

    builder.level();
};

export const buildFrunze18 = (builder, b) => buildCornerHouse(builder, b, buildOuterWall);
