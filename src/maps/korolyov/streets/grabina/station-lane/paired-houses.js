import {buildCondenser} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildLowRiseBalcony} from '../../../../../city/architecture/low-rise-houses.js';
import {buildShutter} from '../../../../../city/architecture/shopfronts/fittings.js';
import {buildDiamondGrille} from '../../komitetskaya/brick-stair-house.js';
import {FIRST_FLOOR, FLOOR_HEIGHT, GALLERY_BASE} from '../tower-balconies.js';
import {buildCellarStair} from '../tower-entrances.js';

import {cellarStair, westStep} from './paired-houses-plan.js';

const peach = 0xf7_a8_7e;
const cream = 0xff_f6_e7;
const mango = 0xf6_bb_32;
const orange = 0xf1_53_19;
const graphite = 0x54_50_4a;
const wine = 0x7d_31_2b;
const top = FIRST_FLOOR + 9 * FLOOR_HEIGHT;

const westEntrance = builder => {
    const {box, metal, matte} = builder;
    const {x, w, depth} = westStep;
    box(matte, cream, x, 1.793, 0.036, 3.319, 3.213, 0.165);
    box(matte, 0xca_c5_ba, x, 3.318, 0.657, 3.656, 0.163, 1.565);
    box(metal, graphite, x, 3.406, 0.677, 3.721, 0.059, 1.635);
    box(matte, 0x89_7b_69, x, 0.029, depth / 2, w, 0.293, depth);

    for (const s of [-1, 1]) {
        box(matte, wine, x + s * (w / 2 - 0.123), 0.107, depth / 2, 0.247, 0.335, depth);
    }

    buildShutter(builder, x, 0.157, 1.546, 0.178, 2.673, wine);
    box(metal, 0x58_29_22, x - 0.182, 1.513, 0.259, 0.019, 2.667, 0.017);
    box(builder.lamp, builder.light(0xff_f0_d3, 0.854), x, 3.119, 0.286, 0.169, 0.163, 0.195);
    builder.level(118);

    for (const z of [0.307, depth - 0.215]) {
        box(metal, wine, x - 0.972, 0.574, z, 0.03, 0.776, 0.033);
    }

    box(metal, wine, x - 0.972, 0.956, depth / 2, 0.048, 0.047, depth - 0.284);
    builder.level();
};

const serviceEntrance = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0xb6_b1_a9, -2.61, 1.355, 0.059, 6.742, 3.189, 0.203);
    buildShutter(builder, -3.762, 0.221, 1.174, 0.031, 2.287, 0x40_51_72);

    buildElevation(builder, {
        x: -1.339,
        w: 1.955,
        base: 0.695,
        h: 2.387,
        width: 1.319,
        height: 1.253,
        color: 0xb6_b1_a9,
        z: 0.188,
    });

    box(matte, cream, -2.753, 3.086, 0.748, 7.218, 0.169, 1.643);
    box(metal, graphite, -2.753, 3.171, 0.786, 7.314, 0.057, 1.735);
    buildCondenser(builder, -0.062, 2.532, 0.17);
    builder.level(136);

    for (let i = -5; i <= 5; i++) {
        box(metal, cream, -1.339 + i * 0.127, 1.883, 0.246, 0.024, 1.439, 0.023);
    }

    builder.level();
    buildCellarStair(builder, cellarStair, 0);
};

const buildExit = (builder, x) => {
    const {metal, box} = builder;

    for (let i = 0; i < 7; i++) {
        const y = GALLERY_BASE + i * FLOOR_HEIGHT;
        box(metal, graphite, x, y + 1.191, 0.022, 1.223, 2.421, 0.101);
        box(metal, cream, x, y + 1.19, 0.096, 1.118, 2.261, 0.064);
        box(builder.glass, 0x43_4a_51, x, y + 1.723, 0.153, 0.937, 0.964, 0.039);
    }
};

const cladding = (builder, w, x, width, color, seed, blind, exit = false, baseColor = color) => {
    const face = {
        w: w + 0.006,
        x,
        width,
        h: FLOOR_HEIGHT,
        color,
        seed,
        tile: wallFinish.render,
        kind: wallStyle.porcelain,
    };

    buildElevation(builder, {
        ...face,
        base: FIRST_FLOOR,
        width: blind ? 0 : width,
        color: baseColor,
    });

    buildElevation(builder, {...face, base: FIRST_FLOOR + FLOOR_HEIGHT, rows: exit ? 1 : 8});

    if (exit) {
        buildElevation(builder, {...face, base: GALLERY_BASE, width: 0, rows: 7});
    }
};

const endBalconies = [
    [0, 0, 1, 1, 0, 1, 0, 0],
    [1, 1, 0, 1, 0, 2, 2, 0],
];

const sideBalconies = [
    [1, 0, 1, 0, 1, 1, 0],
    [0, 0, 0, 2, 1, 0, 2],
];

const balconyRow = (builder, x, w, kinds, first) => {
    for (const [i, kind] of kinds.entries()) {
        builder.pose(x, FIRST_FLOOR + (first + i) * FLOOR_HEIGHT, 0.061, 0, () => {
            buildLowRiseBalcony(builder, w, FLOOR_HEIGHT, kind, (i + 2) * 0.073, false);
            builder.box(builder.metal, 0xe1_dd_d1, 0, 0.578, 1.013, w + 0.018, 1.089, 0.054);
            builder.level(157);

            if (kind === 1) {
                for (let j = 0; j < 6; j++) {
                    builder.box(
                        builder.metal,
                        0xba_b9_b1,
                        0,
                        0.147 + j * 0.178,
                        1.044,
                        w,
                        0.021,
                        0.014,
                    );
                }
            }

            builder.level();
        });
    }
};

