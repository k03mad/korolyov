import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

const red = 0xe3_4a_25;
const yellow = 0xf1_ba_2c;
const green = 0x4c_88_39;

export const buildPlayHouse = builder => {
    const {box, metal, matte, drum, pose} = builder;
    gabled(builder, 0, 2.1, 1.431, 3.396, 2.782, 0.482, yellow, red, 0x92_39_29, 0.168);
    box(matte, 0xc1_7b_35, 0, 0.074, 0.011, 3.438, 0.183, 2.776);

    for (const s of [-1, 1]) {
        for (const t of [-1, 1]) {
            box(metal, 0xef_8d_21, 1.632 * s, 1.033, 1.305 * t, 0.134, 2.246, 0.155);
        }

        pose(s * 1.632, 0, 0, -s * Math.PI * 0.5, () => {
            box(matte, yellow, 0, 0.387, 0, 2.624, 0.931, 0.099);
            box(matte, yellow, 0, 1.868, 0, 2.624, 0.502, 0.099);

            for (const x of [-1.141, -0.383, 0.383, 1.141]) {
                box(matte, yellow, x, 1.242, 0, 0.266, 0.86, 0.089);
            }

            box(metal, red, 0, 0.824, 0.017, 2.488, 0.096, 0.244);
        });

        box(matte, yellow, s * 0.997, 0.487, -1.338, 1.344, 0.803, 0.116);

        for (let i = 0; i < 5; i++) {
            const x = s * (0.355 + i * 0.269);

            pose(
                x,
                0.703 + 0.374 * Math.sin(i * 0.873),
                1.31,
                0,
                () => drum(matte, i % 2 ? green : 0x72_a1_3c, 0, 0, 0, 0.402, 0.134, 0.402, 10),
                1,
                Math.PI * 0.5,
            );

            box(matte, green, x, 0.349, 1.303, 0.276, 0.692, 0.086);
        }
    }
};

export const buildExerciseBars = builder => {
    const {box, metal} = builder;
    const steel = 0x3e_50_55;

    for (const x of [-2.734, -0.881, 0.912, 2.705]) {
        const height = x < 0 ? 2.318 : 1.923;

        for (const z of [-1.203, 1.203]) {
            box(metal, steel, x, height * 0.5 - 0.087, z, 0.092, height + 0.178, 0.099);
            box(metal, yellow, x, height - 0.06, z, 0.108, 0.123, 0.119);
        }

        box(metal, yellow, x, height - 0.121, 0, 0.054, 0.054, 2.421);
    }

    for (let i = 0; i < 9; i++) {
        box(metal, yellow, -1.807, 0.238 + i * 0.224, -1.201, 1.876, 0.047, 0.048);
        box(metal, steel, -1.807 + i * 0.214, 2.186, 0, 0.052, 0.059, 2.402);
    }

    for (const z of [-1.2, 1.2]) {
        box(metal, steel, -1.794, 2.167, z, 1.827, 0.059, 0.069);
        box(metal, yellow, 0.924, 1.761, z, 3.562, 0.067, 0.067);
    }
};

export const buildSquareShed = (builder, b, h) => {
    const {box, metal} = builder;
    const shutter = 0x65_88_82;
    const zinc = 0xb9_c2_c1;
    const east = b.id === 15_163;

    tracedWalls(
        builder,
        b,
        h - 0.168,
        shutter,
        (i, w, y) => {
            const tint = east && i === 2 ? zinc : shutter;

            buildElevation(builder, {
                w: w + 0.019,
                z: 0.046,
                base: y - 0.175,
                h: h + 0.136 - y,
                tile: wallFinish.metal,
                width: 0,
                color: tint,
            });

            const n = Math.max(1, Math.round(w / 3.386));
            const spacing = w / n;

            for (let j = 0; j <= n; j++) {
                const x = spacing * j - w * 0.5;
                box(metal, 0x49_6b_63, x, h * 0.5, 0.087, 0.078, h + 0.074, 0.087);

                if (j === n || i !== (east ? 3 : 1)) {
                    continue;
                }

                const door = x + 0.5 * spacing;
                box(metal, 0x3b_51_4e, door, 1.197, 0.084, spacing - 0.189, 2.617, 0.058);

                for (const s of [-1, 1]) {
                    box(
                        metal,
                        j % 3 ? 0x56_75_65 : 0x82_91_90,
                        door + s * spacing * 0.233,
                        1.193,
                        0.128,
                        spacing * 0.453,
                        2.544,
                        0.073,
                    );

                    box(metal, 0x45_49_47, door + s * 0.14, 1.166, 0.212, 0.045, 0.244, 0.082);
                }
            }

            builder.level(117);

            for (let x = -w * 0.5 + 0.089; x < w * 0.5; x += 0.174) {
                box(metal, tint, x, h * 0.5, 0.065, 0.037, h, 0.043);
            }

            builder.level();
            box(metal, 0x58_48_3f, 0, h, 0.069, w + 0.345, 0.168, 0.337);
        },
        0x76_60_58,
    );

    for (const i of [1, 3]) {
        const ring = b.loops[0];
        const k = i * 2;

        const [u, v] = builder.f.local(ring[k] * 0.1, ring[k + 1] * 0.1);
        const length = east ? 26.35 : 15.704;

        const a =
            Math.atan2(ring[k + 1] - ring[(k + 3) % 8], ring[k] - ring[(k + 2) % 8]) - builder.f.a;

        const width = east ? 5.461 : 2.938;

        builder.pose(u, h, v, a, () =>
            box(
                metal,
                i === 1 ? 0x71_56_50 : 0x80_60_58,
                -length * 0.5,
                0.21,
                -width * 0.5,
                length + 0.369,
                0.131,
                width + 0.256,
                0,
                0.068,
            ),
        );
    }
};
