import {buildWallMountedAcUnit} from '../../../../city/architecture/gabled-facades.js';
import {
    buildCourtyardLightMast,
    buildOverheadLightWire,
} from '../../streets/kaliningradskaya/courtyard-lighting.js';

import {
    bolshevoPassageLights,
    bolshevoLoadingFence,
    bolshevoStoreRoom,
    bolshevoAppleStall,
    bolshevoBerryStall,
} from './station-hall-plan.js';

const {PI} = Math;
const stain = 0x5d_34_30;
const lead = 0x41_41_3f;
const tin = 0x8e_92_92;
const orange = 0xd6_5c_21;

const fencePanel = (builder, x, z, u, v, index) => {
    const len = Math.hypot(u - x, v - z);
    const {box, metal, matte, level, rod} = builder;
    const mesh = index === 1;
    const high = index === 5 ? 2.708 : 2.271;
    const tint = index === 3 ? 0x74_4c_4a : stain;
    const a = Math.atan2(v - z, u - x);
    const y = builder.ground((x + u) * 0.5, (z + v) * 0.5);

    builder.pose((u + x) * 0.5, y, (v + z) * 0.5, a, () => {
        const n = Math.ceil(len / 2.624);

        for (let i = 0; i <= n; i++) {
            box(
                metal,
                0x64_59_53,
                len * (i / n - 0.5),
                high * 0.5 - 0.014,
                0,
                0.108,
                high + 0.169,
                0.105,
            );
        }

        for (const k of [0.131, high - 0.087]) {
            box(metal, lead, 0, k, 0.013, len + 0.044, 0.077, 0.102);
        }

        if (!mesh) {
            box(
                builder.corrugated,
                tint,
                0,
                high * 0.5 + 0.027,
                0,
                len - 0.046,
                high - 0.16,
                0.053,
            );
        }

        if (index === 2) {
            box(metal, 0xed_e9_df, 0.735, 1.655, 0.076, 0.654, 0.51, 0.051);
            box(matte, 0x8c_39_34, 0.735, 1.789, 0.111, 0.612, 0.092, 0.028);
            box(matte, lead, 0.735, 1.651, 0.105, 0.452, 0.058, 0.027);
        }

        level(126);

        if (mesh) {
            for (let j = 0; j < 21; j++) {
                box(metal, tin, ((j - 10) * len) / 21, high * 0.5, 0, 0.023, high - 0.193, 0.02);
            }

            for (let j = 1; j < 10; j++) {
                box(metal, tin, 0, 0.148 + j * 0.191, 0.023, len, 0.016, 0.018);
            }

            rod(metal, lead, [-len * 0.5, 0.157, 0.046], [len * 0.5, high - 0.109, 0.046], 0.067);
        } else {
            const k = Math.ceil(len / 0.165);

            for (let i = 0; i < k; i++) {
                box(
                    metal,
                    tint,
                    len * ((i + 0.5) / k - 0.5),
                    high * 0.5 + 0.037,
                    0,
                    0.042,
                    high - 0.128,
                    0.084,
                );
            }

            for (const h of [0.391, 1.847]) {
                box(metal, 0x58_46_3a, 0, h, 0.042, len, 0.043, 0.039);
            }
        }

        level();
    });
};

const delivery = (builder, w, d) => {
    const {box, metal, matte, light, lamp, level} = builder;

    const h = 5.164,
        walnut = 0x50_38_39;

    box(matte, walnut, 0, h * 0.5 - 0.173, 0, w, h + 0.304, d);
    box(metal, lead, 0, h, 0, w + 0.341, 0.126, d + 0.323);

    const wall = (wallBuilder, span, sign) => {
        box(metal, orange, 0, 2.369, 0.086, span, 1.074, 0.159);

        for (let i = 0; i <= 8; i++) {
            box(metal, 0x59_4d_48, 0, 0.186 + i * 0.613, 0.009, span, 0.024, 0.021);
        }

        for (const i of [-1, 1]) {
            box(metal, orange, (span * 0.5 - 0.092) * i, 2.609, 0.094, 0.167, h + 0.057, 0.176);
        }

        level(133);

        for (let i = -1; i <= 1; i++) {
            box(metal, walnut, i * span * 0.303, 2.418, 0.01, 0.044, 5.125, 0.053);
        }

        box(metal, lead, 0, 4.926, 0.148, span + 0.053, 0.189, 0.341);

        if (sign) {
            const x = span * 0.257;
            wallBuilder.orb(metal, lead, x, 3.951, 0.111, 0.578, 0.578, 0.185, 16);

            wallBuilder.orb(
                lamp,
                light(0xf6_a7_2d, 0.629),
                x,
                3.953,
                0.234,
                0.447,
                0.447,
                0.115,
                16,
            );

            box(metal, 0x63_2f_25, x + 0.046, 3.955, 0.343, 0.142, 0.598, 0.034, 0, 0, -0.619);
        } else if (span > 7) {
            buildWallMountedAcUnit(wallBuilder, -0.326, 3.936, 0.117);
        }

        level();
    };

    for (const s of [-1, 1]) {
        builder.pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => wall(builder, w, s === 1));
        builder.pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => wall(builder, d, false));
    }
};

