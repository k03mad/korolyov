import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildCampusFlag} from '../../buildings/facades/campus.js';

const iron = 0x31_47_46;
const zinc = 0xaa_af_b0;
const white = 0xf0_f1_ec;
const blue = 0x1f_4c_8c;

const sheet = (builder, x, z, w, h, a = 0) => {
    const {box, metal, level} = builder;

    builder.pose(x, 0, z, a, () => {
        box(metal, zinc, 0, h * 0.5 - 0.18, 0, w, h + 0.36, 0.097);
        level(168);

        for (let u = 0.063; u < w; u += 0.129) {
            box(metal, 0x92_98_9b, u - w * 0.5, h * 0.5 - 0.127, 0.055, 0.035, h + 0.254, 0.023);
        }

        level();
    });
};

const stripedBarrier = (builder, x, w) => {
    const {box, metal, matte} = builder;

    builder.pose(x, 0, 3.396, 0, () => {
        box(matte, white, 0, 0.145, 0, w, 0.49, 0.405);
        builder.level(168);
        const n = Math.round(w / 0.254);

        for (let i = 0; i < n; i++) {
            const u = w * ((i + 0.5) / n - 0.5);
            box(metal, 0x28_2b_2e, u, 0.195, 0.209, 0.116, 0.396, 0.016, 0, 0, 0.237);
            box(metal, 0x28_2b_2e, u - 0.047, 0.395, 0, 0.117, 0.012, 0.417);
        }

        builder.level();
    });
};

export const buildGuardhouse = builder => {
    const {box, metal, matte, rod, level} = builder;
    box(matte, zinc, 0, 1.533, 0, 7.605, 3.93, 3.587);
    sheet(builder, 0, 1.821, 7.612, 3.526);

    for (const s of [-1, 1]) {
        sheet(builder, s * 3.804, 0, 3.568, 3.535, (-s * Math.PI) / 2);
        box(metal, iron, s * 3.747, 1.556, 1.898, 0.102, 3.956, 0.132);
    }

    box(metal, 0x6a_70_73, 0, 3.558, 0, 7.985, 0.147, 3.913);
    box(metal, iron, 0, 0.044, 1.865, 7.584, 0.162, 0.127);
    box(metal, iron, -2.889, 1.292, 1.916, 1.158, 2.214, 0.069);
    box(metal, 0x50_54_59, -2.889, 1.258, 1.96, 1.013, 2.138, 0.054);
    buildStoop(builder, -2.886, 1.879, 1.163, 0.298, 2, 0.149, 0.55);
    box(metal, iron, -0.835, 1.81, 1.966, 1.08, 1.369, 0.165);
    box(matte, 0x48_4a_46, -0.835, 1.81, 2.06, 0.923, 1.208, 0.044);
    box(metal, white, -0.738, 0.844, 1.947, 1.236, 0.567, 0.123);
    sheet(builder, 6.598, 1.725, 5.591, 2.177);
    sheet(builder, -4.562, 1.553, 1.535, 2.136, 0.368);
    sheet(builder, -5.195, -0.263, 3.097, 2.13, -1.47);
    sheet(builder, -11.854, 0.518, 3.731, 2.133, 0.57);
    stripedBarrier(builder, 1.164, 5.844);
    stripedBarrier(builder, -3.955, 0.819);

    level(222);

    for (const x of [-1.017, -0.459]) {
        builder.skin(
            matte,
            0xb9_16_22,
            [-1, 0, 1].map(s => {
                const u = x + (s ? 0.121 : -0.131);
                const y = 0.844 + s * 0.234;

                return [
                    [u - 0.123, y, 2.019],
                    [u + 0.123, y, 2.019],
                ];
            }),
        );
    }

    box(metal, white, -3.191, 1.427, 2.018, 0.113, 0.052, 0.061);
    box(metal, blue, -1.797, 2.547, 1.944, 0.79, 0.205, 0.072);
    box(metal, 0x40_92_c7, -2.063, 2.045, 1.949, 0.333, 0.451, 0.074);
    box(metal, white, -0.405, 2.816, 1.991, 0.582, 0.751, 0.166);
    box(metal, 0x49_b1_be, -0.405, 2.816, 2.086, 0.472, 0.63, 0.025);
    box(metal, blue, 2.231, 2.53, 1.944, 0.573, 0.918, 0.069);
    box(metal, white, 2.231, 2.594, 1.989, 0.412, 0.624, 0.031);
    box(metal, iron, 2.231, 2.681, 2.012, 0.323, 0.15, 0.024);

    for (const x of [2.128, 2.335]) {
        builder.orb(metal, iron, x, 2.589, 2.014, 0.038, 0.039, 0.023, 6);
    }

    box(metal, iron, 0.565, 1.04, 2.204, 0.061, 2.36, 0.073);
    box(metal, 0xc0_91_23, 0.785, 2.039, 2.212, 0.526, 0.362, 0.29);
    box(matte, 0xec_c3_4c, 0.842, 2.024, 2.371, 0.343, 0.263, 0.039);
    rod(metal, iron, [-3.143, 3.601, 0.763], [-3.143, 4.118, 0.763], 0.042);

    builder.pose(
        -3.139,
        4.119,
        0.767,
        0.338,
        () => {
            builder.orb(metal, 0x57_57_59, 0, 0, 0, 0.352, 0.362, 0.074, 9);
            rod(metal, iron, [0, -0.297, 0], [0, 0.032, 0.327], 0.036);
        },
        1,
        0.53,
    );

    builder.pose(-1.697, 3.499, 0.1, -0.221, () => buildCampusFlag(builder, 0, 0, 0, 3.22), 0.536);
    level();
};
