import {buildCountryWindow} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildShutter} from '../../../../../city/architecture/shopfronts/fittings.js';
import {buildPanelFence} from '../../../../../city/furniture/panel-fence.js';

import {kerbBlocks, shedFence, shedGate, sidingAxis, stopBeam} from './siding-plan.js';

const iron = 0x44_46_43;
const blue = 0x39_72_95;
const sheet = 0x88_8c_8d;
const zinc = 0xa9_ad_ae;
const grey = 0x6a_6f_71;
const sides = [-1, 1];

const buildEntry = (builder, x) => {
    const {box, metal, rod, level} = builder;
    buildShutter(builder, x, 0.079, 0.984, 0.109, 2.088, grey);
    box(builder.concrete, 0xa2_a0_96, x, 0.041, 0.404, 1.323, 0.178, 0.758);

    for (const dir of sides) {
        const edge = x + 0.842 * dir;
        box(metal, zinc, x + 0.421 * dir, 2.529, 0.581, 0.917, 0.056, 1.165, 0, 0, -dir * 0.368);
        rod(metal, blue, [x, 2.701, 1.154], [edge, 2.369, 1.154], 0.08);
        rod(metal, blue, [x, 2.699, 0.069], [edge, 2.368, 0.069], 0.074);
        rod(metal, blue, [edge, 2.365, 0.04], [edge, 2.365, 1.161], 0.059);
        rod(metal, grey, [edge, 1.994, 0.067], [edge, 2.349, 1.105], 0.045);
        level(137);
        rod(metal, zinc, [edge, 2.347, 1.059], [x + dir * 0.284, 2.586, 1.057], 0.041);
        level();
    }

    box(metal, grey, x, 2.348, 1.146, 1.664, 0.043, 0.039);
};

const buildShed = (builder, {w, l, height}) => {
    const {pose, box, matte, level, metal, skin} = builder;
    const eave = 3.651;
    box(matte, sheet, 0, eave * 0.5 - 0.186, 0, w, eave + 0.338, l);
    box(builder.concrete, 0x6c_6c_65, 0, 0.026, 0, w + 0.123, 0.629, l + 0.118);
    buildGabledRoof(builder, w + 0.411, l + 0.671, eave, height, 0x81_89_8d, grey, false);

    for (const dir of sides) {
        pose(0, 0, dir * l * 0.5, dir === 1 ? 0 : Math.PI, () => {
            for (let i = 0; i < 5; i++) {
                box(metal, zinc, w * (i * 0.25 - 0.5), eave * 0.5, 0.062, 0.047, eave, 0.072);
            }

            level(214);

            for (let i = 0; i < 24; i++) {
                box(metal, sheet, 0, 0.3 + i * 0.143, 0.025, w, 0.039, 0.061, 0, 0.221);
            }

            level();

            if (dir === 1) {
                for (const x of [-9.581, -5.756, -2.208, 8.778]) {
                    buildEntry(builder, x);
                }

                buildCountryWindow(builder, 3.718, 1.851, 0.082, 1.498, 1.113, 0xe6_e3_db);
                box(metal, zinc, 3.98, 2.637, 0.108, 8.934, 0.035, 0.038);
            }
        });

        pose(dir * w * 0.5, 0, 0, -dir * Math.PI * 0.5, () => {
            const span = l * 0.5;

            skin(matte, sheet, [
                [
                    [-span, eave - 0.135, 0],
                    [span, eave - 0.135, 0],
                ],
                [
                    [-0.003, height, 0.001],
                    [0.003, height, 0.001],
                ],
            ]);

            level(243);

            for (let i = 0; i < 38; i++) {
                const y = 0.3 + i * 0.143;
                const width = l * Math.min(1, (height - y) / (height - eave));
                box(metal, sheet, 0, y, 0.024, width, 0.039, 0.062, 0, 0.221);
            }

            level();

            if (dir === 1) {
                buildCountryWindow(builder, -3.583, 1.684, 0.084, 1.014, 0.939, grey);
            }
        });
    }
};

