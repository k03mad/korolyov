import {
    buildGlazedEntryDoors,
    buildFramedGlazing,
} from '../../../../city/architecture/gabled-facades.js';
import {
    buildCladdingSheets,
    buildShopRails,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildRoofLadder} from '../../parks/greenway/valve-details.js';

import {buildPrimaryEntrance} from './entrances.js';
import {bridge, primaryWings} from './gymnasium-plan.js';

const {PI} = Math;
const white = 0xe6_e6_e4;
const grey = 0xa7_a5_a9;
const orange = 0xfe_65_1c;
const charcoal = 0x40_49_50;
const frame = 0x93_9e_a6;
const zinc = 0x91_99_9c;
const floor = 3.588;

const panel = (builder, x, u, lo, hi, color = white) => {
    const seam = color === orange ? 0xbc_49_1b : 0x92_94_96;

    buildCladdingSheets(
        builder,
        color,
        (x + u) * 0.5,
        0.069,
        u - x,
        lo,
        hi - lo,
        1.176,
        0.593,
        seam,
    );
};

const pane = (builder, x, y, w = 2.276, h = 2.285, n = 3) => {
    const {box, metal} = builder;
    box(metal, charcoal, x, y, 0.109, w + 0.165, h + 0.153, 0.089);

    const tint = [0x72_92_9e, 0x68_8b_91, 0x66_8a_8d, 0x89_9f_a3, 0x88_aa_9e, 0x67_81_8b][
        Math.abs(Math.floor(x * 1.16 + y * 1.27)) % 6
    ];

    box(builder.glass, tint, x, y, 0.164, w, h, 0.031);
    builder.level(298);
    // частично закрытые жалюзи оставляют видимым переплёт
    const light = Math.abs(Math.round(x * 13.8 + y * 3.417)) % 11;

    if (light < 7) {
        const shade = light % 2 ? 0x9f_b7_a5 : 0x9e_b1_b6;
        const drop = h * (0.434 + 0.081 * light);
        box(builder.matte, shade, x, y + (h - drop) * 0.5, 0.183, w - 0.01, drop, 0.007);
    } else if (light > 8) {
        box(builder.metal, 0xd1_db_d9, x - w * 0.244, y + h * 0.34, 0.183, w * 0.213, 0.044, 0.008);
    }

    builder.level(366);

    for (let i = 0; i <= n; i++) {
        const u = x + w * (i / n - 0.5);
        box(metal, frame, u, y, 0.19, 0.057, h + 0.054, 0.065);
    }

    for (const dy of [-0.5, 0.164, 0.5]) {
        box(metal, frame, x, y + h * dy, 0.188, w + 0.071, 0.059, 0.069);
    }

    box(metal, zinc, x, y - h * 0.5 - 0.041, 0.151, w + 0.178, 0.076, 0.259);
    builder.level();
};

const windowRow = (builder, positions, first = 0, rows = 3) => {
    for (let i = first; i < first + rows; i++) {
        for (const x of positions) {
            pane(builder, x, 2.284 + i * floor);
        }
    }
};

const buildSouth = builder => {
    panel(builder, -29.98, 5.972, 0, 3.546, grey);
    panel(builder, -29.98, 5.972, 3.546, 4.914, orange);
    panel(builder, -29.98, 5.972, 4.914, 12.378);
    panel(builder, 5.972, 7.143, 0, 4.914, orange);
    panel(builder, 5.972, 7.143, 4.914, 12.378);
    panel(builder, 7.143, 34.607, 0, 1.068, orange);
    panel(builder, 7.143, 16.002, 1.068, 12.378);
    panel(builder, 16.002, 34.607, 1.068, 3.562);
    panel(builder, 16.002, 34.607, 3.562, 7.952, grey);
    panel(builder, 16.002, 28.313, 7.952, 12.378);
    panel(builder, 28.313, 34.607, 7.952, 8.788);
    panel(builder, 34.607, 39.59, 0, 8.788, orange);
    panel(builder, 39.59, 43.32, 0, 4.587, orange);

    for (let i = 0; i < 6; i++) {
        const u = -25.388 + i * 9.154;
        windowRow(builder, [u - 2.807, u, u + 2.807]);
    }

    windowRow(builder, [26.49]);
    windowRow(builder, [29.631, 32.459], 0, 2);
};