const produce = (builder, w, d, id) => {
    const {box, metal, matte, level} = builder;

    const crate = 0x9b_6c_3a,
        soil = 0x62_47_37;

    const n = Math.round(w / 0.776);

    for (const s of [-1, 1]) {
        box(metal, soil, 0, 0.718, d * 0.395 * s, w, 0.137, 0.073);

        for (let i = 0; i <= 3; i++) {
            box(metal, lead, w * (i / 3 - 0.5) * 0.947, 0.314, s * d * 0.377, 0.07, 0.852, 0.067);
        }
    }

    box(matte, 0x87_70_51, 0, 0.76, 0, w, 0.073, d);

    const colors = [
        0xce_41_2e, 0xe9_88_36, 0xfa_c6_33, 0xb4_bb_38, 0x93_a0_44, 0x59_36_51, 0xb6_39_2b,
    ];

    level(96);

    for (let i = 0; i < n; i++) {
        for (let row = 0; row < 2; row++) {
            const u = w * ((i + 0.5) / n - 0.5);
            const v = d * (row - 0.5) * 0.495;
            const h = row ? 0.872 : 1.027;
            const l = w / n - 0.07;
            const k = d * 0.5 - 0.045;
            const fruit = colors[(i + 2 * row + id) % colors.length];
            box(matte, crate, u, h - 0.095, v, l, 0.167, k);
            box(matte, fruit, u, h + 0.007, v, l - 0.092, 0.071, k - 0.087);

            for (const s of [-1, 1]) {
                box(matte, soil, u + s * l * 0.5, h + 0.032, v, 0.03, 0.19, k);
                box(matte, crate, u, h + 0.029, v + s * k * 0.5, l, 0.069, 0.027);
            }

            if (!row) {
                box(matte, 0xed_e5_c3, u, h + 0.091, v - 0.007, 0.288, 0.149, 0.017);
                box(matte, lead, u, h + 0.093, v + 0.013, 0.17, 0.036, 0.012);
            }

            const scale = 0.088;

            for (let j = 0; j < 10; j++) {
                builder.orb(
                    matte,
                    fruit,
                    u + ((j % 4) - 1.5 + (j > 7 ? 0.886 : 0)) * l * 0.222,
                    h + 0.084 + (j > 7 ? 0.096 : 0),
                    v + ((Math.floor(j / 4) % 2) - 0.5) * k * 0.356,
                    scale,
                    0.091,
                    scale,
                    5,
                );
            }
        }
    }

    for (const s of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            const x = w * 0.336 * s,
                z = d * 0.193;

            box(matte, i === 2 ? 0xa4_80_54 : soil, x, 0.136 + i * 0.216, z, 0.746, 0.201, 0.412);

            for (const t of [-1, 1]) {
                box(matte, crate, x, 0.136 + i * 0.216, z + 0.237 * t, 0.646, 0.123, 0.052);
            }
        }
    }

    level();
};

export const buildBolshevoProduceStalls = builder => {
    for (const [i, t] of bolshevoPassageLights.entries()) {
        buildCourtyardLightMast(builder, i + 2, t);
    }

    for (const [u, v] of [
        [4, 3],
        [3, 0],
        [0, 1],
        [1, 2],
        [2, 5],
    ]) {
        buildOverheadLightWire(builder, u, v, 3, 0.329, bolshevoPassageLights);
    }

    for (const [i, q] of bolshevoLoadingFence.entries()) {
        fencePanel(builder, ...q, i);
    }

    for (const [i, [x, z, w, d, a]] of [
        bolshevoStoreRoom,
        bolshevoAppleStall,
        bolshevoBerryStall,
    ].entries()) {
        builder.pose(x, builder.ground(x, z), z, a, () =>
            i ? produce(builder, w, d, i) : delivery(builder, w, d),
        );
    }
};
