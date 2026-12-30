import {DoubleSide} from 'three';

import {buildBicycle} from '../../../../traffic/cyclists/bicycle.js';
import {buildFootbridgeLight} from '../footbridges/stairs.js';

import {BOLSHEVO_WALKWAY_HEIGHT, bolshevoFootbridgeLandings} from './footbridge-plan.js';

const {PI} = Math,
    pair = [-1, 1];

const concrete = 0xc6_c5_ba;
const paint = 0xcb_cc_c5;
const zinc = 0xb3_b4_ac;
const cast = 0x5d_5a_56;
const iron = 0x45_3e_39;
const red = 0xad_24_2d;
const yellow = 0xd4_a5_33;
const silver = 0xd7_d8_d1;
const white = 0xe0_de_d4;
const shoe = 0x74_6e_64;

const screen = builder => {
    const m = builder.graphic('railway-mesh', 384, 216, (ctx, w, h) => {
        const gradient = ctx.createLinearGradient(0, 0, 0, h);
        gradient.addColorStop(0, '#93918b');
        gradient.addColorStop(0.056, '#dbdbd1');
        gradient.addColorStop(0.741, '#c7c7bc');
        gradient.addColorStop(1, '#a4a49d');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();

        for (let i = 0; i < 42; i++) {
            for (let j = 0; j < 23; j++) {
                const x = 6 + 9 * i + 3 * (j % 2),
                    y = 8 + 9 * j;

                ctx.moveTo(x + 2.823, y);
                ctx.arc(x, y, 2.823, 0, 2 * PI);
            }
        }

        ctx.fill();
    });

    m.side = DoubleSide;
    m.emissiveIntensity = 0.018;
    m.alphaTest = 0.411;
    return m;
};

// segments stay vertical above both the inclined stair stringers and their level landings
const barrier = (builder, mesh, a, b, cap = true, high = 1.227) => {
    const {metal, box, rod, skin, pose, level} = builder;
    const dx = b[0] - a[0];
    const dz = b[2] - a[2];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dz);

    if (len < 0.08) {
        return;
    }

    const n = Math.max(1, Math.round(len / 1.716));

    pose(...a, Math.atan2(dz, dx), () => {
        for (const [h, col, size] of [
            [0.171, zinc, 0.061],
            [high - 0.085, silver, 0.066],
            [high, cap ? red : silver, 0.068],
        ]) {
            rod(metal, col, [0, h, 0], [len, h + dy, 0], size);
        }

        for (let i = 0; i <= n; i++) {
            const x = (len * i) / n,
                y = (dy * i) / n;

            box(metal, zinc, x, y + 0.51 * high, 0, 0.074, high + 0.067, 0.071);

            if (!i) {
                continue;
            }

            const u = (len * (i - 1)) / n,
                v = (dy * (i - 1)) / n;

            skin(mesh, white, [
                [
                    [u, v + 0.187, 0],
                    [x, y + 0.187, 0],
                ],
                [
                    [u, v + high - 0.081, 0],
                    [x, y + high - 0.081, 0],
                ],
            ]);

            level(158);
            box(metal, cast, x, y + 0.054, 0, 0.135, 0.172, 0.177);

            for (const h of [0.223, high - 0.146]) {
                box(metal, shoe, x, y + h, 0, 0.034, 0.034, 0.119);
            }

            if (cap) {
                box(metal, red, x, y + high, 0.001, 0.079, 0.081, 0.082);
            }

            level();
        }
    });
};

const pier = (builder, [x, h, z, a]) => {
    const {box, metal, matte, level, ground} = builder;
    const y = ground(x, z) + (Math.abs(z) < 3 ? 1.279 : 0);
    const over = h === BOLSHEVO_WALKWAY_HEIGHT;
    const cap = over ? h - 1.071 : h - 0.532;
    const head = cap - 0.489;

    builder.pose(x, 0, z, a, () => {
        box(builder.concrete, concrete, 0, head + 0.169, 0, 1.012, 0.439, over ? 3.461 : 2.989);

        for (const s of pair) {
            const v = 0.821 * s;

            box(
                builder.concrete,
                0xb7_b9_b3,
                0,
                (y + head) * 0.5 - 0.065,
                v,
                0.627,
                head - y + 0.246,
                0.556,
            );

            box(matte, paint, 0, y + 0.397, v, 0.643, 1.263, 0.579);
            box(matte, red, 0, y + 1.031, v, 0.663, 0.136, 0.599);
            box(matte, 0x92_8e_84, 0, y + 0.042, v, 0.667, 0.223, 0.604);
            box(metal, cast, 0, cap - 0.077, v, 0.589, 0.165, 0.491);
            level(189);
            box(metal, 0xa4_90_74, 0, cap - 0.04, v, 0.713, 0.041, 0.568);
            box(matte, shoe, 0, head + 0.453, v, 0.717, 0.053, 0.541);
            box(builder.concrete, 0x9b_9b_92, 0, head - 0.062, v, 0.739, 0.166, 0.642);
            level();
        }
    });
};

