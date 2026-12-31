import {random} from '../../../core/planar.js';
import {buildSlateRoof} from '../slate-roof.js';

import {buildCompactPorches} from './compact-porches.js';
import {buildCondenser, addAddressPlate, addNotices, buildRainPipe} from './fixtures.js';
import {buildElevation, wallStyle, wallFinish} from './walls.js';

const {PI} = Math,
    sides = [-1, 1];

const concrete = 0xa7_9e_94;
const tar = 0x33_33_33;
const zinc = 0x9b_9b_93;
const timber = 0x75_4f_34;
const pipe = 0xd4_a6_38;
const iron = 0x4a_4b_49;
const ivory = 0xe6_e5_d6;

const fronts = [
    0xb0_9e_83, 0x82_5c_47, 0x88_8a_88, 0x80_8e_8d, 0xca_c9_bd, 0x62_83_70, 0xe3_dc_cb, 0x72_64_56,
];

// many owners have kept the open railing or replaced just one side of the original frame
export const buildSlabBalcony = (builder, x, y, w, h, rnd) => {
    const {box, metal, matte, pose, level} = builder;
    const depth = 0.914 + rnd() * 0.187;
    const lip = 1.026 + rnd() * 0.139;
    const paint = fronts[Math.floor(rnd() * fronts.length)];
    const wood = rnd() < 0.281;
    const open = rnd() < 0.214;
    const bars = open && rnd() < 0.63;
    let profile;

    if (wood) {
        profile = timber;
    } else {
        profile = rnd() < 0.34 ? 0x9b_99_93 : ivory;
    }

    const seed = rnd();
    const z = depth * 0.51;
    box(matte, concrete, x, y - 0.066, z, w + 0.15, 0.146, depth + 0.164);

    if (!bars) {
        box(wood ? matte : builder.corrugated, paint, x, y + lip * 0.48, depth, w, lip, 0.096);

        for (const s of sides) {
            box(matte, paint, x + s * w * 0.491, y + lip * 0.493, z, 0.068, lip, depth);
        }
    }

    if (!open) {
        const c = {
            height: h - lip - 0.142,
            w,
            x,
            base: y + lip - 0.035,
            z: depth + 0.024,
            rows: 1,
            h: h - lip - 0.026,
            kind: wallStyle.return,
            color: profile,
            tile: wallFinish.painted,
            seed,
        };

        buildElevation(builder, {...c, n: 2, width: w * 0.5 - 0.059});

        for (const s of sides) {
            pose(x + s * w * 0.5, 0, z, -s * PI * 0.5, () => {
                buildElevation(builder, {
                    ...c,
                    w: depth,
                    z: 0,
                    x: 0,
                    n: 1,
                    width: depth - 0.081,
                    seed: seed + s,
                });
            });
        }

        box(metal, profile, x, y + h - 0.056, z, w + 0.213, 0.073, depth + 0.256, 0, 0.033);
    }

    level(155);
    box(metal, open ? iron : profile, x, y + lip, depth + 0.047, w + 0.06, 0.071, 0.085);

    for (const s of sides) {
        box(metal, open ? iron : profile, x + s * w * 0.493, y + lip, z, 0.056, 0.06, depth);

        box(
            metal,
            open ? iron : profile,
            x + s * w * 0.493,
            y + (open ? lip : h) * 0.5,
            depth + 0.043,
            0.067,
            open ? lip : h,
            0.068,
        );
    }

    if (bars) {
        for (let i = 1; i < 13; i++) {
            box(metal, iron, x + w * (i / 13 - 0.5), y + lip * 0.488, depth, 0.028, lip, 0.028);
        }

        for (const s of sides) {
            for (let i = 1; i < 6; i++) {
                box(
                    metal,
                    iron,
                    x + s * w * 0.498,
                    y + lip * 0.488,
                    (i * depth) / 6,
                    0.027,
                    lip,
                    0.027,
                );
            }
        }
    }

    if (seed < 0.139) {
        const at = x + seed - 0.346;
        box(matte, 0x85_3c_2a, at, y + lip - 0.087, depth + 0.206, 0.879, 0.238, 0.282);

        for (let j = 0; j < 4; j++) {
            builder.orb(
                matte,
                j === 2 ? 0xa7_3b_49 : 0x53_6e_37,
                at + (j - 1.5) * 0.198,
                y + lip + 0.038,
                depth + 0.189,
                0.125,
                0.088,
                0.118,
                5,
            );
        }
    }

    level();
};

