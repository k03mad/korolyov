import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlazedEntryDoors} from '../../../../city/architecture/gabled-facades.js';
import {rampFlight, tracedWalls} from '../../buildings/facades/civic-facades.js';

import {clinicDoor} from './clinic-plan.js';

const china = 0xe6_e8_e5;
const ice = 0xcb_d2_d3;
const alloy = 0x9f_aa_af;
const panels = 0x99_91_86;
const shadow = 0x4a_46_42;
const top = 16.803;
const storey = 3.267;

const buildClinicName = builder => {
    const {box, metal, matte, level, panel, letters, orb} = builder;
    box(metal, 0xf5_f4_f1, 0, 4.631, 3.669, 3.389, 0.905, 0.102);
    level(222);
    panel(letters('НАША'), 0x23_3e_76, -0.507, 4.805, 3.736, 0.916, 0.263);
    panel(letters('ПОЛИКЛИНИКА'), 0x23_3e_76, 0.216, 4.467, 3.736, 2.38, 0.265);
    const red = 0xd7_29_45;
    box(matte, red, -1.286, 4.615, 3.735, 0.288, 0.302, 0.036, 0, 0, -0.137);
    orb(matte, red, -1.218, 4.789, 3.731, 0.136, 0.153, 0.042, 12);
    orb(matte, red, -1.411, 4.609, 3.732, 0.15, 0.133, 0.042, 12);
    level();
};

const buildPatientSteps = builder => {
    const {box, metal, concrete, matte, rod, line, level} = builder;
    box(concrete, 0xba_b2_a3, 0, 0.411, 2.016, 8.241, 1.255, 4.035);
    box(matte, 0xca_c6_bc, 0, 1.038, 2.062, 8.296, 0.104, 4.101);

    for (let i = 0; i < 7; i++) {
        const y = 1.073 - i * 0.154;
        const z = 4.233 + i * 0.331;
        box(concrete, 0xbb_b6_ad, 0, y * 0.5 - 0.123, z, 5.486, y + 0.216, 0.359);
        box(matte, 0xdc_d9_cc, 0, y - 0.024, z, 5.522, 0.069, 0.364);
    }

    rampFlight(builder, -4.079, 1.089, 2.635, 9.483, 1.108, 1.591, Math.PI * 0.5);

    for (const s of [-1, 1]) {
        const x = s * 2.634;

        for (const y of [0.575, 0.938]) {
            line(
                metal,
                alloy,
                [
                    [s * 4.094, y + 1.092, 4.014],
                    [x, y + 1.092, 4.014],
                    [x, y + 0.071, 6.287],
                    [x, y + 0.071, 6.563],
                ],
                0.063,
                0.061,
            );

            line(
                metal,
                alloy,
                [
                    [s * 4.094, y + 1.092, 1.833],
                    [s * 4.094, y + 1.092, 0.276],
                ],
                0.064,
                0.063,
            );
        }

        for (const [u, z, y] of [
            [4.081, 1.759, 1.06],
            [4.093, 4.014, 1.038],
            [2.634, 4.014, 1.063],
            [2.634, 5.16, 0.532],
            [2.634, 6.367, 0.028],
        ]) {
            box(metal, alloy, u * s, y + 0.461, z, 0.068, 0.994, 0.066);
        }
    }

    for (const h of [1.681, 2.033]) {
        rod(metal, alloy, [4.085, h, 1.788], [4.085, h, 4.017], 0.057);
    }

    box(metal, alloy, 4.083, 1.541, 2.933, 0.061, 1.004, 0.061);
    box(matte, ice, 0, 2.697, 1.006, 4.515, 3.289, 2.213);
    box(matte, 0x24_34_3f, 0, 2.526, 2.129, 3.151, 2.812, 0.036);
    buildGlazedEntryDoors(builder, 0, 2.171, 3.063, 1.112, 2, 2.84);

    for (const x of [-1.486, -0.057, 0.057, 1.486]) {
        box(metal, china, x, 2.511, 2.232, 0.057, 2.767, 0.089);
    }

    for (const y of [2.216, 3.499]) {
        box(metal, china, 0, y, 2.227, 3.05, 0.062, 0.063);
    }

    for (let i = 1; i <= 5; i++) {
        const height = 1.032 - i * 0.176;

        box(
            concrete,
            0xa0_99_92,
            -4.081 - i * 1.485,
            height * 0.5,
            2.635,
            0.146,
            height + 0.05,
            1.538,
        );
    }

    box(metal, ice, 0, 4.57, 1.863, 8.096, 0.945, 3.549);
    box(metal, 0x81_7c_73, 0, 5.084, 1.849, 8.279, 0.181, 3.682);
    box(matte, 0xa0_9b_92, 0, 4.105, 1.866, 8.135, 0.123, 3.579);
    buildClinicName(builder);
    level(186);

    for (let j = -3; j <= 3; j++) {
        box(metal, 0x99_a6_ac, j * 1.126, 4.595, 3.642, 0.017, 0.817, 0.032);
    }

    for (const s of [-1, 1]) {
        box(metal, 0x88_88_84, 2.192 * s, 2.577, 2.119, 0.033, 2.903, 0.028);
        box(builder.lamp, builder.light(0xff_f2_da), s * 1.514, 4.019, 2.986, 1.324, 0.062, 0.27);

        for (let i = 0; i < 3; i++) {
            box(metal, 0x9f_ae_b4, 2.277 * s, 1.81 + i * 0.834, 1.016, 0.031, 0.023, 2.039);
        }
    }

    box(metal, china, 0.754, 2.307, 2.243, 0.432, 0.589, 0.025);
    box(metal, 0x27_43_73, -1.919, 2.636, 2.142, 0.428, 0.16, 0.031);
    level();
};

