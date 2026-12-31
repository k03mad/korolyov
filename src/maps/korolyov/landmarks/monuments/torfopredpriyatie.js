import {createSiteFrame} from '../site-frames.js';

import {torfMemorial, torfEntrance} from './torfopredpriyatie-plan.js';

const bronze = 0x9d_89_67;
const patina = 0x70_61_48;
const edges = 0xbe_a6_81;
const base = 0x49_3b_3d;
const silver = 0x96_9e_98;

const buildSoldier = builder => {
    const {orb, box, rod, metal, skin, pose} = builder;

    const cast = (rows, tint = bronze) => {
        skin(
            metal,
            tint,
            rows.map(([y, x, z, w, d], i) =>
                Array.from({length: 15}, (_, j) => {
                    const a = (j * Math.PI) / 7;
                    const fold = 0.005 * Math.cos(a * 5 + i * 0.287);
                    return [x + (w + fold) * Math.sin(a), y, z + (d + fold) * Math.cos(a)];
                }),
            ),
        );
    };

    for (const s of [-1, 1]) {
        const x = s * 0.133;
        const z = s * 0.078;
        orb(metal, patina, x, 0.047, z + 0.045, 0.082, 0.054, 0.17);

        cast(
            [
                [0.018, x, z, 0.075, 0.126],
                [0.119, x, z, 0.071, 0.082],
                [0.349, x, z, 0.079, 0.089],
                [0.433, x, z, 0.097, 0.097],
                [0.466, x, z, 0.084, 0.093],
            ],
            patina,
        );

        cast([
            [0.409, x, z, 0.088, 0.096],
            [0.501, x, z + 0.019, 0.105, 0.101],
            [0.663, x * 0.919, z * 0.846, 0.116, 0.107],
            [0.877, x * 0.778, z * 0.474, 0.12, 0.143],
            [0.97, x * 0.655, z * 0.233, 0.124, 0.144],
        ]);
    }

    // the coat falls in broad folds behind the boots
    cast(
        [
            [0.13, -0.028, -0.149, 0.222, 0.079],
            [0.558, -0.033, -0.157, 0.259, 0.093],
            [0.92, -0.019, -0.108, 0.255, 0.098],
            [1.271, 0, -0.116, 0.249, 0.102],
            [1.486, -0.017, -0.068, 0.235, 0.097],
        ],
        patina,
    );

    cast([
        [0.768, 0, 0, 0.245, 0.178],
        [0.927, 0, 0, 0.221, 0.165],
        [1.084, 0, 0, 0.196, 0.134],
        [1.149, 0, 0.009, 0.202, 0.152],
        [1.343, 0, 0.017, 0.24, 0.161],
        [1.457, 0, 0.012, 0.26, 0.139],
        [1.533, 0, 0, 0.114, 0.101],
    ]);

    cast(
        [
            [1.024, 0, 0, 0.221, 0.151],
            [1.098, 0, 0, 0.215, 0.149],
        ],
        patina,
    );

    box(metal, edges, 0, 1.061, 0.144, 0.111, 0.072, 0.022);

    for (const s of [-1, 1]) {
        box(metal, bronze, 0.136 * s, 1.268, 0.161, 0.102, 0.107, 0.041);
        box(metal, edges, 0.136 * s, 1.321, 0.187, 0.116, 0.023, 0.019);
        rod(metal, edges, [0, 1.374, 0.177], [0.139 * s, 1.497, 0.105], 0.029, 0.042);
        orb(metal, bronze, s * 0.244, 1.383, 0.022, 0.091, 0.119, 0.099);
    }

    rod(metal, bronze, [0.244, 1.396, 0.015], [0.269, 1.124, 0.016], 0.092, 0.081);
    rod(metal, bronze, [0.268, 1.154, 0.019], [0.271, 0.917, 0.108], 0.077, 0.059);
    orb(metal, edges, 0.273, 0.871, 0.119, 0.051, 0.097, 0.044);
    rod(metal, bronze, [-0.236, 1.391, 0.044], [-0.273, 1.192, 0.183], 0.101, 0.088);
    rod(metal, bronze, [-0.274, 1.199, 0.181], [-0.151, 1.359, 0.226], 0.085, 0.067);
    orb(metal, edges, -0.119, 1.382, 0.231, 0.067, 0.078, 0.043);
    rod(metal, patina, [0, 1.421, 0.013], [0, 1.615, 0.042], 0.097, 0.074);

    pose(
        0,
        1.665,
        0.041,
        -0.313,
        () => {
            orb(metal, bronze, 0, 0, 0, 0.109, 0.149, 0.124, 12);
            orb(metal, patina, 0, 0.061, -0.026, 0.117, 0.103, 0.119, 11);
            orb(metal, bronze, 0, -0.066, 0.046, 0.09, 0.071, 0.076, 10);
            orb(metal, edges, 0, -0.022, 0.119, 0.022, 0.044, 0.023);

            for (const s of [-1, 1]) {
                orb(metal, patina, s * 0.043, 0.008, 0.113, 0.036, 0.012, 0.012);
                orb(metal, edges, s * 0.044, 0.021, 0.107, 0.042, 0.016, 0.018);
                orb(metal, bronze, s * 0.104, -0.003, -0.012, 0.02, 0.036, 0.025);
            }

            orb(metal, patina, 0, -0.074, 0.12, 0.033, 0.005, 0.006);
        },
        1,
        0.197,
    );
};