// the shallow three-light bay windows on houses 8 and 10 do not have a balcony slab
const bayLite = (builder, x, y, w, height, seed) => {
    const {box, metal, matte} = builder;
    const sill = y + (height - 1.511) * 0.5;
    const frame = seed > 0.54 ? 0xdf_d7_bd : 0xb8_a7_89;
    box(matte, 0x80_69_50, x, sill + 0.67, 0.115, w + 0.167, 1.644, 0.268);

    buildElevation(builder, {
        w,
        x,
        z: 0.257,
        base: sill,
        rows: 1,
        h: 1.518,
        n: 1,
        width: w - 0.065,
        height: 1.46,
        kind: wallStyle.return,
        color: frame,
        tile: wallFinish.painted,
        seed,
    });

    box(metal, 0xf1_df_bf, x, sill + 1.543, 0.176, w + 0.17, 0.077, 0.392);
    box(metal, 0x6f_58_48, x, sill - 0.067, 0.123, w + 0.241, 0.174, 0.394);
    builder.level(125);

    for (const s of [-1, 1]) {
        box(metal, frame, x + s * w * 0.5, sill + 0.753, 0.194, 0.069, 1.517, 0.241);
    }

    builder.level();
};

export const buildWindowGrille = (builder, x, w, base) => {
    const {metal, box, rod} = builder;
    builder.level(82);
    const low = base - 0.768;
    const edge = w * 0.493;

    for (const side of [-1, 1]) {
        box(metal, iron, x, base + side * 0.768, 0.093, w, 0.03, 0.046);
        box(metal, iron, x + side * edge, base, 0.094, 0.03, 1.547, 0.05);

        for (let i = 0; i < 8; i++) {
            const u = x + side * (i * 0.207 - edge);
            box(metal, iron, u, base, 0.094, 0.017, 1.536, 0.047);

            if (i < 7) {
                rod(
                    metal,
                    iron,
                    [u, low + 0.468, 0.119],
                    [u + 0.207 * side, low + 1.016, 0.119],
                    0.017,
                );
            }
        }
    }

    builder.level();
};

const door = (builder, x, y, v, d, paint, i, brick) => {
    const {pose, box, metal, concrete: cement, matte, lamp, light, panel} = builder;
    const w = brick ? 1.87 : 2.73;
    const ledge = brick ? 0.051 : Math.min(d * 0.481, 0.837);
    const frame = brick ? 0x99_42_34 : paint;
    const step = Math.min(d - ledge, 0.842);
    const rise = brick ? 0.164 : 0.33;

    pose(x, y, v, 0, () => {
        box(matte, frame, 0, 1.228, ledge * 0.5, w, 2.944, ledge + 0.037);

        if (brick) {
            for (const sign of sides) {
                box(matte, 0xdf_d8_c5, sign * 0.787, 1.355, 0.126, 0.184, 2.507, 0.237);
                box(matte, 0x85_39_29, sign * 0.806, 0.337, 0.234, 0.228, 0.717, 0.551);
            }
        }

        box(metal, tar, 0, rise + 1.056, ledge + 0.06, brick ? 1.331 : w - 0.272, 2.198, 0.099);

        for (const s of sides) {
            const size = brick ? 0.611 : w * 0.5 - 0.212;

            box(
                metal,
                brick ? 0x8e_37_24 : 0x64_6a_71,
                s * (size * 0.5 + 0.013),
                rise + 1.046,
                ledge + 0.104,
                size,
                2.069,
                0.084,
            );
        }

        const cy = rise + 2.331;
        box(cement, brick ? frame : 0x68_5e_55, 0, cy, d * 0.473, w + 0.784, 0.194, d + 0.229);
        box(metal, tar, 0, cy + 0.119, d * 0.473, w + 0.862, 0.062, d + 0.297);
        box(lamp, light(0xff_e6_bb), -0.476, cy - 0.118, ledge + 0.297, 0.337, 0.067, 0.159);

        for (let k = 0; k < (brick ? 1 : 2); k++) {
            const len = step * (1 - k * 0.38);
            box(cement, concrete, 0, -0.041 + k * 0.166, ledge + len * 0.5, w + 0.132, 0.392, len);
        }

        builder.level(142);
        panel(addNotices(builder, i), 0xff_ff_ff, 0.357, rise + 1.588, ledge + 0.16, 0.261, 0.248);
        box(metal, tar, -0.113, rise + 1.143, ledge + 0.205, 0.04, 0.339, 0.095);
        box(metal, zinc, 0.19, rise + 1.124, ledge + 0.199, 0.117, 0.202, 0.084);

        if (!brick) {
            box(matte, frame, -w * 0.5 - 0.315, 0.676, 0.28, 0.317, 1.291, 0.348);

            for (const s of sides) {
                box(
                    metal,
                    0xa8_72_28,
                    -w * 0.5 - 0.317 + s * 0.187,
                    0.816,
                    0.473,
                    0.048,
                    1.678,
                    0.052,
                );
            }
        }

        builder.level();
    });
};