const mainDeck = (builder, mesh, layout) => {
    const {metal, matte, box, level, concrete: cement} = builder;
    const y = BOLSHEVO_WALKWAY_HEIGHT;
    const start = bolshevoFootbridgeLandings[0];
    const end = bolshevoFootbridgeLandings.at(-1);
    const {edge, width} = layout;
    const front = end + width * 0.5;
    const back = start - width * 0.5;
    const zincTop = 0x9a_8c_80;

    for (let i = 1; i < bolshevoFootbridgeLandings.length; i++) {
        const a = bolshevoFootbridgeLandings[i - 1] - (i === 1 ? width * 0.5 : 0),
            b =
                bolshevoFootbridgeLandings[i] +
                (i === bolshevoFootbridgeLandings.length - 1 ? width * 0.5 : 0);

        const span = b - a,
            v = (a + b) * 0.5;

        box(cement, paint, 0, y - 0.205, v, edge * 2, 0.354, span - 0.014);
        box(matte, zincTop, 0, y - 0.026, v, edge * 2 - 0.031, 0.065, span - 0.021);

        for (const s of pair) {
            box(cement, concrete, s * 0.821, y - 0.699, v, 0.389, 0.756, span - 0.055);
            box(metal, zinc, s * edge, y - 0.152, v, 0.111, 0.305, span);
            box(matte, 0x87_84_78, s * 0.821, y - 0.964, v, 0.653, 0.181, span - 0.092);
        }

        const n = Math.ceil(span / 4.212);

        for (let j = 0; j < n; j++) {
            const z = a + (span * (j + 0.5)) / n;
            box(cement, 0xb6_b8_ae, 0, y - 0.566, z, 2.128, 0.609, 0.193);
            level(209);

            for (const x of [-1.359, 1.359]) {
                box(metal, cast, x, y - 0.377, z, 0.046, 0.054, 0.662);
            }

            level();
        }
    }

    for (const z of [back, front]) {
        barrier(builder, mesh, [-edge, y, z], [edge, y, z], false);
    }

    for (const s of pair) {
        const x = edge * s;

        barrier(
            builder,
            mesh,
            [x, y, s < 0 ? start + width * 0.5 : back],
            [x, y, -width * 0.5],
            false,
        );

        barrier(
            builder,
            mesh,
            [x, y, width * 0.5],
            [x, y, s < 0 ? end - width * 0.5 : front],
            false,
        );

        // additional contact-line screens span the pair of live tracks
        barrier(builder, mesh, [x, y + 1.037, -15.332], [x, y + 1.037, -3.984], false, 1.043);
    }

    for (const z of [-29.571, -15.427, -1.967, 12.681, 27.817, 41.433, 54.651]) {
        const x = edge + 0.026;
        box(metal, cast, x, y + 1.735, z, 0.117, 4.117, 0.128);
        box(metal, zinc, x - 0.627, y + 3.696, z, 1.431, 0.115, 0.118);
        builder.rod(metal, zinc, [x, y + 2.857, z], [x - 0.878, y + 3.695, z], 0.057);
        buildFootbridgeLight(builder, x - 1.177, y + 3.579, z, 0.816, 0);
        level(186);
        box(metal, iron, x, y + 0.116, z, 0.227, 0.259, 0.261);
        box(metal, 0x5f_61_5f, x, y + 2.295, z, 0.179, 0.303, 0.258);
        level();
    }

    for (const z of [-11.9, -7.215]) {
        box(metal, iron, 0, y - 1.127, z, 3.126, 0.21, 0.091);

        for (const s of pair) {
            box(metal, 0x4c_40_39, s * 1.433, y - 1.219, z, 0.111, 0.211, 0.119);

            for (let i = 0; i < 4; i++) {
                box(metal, 0x67_54_49, s * 1.433, y - 1.155 - 0.056 * i, z, 0.191, 0.035, 0.187);
            }
        }
    }
};

