const silver = 0x9c_a5_a6;
const steel = 0x4b_52_55;
const graphite = 0x34_3b_3c;
const scarlet = 0xb7_41_25;

const ivory = 0xde_e0_d8,
    wood = 0x8c_64_41;

// profiled sheet fencing follows the ground, with separate steel posts on the rear
export const buildConstructionFence = (
    builder,
    points,
    {tint = 0x5d_68_6d, high = 2.017, open = false, base = 0} = {},
) => {
    const {box, pose, level, metal, matte, ground} = builder;

    for (let i = 1; i < points.length; i++) {
        const [x, z] = points[i - 1],
            [u, v] = points[i];

        const len = Math.hypot(u - x, v - z);

        const n = Math.max(1, Math.round(len / 2.662)),
            step = len / n;

        if (len < 0.08) {
            continue;
        }

        for (let j = 0; j < n; j++) {
            const r = (j + 0.5) / n;

            const a = x + (u - x) * r,
                b = z + (v - z) * r;

            const y = ground(a, b) + base;

            pose(a, y, b, Math.atan2(v - z, u - x), () => {
                box(metal, steel, -step * 0.5, high * 0.469, -0.059, 0.101, high * 1.168, 0.101);

                if (open) {
                    level(341);
                    const innerCount = Math.ceil(step / 0.257);

                    for (let k = 0; k < innerCount; k++) {
                        const l = ((k + 0.5) / innerCount - 0.5) * step;
                        box(metal, silver, l, high * 0.5, -0.029, 0.026, high, 0.026);
                    }

                    for (let loopY = 0.12; loopY < high; loopY += 0.303) {
                        box(metal, silver, 0, loopY, 0.003, step, 0.028, 0.034);
                    }

                    box(builder.concrete, steel, -step * 0.5, 0.087, 0, 0.151, 0.22, 0.441);
                    box(metal, silver, 0, high, 0.024, step + 0.036, 0.055, 0.087);
                } else {
                    box(matte, tint, 0, high * 0.464, 0.038, step + 0.009, high * 1.092, 0.058);
                    box(metal, silver, 0, high + 0.022, 0.045, step + 0.02, 0.055, 0.086);
                    level(162);
                    const count = Math.round(step / 0.182);

                    for (let k = 0; k < count; k++) {
                        const l = ((k + 0.5) / count - 0.5) * step;

                        box(
                            metal,
                            tint,
                            l,
                            high * 0.482,
                            0.079,
                            (step * 0.428) / count,
                            high + 0.059,
                            0.042,
                        );
                    }

                    for (const d of [0.361, high - 0.337]) {
                        box(metal, steel, 0, d, -0.043, step, 0.066, 0.094);
                    }
                }

                level();
            });
        }
    }
};

export const buildSiteCabin = (builder, x, z, a, shade = 0x6a_8b_99, w = 5.978) => {
    const {ground, box, pose, level, matte, metal, glass} = builder;

    pose(x, ground(x, z), z, a, () => {
        const u = w * 0.5;
        const h = 2.638;
        box(matte, shade, 0, h * 0.5 + 0.211, 0, w, h, 2.411);

        for (const dir of [-1, 1]) {
            box(metal, steel, 0, h * 0.5 + 0.172 + dir * h * 0.5, 0, w + 0.142, 0.161, 2.536);

            for (const s of [-1, 1]) {
                box(metal, steel, u * s, h * 0.5 + 0.111, dir * 1.193, 0.104, h + 0.151, 0.149);

                box(
                    builder.concrete || matte,
                    silver,
                    s * (u - 0.299),
                    0.031,
                    dir * 0.838,
                    0.541,
                    0.334,
                    0.379,
                );
            }
        }

        const door = -w * 0.284;
        box(metal, graphite, door, 1.259, 1.241, 1.019, 2.088, 0.142);
        box(metal, silver, door, 1.286, 1.325, 0.892, 1.964, 0.066);
        box(metal, graphite, door + 0.296, 1.211, 1.388, 0.206, 0.063, 0.078);
        box(metal, steel, door, 0.136, 1.525, 1.143, 0.202, 0.659);
        const cx = w * 0.162;
        box(metal, ivory, cx, 1.66, 1.244, 1.635, 1.151, 0.12);
        box(glass, 0x35_4c_5d, cx, 1.682, 1.324, 1.473, 0.981, 0.06);
        level(209);

        for (let i = 0; i < 9; i++) {
            box(metal, steel, cx + (i - 4) * 0.154, 1.684, 1.419, 0.029, 1.08, 0.031);
        }

        box(metal, silver, cx, 2.311, 1.342, 1.747, 0.067, 0.381, 0, 0.041);

        for (const dir of [-1, 1]) {
            for (let j = 0; j < 12; j++) {
                box(
                    metal,
                    shade,
                    dir * (u + 0.016),
                    1.541,
                    (j - 5.5) * 0.177,
                    0.045,
                    h - 0.152,
                    0.064,
                );
            }

            for (let j = 0; j < 27; j++) {
                const d = w * ((j + 0.5) / 27 - 0.5);

                if (dir > 0 && (Math.abs(d - door) < 0.55 || Math.abs(d - cx) < 0.886)) {
                    continue;
                }

                box(metal, shade, d, 1.519, dir * 1.207, 0.083, h - 0.151, 0.051);
            }
        }

        level();
    });
};

export const buildPalletStack = (builder, x, z, a, count = 2) => {
    const {box, pose, ground, level, matte} = builder;

    pose(x, ground(x, z), z, a, () => {
        for (let j = 0; j < count; j++) {
            const y = j * 0.834;
            box(matte, wood, 0, y + 0.085, 0, 1.446, 0.132, 1.018);
            box(builder.concrete || matte, 0xb6_b8_b7, 0, y + 0.487, 0, 1.304, 0.663, 0.928);
            level(196);

            for (const k of [-1, 1]) {
                box(builder.metal, 0x45_49_47, k * 0.357, y + 0.489, 0, 0.036, 0.68, 0.961);

                for (let i = 1; i < 6; i++) {
                    box(
                        matte,
                        0x87_8a_85,
                        0,
                        y + 0.163 + i * 0.111,
                        k * 0.468,
                        1.295,
                        0.015,
                        0.013,
                    );
                }
            }

            level();
        }
    });
};

export const buildStripedBarrier = (builder, x, z, a) => {
    const {box, pose, metal, ground, level} = builder;

    pose(x, ground(x, z), z, a, () => {
        for (const s of [-1, 1]) {
            box(metal, steel, s * 0.886, 0.568, 0, 0.083, 1.124, 0.068);
            box(metal, steel, s * 0.886, 0.061, 0, 0.113, 0.109, 0.796);
        }

        box(metal, ivory, 0, 0.872, 0, 2.346, 0.376, 0.12);
        level(208);

        for (let i = 0; i < 6; i++) {
            for (const d of [-1, 1]) {
                box(
                    metal,
                    scarlet,
                    (i - 2.5) * 0.376,
                    0.872,
                    d * 0.069,
                    0.183,
                    0.342,
                    0.023,
                    0,
                    0,
                    -0.453,
                );
            }
        }

        level();
    });
};