export const buildCompactPanelBlock = (
    builder,
    building,
    tint,
    base,
    brick = false,
    {buildPorches, hasGrilles, balconyAt, endWindows = 0} = {},
) => {
    const {box, matte, metal, pose, level} = builder;
    const rnd = random(12_052 + building.id * 23);
    const {w} = building;
    const d = building.l;
    const lip = brick ? 0.722 : 0.833;
    const cap = building.height - 0.266;
    const h = (cap - lip) / 5;

    const row = buildCompactPorches(building),
        step = w / (row.length * 5);

    const wall = {
        color: tint,
        tile: brick ? wallFinish.silicate : wallFinish.painted,
        kind: brick ? wallStyle.flat : wallStyle.panel,
    };

    box(matte, base, 0, -0.182, 0, w + 0.071, 2.043, d + 0.064);
    box(matte, tint, 0, cap * 0.499, 0, w - 0.129, cap, d - 0.127);
    box(matte, tint, 0, cap + 0.077, 0, w + 0.117, 0.238, d + 0.117);
    box(metal, 0x64_63_5e, 0, cap + 0.232, 0, w + 0.413, 0.113, d + 0.428);

    if (brick) {
        buildSlateRoof(builder, w + 0.931, d + 0.941, cap + 0.288, 2.127, 0x64_5f_5a);
    }

    for (const s of sides) {
        pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            for (let i = 0; i < row.length * 5; i++) {
                const x = (i + 0.5) * step - w * 0.5;
                const part = i % 5;
                const stairs = s === 1 && part === 2;

                if (stairs) {
                    if (brick) {
                        buildElevation(builder, {
                            ...wall,
                            x,
                            w: step,
                            base: lip,
                            rows: 1,
                            h: h * 0.5,
                            width: 0,
                        });
                    } else {
                        box(matte, tint, x, 1.985, -0.012, step, 3.546, 0.081);
                    }

                    for (let j = 1; j < 5; j++) {
                        for (const a of [-1, 1]) {
                            buildElevation(builder, {
                                ...wall,
                                x,
                                w: step,
                                base: lip + j * h + (a - 1) * h * 0.25,
                                n: 1,
                                rows: 1,
                                h: h * 0.5,
                                width: brick ? 1.273 : 1.877,
                                height: brick ? 1.183 : 0.697,
                                kind: wallStyle.flat,
                                seed: rnd(),
                            });
                        }
                    }

                    buildElevation(builder, {
                        ...wall,
                        x,
                        w: step,
                        n: 1,
                        width: 0,
                        base: cap - h * 0.5,
                        h: h * 0.5,
                    });

                    continue;
                }

                const side = part === 1 || part === 3;

                buildElevation(builder, {
                    ...wall,
                    w: step,
                    x,
                    base: lip,
                    rows: 5,
                    n: 1,
                    h,
                    width: side ? 1.814 : 1.632,
                    height: 1.537,
                    seed: rnd(),
                });

                const bay =
                    brick &&
                    s > 0 &&
                    side &&
                    (building.id === 2575 || building.id === 2574) &&
                    i > 4 &&
                    i < 15;

                if ((brick && building.id === 2574 && s > 0 && i > 6) || hasGrilles?.(s, i)) {
                    buildWindowGrille(builder, x, side ? 1.814 : 1.632, lip + h * 0.5);
                }

                const panelBalcony = s === 1 ? !side : part !== 2 && side;
                const hasBalcony = balconyAt?.(s, i) ?? (brick ? side : panelBalcony);

                if (bay) {
                    for (let j = 1; j < 5; j++) {
                        bayLite(builder, x, lip + j * h, 1.998, h, rnd());
                    }
                } else if (hasBalcony) {
                    const width = Math.min(2.612, step - 0.367);

                    for (let j = 1; j < 5; j++) {
                        buildSlabBalcony(builder, x, lip + j * h, width, h, rnd);
                    }
                } else if (rnd() < 0.231) {
                    buildCondenser(builder, x - 0.498, lip + (1 + Math.floor(rnd() * 4)) * h);
                }

                if (part === 1 || part === 3) {
                    box(metal, 0x47_3b_32, x, 0.579, 0.055, 0.617, 0.266, 0.066);
                }
            }

            if (s > 0) {
                if (buildPorches) {
                    buildPorches(builder, building);
                } else {
                    for (const [i, [x, depth]] of row.entries()) {
                        const y = builder.ground(x, d * 0.5 + depth);
                        door(builder, x, y, 0, depth, tint, i + 1, brick);
                    }
                }

                addAddressPlate(
                    builder,
                    building.street,
                    building.number,
                    w * 0.5 - 1.629,
                    3.359,
                    0.123,
                );

                box(
                    metal,
                    brick ? 0x79_57_42 : pipe,
                    0,
                    lip + h + 0.053,
                    0.191,
                    w + 0.089,
                    0.083,
                    0.086,
                );

                for (let i = 0; i < 21; i++) {
                    box(
                        metal,
                        0x89_70_55,
                        w * (i / 20 - 0.5),
                        lip + h + 0.051,
                        0.097,
                        0.046,
                        0.183,
                        0.223,
                    );
                }
            }

            for (const i of [-1, 0, 1]) {
                buildRainPipe(builder, i * (w * 0.5 - 0.284), cap + 0.184, 0.142);
            }

            if (!brick) {
                for (let i = 0; i < 4; i++) {
                    box(
                        matte,
                        0x93_87_7a,
                        (i - 1.51) * w * 0.25,
                        cap + 0.522,
                        -1.62,
                        1.249,
                        1.012,
                        1.169,
                    );
                }
            }

            level(204);

            if (!brick) {
                for (let j = 1; j < 5; j++) {
                    box(matte, 0x87_7b_72, 0, lip + j * h, 0.011, w, 0.023, 0.027);
                }
            }

            level();
        });

        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            if (endWindows === 2) {
                buildElevation(builder, {
                    ...wall,
                    w: d,
                    base: lip,
                    h,
                    rows: 5,
                    n: 2,
                    width: 1.324,
                    height: 1.559,
                    seed: s * 3.812,
                });
            } else if (endWindows === 1) {
                for (let i = 0; i < 4; i++) {
                    buildElevation(builder, {
                        ...wall,
                        x: (i - 1.5) * d * 0.25,
                        w: d * 0.25,
                        base: lip,
                        h,
                        rows: 5,
                        n: 1,
                        width: i === (s === 1 ? 2 : 1) ? 1.113 : 0,
                        height: 1.517,
                        seed: i * 1.729,
                    });
                }
            } else {
                buildElevation(builder, {...wall, w: d, base: lip, h, rows: 5, n: 4, width: 0});
            }

            box(metal, pipe, 0, lip + h + 0.054, 0.073, d + 0.281, 0.083, 0.074);

            for (let i = 0; i < 4; i++) {
                box(matte, base, (i - 1.5) * d * 0.25, 0.742, 0.018, 0.485, 0.221, 0.112);
            }

            addAddressPlate(builder, building.street, building.number, 0, 3.477, 0.098);
        });
    }
};
