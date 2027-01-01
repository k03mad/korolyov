import {
    buildPlinth,
    buildEntrance,
    addAddressPlate,
    buildRainPipe,
    buildCondenser,
} from './apartments/fixtures.js';
import {buildElevation, wallStyle, wallFinish} from './apartments/walls.js';

const {PI} = Math;
const metal = 0x5b_57_54;
const zinc = 0xb3_b4_b1;
const greige = 0xa7_9c_8f;
const smooth = 0xe7_d9_c5;
const planks = 0x92_54_41;

// flat ridges with a slight pitch and overhanging hips at the ends
export const buildHippedRoof = (
    builder,
    w,
    d,
    y,
    {
        hip = 2.64,
        lift = 1.173,
        tint = 0x72_6f_6c,
        flues = 2,
        guards = true,
        flue = 0xb5_8d_6e,
        flueMaterial = builder.brick,
    } = {},
) => {
    const {box, metal: iron, level} = builder;
    const material = iron;
    const color = tint;

    const a = w * 0.5 + 0.476,
        b = d * 0.5 + 0.512;

    box(builder.concrete, 0xab_ad_9f, 0, y - 0.089, 0, 2 * a, 0.247, 2 * b);
    const ridge = a - hip;

    for (const s of [-1, 1]) {
        builder.pose(0, y, 0, s === 1 ? 0 : PI, () => {
            builder.skin(material, color, [
                [
                    [-a, 0.043, b, 0, 0],
                    [a, 0.043, b, w, 0],
                ],
                [
                    [-ridge, lift, 0, hip, b],
                    [ridge, lift, 0, w - hip, b],
                ],
            ]);

            box(iron, zinc, 0, 0.026, b, a * 2, 0.183, 0.127);
            builder.rod(iron, zinc, [-a, 0.071, b], [-ridge, lift + 0.027, 0], 0.094, 0.074);
            builder.rod(iron, zinc, [a, 0.071, b], [ridge, lift + 0.027, 0], 0.094, 0.074);

            if (!guards) {
                return;
            }

            level(286);

            for (let x = -a + 0.434; x < a; x += 1.814) {
                box(iron, metal, x, 0.337, b - 0.067, 0.039, 0.672, 0.043);
            }

            for (const h of [0.391, 0.633]) {
                box(iron, metal, 0, h, b - 0.067, 2 * a, 0.032, 0.037);
            }

            for (let x = -ridge + 0.363; x < ridge; x += 1.015) {
                builder.rod(iron, 0x82_85_8a, [x, 0.075, b], [x, lift + 0.019, 0], 0.024, 0.029);
            }

            level();
        });

        builder.pose(0, y, 0, -s * PI * 0.5, () => {
            builder.skin(material, color, [
                [
                    [-b, 0.042, a, 0, 0],
                    [b, 0.042, a, d, 0],
                ],
                [
                    [0, lift, ridge, b, hip],
                    [0, lift, ridge, b, hip],
                ],
            ]);

            box(iron, zinc, 0, 0.016, a, 2 * b, 0.184, 0.131);

            if (!guards) {
                return;
            }

            level(282);

            for (let x = -b; x < b; x += 1.582) {
                box(iron, metal, x, 0.325, a - 0.086, 0.034, 0.636, 0.03);
            }

            for (const h of [0.389, 0.621]) {
                box(iron, metal, 0, h, a - 0.093, 2 * b, 0.031, 0.034);
            }

            level();
        });
    }

    box(iron, zinc, 0, y + lift, 0.014, 2 * ridge, 0.101, 0.179);

    for (let i = 0; i < flues; i++) {
        const x = w * ((i + 0.484) / flues - 0.5),
            z = d * (i % 2 ? 0.13 : -0.13);

        const high = y + lift + 0.948 + Math.sin(7.152 * x) * 0.219;
        box(flueMaterial, flue, x, (high + y) * 0.5, z, 0.962, high - y, 0.807);
        box(builder.matte, 0x42_3e_38, x, high + 0.11, z, 0.713, 0.28, 0.67);
        box(iron, metal, x, high + 0.262, z, 1.336, 0.099, 1.237);

        if (i % 2 !== 0) {
            continue;
        }

        level(383);
        box(iron, 0x89_85_7e, x + 1.822, y + lift + 0.917, z, 0.036, 2.553, 0.042);

        for (let k = 0; k < 4; k++) {
            box(
                iron,
                zinc,
                x + 1.822,
                y + lift + 1.616 + k * 0.142,
                z,
                0.72 - k * 0.084,
                0.02,
                0.025,
                0.365,
            );
        }

        level();
    }
};

