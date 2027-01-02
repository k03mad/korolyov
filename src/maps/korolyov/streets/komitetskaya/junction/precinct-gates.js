import {buildFenceSections, buildPanelFence} from '../../../../../city/furniture/panel-fence.js';
import {buildRoadSignGroup} from '../../../../../city/roads/restriction-signs.js';

import {
    barredRuns,
    carGate,
    entranceSigns,
    footGate,
    latticeMast,
    panels,
    sheetGate,
    yardDoor,
} from './precinct-plan.js';

const iron = 0x5c_63_66;
const grey = 0x92_9d_a5;
const white = 0xdd_e0_dd;
const rust = 0x71_4e_3a;
const sides = [-1, 1];

const buildBars = (builder, width) => {
    const {box, metal, level} = builder;
    box(metal, grey, 0, 1.412, 0, width, 0.074, 0.067);
    box(metal, grey, 0, 0.146, 0, width, 0.074, 0.067);

    for (const dir of sides) {
        box(metal, grey, dir * (width * 0.5 - 0.028), 0.744, 0, 0.061, 1.527, 0.091);
    }

    const n = Math.max(2, Math.round(width / 0.212));
    level(239);

    for (let i = 1; i < n; i++) {
        box(metal, grey, width * (i / n - 0.5), 0.786, 0, 0.049, 1.257, 0.053);
    }

    level();
};

const buildWire = (builder, w) => {
    const {box, metal, level} = builder;
    level(165);
    box(metal, iron, 0, 2.483, 0, w, 0.021, 0.022);
    box(metal, iron, w * 0.5, 2.292, 0, 0.039, 0.693, 0.041);
    level(96);
    const turns = Math.ceil(w / 0.479) * 8;

    const coil = Array.from({length: turns + 1}, (_, i) => [
        w * (i / turns - 0.5),
        2.359 + 0.222 * Math.cos(i * Math.PI * 0.25),
        0.219 * Math.sin(i * Math.PI * 0.25),
    ]);

    builder.line(metal, 0x7f_85_87, coil, 0.013, 0.013, 4);
    level();
};

const buildNoticeBoard = builder => {
    const {box, metal, level, matte, panel, letters} = builder;

    for (const dir of sides) {
        box(metal, grey, 0.829 * dir, 1.075, 0, 0.064, 2.181, 0.065);
    }

    box(metal, grey, 0, 1.589, 0, 1.887, 1.224, 0.153);
    level(108);
    box(matte, 0xaf_a9_9a, 0, 1.588, 0.084, 1.796, 1.133, 0.033);
    box(metal, 0xca_c7_bf, 0, 2.045, 0.109, 1.817, 0.187, 0.041);
    panel(letters('ВНИМАНИЕ РОЗЫСК'), 0x8c_33_29, 0, 2.052, 0.137, 1.419, 0.121);

    for (let i = 0; i < 7; i++) {
        const y = 1.739 - 0.081 * (i % 3);
        box(matte, i % 2 ? white : 0xd9_d3_be, (i - 3) * 0.237, y, 0.115, 0.218, 0.314, 0.03);

        if (i % 3 !== 0) {
            box(matte, white, (i - 3) * 0.237, y - 0.343, 0.115, 0.208, 0.296, 0.03);
        }
    }

    level();
};

const buildDoubleGate = (builder, w, isGrey) => {
    const {box, metal, level} = builder;
    const color = isGrey ? 0x51_58_5f : 0xb1_b5_b4;

    for (const dir of sides) {
        const x = w * dir * 0.25;
        box(metal, color, x, 1.079, 0, w * 0.5 - 0.046, 1.511, 0.086);

        for (const s of sides) {
            box(metal, iron, x + s * (w * 0.25 - 0.041), 1.136, 0, 0.069, 2.089, 0.079);
        }

        for (const y of [0.114, 2.168]) {
            box(metal, iron, x, y, 0, w * 0.5, 0.072, 0.077);
        }

        level(154);

        for (let j = 0; j < 4; j++) {
            box(metal, grey, x + (j - 1.5) * w * 0.113, 1.136, 0, 0.043, 2.054, 0.041);
        }

        box(metal, iron, 0.128 * dir, 1.06, 0.086, 0.164, 0.062, 0.105);
        level();
    }
};

