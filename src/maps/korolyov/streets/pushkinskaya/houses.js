import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {
    buildEntrance,
    buildBalconies,
    addAddressPlate,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildOfficeLights,
    buildShowcaseBay,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildStoop,
    buildCladding,
    buildAirConditioner,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math,
    sides = [-1, 1];

const chalk = 0xe6_e1_d5;
const smoke = 0xa3_a2_9d;
const lead = 0x5d_61_62;
const coal = 0x42_3e_38;
const fox = 0xc6_57_3e;
const peach = 0xef_bc_8f;
const brick = 0xd6_7a_4d;
const ivory = 0xe8_db_c4;
const ginger = 0xc1_6e_55;
const butter = 0xff_ce_65;
const blue = 0x64_79_90;
const h = 2.851;

// position in the house frame corresponding to the shop coordinate in arcadeShell
const rotateFace = (builder, building, k, x) => {
    const loop = corners(building, builder.f);

    const [a, z] = loop[k],
        [u, v] = loop[(k + 1) % loop.length];

    const d = x / Math.hypot(u - a, v - z);
    return [a + (u - a) * (0.5 - d), z + (v - z) * (0.5 - d)];
};

const estateUnit = (builder, building, w, base, rows, k, color, accent, long) => {
    const n = long ? Math.max(3, Math.round(w / 3.346)) : 1;

    const gap = w / n,
        top = 0.466 + h * rows;

    const {box, matte, metal} = builder;

    if (long) {
        const sunny = building.id === 3257 || building.id === 3285;

        let front;

        if (
            building.id === 3285 ||
            building.id === 4001 ||
            building.id === 3186 ||
            building.id === 4030 ||
            building.id === 4053
        ) {
            front = 2;
        } else {
            front = building.id === 3257 ? 3 : 1;
        }

        const street = front === k;
        const riser = (building.id * 29 + k * 43) % 5;
        const seed = building.seed * 331;
        const at = i => (i + 0.5 - n * 0.5) * gap;
        const schedule = [];
        let cursor = 0;

        while (cursor < n) {
            const inWing = (cursor + riser) % 6;
            const loggia = (inWing < 2 || inWing === 3) && cursor + 1 < n;
            const total = loggia ? Math.min(n - cursor, 2) : 1;
            schedule.push([cursor, total, loggia]);
            cursor += total;
        }

        for (const [j, l, loggia] of schedule) {
            const width = gap * l,
                x = at(j) + (l - 1) * gap * 0.5;

            const tone = j % 6 === 0 && sunny ? 0xf8_d9_89 : color;
            const floor = (j + k) % 6 === 1 ? 2 : 1;
            const depth = street ? 0.626 : 0.403;

            const options = {
                w: width,
                x,
                z: 0.047,
                h,
                base: 0.466,
                n: l,
                tile: wallFinish.concrete,
                kind: wallStyle.panel,
                color: tone,
                width: j % 3 === 0 ? 1.986 : 1.587,
                height: 1.542,
                seed: seed + j * 0.123,
            };

            buildElevation(builder, {...options, rows: loggia ? floor : rows});

            if (loggia) {
                const off = 0.466 + h * floor;
                const stripe = building.id === 4037 || building.id === 4001;

                let selectedColor;

                if (sunny) {
                    selectedColor = 0xc1_bb_a4;
                } else {
                    selectedColor = stripe ? 0xc7_bd_b0 : 0xc2_b3_a5;
                }

                buildBalconies(builder, {
                    x,
                    z: 0.051,
                    w: width - 0.067,
                    n: 2 * l,
                    h,
                    base: off,
                    rows: rows - floor,
                    depth,
                    color: selectedColor,
                    kind: sunny ? wallStyle.loggia : wallStyle.balcony,
                    tile: sunny ? wallFinish.tile : wallFinish.rib,
                    seed: seed + 0.187 * j,
                });

                for (const s of sides) {
                    box(
                        matte,
                        stripe ? fox : accent,
                        x + (width * 0.5 - 0.035) * s,
                        (off + top) * 0.5,
                        depth * 0.45,
                        0.156,
                        top - off + 0.172,
                        depth + 0.277,
                    );
                }

                if (stripe && j % 3 === 0) {
                    box(
                        matte,
                        0x92_58_47,
                        x,
                        top - 0.409,
                        depth + 0.168,
                        width - 0.116,
                        0.995,
                        0.056,
                    );
                }
            } else if (j % 3 !== 2) {
                builder.level(145);

                for (let r = 1; r < rows; r++) {
                    if ((r * 17 + j * 9 + building.id) % 13 > 2) {
                        continue;
                    }

                    buildCondenser(
                        builder,
                        x + (j % 2 ? -0.788 : 0.748),
                        r * h + 0.794,
                        0.131,
                        j % 2 ? -1 : 1,
                    );
                }

                builder.level();
            }
        }

        // over the north carriageway the entrances are set into the main face
        if (street || (sunny && building.id === 3257 && k === 5)) {
            const count = Math.max(1, Math.floor(w / 18.09));

            for (let j = 0; j < count; j++) {
                const u = ((j + 0.5 - count * 0.5) * w) / count;
                const [dx, dz] = rotateFace(builder, building, k, u);
                const y = builder.ground(dx, dz);
                box(builder.concrete, 0xd4_c1_9e, u, y + 1.484, 0.117, 3.166, 2.994, 0.374);
                const tint = (j + k) % 2 ? 0xa8_98_8b : 0x8c_85_80;
                box(metal, tint, u, y + 1.228, 0.349, 1.788, 2.493, 0.126);
                box(metal, coal, u, y + 1.238, 0.452, 0.019, 2.381, 0.022);
                box(metal, coal, u + 0.158, y + 1.201, 0.447, 0.072, 0.261, 0.052);
                box(metal, blue, u, y + 2.831, 0.872, 3.574, 0.238, 1.881, 0, 0.063);

                box(
                    builder.lamp,
                    builder.light(0xff_df_97),
                    u,
                    y + 2.585,
                    0.438,
                    0.263,
                    0.105,
                    0.104,
                );

                if (!j) {
                    addAddressPlate(
                        builder,
                        building.street?.replace(' улица', '') || 'Маяковского',
                        building.number,
                        u + 2.577,
                        y + 2.319,
                        0.153,
                    );
                }
            }
        }
    } else {
        buildElevation(builder, {
            w,
            z: 0.067,
            base: 0.472,
            h,
            rows,
            n: 1,
            tile: wallFinish.concrete,
            kind: wallStyle.grout,
            color,
            width: building.id === 3257 && w > 6 ? 1.283 : 0,
            height: 1.381,
            seed: k + 1.195,
        });

        for (let i = 1; i < w / 3.426; i++) {
            box(
                matte,
                building.id === 3257 ? 0xcf_5c_40 : 0x9c_99_96,
                i * 3.426 - w * 0.5,
                top * 0.5,
                0.087,
                0.078,
                top,
                0.072,
            );
        }

        if (w > 7.183) {
            addAddressPlate(
                builder,
                building.street?.replace(' улица', '') || 'Маяковского',
                building.number,
                0,
                3.737,
                0.124,
            );
        }
    }

    box(
        builder.concrete,
        0x7d_7e_78,
        0,
        base * 0.5 + 0.053,
        0.047,
        w,
        0.889 + Math.abs(base),
        0.117,
    );

    box(matte, color, 0, top + 0.276, 0.013, w, 0.748, 0.149);
    box(metal, lead, 0, top + 0.709, 0.061, w + 0.163, 0.147, 0.276);
};

export const buildPushkinskayaPanelHouse = (builder, building) => {
    const {box, metal} = builder;
    const sunny = building.id === 3257 || building.id === 3285;

    let rows;

    if (sunny) {
        rows = 14;
    } else {
        rows = building.id === 3203 ? 12 : 9;
    }

    const top = 0.466 + rows * h;

    let color;

    if (sunny) {
        color = butter;
    } else if (building.id === 3203) {
        color = 0xb7_b9_b6;
    } else {
        color = building.id === 3186 ? 0xd9_d3_c7 : 0xd9_dc_da;
    }

    let accent;

    if (sunny) {
        accent = 0xf1_df_bc;
    } else {
        accent = building.id === 4001 || building.id === 4037 ? fox : 0xd3_ca_bb;
    }

    buildArcadeShell(builder, corners(building, builder.f), top, color, (k, w, base) => {
        estateUnit(builder, building, w, base, rows, k, color, accent, w > 21.227);
    });

    const n = Math.max(Math.round(building.w / 23), 1);

    for (let i = 0; i < n; i++) {
        const x = ((i + 0.5 - n * 0.5) * building.w) / n,
            z = building.id === 3257 ? -4.468 : 0;

        box(builder.concrete, smoke, x, top + 0.798, z, 4.611, 1.771, 3.693);
        box(metal, lead, x, top + 1.722, z, 4.855, 0.195, 3.899);

        if (i === n - 1) {
            builder.rod(metal, lead, [x, top, z], [x, top + 5.643, z], 0.086);
        }
    }
};

export const buildLeninskayaRowHouse = (builder, building) => {
    const rows = building.id === 3183 ? 8 : 9,
        step = 2.926,
        top = 0.577 + rows * step;

    const {box, matte, metal} = builder;

    buildArcadeShell(builder, corners(building, builder.f), top, brick, (k, w, y) => {
        const long = w > 36,
            n = long ? Math.round(w / 3.214) : 7;

        const seed = k * 0.2467 + building.id * 0.3764,
            stepX = w / n;

        buildElevation(builder, {
            w,
            z: 0.037,
            base: 0.443,
            rows,
            n,
            h: step,
            tile: wallFinish.brick,
            color: 0xff_ba_8b,
            width: long ? 1.767 : 1.523,
            height: 1.527,
            kind: wallStyle.flat,
            seed,
        });

        if (long) {
            for (let i = 0; i < n - 1; i += 6) {
                const u = stepX * (i + 1 - n * 0.5);
                const starts = i % 4 ? 1 : 0;

                buildBalconies(builder, {
                    x: u,
                    z: 0.093,
                    w: stepX * 1.93,
                    n: 4,
                    base: 0.462 + starts * step,
                    h: step,
                    rows: rows - starts,
                    depth: 1.087,
                    seed: seed + i,
                    color: i % 4 ? 0xdb_d9_ca : 0xd7_d3_c5,
                    tile: wallFinish.siding,
                    kind: wallStyle.balcony,
                });

                for (const s of sides) {
                    box(
                        matte,
                        ginger,
                        u + s * (stepX - 0.071),
                        top * 0.5,
                        0.431,
                        0.129,
                        top,
                        0.732,
                    );
                }

                if (i + 3 < n) {
                    buildCondenser(builder, u + 2.426 * stepX, 4.343, 0.163);
                }

                if (i + 4 < n) {
                    buildCondenser(builder, u + 3.337 * stepX, 13.591, 0.163);
                }
            }

            if (k === 1) {
                const doors = Math.round(w / 23);

                for (let i = 0; i < doors; i++) {
                    buildEntrance(builder, ((i + 0.5 - doors * 0.5) * w) / doors, 0.369, y, {
                        color: peach,
                        door: 0x6a_57_47,
                        index: i + 1,
                    });
                }
            }
        } else {
            for (const s of sides) {
                buildBalconies(builder, {
                    x: s * (w * 0.5 - stepX),
                    z: 0.093,
                    w: stepX * 1.86,
                    n: 4,
                    base: 0.462,
                    h: step,
                    rows,
                    depth: 0.817,
                    color: chalk,
                    tile: wallFinish.metal,
                    kind: wallStyle.loggia,
                    seed: seed + s,
                });
            }

            if (k === 0) {
                addAddressPlate(builder, 'Ленинская', building.number, 0, 3.473, 0.094);
            }
        }

        for (const level of [2.993, top - 0.115]) {
            box(matte, ivory, 0, level, 0.116, w, 0.156, 0.222);
        }

        box(metal, lead, 0, top, 0.138, w + 0.117, 0.169, 0.339);
    });

    buildHippedRoof(builder, building.w, building.l, top, {
        hip: 4.19,
        lift: 2.423,
        tint: 0x67_78_63,
        flues: 6,
        guards: false,
    });
};

export const buildPushkinskayaOffices = (builder, building) => {
    const {box, metal, matte} = builder;

    const green = 0x22_75_56,
        top = 10.93;

    buildArcadeShell(builder, corners(building, builder.f), top, ivory, (k, w, y) => {
        const n = w > 21 ? 9 : 5;
        buildCladding(builder, 0, 0.019, w, y + 0.107, top, 0xdc_cf_ba, 0.683, 0.704, 0xb7_b3_a9);

        for (let j = 0; j < n; j++) {
            const x = w * ((j + 0.5) / n - 0.5);

            for (let i = 0; i < 3; i++) {
                if (k === 2 && j === n - 1) {
                    continue;
                }

                const a = i * 3.513 + 1.143;
                buildOfficeLights(builder, x, 0.118, 1, a, 1.243, 2.147, 0x42_69_5f);
                box(metal, 0x24_58_4a, x, a + 1.643, 0.245, 1.247, 0.067, 0.097);
            }
        }

        if (k === 1) {
            buildShowcaseBay(builder, -0.823, 0.211, 3.879, 0.46, 21, 4, 1, green, 2.973, 2);
            box(metal, green, -0.86, 3.682, 1.624, 5.113, 0.299, 3.319);

            for (const s of sides) {
                box(metal, green, -0.86 + 2.294 * s, 1.731, 2.951, 0.119, 3.94, 0.11);
            }

            buildStoop(builder, -0.84, 0.437, 4.436, 0.459, 4, 0.162, 1.801, true);
            addAddressPlate(builder, 'Пушкинская', '23', 1.967, 2.34, 0.234);
        }

        if (k === 2) {
            box(metal, green, w * 0.5 - 0.101, 5.5, 0.161, 0.191, 11.774, 0.237);
        }

        box(metal, green, 0, top, 0.126, w + 0.382, 0.193, 0.399);
    });

    const tin = green;
    box(matte, 0xb6_af_a4, -2.116, 11.683, 0, 21.111, 2.526, 13.932);

    for (const s of sides) {
        box(metal, tin, -2.217, 13.275, s * 6.267, 21.258, 0.142, 5.701, 0, s * 1.087);
        box(metal, tin, -2.217, 16.757, s * 2.554, 21.258, 0.143, 5.987, 0, s * 0.508);

        for (let i = 0; i < 7; i++) {
            const x = -11.062 + 2.979 * i,
                z = s * 7.281;

            builder.pose(x, 11.46, z, s > 0 ? 0 : PI, () => {
                box(matte, chalk, 0, 0.692, -0.287, 0.856, 1.511, 1.014);
                box(builder.glass, 0x31_46_4b, 0, 0.64, 0.238, 0.524, 1.131, 0.064);
                buildGabledRoof(builder, 1.512, 1.454, 1.372, 1.952, green, chalk);
            });
        }

        for (let i = 0; i < 5; i++) {
            const x = -10.729 + i * 4.141;
            box(metal, smoke, x, 14.611, s * 5.702, 0.947, 0.147, 1.279, 0, 1.086 * s);
            box(builder.glass, 0x3c_59_65, x, 14.706, s * 5.803, 0.787, 0.131, 1.096, 0, s * 1.086);
        }
    }

    box(builder.concrete, 0xc0_ad_8e, 10.05, 12.668, 0, 5.226, 4.121, 14.774);

    builder.pose(10.076, 0, 0, PI * 0.5, () =>
        buildGabledRoof(builder, 15.596, 5.799, 14.627, 17.355, 0x45_65_40, ivory),
    );

    for (let k = 0; k < 3; k++) {
        box(builder.glass, 0x2a_41_45, 8.529 + k * 1.465, 12.792, 7.452, 0.944, 2.336, 0.084);
    }
};

const redBrick = 0xda_8b_63;

export const buildPushkinskayaBrickHouse = (builder, building) => {
    const {box, metal, matte} = builder,
        top = 8.927;

    buildArcadeShell(builder, corners(building, builder.f), top, brick, (k, w) => {
        const n = Math.max(1, Math.floor(w / 4.269));

        buildElevation(builder, {
            w,
            z: 0.061,
            base: 0.428,
            h: 3.941,
            rows: 2,
            n,
            width: 0,
            tile: wallFinish.brick,
            color: 0xe7_95_6c,
        });

        for (const y of [0.611, 4.368, 8.391]) {
            box(matte, ivory, 0, y, 0.048, w + 0.172, y > 8 ? 0.979 : 0.474, 0.298);
        }

        for (let i = 0; i < n; i++) {
            const x = ((i + 0.5 - n * 0.5) * w) / n;

            if (k === 1 || k === 4) {
                continue;
            }

            if (i) {
                box(
                    builder.concrete,
                    0xe6_c5_98,
                    x - (w * 0.5) / n,
                    4.68,
                    0.176,
                    0.51,
                    7.457,
                    0.263,
                );
            }

            for (const y of [1.209, 5.224]) {
                buildOfficeLights(builder, x, 0.184, 3, y, 0.86, 2.37, coal);
                box(metal, 0x61_51_4a, x, y + 1.541, 0.31, 2.685, 0.065, 0.09);
            }
        }
    });

    for (const x of [-12.342, 12.178]) {
        box(builder.brick, redBrick, x, 9.253, -10.387, 3.617, 1.143, 4.313);
    }
};

export const buildGabledCottage = (builder, building) => {
    const {box, metal} = builder;
    const older = building.id === 3301 || building.id === 3302;
    const level = building.id === 3202 || building.id === 4025 || building.id === 4024 ? 2 : 1;
    const top = 0.367 + level * 3.017;

    let shade;

    if (building.id === 3301) {
        shade = 0x77_97_92;
    } else if (building.id === 3302) {
        shade = 0xbb_b1_9a;
    } else {
        shade = building.id === 4024 ? 0xdc_d3_bd : 0xc2_92_7a;
    }

    buildArcadeShell(builder, corners(building, builder.f), top, shade, (k, w) => {
        const n = Math.floor(w / 3.324);

        buildElevation(builder, {
            w,
            n,
            x: 0,
            z: 0.04,
            base: 0.314,
            h: 3.014,
            rows: level,
            tile: older ? wallFinish.siding : wallFinish.whiteBrick,
            width: 1.18,
            height: 1.573,
            color: shade,
            kind: wallStyle.flat,
        });

        box(metal, lead, 0, top - 0.065, 0.062, w + 0.082, 0.186, 0.211);

        if (k === 0) {
            box(metal, 0x70_46_38, -w * 0.295, 1.182, 0.203, 1.178, 2.626, 0.281);
        }
    });

    if (older) {
        buildGabledRoof(
            builder,
            building.w + 0.806,
            building.l + 0.846,
            top,
            top + 2.314,
            0x63_6b_70,
            lead,
        );
    } else {
        buildHippedRoof(builder, building.w, building.l, top, {
            hip: 1.86,
            lift: 2.062,
            tint: building.id === 4024 ? 0x78_68_56 : 0x78_44_3c,
            flues: 1,
            guards: false,
        });
    }
};

export const buildPushkinskayaLaneBuilding = (builder, building) => {
    const {box, metal} = builder;
    const store = building.id === 4031;
    const service = building.id === 4062;
    let top;

    if (service) {
        top = 4.264;
    } else {
        top = store ? 3.989 : 3.151;
    }

    let arcadeColor;

    if (service) {
        arcadeColor = chalk;
    } else {
        arcadeColor = store ? ginger : 0x97_8c_7c;
    }

    buildArcadeShell(builder, corners(building, builder.f), top, arcadeColor, (k, w) => {
        buildElevation(builder, {
            w,
            z: 0.048,
            h: top,
            rows: 1,
            n: 1,
            width: 0,
            color: store ? 0xd4_84_66 : 0xe3_dd_ce,
            tile: store ? wallFinish.brick : wallFinish.whiteBrick,
        });

        if (service || store) {
            const x = service ? 1.773 : 0.579;

            if (service) {
                box(builder.brick, 0xbc_70_54, 0, 3.638, 0.105, w, 1.294, 0.211);

                if (k % 2 === 0) {
                    buildAirConditioner(builder, 0, 2.392, 0.119);
                }
            }

            if ((k === 0 || k === 2) && store) {
                buildShowcaseBay(builder, x, 0.118, 6.821, 0.209, 16, 6, 2, chalk, 2.63);

                buildChannelLetters(
                    builder,
                    'ПРОДУКТЫ',
                    0,
                    3.356,
                    0.319,
                    4.887,
                    0.517,
                    chalk,
                    coal,
                    0.062,
                );
            } else {
                box(metal, lead, 0, 1.352, 0.183, 2.494, 2.873, 0.164);
            }
        } else if (k === 0 || k === 1) {
            box(
                metal,
                building.id % 2 ? 0x62_72_5d : 0x75_54_46,
                0,
                1.143,
                0.137,
                w * 0.738,
                2.568,
                0.126,
            );
        }

        box(metal, lead, 0, top, 0.115, w + 0.123, 0.198, 0.314);
    });

    if (store) {
        buildGabledRoof(
            builder,
            building.w + 0.487,
            building.l + 0.412,
            top,
            top + 1.297,
            0x66_70_65,
            chalk,
        );
    }
};