export const buildLowRiseBalcony = (builder, w, h, kind, seed, accent) => {
    const {box, metal: steel, matte} = builder;
    const d = 0.943;

    let tone;

    if (accent) {
        tone = 0x92_49_39;
    } else if (seed < 0.313) {
        tone = 0x6c_7d_73;
    } else {
        tone = seed < 0.615 ? 0xb7_b9_b1 : 0x74_67_53;
    }

    box(matte, greige, 0, 0.011, d * 0.5, w + 0.08, 0.131, d + 0.12);
    const closed = kind < 2;
    const painted = kind === 1;
    let surround;

    if (kind === 0) {
        surround = 0xc2_bd_b2;
    } else {
        surround = kind === 1 ? 0x87_6b_53 : tone;
    }

    if (closed) {
        const sash = {
            base: 0.066,
            h: h - 0.067,
            rows: 1,
            height: h - 1.136,
            color: surround,
            seed,
            kind: wallStyle.retrofit,
            tile: kind === 1 ? wallFinish.timber : wallFinish.metal,
        };

        buildElevation(builder, {...sash, w, z: d, width: w - 0.061});

        for (const s of [-1, 1]) {
            builder.pose(w * 0.5 * s, 0, d * 0.5, -s * PI * 0.5, () => {
                buildElevation(builder, {...sash, w: d, width: d - 0.084, kind: wallStyle.return});
            });
        }

        box(steel, metal, 0, h - 0.021, d * 0.5, w + 0.279, 0.094, d + 0.282);

        for (const s of [-1, 1]) {
            box(steel, painted ? planks : greige, s * w * 0.5, h * 0.5, d, 0.054, h, 0.059);
        }

        if (!painted) {
            return;
        }
    } else {
        // opening casement and the lower part of the balcony door behind the rail
        const a = seed > 0.577 ? 1 : -1;
        box(steel, smooth, a * 0.71, 0.862, 0.061, 0.656, 1.684, 0.074);
        box(builder.glass, 0x28_37_38, a * 0.71, 1.415, 0.115, 0.566, 0.478, 0.032);
        box(matte, 0xb6_b0_a7, a * 0.718, 0.63, 0.102, 0.511, 0.989, 0.073);

        if (kind === 3) {
            builder.level(158);

            for (let i = 0; i < 13; i++) {
                box(steel, tone, w * (i / 12 - 0.5), 0.624, d, 0.027, 0.93, 0.039);
            }

            box(steel, tone, 0, 0.227, d, w, 0.079, 0.049);

            for (const s of [-1, 1]) {
                box(steel, tone, s * w * 0.5, 0.544, d, 0.045, 1.095, 0.055);
            }

            builder.level();
        }
    }

    builder.level(286);
    const n = kind === 3 ? 1 : 4;

    for (let i = 0; i < n; i++) {
        const y = 1.07 - 0.225 * i;
        const col = painted ? planks : tone;
        const thick = kind === 3 ? 0.055 : 0.191;
        box(steel, col, 0, y, d + 0.047, w + 0.093, thick, 0.062);

        for (const s of [-1, 1]) {
            box(steel, col, s * (w * 0.5 + 0.039), y, d * 0.54, 0.043, thick, d + 0.093);
        }
    }

    for (const s of [-1, 1]) {
        box(steel, metal, s * w * 0.339, 0.662, d + 0.033, 0.042, 0.847, 0.041);
        box(steel, zinc, s * w * 0.52, 1.189, d * 0.521, 0.049, 0.043, d + 0.162);
    }

    box(steel, metal, 0, 1.194, d + 0.062, w + 0.154, 0.05, 0.058);

    if (kind === 2 && seed > 0.571) {
        box(matte, 0x73_54_43, -0.494, 1.023, d + 0.129, 0.968, 0.249, 0.257);

        for (let i = 0; i < 5; i++) {
            builder.orb(
                matte,
                0x57_6a_3d,
                -0.86 + i * 0.163,
                1.179,
                d + 0.167,
                0.129,
                0.143,
                0.098,
                5,
            );

            builder.orb(
                matte,
                i % 2 ? 0xa3_30_35 : 0xc6_53_49,
                -0.86 + i * 0.163,
                1.259,
                d + 0.164,
                0.079,
                0.085,
                0.081,
                5,
            );
        }
    }

    builder.level();
};