const buildTinGarage = (builder, {w, l, height}) => {
    const {box, metal, level, pose} = builder;
    box(metal, 0x85_80_73, 0, height * 0.5 - 0.182, 0, w, height + 0.191, l);
    box(metal, grey, 0, height - 0.014, 0, w + 0.346, 0.152, l + 0.401, 0, 0.038);

    pose(0, 0, l * 0.5, 0, () => {
        const step = w / 5;

        for (let i = -2; i <= 2; i++) {
            const x = step * i;
            box(metal, iron, x, 1.22, 0.034, step - 0.192, 2.582, 0.116);
            box(metal, i % 2 ? 0xa9_a2_84 : 0x9a_98_81, x, 1.213, 0.112, step - 0.28, 2.493, 0.062);
            box(metal, iron, x, 1.203, 0.159, 0.039, 2.449, 0.044);
            box(metal, grey, x + 0.083, 1.193, 0.197, 0.173, 0.074, 0.104);
            level(137);

            for (let j = 1; j < 18; j++) {
                const u = x + (j / 18 - 0.5) * (step - 0.28);
                box(metal, 0x8e_8b_78, u, 1.228, 0.154, 0.023, 2.459, 0.034);
            }

            level();
        }
    });
};

const buildSidingLane = builder => {
    const {box, metal, concrete, pose, ground, rod, level} = builder;
    buildPanelFence(builder, shedFence);
    const [[m, n], [p, q]] = shedGate;

    const u = (m + p) * 0.5,
        v = (n + q) * 0.5;

    const length = Math.hypot(p - m, q - n);

    pose(u, ground(u, v), v, Math.atan2(q - n, p - m), () => {
        box(metal, 0xb4_b4_a5, 0, 1.055, 0, length + 0.116, 2.273, 0.143);
        box(metal, grey, 0, 2.214, 0, length + 0.252, 0.077, 0.171);
        level(218);

        for (let i = 1; i < 31; i++) {
            box(metal, zinc, length * (i / 31 - 0.5), 1.109, 0.078, 0.029, 2.147, 0.044);
        }

        level();
    });

    const [x, z, a, w] = stopBeam;

    pose(x, ground(x, z), z, a, () => {
        const edge = w * 0.5;
        box(metal, grey, 0, 1.023, 0.033, w + 0.318, 0.082, 0.081);

        for (const s of sides) {
            box(metal, iron, s * edge, 0.461, 0, 0.087, 1.117, 0.089);
            box(metal, 0xdb_c1_51, s * edge, 0.951, 0, 0.101, 0.136, 0.107);
            box(metal, 0xf2_f0_e2, s * (edge - 0.083), 1.023, 0.035, 0.155, 0.095, 0.102);
        }

        box(metal, grey, 0, 0.822, 0.035, 0.047, 0.398, 0.057);
        rod(metal, grey, [-edge, 1.001, 0.042], [edge, 0.201, 0.039], 0.041);
        box(metal, iron, -edge - 0.213, 1.019, 0.038, 0.221, 0.103, 0.119);
    });

    for (const [cx, cz, angle, width] of kerbBlocks) {
        pose(cx, ground(cx, cz), cz, angle, () => {
            box(concrete, 0xbd_ba_aa, 0, 0.256, 0, width, 0.626, 0.538);
            const count = Math.floor(width / 0.663);

            for (const s of sides) {
                for (let j = 0; j < count; j++) {
                    const at = width * ((j + 0.5) / count - 0.5);

                    box(
                        concrete,
                        0x52_54_4d,
                        at,
                        0.261,
                        s * 0.271,
                        (width * 0.465) / count,
                        0.634,
                        0.018,
                        0,
                        0,
                        0.264 * s,
                    );
                }
            }
        });
    }
};

export const registerSiding = (block, site, frame) => {
    block(5761, buildShed, 0, 787);
    block(5762, buildTinGarage, 0, 584);
    site(frame(...sidingAxis), buildSidingLane, 515, 57);
};