const buildLink = builder => {
    const {box, metal, pose} = builder;
    const {x, z, l, w, clearance, top} = bridge;
    box(metal, orange, x, (top + clearance) * 0.5, z, w, top - clearance, l);
    box(builder.concrete, 0xa2_a0_9b, x, clearance + 0.066, z, w, 0.16, l + 0.04);
    box(metal, 0x54_57_59, x, top + 0.018, z, w, 0.089, l + 0.046);

    for (const u of [-42.061, -31.214]) {
        box(
            builder.concrete,
            0xb1_ae_ac,
            u,
            clearance * 0.5 - 0.319,
            z,
            0.691,
            clearance + 0.65,
            2.573,
        );
    }

    for (const sign of [-1, 1]) {
        pose(x, 0, z + sign * l * 0.5, sign === 1 ? 0 : PI, () => {
            panel(builder, -w * 0.5, w * 0.5, clearance + 0.132, 5.348, orange);
            panel(builder, -w * 0.5, w * 0.5, 5.348, 8.038);
            panel(builder, -w * 0.5, w * 0.5, 8.038, top, orange);

            for (const u of [-4.019, 0, 4.019]) {
                pane(builder, u, 6.412, 2.593, 1.888, 2);
            }

            builder.level(213);
            buildShopRails(builder, -6.61, 6.61, top, top, -0.151, frame, 10);
            builder.level();
        });
    }
};

// западная стена со ступенчатым остеклением и заглублённым входом
const buildWest = builder => {
    const {box, metal} = builder;
    panel(builder, -22.27, -16.248, 0.01, 9.016, orange);
    panel(builder, -16.248, -1.219, 0, 4.776);
    panel(builder, -16.248, 6.09, 4.776, 9.016, orange);
    panel(builder, -1.219, 6.09, 0, 4.776, orange);
    panel(builder, 6.09, 13.35, 3.774, 4.993, orange);
    panel(builder, 6.09, 13.35, 4.993, 7.691);
    panel(builder, 6.09, 13.35, 7.691, 9.016, orange);
    panel(builder, 13.35, 19.238, 0, 12.378);
    panel(builder, 19.238, 22.29, 0, 12.378, orange);

    for (const x of [-9.55, 7.262, 12.036]) {
        pane(builder, x, 6.342, 2.206, 2.261, 2);
    }

    for (let i = 0; i < 3; i++) {
        const u = -6.088 + i * 3.47;
        const lo = i === 1 ? 1.952 : 3.076;

        box(metal, charcoal, u, 4.823, 0.112, 2.309, 5.536, 0.075);
        buildFramedGlazing(builder, u, 0.187, 2.226, lo, 7.531, 2, i === 1 ? 3 : 2, frame);

        if (i !== 1) {
            box(
                metal,
                i ? orange : white,
                u + (i ? 0.529 : -0.529),
                2.511,
                0.189,
                1.174,
                1.131,
                0.061,
            );

            buildFramedGlazing(
                builder,
                u + (i ? -0.522 : 0.522),
                0.238,
                1.031,
                2.02,
                3.076,
                1,
                0,
                frame,
            );
        }
    }

    pane(builder, -9.727, 2.114, 0.883, 2.107, 1);
    buildGlazedEntryDoors(builder, -12.531, 0.236, 1.852, 0.554, 2);
    buildStoop(builder, -12.531, 0.129, 2.657, 0.554, 4, 0.146, 0.792);
    box(metal, white, -12.531, 3.467, 0.841, 3.391, 0.433, 1.773);
    builder.pose(9.72, 0, -3.14, 0, () => buildPrimaryEntrance(builder));
};

