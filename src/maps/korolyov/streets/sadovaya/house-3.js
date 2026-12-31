import {buildWindowGrille} from '../../../../city/architecture/apartments/compact-panel-block.js';
import {
    addAddressPlate,
    buildRainPipe,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

import {bayCentres, middleDoors} from './trudovaya-corner-plan.js';

const brick = 0xd0_bf_a1;
const cherry = 0x77_38_30;
const base = 0x95_58_56;
const sill = 0.71;
const floor = 3.032;
const cap = sill + floor * 5;
const graphite = 0x38_37_36;
const tin = 0x6a_6d_69;
const wall = {tile: wallFinish.silicate, color: brick, h: floor, height: 1.602, base: sill};

const bands = (builder, x, w) => {
    const {box, matte} = builder;
    box(matte, base, x, -0.175, 0.028, w + 0.036, 1.781, 0.101);
    box(matte, base, x, 0.664, 0.092, w + 0.074, 0.166, 0.174);

    for (const y of [sill + floor * 3, cap - 0.213]) {
        box(matte, 0x9d_7e_5b, x, y - 0.133, 0.053, w + 0.128, 0.185, 0.117);
        box(matte, 0xb8_9c_79, x, y, 0.095, w + 0.174, 0.098, 0.199);
    }
};

// each projection has three glazed faces and a continuous band above the third floor
const buildBay = (builder, x) => {
    const run = 1.263;
    const dx = 1.782;
    const centre = 2.337;
    const depth = Math.hypot(run, dx);

    const face = (w, width) => {
        buildElevation(builder, {...wall, w, width, rows: 5});
        bands(builder, 0, w);
        builder.box(builder.metal, tin, 0, cap + 0.043, 0.059, w + 0.242, 0.131, 0.283);
    };

    builder.pose(x, 0, run, 0, () => face(centre, 1.494));

    for (const s of [-1, 1]) {
        builder.pose(x + s * (centre + dx) * 0.5, 0, run * 0.5, -s * Math.atan2(run, dx), () =>
            face(depth, 1.194),
        );

        builder.box(
            builder.metal,
            tin,
            x + s * (centre + dx) * 0.5,
            cap + 0.066,
            0.578,
            2.117,
            0.128,
            1.254,
            -s * 0.18,
        );
    }

    builder.box(builder.metal, tin, x, cap + 0.067, 0.586, centre + 0.203, 0.158, 1.526);
};

const buildFront = (builder, b, w) => {
    bands(builder, 0, w);
    let left = -w * 0.5;

    const row = (right, n) => {
        buildElevation(builder, {
            ...wall,
            x: (right + left) * 0.5,
            w: right - left,
            n,
            rows: 5,
            seed: 0.017 * right,
        });
    };

    for (const x of bayCentres) {
        row(x - 2.95, x < 0 ? 4 : 7);
        buildBay(builder, x);
        left = x + 2.95;
    }

    row(w * 0.5, 4);
    addAddressPlate(builder, b.street, b.number, -w * 0.5 + 1.896, 3.669);

    for (const [x, y] of [
        [-34.829, 7.272],
        [-16.961, 11.488],
        [4.283, 8.118],
        [22.663, 4.914],
        [38.221, 11.377],
    ]) {
        buildCondenser(builder, x, y);
    }
};

const buildDoor = (builder, x, y, n) => {
    const {box, metal, matte} = builder;
    const inner = n === 1 || n === 4;
    const rise = inner ? 0.159 : 0.294;
    const landing = y + rise;

    buildStoop(
        builder,
        x,
        0.022,
        inner ? 2.135 : 2.273,
        landing,
        inner ? 1 : 2,
        inner ? 0.159 : 0.147,
        inner ? 1.202 : 0.967,
    );

    box(matte, 0xd7_d4_c5, x, landing + 1.16, 0.087, 1.998, 2.412, 0.191);
    box(metal, graphite, x, landing + 1.108, 0.198, 1.591, 2.312, 0.067);
    box(metal, cherry, x, landing + 1.076, 0.251, 1.526, 2.18, 0.081);
    box(metal, 0x53_26_24, x - 0.379, landing + 1.087, 0.298, 0.021, 2.131, 0.026);
    box(metal, graphite, x - 0.539, landing + 1.277, 0.31, 0.162, 0.232, 0.082);
    box(metal, tin, x - 0.272, landing + 1.096, 0.339, 0.056, 0.246, 0.088);

    if (n === 2) {
        for (const s of [-1, 1]) {
            box(
                metal,
                0x74_3f_36,
                x + s * 0.544,
                landing + 2.648,
                0.616,
                1.269,
                0.107,
                1.393,
                0,
                0,
                -s * 0.458,
            );
        }

        box(metal, graphite, x, landing + 2.37, 1.295, 2.254, 0.054, 0.045);
    } else {
        box(
            metal,
            inner ? 0x4e_5b_65 : tin,
            x,
            landing + 2.593,
            0.579,
            2.164,
            0.106,
            1.297,
            0,
            0.331,
        );

        for (const s of [-1, 1]) {
            builder.rod(
                metal,
                graphite,
                [x + s * 0.997, landing + 2.123, 0.091],
                [x + s * 0.997, landing + 2.397, 1.163],
                0.042,
            );
        }
    }

    box(
        builder.lamp,
        builder.light(0xff_f0_d7),
        x - 0.892,
        landing + 2.117,
        0.246,
        0.124,
        0.194,
        0.154,
    );

    builder.level(94);

    const tag = builder.graphic(`sadovaya3-porch-${n}`, 304, 87, (ctx, w, h) => {
        ctx.fillStyle = '#103a67';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#e3e1cf';
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.font = 'bold 39px Arial';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ede8db';
        ctx.fillText(`Подъезд № ${n}`, w * 0.5, 58);
    });

    builder.panel(tag, 0xff_ff_ff, x, landing + 1.912, 0.311, 0.492, 0.147);
    builder.level();
};

const buildBasement = (builder, x, y, side) => {
    const {box, metal, matte, skin} = builder;

    for (const z of [0.042, 2.127]) {
        skin(
            matte,
            base,
            [
                [
                    [x - 2.185, y - 0.139, z],
                    [x + 2.185, y - 0.139, z],
                ],
                [
                    [x - 2.185, y + 1.068 - side * 0.686, z],
                    [x + 2.185, y + 1.068 + side * 0.686, z],
                ],
            ],
            z < 1,
        );
    }

    box(matte, base, x + side * 2.114, y + 0.806, 1.063, 0.135, 1.874, 2.117);
    box(matte, base, x - side * 2.115, y + 0.179, 1.063, 0.135, 0.468, 2.117);
    box(metal, cherry, x, y + 1.139, 1.086, 4.706, 0.104, 2.311, 0, 0, side * 0.305);

    for (let i = 0; i < 5; i++) {
        const d = (i - 2) * 0.883;
        box(metal, 0x56_29_27, x + d, y + 1.213 + d * 0.315 * side, 1.103, 0.042, 0.062, 2.313);
    }
};

const buildBack = (builder, w, y) => {
    const {box, metal} = builder;
    let left = -w * 0.5;

    for (const [i, right] of [...middleDoors, w * 0.5].entries()) {
        const end = i === 2 ? right : right - 1.397;
        const x = (left + end) * 0.5;
        const n = [5, 7, 6][i];
        const shade = i === 2 ? 0xa9_ab_a3 : brick;

        buildElevation(builder, {
            ...wall,
            x,
            w: end - left,
            n,
            color: shade,
            kind: wallStyle.transom,
        });

        buildElevation(builder, {
            ...wall,
            x,
            w: end - left,
            n,
            rows: 4,
            base: sill + floor,
            seed: 0.31 * i,
        });

        if (i !== 2) {
            buildElevation(builder, {...wall, x: right, w: 2.794, width: 0});

            buildElevation(builder, {
                ...wall,
                x: right,
                w: 2.794,
                base: sill + floor,
                rows: 4,
                width: 1.233,
            });

            buildDoor(builder, right, y, 2 + i);
        }

        if (i !== 1) {
            for (let j = 0; j < 2; j++) {
                const u = left + (((i === 0 ? j : 5 - j) + 0.5) * (end - left)) / n;
                buildWindowGrille(builder, u, 1.451, sill + floor * 0.5);
            }
        }

        left = right + 1.397;
    }

    for (const x of [14.492, 15.513]) {
        buildCondenser(builder, x, 2.623, 0.017);
        box(metal, tin, x, 3.185, 0.324, 1.023, 0.074, 0.948, 0, 0.499);
    }

    for (const s of [-1, 1]) {
        buildBasement(builder, s * (w * 0.5 - 2.187), y, -s);
        buildRainPipe(builder, 20.312 * s, cap + 0.091, 0.148);
    }

    box(metal, graphite, 0, 3.588, 0.073, w, 0.052, 0.072);
};

export const buildSadovaya3 = (builder, b) => {
    tracedWalls(builder, b, cap, brick, (i, w, y) => {
        if (i === 1) {
            buildFront(builder, b, w);
        } else {
            bands(builder, 0, w);

            if (i === 5) {
                buildBack(builder, w, y);
            } else if (i === 4 || i === 6) {
                const s = i === 4 ? 1 : -1;
                buildElevation(builder, {...wall, x: -s * 1.737, w: 2.051, width: 0.813, rows: 5});
                buildElevation(builder, {...wall, x: s * 1.026, w: w - 2.051, width: 0, rows: 5});
                buildDoor(builder, s * 0.793, y, i === 4 ? 4 : 1);
            } else {
                buildElevation(builder, {
                    ...wall,
                    w,
                    n: i === 0 || i === 2 ? 5 : 3,
                    rows: 5,
                    seed: 0.143 * i,
                });
            }
        }

        if (i !== 4 && i !== 6) {
            buildRainPipe(builder, w * 0.5 - 0.238, cap + 0.089, 0.177);
        }
    });

    const roof = {hip: 5.838, lift: 1.765, tint: 0x78_78_72, guards: false, flues: 5};
    builder.pose(0, 0, -2.771, 0, () => buildHippedRoof(builder, b.w, 14.474, cap + 0.257, roof));

    for (const [x, w] of [
        [-39.736, 12.068],
        [40.017, 11.473],
    ]) {
        builder.pose(x, 0, 0, Math.PI * 0.5, () =>
            buildHippedRoof(builder, b.l, w, cap + 0.261, {...roof, hip: 5.426, flues: 1}),
        );
    }
};