const buildSecurityBarrier = builder => {
    const {box, metal, level, matte} = builder;
    const gold = 0xc9_97_39;
    box(metal, 0x9b_74_2d, 0, 0.047, -0.38, 4.114, 0.112, 1.145);
    box(metal, gold, 0, 0.341, 0.381, 4.114, 0.109, 1.22, 0, -0.469);
    box(metal, 0x88_65_32, 0, 0.288, 0.841, 4.018, 0.567, 0.082);
    level(152);

    for (let j = -5; j <= 5; j++) {
        const x = 0.361 * j;
        box(metal, iron, x, 0.109, -0.721, 0.041, 0.018, 0.052);
        box(metal, iron, x, 0.545, 0.721, 0.152, 0.051, 0.041, 0, -0.469);
    }

    level();
    box(metal, 0xb3_41_2d, 2.168, 0.641, 1.229, 0.286, 1.313, 0.317);
    box(metal, iron, 2.168, 1.307, 1.229, 0.307, 0.041, 0.326);
    box(metal, white, 0.193, 1.203, 1.418, 4.009, 0.077, 0.066);

    for (let i = 0; i < 6; i++) {
        box(matte, 0xbd_30_2c, 1.992 - i * 0.682, 1.203, 1.419, 0.156, 0.079, 0.077);
    }

    box(metal, iron, 2.182, 1.726, 1.221, 0.239, 0.877, 0.231);

    builder.pose(
        2.182,
        1.976,
        1.361,
        0,
        () => builder.drum(matte, 0x9f_30_26, 0, 0, 0, 0.109, 0.106, 0.039, 12),
        1,
        Math.PI * 0.5,
    );
};

const point = (i, j, s) => [i * (0.969 - 0.072 * s), 1.646 * s, j * (0.969 - 0.072 * s)];

// у угловой опоры сохранились три поперечины
const buildMast = builder => {
    const {box, rod, metal} = builder;

    for (const i of sides) {
        for (const j of sides) {
            rod(metal, rust, point(i, j, 0), point(i, j, 12), 0.121, 0.069, 5);
            box(builder.concrete, iron, i * 0.964, -0.08, j * 0.964, 0.329, 0.557, 0.328);

            for (let k = 0; k < 12; k++) {
                rod(metal, rust, point(i, j, k), point(-i, j, k + 1), 0.072, 0.066, 4);

                rod(
                    metal,
                    k % 3 ? rust : 0x79_6a_5d,
                    point(i, j, k),
                    point(i, -j, k + 1),
                    0.071,
                    0.067,
                    4,
                );
            }
        }
    }

    for (const [w, h] of [
        [7.791, 11.548],
        [6.953, 14.124],
        [5.647, 16.612],
    ]) {
        box(metal, 0x53_42_39, 0, h, 0, w, 0.124, 0.167);

        for (const dir of sides) {
            rod(metal, rust, [0, h + 0.629, 0], [dir * w * 0.5, h, 0], 0.066, 0.071, 4);
        }
    }
};

export const buildPrecinctYard = builder => {
    const {ground, pose, box, metal} = builder;

    for (const run of barredRuns) {
        buildFenceSections(builder, run, 2.977, buildBars);
    }

    for (const [x, z] of footGate) {
        box(metal, grey, x, ground(x, z) + 1.094, z, 0.143, 2.232, 0.129);
    }

    pose(-16.233, ground(-16.233, -8.659), -8.659, 1.004, () => buildNoticeBoard(builder));

    for (const run of panels) {
        buildPanelFence(builder, run);
        buildFenceSections(builder, run, 3.911, buildWire);
    }

    buildFenceSections(builder, yardDoor, 6, (p, w) => buildDoubleGate(p, w, true));

    const gate = ([x, z, a, w], draw) => pose(x, ground(x, z), z, a, () => draw(builder, w));
    gate(carGate, buildBars);
    gate(sheetGate, buildDoubleGate);
    pose(-11.597, ground(-11.597, 39.705), 39.705, carGate[2], () => buildSecurityBarrier(builder));
    pose(latticeMast[0], ground(...latticeMast), latticeMast[1], -0.115, () => buildMast(builder));
    buildRoadSignGroup(builder, entranceSigns);
};