const buildEast = builder => {
    const {box, metal, pose} = builder;

    pose(43.32, 0, 11.97, -PI * 0.5, () => {
        panel(builder, -10.32, -8.697, 0, 4.587, orange);
        panel(builder, -8.697, 10.32, 0, 1.093, orange);
        panel(builder, -8.697, 10.32, 1.093, 4.587);
        windowRow(builder, [-7.633, -4.821, -2.01, 5.23, 8.059], 0, 1);
        buildGlazedEntryDoors(builder, 1.652, 0.192, 2.079, 0.508, 2, 2.402);
        buildStoop(builder, 1.652, 0.161, 3.407, 0.508, 4, 0.146, 0.94);
        box(metal, white, 1.652, 4.024, 0.846, 3.592, 0.413, 1.938);
        buildShopRails(builder, -10.127, 10.127, 4.587, 4.587, -0.172, zinc, 16);
    });

    pose(39.59, 0, 11.97, -PI * 0.5, () => {
        panel(builder, -10.32, 10.32, 4.587, 8.788, grey);
        windowRow(builder, [-8.007, -5.199, -2.391, 1.447, 4.255, 7.063], 1, 1);
        buildRoofLadder(builder, 3.025, 8.788, 4.714);
    });

    pose(28.313, 0, 11.97, -PI * 0.5, () => {
        panel(builder, -10.32, 10.32, 8.788, 12.378);
        buildRoofLadder(builder, -6.472, 12.378, 8.981);
    });
};

const buildRearStairs = builder => {
    const {box, metal, pose} = builder;
    box(metal, frame, 19.112, 5.406, 0.105, 1.529, 2.44, 0.121);
    box(metal, 0xd3_d4_d3, 19.112, 5.397, 0.189, 1.332, 2.297, 0.055);

    builder.level(268);

    for (const [x, y, z] of [
        [19.112, 4.17, 1.082],
        [14.99, 2.09, 1.875],
    ]) {
        box(metal, zinc, x, y - 0.083, z, 1.618, 0.183, y < 3 ? 3.099 : 1.829);

        for (const v of [-0.657, 0.657]) {
            box(metal, frame, x + v, y * 0.5, z, 0.081, y, 0.081);
        }
    }

    for (const [x, height, z, side] of [
        [18.315, 4.17, 1.171, -1],
        [15.765, 2.09, 2.65, 1],
    ]) {
        pose(x, height, z, side === 1 ? 0 : PI, () => {
            for (let i = 1; i <= 11; i++) {
                box(metal, zinc, (i - 0.5) * 0.232, -i * 0.189, 0, 0.24, 0.082, 1.449);
            }

            for (const v of [-0.731, 0.731]) {
                builder.rod(metal, frame, [0, -0.153, v], [2.552, -2.212, v], 0.128);
                buildShopRails(builder, 0, 2.552, 0, -2.084, v, zinc, 3);
            }
        });
    }

    buildShopRails(builder, 18.308, 19.912, 4.17, 4.17, 1.962, zinc, 2);
    buildShopRails(builder, 14.206, 15.771, 2.09, 2.09, 3.388, zinc, 2);
    builder.level();
};