const getFallbackId = chance => {
    if (chance < 0.332) {
        return 3;
    }

    if (chance < 0.662) {
        return 0;
    }

    return chance < 0.756 ? 1 : 2;
};

// early brick and panel housing on opposite sides of Suvorova Street
export const buildLowRiseHouse = (builder, building, options) => {
    const {
        sections,
        panel = false,
        color,
        shutters,
        roof = {},
        cornice = 0.377,
        base = 0.784,
        h = 2.804,
        brick = wallFinish.silicate,
        liner = 0x79_4c_40,
        street = building.street,
        number = building.number,
        door = 0x50_3b_30,
        plain = false,
        fronts = [1, 4],
        backs = [1],
        wallSign = true,
        vent = 0,
        portal,
        paintedRails,
        endWall,
        omitGroundWindow,
    } = options;

    const {box, metal: steel, matte} = builder;
    const {w, l: d, levels, seed} = building;

    const row = base + h * levels,
        top = row + cornice;

    buildHippedRoof(builder, w, d, top, {flues: sections, ...roof});

    const common = {
        h,
        base,
        rows: levels,
        tile: panel ? wallFinish.painted : brick,
        kind: panel ? wallStyle.panel : wallStyle.flat,
        color,
    };

    const coat = options.lower;

    const facing = (where, blank = false) => {
        if (!coat && !blank) {
            return buildElevation(builder, where);
        }

        buildElevation(builder, {
            ...where,
            rows: 1,
            width: blank ? 0 : where.width,
            color: coat ?? where.color,
        });

        buildElevation(builder, {...where, base: base + h, rows: levels - 1});
    };

    for (const side of [-1, 1]) {
        const rear = side > 0;

        builder.pose(0, 0, d * 0.5 * side, rear ? 0 : PI, () => {
            const dx = w / sections;
            buildPlinth(builder, w, 0, base, -0.974, liner);

            buildElevation(builder, {
                x: 0,
                base: row,
                h: cornice,
                w,
                color,
                seed,
                width: 0,
                tile: common.tile,
            });

            for (let j = 0; j < sections; j++) {
                const mid = (j + 0.5 - sections * 0.5) * dx;
                const n = rear ? 7 : 6;
                const bay = dx / n;
                const stir = seed + j * 0.5216 + (rear ? 0.517 : 0);

                for (let i = 0; i < n; i++) {
                    const x = mid + bay * (i + 0.5 - n * 0.5);
                    const step = stir + i * 0.041589;
                    const stair = rear && i === 3;
                    const inset = !plain && (rear ? backs : fronts).includes(i);

                    let width;

                    if (inset) {
                        width = 1.961;
                    } else if (i === 0 || i === n - 1) {
                        width = 1.237;
                    } else {
                        width = i === 1 || i === 4 ? 1.694 : 1.381;
                    }

                    if (stair) {
                        buildElevation(builder, {
                            ...common,
                            w: bay,
                            x,
                            seed: step,
                            width: 0,
                            rows: 1,
                            color: coat ?? color,
                        });

                        buildElevation(builder, {
                            ...common,
                            w: bay,
                            x,
                            base: base + h,
                            rows: levels - 1,
                            seed: step,
                            width: 1.166,
                            kind: wallStyle.landing,
                            height: 1.083,
                        });
                    } else {
                        facing(
                            {...common, w: bay, x, seed: step, width},
                            omitGroundWindow?.(x, rear),
                        );
                    }

                    if (panel) {
                        const u = x - bay * 0.5;

                        box(
                            builder.plaster,
                            0xf2_ee_e3,
                            u,
                            (row + base) * 0.5,
                            0.018,
                            0.155,
                            row - base,
                            0.04,
                        );
                    }

                    if (inset) {
                        const innerWidth = Math.min(2.943, bay - 0.11);

                        for (let k = 1; k < levels; k++) {
                            const chance = Math.abs(Math.sin(k * 57.713 + step * 316.11));
                            const frame = shutters?.[j]?.[k - 1];

                            const id = frame ?? getFallbackId(chance);

                            builder.pose(x, base + h * k, 0, 0, () => {
                                buildLowRiseBalcony(
                                    builder,
                                    innerWidth,
                                    h,
                                    id,
                                    chance,
                                    panel && i === 1,
                                );

                                if (!paintedRails || k !== 1) {
                                    return;
                                }

                                const col =
                                    paintedRails[
                                        (j * 3 + i + (rear ? 1 : 0)) % paintedRails.length
                                    ];

                                if (!col) {
                                    return;
                                }

                                box(steel, col, 0, 0.607, 1.047, innerWidth + 0.057, 0.911, 0.063);

                                box(
                                    steel,
                                    metal,
                                    0,
                                    1.086,
                                    1.053,
                                    innerWidth + 0.121,
                                    0.077,
                                    0.083,
                                );

                                builder.level(136);

                                for (let z = 0; z < 17; z++) {
                                    box(
                                        steel,
                                        col,
                                        innerWidth * (z / 16 - 0.5),
                                        0.608,
                                        1.089,
                                        0.047,
                                        0.914,
                                        0.026,
                                    );
                                }

                                builder.level();
                            });
                        }
                    }
                }

                if (rear) {
                    const y = builder.ground(mid, d * 0.5 + 1.742);

                    if (portal) {
                        portal(builder, mid, y, j, door);
                    } else {
                        buildEntrance(builder, mid, 0.037, y, {
                            index: j + 1,
                            posts: false,
                            color: panel ? 0xd4_c9_ad : 0xb8_a0_7e,
                            door,
                        });

                        box(matte, 0x60_59_55, mid, y + 3.066, 1.111, 4.951, 0.106, 2.431);
                    }

                    if (!j && wallSign) {
                        addAddressPlate(builder, street, number, mid + 4.914, 3.519, 0.176);
                    }
                }

                if (j || !rear) {
                    buildRainPipe(builder, mid - dx * 0.5 + 0.247, top, 0.172);
                }

                if ((j + side) % 3 !== 0) {
                    buildCondenser(
                        builder,
                        mid + dx * 0.119,
                        base + h * (1 + ((j * 3 + 1) % (levels - 1))) + 0.485,
                        0.064,
                        1,
                        0.764,
                    );
                }
            }

            if (panel) {
                for (let j = 1; j <= levels; j++) {
                    box(builder.plaster, 0xf6_f1_e4, 0, base + h * j, 0.024, w, 0.156, 0.054);
                }
            }

            if (!rear && wallSign) {
                addAddressPlate(builder, street, number, w * 0.5 - 1.763, 3.43, 0.234);
            }
        });

        builder.pose(side * w * 0.5, 0, 0, -side * PI * 0.5, () => {
            buildPlinth(builder, d, 0, base, -0.969, liner);

            if (endWall?.(builder, side, d, base, top)) {
                return;
            }

            facing({
                ...common,
                w: d,
                n: 2,
                width: panel ? 1.354 : 1.119,
                seed: seed + side * 0.193,
            });

            buildElevation(builder, {
                base: row,
                h: cornice,
                w: d,
                color,
                seed,
                width: 0,
                tile: common.tile,
            });

            if (panel) {
                for (let j = 1; j <= levels; j++) {
                    box(builder.plaster, 0xf1_ed_df, 0, base + h * j, 0.022, d, 0.178, 0.044);
                }

                for (const x of [-d * 0.5 + 0.057, 0, d * 0.5 - 0.057]) {
                    box(
                        builder.plaster,
                        0xf7_f3_e7,
                        x,
                        base + (top - base) * 0.5,
                        0.025,
                        0.147,
                        top - base,
                        0.061,
                    );
                }
            }

            if (vent && side === vent) {
                box(matte, 0x48_4b_4a, 0, 1.25, 0.078, 2.488, 2.719, 0.22);
                box(steel, 0x6e_64_59, 0, 2.631, 0.523, 2.841, 0.142, 1.438, 0, 0.084);
            }
        });
    }
};

export const buildKorolyovaWestLowRise = (builder, building) => {
    if (building.id === 5629) {
        buildLowRiseHouse(builder, building, {
            sections: 5,
            panel: true,
            color: 0xff_e6_b3,
            fronts: [1, 4],
            backs: [0],
            liner: 0x8e_61_59,
            shutters: [
                [2, 1, 2, 0],
                [0, 2, 0, 0],
            ],
            roof: {flue: 0x86_7b_64, hip: 2.31, lift: 1.088},
        });
    } else {
        buildLowRiseHouse(builder, building, {
            sections: building.id === 3191 ? 2 : 4,
            color: building.id === 3191 ? 0xd9_bf_a3 : 0xe5_cf_af,
            backs: [],
            brick: wallFinish.whiteBrick,
            roof: {guards: false, flue: 0xc5_87_59},
            vent: building.id === 5619 ? 1 : -1,
        });
    }
};