const buildRiser = (builder, x) => {
    const {line, metal, box} = builder;

    line(
        metal,
        0x66_72_78,
        [
            [x, 13.775, 0.262],
            [x, 13.775, 0.587],
            [x, 13.923, 0.777],
            [x, 17.401, 0.777],
        ],
        0.237,
        0.244,
    );

    box(metal, 0x55_62_69, x, 17.438, 0.777, 0.474, 0.083, 0.5);

    for (const y of [14.61, 16.128]) {
        box(metal, 0xab_b3_b4, x, y, 0.533, 0.339, 0.062, 0.639);
    }
};

const buildClinicElevation = (builder, i, w) => {
    const {box, metal, matte, glass, level} = builder;
    const west = i === 1;
    const along = west || i === 3;
    const n = along ? 18 : 4;
    const margin = along ? 1.912 : 1.829;
    const step = (w - margin * 2) / n;
    const pane = step - 0.953;
    const edge = -w * 0.5 + margin;
    const column = k => edge + step * (k + 0.5);

    buildElevation(builder, {
        w: step * n,
        rows: 4,
        n,
        h: storey,
        base: 0.358,
        color: ice,
        tile: wallFinish.metal,
        kind: wallStyle.transom,
        width: pane - 0.072,
        height: 1.832,
        seed: 0.731 + i * 0.02,
    });

    box(matte, shadow, 0, 0.095, 0.084, w + 0.125, 0.787, 0.27);
    box(metal, panels, 0, 15.123, 0.013, w, 3.411, 0.093);

    for (const dir of [-1, 1]) {
        box(
            metal,
            i === 2 ? alloy : ice,
            dir * (w - margin) * 0.5,
            8.492,
            0.091,
            margin + 0.096,
            16.291,
            0.512,
        );
    }

    for (let k = 0; k <= n; k++) {
        const x = edge + step * k;

        const tall =
            along && (k === 0 || k === 1 || k === 6 || k === 9 || k === 11 || k === 16 || k === 17);

        const h = tall ? top + 0.387 : top;
        box(metal, china, x, h * 0.5 + 0.171, 0.135, step - pane, h - 0.363, 0.49);

        if (k === n) {
            continue;
        }

        const center = column(k);

        if (tall) {
            box(metal, ice, center, 16.628, 0.179, step + 0.117, 1.137, 0.403);
            box(metal, 0x75_74_70, center, 17.267, 0.2, step + 0.164, 0.134, 0.594);
        }

        if (along) {
            for (const dx of k === 0 ? [-0.389, 0.389] : [0.017]) {
                box(metal, china, center + dx, 15.331, 0.094, 0.515, 1.058, 0.159);
                box(glass, 0x48_55_62, center + dx, 15.331, 0.197, 0.374, 0.938, 0.102);
            }
        }

        for (let j = 0; j <= 4; j++) {
            const y = 0.357 + j * storey;
            const bottom = j === 0;
            const height = bottom ? 0.574 : 1.389;
            const z = j > 1 ? 0.112 : 0.142;

            box(
                metal,
                j > 1 ? 0xa9_a7_a2 : panels,
                center,
                y + (bottom ? 0.378 : 0),
                z,
                pane,
                height,
                0.409,
            );

            box(metal, china, center, y + 0.696, 0.186, pane + 0.101, 0.091, 0.394);
            level(168);

            box(
                matte,
                0x82_81_7e,
                center,
                y + (bottom ? 0.378 : 0),
                z + 0.21,
                0.018,
                height,
                0.018,
            );

            level();
        }
    }

    level(156);

    for (let j = 0; j < 20; j++) {
        const y = 0.684 + j * 0.8167;

        for (const s of [-1, 1]) {
            box(metal, 0x9d_a6_a8, s * (w - margin) * 0.5, y, 0.356, margin - 0.02, 0.018, 0.02);
        }

        if (j % 2 === 1) {
            for (let k = 0; k <= n; k++) {
                box(metal, 0xb7_bd_bc, edge + k * step, y, 0.386, 0.929, 0.017, 0.018);
            }
        }
    }

    level();
    box(metal, 0x74_7d_82, 0, top - 0.037, 0.204, w + 0.302, 0.147, 0.469);

    if (west) {
        for (const k of [4, 6, 14]) {
            buildRiser(builder, column(k) + 0.19);
        }

        for (const [k, j] of [
            [0, 3],
            [2, 2],
            [3, 0],
            [6, 1],
            [7, 1],
            [13, 0],
            [16, 2],
        ]) {
            buildCondenser(builder, column(k) + 0.481, j * storey + 1.078, 0.374);
        }
    }
};

