import {createSiteFrame} from '../../landmarks/site-frames.js';

import {canalCheckpoint} from './canal-entrance-plan.js';

const chalk = 0xeb_e3_cf;
const clay = 0xbb_55_3b;
const iron = 0x40_46_4a;
const coal = 0x35_38_37;
const red = 0xd4_31_25;

const archedOpening = (builder, w) => {
    const {box, level, rod, skin, matte, metal} = builder;
    const spring = 9.937;
    const r = w * 0.114;
    const crown = w * 0.207;

    const rim = (radius, i, z) => [
        radius * Math.cos((i * Math.PI) / 24),
        spring + radius * Math.sin((i * Math.PI) / 24),
        z,
    ];

    const pane = Array.from({length: 25}, (_, i) => rim(r, i, 0.153));
    skin(matte, coal, [pane, pane.map(([x, , z]) => [x, spring - 0.017, z])]);
    box(matte, 0xa0_47_34, 0, 5.208, 0.091, 2 * r, 9.457, 0.114);
    box(metal, 0x68_63_60, 0, spring, 0.214, 2 * r, 0.107, 0.098);

    for (const [radius, thickness, z] of [
        [r, 0.238, 0.188],
        [crown, 0.672, 0.105],
    ]) {
        for (let i = 0; i < 24; i++) {
            rod(
                matte,
                chalk,
                rim(radius, i, z),
                rim(radius, i + 1, z),
                thickness,
                thickness * 0.754,
            );
        }

        for (const s of [-1, 1]) {
            box(
                matte,
                chalk,
                s * radius,
                spring * 0.5,
                z,
                thickness,
                spring + 0.067,
                thickness * 0.736,
            );
        }
    }

    level(249);

    for (let i = 0; i < 16; i++) {
        const s = i < 8 ? 1 : -1;
        const x = s * (crown + w * 0.5) * 0.5;
        box(matte, 0xd3_91_80, x, 1.396 + 1.092 * (i % 8), 0.018, w * 0.5 - crown, 0.031, 0.063);
    }

    for (let i = 3; i < 24; i += 3) {
        rod(metal, 0x8e_8e_89, [0, spring, 0.203], rim(r, i, 0.203), 0.057, 0.06);
    }

    box(metal, iron, 0, spring + 0.148, 0.23, r * 0.648, 0.35, 0.078);

    for (let i = 0; i < 4; i++) {
        const y = 10.173 + i * 0.239;
        const u = Math.sqrt(r * r - (y - spring) ** 2);
        box(metal, iron, 0, y, 0.178, u * 2 - 0.191, 0.041, 0.044);
    }

    level();
};

const sluiceHouse = (builder, {w, l}) => {
    const {box, matte, metal, concrete, pose, level} = builder;
    box(matte, 0xc0_71_5e, 0, 5.323, 0, w, 9.439, l);
    box(matte, clay, 0, 12.76, 0, w, 5.636, l);
    box(concrete, 0x73_70_69, 0, -0.096, 0, w + 0.134, 1.716, l + 0.134);

    for (const [h, depth, size, tint] of [
        [0.771, 0.13, 0.246, chalk],
        [9.974, 0.136, 0.103, 0x88_78_68],
        [14.967, 0.588, 0.383, chalk],
        [15.755, 0.182, 0.492, iron],
        [15.961, 0.228, 0.866, 0x80_80_72],
        [16.117, 0.116, 1.097, iron],
    ]) {
        box(matte, tint, 0, h, 0, w + size, depth, l + size);
    }

    const front = width => {
        archedOpening(builder, width);
        level(257);
        const n = Math.ceil(width / 1.53);

        for (let j = 0; j <= n; j++) {
            box(metal, iron, (width - 0.823) * (j / n - 0.5), 16.477, -0.412, 0.051, 0.742, 0.051);
        }

        box(metal, iron, 0, 16.833, -0.412, width - 0.786, 0.047, 0.047);
        level();
    };

    for (const s of [-1, 1]) {
        for (const t of [-1, 1]) {
            box(
                matte,
                chalk,
                s * (w * 0.5 - 0.382),
                7.732,
                t * (l * 0.5 - 0.382),
                1.113,
                14.611,
                1.113,
            );
        }

        pose(0, 0, s * l * 0.5, s > 0 ? 0 : Math.PI, () => front(w));
        pose(s * w * 0.5, 0, 0, -s * Math.PI * 0.5, () => front(l));
    }
};

const hut = (builder, {w, l}) => {
    const {box, glass, metal, matte, pose} = builder;
    box(matte, 0x74_7b_79, 0, 1.171, 0, w, 3.195, l);
    box(metal, iron, 0, 2.841, 0, w + 0.484, 0.208, l + 0.437);
    box(metal, 0x8e_8f_88, 0, 2.966, 0, w + 0.526, 0.056, l + 0.469);

    for (const s of [-1, 1]) {
        pose(0, 0, s * l * 0.5, s > 0 ? 0 : Math.PI, () => {
            box(matte, chalk, 0, 1.788, 0.047, w - 0.481, 1.153, 0.103);

            for (const x of [-0.526, 0.526]) {
                box(glass, 0x54_62_69, x, 1.788, 0.101, 0.956, 1.035, 0.037);
            }
        });
    }

    box(metal, iron, w * 0.5, 1.146, 0, 0.155, 2.342, 1.119);
    box(glass, 0x52_65_71, w * 0.5 + 0.083, 1.742, 0, 0.038, 1.025, 0.943);
};

// the arm is raised above the single entrance used by the local bus
const boomPoint = i => [-3.414 + 0.047 * i, 1.117 + 0.515 * i, -0.232];

const boom = builder => {
    const {box, matte, metal, rod, panel, letters} = builder;
    box(metal, red, -3.447, 0.533, -0.21, 0.447, 1.196, 0.487);
    box(metal, iron, -3.447, 1.093, -0.21, 0.479, 0.278, 0.51);

    for (let i = 0; i < 13; i++) {
        rod(metal, i % 2 ? red : chalk, boomPoint(i), boomPoint(i + 1), 0.101, 0.125);
    }

    box(metal, iron, 3.388, 0.494, -0.215, 0.147, 1.247, 0.147);
    box(metal, red, 3.388, 1.139, -0.215, 0.174, 0.179, 0.177);

    builder.pose(4.714, 1.875, -1.541, Math.PI, () => {
        box(matte, 0x26_50_83, 0, 0, 0, 1.928, 0.654, 0.078);

        for (const [y, label] of [
            [0.137, 'ПРОЕЗД'],
            [-0.127, 'ПО ПРОПУСКАМ'],
        ]) {
            panel(letters(label), chalk, 0, y, 0.045, y > 0 ? 1.005 : 1.75, 0.189);
        }
    });
};

export const registerCanalEntrance = (block, site) => {
    for (const id of [774, 775]) {
        block(id, sluiceHouse, 0, 764);
    }

    block(776, hut, 0, 367);
    const {x, z, a} = canalCheckpoint;
    site(createSiteFrame(x, z, a), boom, 284, 7);
};