const buildCourt = builder => {
    const {pose, box, metal} = builder;

    pose(-3.2, 0, 0, -PI * 0.5, () => {
        panel(builder, -9.56, 13.644, 0, 4.265, grey);
        panel(builder, -9.56, 13.644, 4.76, 9.016);
        panel(builder, 13.644, 22.27, 0, 9.016, orange);
        windowRow(builder, [-5.637, -2.214, 1.212, 4.645, 8.078, 11.511], 0, 1);
        panel(builder, -9.56, 13.644, 4.265, 4.76, orange);
        box(metal, orange, 2.051, 4.349, 1.186, 22.983, 0.517, 2.419);

        for (const u of [-8.781, 2.01, 12.762]) {
            box(metal, grey, u, 2.028, 2.031, 0.247, 4.249, 0.243);
        }

        for (let i = 0; i < 5; i++) {
            const x = -1.636 + i * 3.514;
            buildFramedGlazing(builder, x, 0.17, 2.169, 4.79, 8.826, 2, 2, frame);
        }

        buildRearStairs(builder);
        buildRoofLadder(builder, 15.593, 9.016, 4.355);
    });

    pose(0, 0, 9.56, PI, () => {
        panel(builder, -18.2, 3.2, 0, 3.702);
        panel(builder, -18.2, 3.2, 3.702, 4.793, orange);
        panel(builder, -18.2, 3.2, 4.793, 7.583);
        panel(builder, -18.2, 3.2, 7.583, 8.807, grey);
        panel(builder, -18.2, 3.2, 8.807, 12.378);
        windowRow(builder, [-16.34, -13.528, -10.716, -7.207, -4.395, -1.583]);
        pane(builder, 1.172, 6.422, 1.142, 3.805, 1);
    });

    pose(18.2, 0, 0, PI * 0.5, () => {
        panel(builder, 1.65, 5.377, 0, 12.378, orange);
        panel(builder, 5.377, 9.56, 0, 12.378);
        windowRow(builder, [3.486, 7.414]);
    });

    pose(0, 0, 1.65, PI, () => {
        panel(builder, -43.32, -39.59, 0, 4.587);
        panel(builder, -39.59, -28.313, 0, 4.587);
        panel(builder, -39.59, -28.313, 4.587, 8.788, grey);
        panel(builder, -28.313, -21.481, 0, 12.378);
        panel(builder, -21.481, -18.2, 0, 12.378, orange);
        windowRow(builder, [-36.94, -33.108, -29.66], 0, 1);
        box(metal, orange, -34.316, 6.05, 0.133, 8.173, 2.331, 0.072);
        windowRow(builder, [-25.93, -19.791]);
    });

    pose(0, 0, -22.27, PI, () => {
        panel(builder, 3.2, 29.98, 0, 9.016, orange);
        windowRow(builder, [6.139, 9.261, 12.383, 15.505, 18.627, 21.749, 24.871, 27.825], 1, 1);
        windowRow(builder, [6.139, 9.261, 12.383, 15.505, 18.627, 21.749], 0, 1);
        box(metal, charcoal, 27.679, 1.436, 0.12, 1.405, 2.465, 0.143);
        box(metal, zinc, 27.679, 1.43, 0.209, 1.267, 2.351, 0.09);
        box(metal, orange, 27.679, 3.319, 0.931, 4.192, 0.567, 1.942);
    });
};

const buildSportsHall = builder => {
    const {pose, box, metal} = builder;
    box(metal, white, -15.206, 10.377, -4.141, 20.42, 2.81, 22.77);
    box(metal, charcoal, -15.206, 11.788, -4.141, 20.503, 0.062, 22.88);

    pose(-25.416, 0, -4.141, PI * 0.5, () => {
        panel(builder, -11.385, 11.385, 9.016, 10.974);
        panel(builder, -11.385, 11.385, 10.974, 11.77, orange);
    });

    pose(-4.996, 0, -4.141, -PI * 0.5, () => {
        panel(builder, -11.385, 11.385, 9.016, 11.769);
        buildRoofLadder(builder, 10.236, 11.77, 9.089);
    });
};

export const buildPrimarySchool = builder => {
    const {box, pose} = builder;

    for (const [x, z, u, v, h] of primaryWings) {
        const a = (x + u) * 0.5,
            b = (z + v) * 0.5;

        box(builder.matte, white, a, h * 0.5 - 0.42, b, u - x, h + 0.84, v - z);
        box(builder.granite, 0x62_5e_5c, a, -0.266, b, u - x + 0.048, 0.944, v - z + 0.048);
        box(builder.matte, 0x52_55_58, a, h - 0.067, b, u - x + 0.091, 0.181, v - z + 0.091);
    }

    box(builder.matte, white, -28.41, 6.384, 9.72, 3.14, 5.264, 7.26);
    box(builder.matte, 0x52_55_58, -28.41, 8.973, 9.72, 3.14, 0.134, 7.26);
    pose(0, 0, 22.29, 0, () => buildSouth(builder));
    pose(-29.98, 0, 0, PI * 0.5, () => buildWest(builder));
    buildEast(builder);
    buildCourt(builder);
    buildSportsHall(builder);
    buildLink(builder);

    for (const [x, z, y] of [
        [-21, -18.482, 9.018],
        [-9, -18.482, 9.018],
        [-15.59, 16.462, 12.378],
        [0.811, 16.57, 12.378],
        [16.18, 15.984, 12.378],
        [33.787, 5.15, 8.788],
    ]) {
        box(builder.metal, zinc, x, y + 0.31, z, 1.009, 0.677, 0.814);
        box(builder.metal, charcoal, x, y + 0.71, z, 1.431, 0.149, 1.12);
    }
};