const buildObelisk = builder => {
    const {box, metal, granite, level, drum, rod, orb, panel, matte} = builder;
    box(granite, 0x71_6b_67, 0, 0.057, 0, 3.226, 0.359, 1.711);
    box(granite, base, 0, 0.612, 0, 2.978, 0.821, 1.375);
    box(granite, 0x68_58_4f, 0, 1.068, 0, 3.023, 0.092, 1.423);
    box(granite, 0xb7_b5_ac, 0.705, 1.168, 0, 1.177, 0.124, 0.928);
    builder.pose(0.706, 1.224, 0, 0, () => buildSoldier(builder), 1.263);

    const center = -0.764;
    box(granite, 0x70_6d_64, center, 1.713, -0.135, 0.662, 1.268, 0.589);

    for (const s of [-1, 1]) {
        box(
            granite,
            0xab_a8_9e,
            center + s * 0.372,
            3.508,
            -0.134,
            0.334,
            2.488,
            0.562,
            0,
            0,
            -s * 0.174,
        );
    }

    box(metal, patina, center, 4.413, -0.118, 1.092, 0.081, 0.142);
    rod(metal, patina, [center, 4.426, -0.12], [center, 4.243, -0.12], 0.049);
    drum(metal, bronze, center, 4.138, -0.121, 0.194, 0.226, 0.129, 14);
    drum(metal, bronze, center, 3.969, -0.121, 0.278, 0.141, 0.184, 14);
    drum(metal, edges, center, 3.894, -0.121, 0.28, 0.036, 0.282, 14);
    orb(metal, patina, center, 3.855, -0.121, 0.065, 0.09, 0.065);

    level(113);
    box(matte, 0x32_36_34, center, 1.77, 0.172, 0.618, 1.094, 0.036);
    box(matte, 0xcb_ce_c7, center, 1.77, 0.193, 0.569, 1.025, 0.014);
    panel(builder.letters('1941 — 1945'), 0x58_4b_3e, center, 2.137, 0.202, 0.457, 0.087);

    const dedication = [
        'ВОИНАМ–ЗЕМЛЯКАМ',
        'ПОГИБШИМ',
        'В ВЕЛИКОЙ',
        'ОТЕЧЕСТВЕННОЙ ВОЙНЕ',
        '1941–1945',
    ];

    for (const [i, t] of dedication.entries()) {
        panel(
            builder.letters(t),
            0xd6_b3_6e,
            0.647,
            0.868 - i * 0.128,
            0.698,
            Math.min(1.469, 0.082 * t.length),
            0.097,
        );
    }

    for (let i = 0; i < 7; i++) {
        const x = 0.704 + 0.073 * (i - 3);
        rod(matte, 0x57_74_39, [x, 1.224, 0.365], [x + 0.196, 1.292, 0.216], 0.009);
        orb(matte, i % 3 ? 0xbc_22_1c : 0xed_e2_dd, x, 1.271, 0.392, 0.054, 0.036, 0.057, 6);
    }

    level();
};

const buildApproach = builder => {
    const {box, metal, granite, level} = builder;

    for (let i = 0; i < 4; i++) {
        const h = 0.125 * (i + 1);
        box(granite, 0xa9_a7_9e, 0, h - 0.388, 0.969 - i * 0.309, 4.729, 0.748, 0.336);
    }

    box(granite, 0xb7_b5_ae, 0, 0.127, -0.713, 4.781, 0.741, 1.141);

    for (const s of [-1, 1]) {
        box(granite, 0xa4_a2_99, s * 2.424, 0.247, 0, 0.27, 0.87, 2.162);
        box(metal, silver, s * 2.394, 1.233, -0.146, 0.074, 0.073, 1.977);
        box(metal, silver, s * 1.585, 1.231, -1.114, 1.664, 0.074, 0.074);

        for (const x of [0.781, 2.394]) {
            box(metal, silver, s * x, 0.842, -1.111, 0.079, 0.851, 0.079);
        }

        box(metal, silver, s * 2.394, 0.942, 0.816, 0.076, 0.619, 0.074);
        level(92);

        for (let i = 0; i < 7; i++) {
            box(metal, silver, s * (0.933 + i * 0.203), 0.862, -1.115, 0.027, 0.692, 0.028);
            box(metal, silver, s * 2.394, 0.944, 0.648 - i * 0.238, 0.027, 0.531, 0.028);
        }

        level();
    }
};

export const buildTorfMemorial = site => {
    const {x, z, a} = torfMemorial;
    site(createSiteFrame(x, z, a), buildObelisk, 389, 6);
    site(createSiteFrame(torfEntrance.x, torfEntrance.z, torfEntrance.a), buildApproach, 279, 5);
};
