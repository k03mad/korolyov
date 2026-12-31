import {stationBays} from './drive-plan.js';

const red = 0xb8_39_2b;
const white = 0xe7_e6_da;
const iron = 0x38_38_36;

export const buildEntryIsland = builder => {
    const {box, metal, matte, concrete, rod} = builder;
    const ground = v => builder.ground(0, v);

    for (let i = 0; i < 7; i++) {
        const z = i - 3;
        const height = ground(z);

        box(
            concrete,
            0xa9_a2_9b,
            0,
            height - 0.032,
            z,
            i === 0 || i === 6 ? 0.681 : 0.897,
            0.296,
            1.02,
            0,
            ground(z - 0.5) - ground(z + 0.5),
        );
    }

    const base = ground(0);
    box(metal, 0xb9_98_8c, 0, base + 0.603, 0, 0.446, 1.076, 0.759);
    box(metal, 0xd7_d5_cc, 0, base + 1.178, 0, 0.501, 0.082, 0.841);

    for (const s of [-1, 1]) {
        const v = 2.558 * s;
        const h = ground(v);
        box(metal, red, 0, h + 0.721, v, 0.462, 1.221, 0.364);
        box(metal, white, 0, h + 1.149, v + 0.192 * s, 0.299, 0.051, 0.035);
        box(metal, iron, 0, h + 0.383, 3.126 * s, 0.094, 0.556, 0.112);
        box(metal, iron, 0.228 * s, h + 0.982, 1.344 * s, 0.204, 1.854, 0.169);
        box(matte, iron, 0.244 * s, h + 1.303, 1.344 * s, 0.318, 0.483, 0.247);

        box(
            builder.lamp,
            builder.light(0xff_cc_88),
            0.403 * s,
            h + 1.359,
            1.344 * s,
            0.023,
            0.047,
            0.146,
        );

        box(metal, 0x29_2c_2d, 0, h + 1.271, v, 0.631, 0.194, 0.245);
        rod(metal, red, [s * 0.22, h + 1.246, v], [s * 0.22, h + 1.696, v], 0.089, 0.091);

        for (let i = 0; i < 7; i++) {
            box(
                metal,
                i % 2 ? red : white,
                0.219 * s,
                h + 1.895 + i * 0.389,
                v,
                0.107,
                0.391,
                0.078,
            );
        }
    }
};

const chairMark = (builder, x, z) => {
    const y = builder.ground(x, z) + 0.006;

    builder.pose(x, y, z, Math.PI, () => {
        const {box, matte, rod} = builder;

        const arc = Array.from({length: 15}, (_, i) => {
            const a = 0.27 + i * 0.339;
            return [-0.094 + 0.468 * Math.cos(a), 0, 0.211 + 0.468 * Math.sin(a)];
        });

        builder.line(matte, white, arc, 0.074, 0.02);
        box(matte, white, -0.074, 0.003, -0.231, 0.082, 0.016, 0.819);
        box(matte, white, 0.112, 0.003, -0.237, 0.421, 0.014, 0.073);
        box(matte, white, 0.147, 0.002, 0.122, 0.511, 0.014, 0.087);
        rod(matte, white, [0.365, 0, 0.102], [0.58, 0, 0.523], 0.067, 0.06);
        box(matte, white, 0.651, 0.006, 0.506, 0.227, 0.023, 0.071);
        builder.drum(matte, white, -0.092, 0, -0.704, 0.146, 0.019);
    });
};

export const buildStationBays = builder => {
    const {level, rod, matte} = builder;
    level(155);

    for (const [x, z, step, row] of stationBays) {
        const left = x - row.length * 0.5 * step;

        for (let i = 0; i <= row.length; i++) {
            const u = left + i * step;
            const p = v => [u, builder.ground(u, z + v) + 0.003, z + v];
            rod(matte, 0xcc_ca_bb, p(-2.51), p(2.51), 0.091, 0.011);

            if (step > 3 && i < row.length) {
                chairMark(builder, u + step * 0.5, z);
            }
        }
    }

    level();
};