const endGlazing = new Map([
    [
        2555,
        [
            [0, 0, 1, 1, 2, 0, 0, 0],
            [1, 1, 0, 0, 1, 0, 0, 0],
        ],
    ],
    [
        2557,
        [
            [1, 0, 0, 2, 0, 1, 0, 0],
            [0, 2, 0, 0, 1, 0, 1, 0],
        ],
    ],
]);

const shortWall = (builder, w, front, streetSide, id) => {
    const step = w / 5;

    for (const s of [-1, 1]) {
        cladding(builder, step, 2 * step * s, 0, cream, 2.406, false);
        cladding(builder, 1.5 * step, 0.75 * step * s, 2.183, peach, 0.517 * s + 1.961, false);

        balconyRow(
            builder,
            s * w * 0.174,
            3.273,
            (endGlazing.get(id) ?? endBalconies)[Number(s === 1)],
            1,
        );

        builder.box(builder.metal, mango, s * step * 2, top + 0.024, 0.048, step, 1.016, 0.056);
    }

    if (!streetSide && front) {
        buildDiamondGrille(builder, step * 0.75, 2.252);
    }

    if (streetSide && front) {
        buildCondenser(builder, 0.169, 22.335, 0.059);
    }
};

const sideWall = (builder, w, east, streetSide, annex) => {
    const {box, metal} = builder;
    const step = w / 9;
    const bridge = streetSide !== east;

    for (let i = -4; i <= 4; i++) {
        const x = i * step;
        const center = Math.abs(i) < 2;
        const exit = bridge && i === -4;
        const door = streetSide && east ? i === -1 : i === 0;

        cladding(
            builder,
            step,
            x,
            center ? 2.12 : 1.463,
            center ? peach : cream,
            0.622 + i * 0.419,
            door,
            exit,
            peach,
        );

        if (i === -3 || i === -2 || i === 3 || i === 4) {
            for (let j = 1; j < 9; j++) {
                const y = FIRST_FLOOR + j * FLOOR_HEIGHT + 0.057;
                box(metal, (i + j) % 2 === 0 ? orange : mango, x, y, 0.067, 1.643, 1.232, 0.101);
                box(metal, graphite, x, y + 0.641, 0.084, 1.716, 0.061, 0.152);
            }
        }

        if (!center) {
            box(metal, mango, x, top + 0.047, 0.026, step, 1.028, 0.071);
        }

        if (exit) {
            buildExit(builder, -w * 0.401);
        }
    }

    for (const s of [-1, 1]) {
        balconyRow(builder, s * w * 0.091, 4.805, sideBalconies[Number(s === 1)], 2);
    }

    builder.level(225);

    for (let i = 1; i < 9; i++) {
        box(metal, 0xb3_a4_92, 0, FIRST_FLOOR + i * FLOOR_HEIGHT + 0.259, 0.011, w, 0.034, 0.04);
    }

    builder.level();
    box(metal, 0xbf_97_3a, 0, 3.622, 0.226, w + 0.239, 0.066, 0.075);

    if (streetSide && east) {
        if (annex) {
            buildCellarStair(builder, cellarStair, 0);
            buildCondenser(builder, 3.407, 4.075, 0.18);
        } else {
            serviceEntrance(builder);
        }

        buildDiamondGrille(builder, 3 * step, 2.248);
        buildDiamondGrille(builder, -step, 2.284 + FLOOR_HEIGHT);
    } else if (streetSide) {
        westEntrance(builder);

        for (const x of [step, 2 * step]) {
            buildDiamondGrille(builder, x, 2.245);
        }

        buildCondenser(builder, 4.468, 2.824, 0.062);
    } else {
        buildShutter(builder, 0, 0.122, 1.538, 0.058, 2.655, 0x75_3f_2e);
        box(builder.matte, cream, 0, 3.125, 0.649, 3.611, 0.176, 1.508);
    }
};

export const buildPairedHouses = (builder, building) => {
    const {box, metal, matte, pose} = builder;
    const {w: d, l: w} = building;
    const streetSide = building.id === 2555 || building.id === 2557 || building.id === 2562;
    const annex = building.id === 2555 || building.id === 2557;
    box(matte, 0xbd_b6_ac, 0, 0.012, 0, w + 0.124, 1.485, d + 0.132);
    box(matte, cream, 0, top / 2, 0, w - 0.084, top, d - 0.084);
    box(metal, peach, 0, top + 0.241, 0, w + 0.026, 0.586, d + 0.026);
    box(metal, graphite, 0, top + 0.593, 0, w + 0.214, 0.112, d + 0.221);
    box(matte, cream, 0.217, top + 1.013, -3.199, 4.619, 1.291, 5.051);
    box(metal, graphite, 0.217, top + 1.711, -3.199, 4.92, 0.128, 5.216);

    for (const s of [-1, 1]) {
        pose(0, 0, (s * d) / 2, s > 0 ? 0 : Math.PI, () =>
            shortWall(builder, w, s > 0, streetSide, building.id),
        );

        pose((s * w) / 2, 0, 0, (-s * Math.PI) / 2, () =>
            sideWall(builder, d, s > 0, streetSide, annex),
        );
    }
};