const buildTechnicalRoof = (builder, w, l) => {
    const {box, metal, level} = builder;

    for (const s of [-1, 1]) {
        box(metal, ice, s * (w * 0.5 - 0.087), top + 0.082, 0, 0.259, 0.499, l + 0.356);
        box(metal, ice, 0, top + 0.036, s * (l * 0.5 - 0.096), w, 0.482, 0.207);
    }

    for (const x of [-16.511, -5.431, 6.315, 17.739]) {
        box(metal, 0x9c_a7_a9, x, 17.612, 1.833, 5.623, 1.638, 7.53);
        box(metal, 0x72_7d_81, x, 18.479, 1.845, 5.964, 0.189, 7.959);
        level(297);

        for (const s of [-1, 1]) {
            box(metal, 0x68_75_77, x + s * 1.286, 17.698, 5.629, 1.74, 0.684, 0.079);

            for (let j = 0; j < 5; j++) {
                box(
                    metal,
                    0x8c_99_9a,
                    x + s * 1.286,
                    17.464 + 0.119 * j,
                    5.707,
                    1.71,
                    0.053,
                    0.118,
                );
            }
        }

        level();
    }

    for (const x of [-23.722, -10.928, 0.207, 12.611, 23.941]) {
        box(metal, alloy, x, 17.244, -0.137, 1.27, 1.071, 4.101);
        box(metal, 0x67_73_76, x, 17.803, -0.156, 1.479, 0.134, 4.456);
    }
};

export const buildDzerzhinskogoClinic = (builder, building) => {
    tracedWalls(
        builder,
        building,
        top,
        ice,
        (i, w) => buildClinicElevation(builder, i, w),
        0x6a_74_79,
    );

    const z = building.l * 0.5;

    builder.pose(clinicDoor, builder.ground(clinicDoor, z + 6.142), z, 0, () =>
        buildPatientSteps(builder),
    );

    buildTechnicalRoof(builder, building.w, building.l);
};
