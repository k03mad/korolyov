import {kooperativnayaOrigin, postalSheds, yardGates, binStore} from './kooperativnaya-plan.js';

const iron = 0x40_46_4a;
const steel = 0x81_89_8b;
const green = 0x38_76_61;
const sides = [-1, 1];

const buildRecyclingBay = builder => {
    const {box, metal, matte, level} = builder;
    box(metal, green, 0, 0.958, 1.411, 6.237, 1.994, 0.091);

    for (const s of sides) {
        box(metal, green, 3.051 * s, 0.886, 0, 0.129, 1.893, 2.911);
    }

    for (const x of [-3.046, -1.543, 0, 1.543, 3.046]) {
        for (const z of [-1.396, 1.399]) {
            box(metal, iron, x, 1.136, z, 0.068, 2.426, 0.067);
        }
    }

    for (let i = -4; i <= 4; i++) {
        const a = i * 0.146;

        box(
            metal,
            0x9c_af_a8,
            0,
            0.263 + 2.493 * Math.cos(a),
            2.484 * Math.sin(a),
            6.432,
            0.078,
            0.381,
            0,
            a,
        );
    }

    level(175);

    for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 1.53;
        box(matte, i === 0 ? 0x46_84_97 : 0x32_64_46, x, 0.729, -0.523, 1.307, 1.104, 1.392);
        box(matte, 0x2d_4c_42, x, 1.307, -0.523, 1.408, 0.102, 1.472);

        for (const s of sides) {
            box(metal, iron, x + 0.459 * s, 0.099, -1.04, 0.126, 0.236, 0.202);
        }
    }

    level();
};

const buildGate = (builder, w, sign) => {
    const {box, metal, drum, level} = builder;
    box(metal, iron, 0, 1.119, 0, w, 2.411, 0.155);

    for (const s of sides) {
        box(metal, 0x4e_58_62, (s * w) / 4, 1.221, -0.082, w / 2 - 0.085, 2.193, 0.047);
        box(metal, steel, s * (w / 2 - 0.056), 1.191, 0, 0.106, 2.471, 0.189);
    }

    level(186);

    for (let x = -w / 2 + 0.114; x < w / 2; x += 0.221) {
        box(metal, 0x54_5d_62, x, 1.23, -0.111, 0.073, 2.212, 0.046);
    }

    if (sign) {
        drum(metal, steel, 0, 1.632, -0.341, 0.037, 3.419, 0.038, 6);

        builder.pose(
            0,
            3.091,
            -0.431,
            0,
            () => {
                drum(metal, 0xe5_e5_de, 0, 0, 0, 0.343, 0.068, 0.343, 24);
                drum(metal, 0xc3_33_2b, 0, -0.041, 0, 0.316, 0.021, 0.316, 24);
            },
            1,
            Math.PI / 2,
        );

        box(metal, 0xff_ff_f7, 0, 3.091, -0.491, 0.493, 0.115, 0.029);
    }

    level();
};

const buildPostalYard = builder => {
    const {box, metal, matte, pose, ground, level} = builder;

    for (const [i, [x, z, w, l, h]] of postalSheds.entries()) {
        const y = ground(x, z);
        const tile = i === 1 ? 0x99_54_3d : 0x78_82_86;
        const tint = i === 1 ? 0xbc_9a_7b : 0x56_5f_63;
        box(matte, tint, x, y + h / 2 - 0.341, z, w, h + 0.609, l);
        box(metal, tile, x, y + h, z, w + 0.421, 0.146, l + 0.338);
        level(236);

        for (let u = -w / 2; u < w / 2; u += 0.368) {
            box(metal, tile, x + u, y + h + 0.089, z, 0.065, 0.069, l + 0.311);
        }

        if (i !== 0) {
            for (const s of sides) {
                box(metal, iron, x + (w * s) / 4, y + 1.434, z - l / 2, 4.234, 2.899, 0.196);

                for (const v of sides) {
                    box(
                        metal,
                        steel,
                        x + (w * s) / 4 + v * 1.038,
                        y + 1.447,
                        z - l / 2 - 0.116,
                        2.048,
                        2.747,
                        0.073,
                    );
                }
            }
        }

        level();
    }

    for (const [x, z, w] of yardGates) {
        pose(x, ground(x, z), z, 0, () => buildGate(builder, w, w < 8));
    }

    const [x, z] = binStore;
    pose(x, ground(x, z), z, 0, () => buildRecyclingBay(builder));
};

export const registerPostYard = (site, frame) =>
    site(frame(...kooperativnayaOrigin), buildPostalYard, 481, 102);