const stairs = (builder, mesh, {a, b, count}, width) => {
    const {box, metal, matte, rod, level} = builder;

    const angle = Math.atan2(b[2] - a[2], b[0] - a[0]),
        len = Math.hypot(b[0] - a[0], b[2] - a[2]);

    const h = b[1] - a[1],
        run = Math.hypot(len, h),
        tilt = Math.atan2(h, len);

    builder.pose(...a, angle, () => {
        box(
            builder.concrete,
            concrete,
            len * 0.5,
            h * 0.5 - 0.211,
            0,
            run + 0.041,
            0.329,
            width,
            0,
            0,
            tilt,
        );

        if (count) {
            const dy = h / count;
            const dx = len / count;
            level(269);

            for (let i = 0; i < count; i++) {
                const x = (i + 0.5) * dx,
                    y = (i + 1) * dy;

                box(
                    builder.concrete,
                    0xc0_ba_ac,
                    x,
                    y - 0.146,
                    0,
                    dx + 0.024,
                    0.283,
                    width + 0.042,
                );

                box(
                    metal,
                    i === 0 || i === count - 1 ? yellow : 0x96_8d_83,
                    x - dx * 0.463,
                    y - 0.013,
                    0,
                    0.064,
                    0.043,
                    width + 0.051,
                );
            }

            level();
        } else {
            box(matte, 0x9e_8d_7f, len * 0.5, -0.029, 0, len + 0.012, 0.071, width);
        }

        for (const s of pair) {
            const z = s * (width * 0.5 - 0.021);

            box(
                builder.concrete,
                paint,
                len * 0.5,
                h * 0.5 - 0.19,
                s * (width * 0.5 - 0.114),
                run + 0.092,
                0.579,
                0.278,
                0,
                0,
                tilt,
            );

            barrier(builder, mesh, [0, 0.081, z], [len, h + 0.081, z]);

            rod(
                metal,
                0xc4_c3_b9,
                [0, 0.145, s * 1.098],
                [len, h + 0.145, s * 1.098],
                0.067,
                0.129,
            );
        }
    });
};

const landings = (builder, mesh, layout) => {
    const {box, matte} = builder,
        r = layout.width * 0.5;

    for (const group of layout.turns) {
        const [x, y, z] = group[0],
            [u, , v] = group.at(-1);

        const length = z - v + r * 2,
            mid = (z + v) * 0.5;

        box(builder.concrete, paint, (x + u) * 0.5, y - 0.257, mid, layout.width, 0.526, length);
        box(matte, 0xa5_99_8f, (x + u) * 0.5, y, mid, layout.width, 0.056, length);
        barrier(builder, mesh, [x - r, y, z + r], [u - r, y, v - r]);
        barrier(builder, mesh, [x - r, y, z + r], [x + r, y, z + r]);

        if (group.length > 1) {
            barrier(builder, mesh, [u - r, y, v - r], [u + r, y, v - r]);
            barrier(builder, mesh, [x + r, y, z - r], [u + r, y, v + r]);
        }
    }

    for (const [a, b] of layout.links) {
        for (const s of pair) {
            const end = [b[0], b[1], b[2] + s * 2.166];
            const start = [a[0], a[1], a[2] + s * layout.width * 0.5];
            barrier(builder, mesh, start, end);
            builder.rod(builder.metal, 0xb1_b1_a9, start, end, 0.109, 0.147);
        }
    }

    for (const [x, z] of [
        [-21.938, 58.471],
        [-29.536, -28.53],
    ]) {
        const y = layout.turns[z < 0 ? 1 : 0][0][1];
        box(builder.metal, cast, x - 1.619, y + 1.614, z, 0.113, 3.51, 0.123);
        box(builder.metal, paint, x - 0.975, y + 3.311, z, 1.403, 0.064, 0.087);
        buildFootbridgeLight(builder, x - 0.478, y + 3.234, z, 0.884);
    }
};

const bikeParking = builder => {
    const {metal, box, level, matte, pose} = builder;
    const y = builder.ground(-4.9, 52.134);
    box(metal, cast, -4.951, y + 0.171, 52.142, 3.894, 0.091, 0.087);

    for (let i = 0; i < 5; i++) {
        const x = -6.684 + 0.885 * i;

        builder.line(
            metal,
            0x61_66_64,
            [
                [x, y, 51.754],
                [x, y + 0.793, 51.754],
                [x, y + 0.793, 52.494],
                [x, y, 52.494],
            ],
            0.064,
        );

        if (i === 2 || i === 4) {
            continue;
        }

        level(153);

        pose(
            x + 0.131,
            builder.ground(x, 52.051),
            52.051,
            0.193,
            () =>
                buildBicycle(
                    builder,
                    matte,
                    [0x9c_50_3a, 0x31_5d_67, 0x38_53_58, 0xac_73_1c][i],
                    false,
                    true,
                ),
            1,
            0,
            0.083,
        );

        level();
    }
};

export const buildBolshevoFootbridge = p => {
    const {layout} = p.data.bolshevoWalk;
    const mesh = screen(p);

    for (const support of layout.supports) {
        pier(p, support);
    }

    mainDeck(p, mesh, layout);

    for (const part of layout.flights) {
        stairs(p, mesh, part, layout.width);
    }

    landings(p, mesh, layout);
    bikeParking(p);
};
