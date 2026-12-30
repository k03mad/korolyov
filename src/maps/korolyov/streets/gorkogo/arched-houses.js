import {
    buildBalconies,
    buildCondenser,
    buildTowerRoof,
    buildEntrance,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof, buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildCladding} from '../../../../city/architecture/shopfronts/fixtures.js';

const {PI} = Math;
const half = PI * 0.5;
const ivory = 0xef_e9_dc;
const chrome = 0xc6_cd_c9;
const ink = 0x43_48_47;
const sand = 0xff_bd_66;
const cream = 0xfd_e5_ac;
const plum = 0xae_62_54;
const umber = 0xac_73_52;
const taupe = 0xbb_a1_8b;
const street = 'улица Горького';

// separate the wall from the projecting corner bays and keep the two vehicle passages open
const edge = (builder, x, z, u, v, fn) => {
    const w = Math.hypot(u - x, v - z);
    builder.pose((u + x) * 0.5, 0, (z + v) * 0.5, Math.atan2(z - v, x - u), () => fn(w));
};

const loopOf = building => {
    const wall = building.loops[0];
    const local = [];

    for (let i = 0; i < wall.length; i += 2) {
        const x = wall[i] * 0.1 - building.x,
            z = wall[i + 1] * 0.1 - building.z;

        local.push([x * building.c + z * building.s, z * building.c - x * building.s]);
    }

    return local;
};

const stone = (builder, w, seed, door = false) => {
    buildElevation(builder, {
        w,
        h: 1.841,
        base: -0.742,
        width: 0,
        tile: wallFinish.slab,
        color: 0xb1_a2_96,
    });

    buildElevation(builder, {
        w,
        h: 2.511,
        base: 1.097,
        width: 1.148,
        n: Math.max(1, Math.floor(w / 2.751)),
        height: 1.316,
        tile: wallFinish.concrete,
        color: 0xdb_cd_b7,
        seed,
        kind: wallStyle.surround,
    });

    builder.box(builder.metal, 0xb7_ad_a2, 0, 3.586, 0.046, w + 0.03, 0.143, 0.208);

    if (door) {
        buildEntrance(builder, 0, 0.172, 0.31, {
            color: 0xc9_a2_6c,
            door: 0x58_46_38,
            index: Math.ceil(seed * 8),
            posts: false,
        });

        builder.box(builder.metal, ink, 0, 2.966, 0.622, 2.24, 0.105, 1.449);
    }
};

// the faceted bays of 12A and 12B have a dark iron strip at each slab
const bay = (builder, x, w, start, step, seed, rows) => {
    const a = x - w * 0.5,
        b = x + w * 0.5;

    const pts = [
        [a, 0],
        [a, 0.817],
        [a + 0.557, 1.231],
        [x - 0.706, 1.231],
        [x - 0.035, 0.911],
        [b, 0.911],
        [b, 0],
    ];

    const t = start + step * rows;

    for (let i = 0; i < pts.length - 1; i++) {
        const [u, z] = pts[i],
            [v, h] = pts[i + 1];

        const len = Math.hypot(u - v, z - h),
            n = Math.max(1, Math.round(len / 1.147));

        edge(builder, v, h, u, z, edgeWidth => {
            buildElevation(builder, {
                w: edgeWidth,
                n,
                seed: seed + 0.0718 * i,
                width: edgeWidth / n - 0.046,
                height: 1.781,
                color: i === 4 ? 0xff_eb_b5 : 0xf4_b7_65,
                base: start,
                h: step,
                rows,
                kind: wallStyle.veranda,
                tile: wallFinish.whitewash,
            });
        });

        builder.box(builder.metal, ivory, u, (start + t) * 0.5, z, 0.093, t - start, 0.094);
    }

    buildGlassRoof(builder, pts, t + 0.057, 0.154, ivory, 0x93_90_88);
    builder.box(builder.matte, 0x81_78_72, x, start - 0.043, 0.485, w + 0.054, 0.167, 0.997);
    builder.level(226);

    for (let k = 1; k < rows; k++) {
        const y = start + k * step;
        builder.box(builder.metal, ivory, x - w * 0.255, y, 1.234, w * 0.463, 0.101, 0.063);
        builder.box(builder.metal, ivory, x + w * 0.25, y, 0.911, w * 0.515, 0.104, 0.073);
    }

    builder.level();
};

export const buildGorkogo12Flats = (builder, building) => {
    const loop = loopOf(building);
    const dy = 2.949;
    const top = 3.595 + dy * 16;
    const {box, metal} = builder;
    buildGlassRoof(builder, loop, building.height, 0.317, 0xbb_a9_95, 0x71_68_5d);

    for (const [i, [x, z]] of loop.entries()) {
        const [u, v] = loop[(i + 1) % loop.length];

        edge(builder, x, z, u, v, w => {
            const face = building.id === 5411 ? i === 6 || i === 13 : i === 1 || i === 3 || i === 9;

            const long = w > 24,
                n = long ? Math.round(w / 14.89) : 1;

            const flat = w < 5.4 || (!long && w > 11);
            const shade = (i + 1) % 3 ? sand : cream;
            const seed = building.seed + i * 0.127;
            stone(builder, w, seed, long && !face);

            for (let j = 0; j < n; j++) {
                const d = w / n,
                    mid = (j + 0.5 - n * 0.5) * d,
                    windows = Math.max(1, Math.round(d / 3.2));

                buildElevation(builder, {
                    w: d,
                    x: mid,
                    base: 3.595,
                    h: dy,
                    rows: 16,
                    n: windows,
                    width: flat ? 0 : 1.426,
                    height: 1.526,
                    tile: wallFinish.whitewash,
                    kind: wallStyle.modern,
                    color: long ? sand : shade,
                    seed: seed + j * 0.0633,
                });

                if (long) {
                    const sign = j % 2 ? 1 : -1;
                    const bayWidth = Math.min(8.239, d * 0.568);

                    bay(
                        builder,
                        mid + sign * (d * 0.5 - bayWidth * 0.5 - 0.629),
                        bayWidth,
                        3.616,
                        dy,
                        seed + j * 0.087,
                        16,
                    );

                    const axis = mid - sign * d * 0.404;

                    buildElevation(builder, {
                        w: d * 0.186,
                        x: axis,
                        z: 0.073,
                        base: 3.584,
                        h: dy,
                        rows: 16,
                        n: 1,
                        width: 1.267,
                        height: 1.354,
                        tile: wallFinish.whitewash,
                        color: cream,
                        kind: wallStyle.landing,
                        seed: seed + 0.114 * j,
                    });

                    box(metal, ivory, axis, 3.55, 0.238, d * 0.208, 0.264, 0.431);

                    for (const k of [1 + j, 6 + (j % 3), 11 + (j % 2)]) {
                        buildCondenser(builder, axis + 0.757, 4.157 + k * dy, 0.211, 1, 0.74);
                    }
                }
            }

            buildElevation(builder, {
                w,
                base: top,
                h: building.height - top,
                width: 0,
                tile: wallFinish.whitewash,
                color: cream,
            });

            box(metal, 0xa6_9b_90, 0, top, 0.061, w + 0.091, 0.132, 0.231);

            if (w > 12) {
                buildRainPipe(builder, -w * 0.5 + 0.414, top, 0.114);
            }

            if (w > 23) {
                const edgeX = 2.582 - w * 0.5;

                box(
                    builder.matte,
                    0xba_92_63,
                    edgeX,
                    building.height + 1.084,
                    -5.358,
                    4.273,
                    2.537,
                    5.193,
                );

                box(metal, ink, edgeX, building.height + 2.406, -5.358, 4.597, 0.165, 5.466);
            }

            if ((building.id === 5411 && i === 13) || (building.id === 5415 && i === 3)) {
                addAddressPlate(builder, street, building.number, w * 0.5 - 2.981, 3.67, 0.285);
            }
        });
    }
};

// the red brick slab is pierced by the arch on the line of the inner drive
export const buildGorkogo14Flats = (builder, building) => {
    const {box, metal} = builder;
    const arch = building.id === 5366;
    const dy = 2.918;
    const base = 1.008;
    const top = base + 14 * dy;
    const {w} = building;
    const d = building.l;

    for (const s of [-1, 1]) {
        builder.pose(s * w * 0.5, 0, 0, -s * half, () => {
            buildElevation(builder, {
                w: d,
                base: -0.55,
                h: building.height + 0.553,
                width: 0,
                tile: wallFinish.whitewash,
                color: 0xbb_80_6b,
            });

            for (const q of [-1, 1]) {
                box(metal, 0x9a_6c_58, d * 0.445 * q, top * 0.5, 0.087, 0.292, top, 0.183);

                box(
                    builder.matte,
                    0xd2_95_7b,
                    d * 0.352 * q,
                    top + 0.401,
                    0.155,
                    1.383,
                    1.663,
                    0.282,
                );
            }
        });

        builder.pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            const offset = s > 0 ? -0.387 : 0.009;

            const cuts = arch
                ? [-w * 0.5, offset - 3.228, offset + 3.228, w * 0.5]
                : [-w * 0.5, w * 0.5];

            for (let j = 0; j < cuts.length; j += 2) {
                const a = cuts[j],
                    v = cuts[j + 1],
                    x = (v + a) * 0.5;

                buildElevation(builder, {
                    x,
                    w: v - a,
                    base: -0.651,
                    h: base + 0.663,
                    tile: wallFinish.stack,
                    width: 0,
                    color: 0x97_86_79,
                });

                buildElevation(builder, {
                    x,
                    w: v - a,
                    base,
                    h: 4.418 - base,
                    tile: wallFinish.whitewash,
                    n: Math.round((v - a) / 3.222),
                    width: 1.421,
                    height: 1.721,
                    color: taupe,
                    seed: building.seed,
                });

                if (s > 0) {
                    for (let k = 0; k < (arch ? 2 : 1); k++) {
                        const u = a + (v - a) * (arch ? 0.27 + 0.462 * k : 0.46);

                        buildEntrance(builder, u, 0.12, 0.414, {
                            color: umber,
                            door: 0x3e_49_4c,
                            index: j + k + 1,
                        });

                        box(metal, 0x67_46_3d, u, 3.449, 0.851, 3.357, 0.118, 1.758);
                    }
                }
            }

            if (arch) {
                box(metal, 0xa9_a3_97, 0, 4.459, 0.137, 7.645, 0.413, 0.264);

                for (const q of [-1, 1]) {
                    box(metal, 0x96_58_43, offset + q * 3.214, 2.091, 0.102, 0.382, 4.415, 0.221);
                }
            }

            const n = arch ? 8 : 2;

            for (let i = 0; i < n; i++) {
                const step = w / n;
                const mid = (i + 0.5 - n * 0.5) * step;
                const seed = building.seed + i * 0.076;

                buildElevation(builder, {
                    x: mid,
                    w: step,
                    base: 4.39,
                    h: (top - 4.39) / 13,
                    rows: 13,
                    n: 6,
                    width: 1.53,
                    height: 1.617,
                    tile: wallFinish.whitewash,
                    kind: wallStyle.flat,
                    color: i % 2 ? 0xdf_a9_8f : 0xd9_9e_80,
                    seed,
                });

                const at = mid + (i % 2 ? 1 : -1) * step * 0.148;

                buildBalconies(builder, {
                    x: at,
                    z: 0.033,
                    w: 6.173,
                    n: 3,
                    base: 4.416,
                    h: (top - 4.39) / 13,
                    rows: 13,
                    depth: 0.944,
                    seed,
                    band: 0xce_9b_85,
                    color: plum,
                    tile: wallFinish.whitewash,
                });

                buildCondenser(builder, mid - step * 0.402, 6.419 + (i % 4) * dy, 0.143, -1);
            }

            buildElevation(builder, {
                w,
                base: top,
                h: building.height - top,
                tile: wallFinish.whitewash,
                color: 0xc3_89_74,
                width: 0,
            });

            addAddressPlate(builder, street, building.number, w * 0.5 - 1.947, 3.691, 0.293);
        });
    }

    buildTowerRoof(builder, w, d, building.height, building.seed);
};

export const buildGorkogo12AOffice = (builder, building) => {
    const loop = loopOf(building);
    const {box, metal} = builder;
    buildGlassRoof(builder, loop, building.height, 0.151, 0x74_6e_6b, 0x83_81_82);

    for (const [i, [x, z]] of loop.entries()) {
        if (i === 4 || i === 6) {
            continue;
        }

        const [u, v] = loop[(i + 1) % loop.length];

        edge(builder, i === 7 ? 7.197 : x, z, u, v, w => {
            buildElevation(builder, {
                w,
                base: -0.517,
                h: building.height + 0.51,
                tile: wallFinish.whitewash,
                width: 0,
                color: 0xe8_93_64,
            });

            box(metal, ink, 0, building.height - 0.047, 0.089, w + 0.06, 0.117, 0.208);

            if (w > 6) {
                const n = Math.max(2, Math.round(w / 1.43));

                buildGlassRibbon(
                    builder,
                    [
                        [-w * 0.5 + 0.467, 0.095],
                        [w * 0.5 - 0.467, 0.095],
                    ],
                    0.701,
                    8.231,
                    {n, rows: 3, recess: 0.023, tint: 0xda_d7_d4, silver: true},
                );

                if (w > 13 && i !== 1) {
                    buildShopBay(builder, 2.137, 0.191, 2.856, 0.207, 2.606, {
                        n: 3,
                        door: 0,
                        frame: chrome,
                        id: 6,
                    });
                }

                for (const s of [-1, 1]) {
                    box(metal, chrome, (w * 0.5 - 0.524) * s, 4.254, 0.258, 0.692, 8.117, 0.577);
                }
            }

            if (i === 7) {
                for (const edgeX of [-4.484, 4.379]) {
                    buildCladding(
                        builder,
                        edgeX,
                        0.667,
                        1.314,
                        -0.708,
                        11.616,
                        0xce_d0_d4,
                        1.46,
                        1.226,
                    );
                }

                buildCladding(builder, 0, 0.842, 4.641, 8.118, 12.729, 0xd3_d9_db, 1.207, 1.183);

                for (const s of [-1, 1]) {
                    box(metal, chrome, 2.218 * s, 4.048, 0.635, 0.194, 8.383, 0.405);
                }

                box(metal, ink, 0, 12.746, 0.455, 4.799, 0.158, 0.946);
                box(metal, chrome, 0, 12.002, -0.136, 4.633, 1.454, 0.26);
            }

            if (w > 9) {
                for (let j = -1; j <= 1; j++) {
                    box(
                        metal,
                        ivory,
                        j * 1.442,
                        9.693,
                        i === 7 ? 0.928 : 0.072,
                        0.605,
                        1.188,
                        0.141,
                    );

                    box(
                        builder.glass,
                        0x43_57_69,
                        j * 1.442,
                        9.691,
                        i === 7 ? 1.014 : 0.147,
                        0.482,
                        1.078,
                        0.047,
                    );
                }
            }
        });
    }

    // missing sides on either end of the arch leave room for the original vault and its lamps
    for (const s of [-1, 1]) {
        builder.pose(9.815, 0, s === 1 ? 11.671 : -1.813, s === 1 ? 0 : PI, () => {
            buildElevation(builder, {
                w: 7.632,
                base: 4.284,
                h: 7.127,
                tile: wallFinish.whitewash,
                width: 0,
                color: 0xc4_73_42,
            });

            buildCladding(builder, 0, 0.198, 7.6, 4.328, 5.53, 0xa6_4e_36, 2.166, 1.222);

            buildShopBay(builder, 0, 0.117, 6.427, 5.924, 2.272, {
                n: 4,
                frame: chrome,
                transom: 1.726,
                id: 6,
            });

            for (const q of [-1, 1]) {
                let signOffset;

                if (s === 1) {
                    signOffset = q > 0 ? 3.381 : 3.072;
                } else {
                    signOffset = q > 0 ? 3.072 : 3.381;
                }

                const x = q * signOffset;
                box(builder.matte, 0xa5_59_42, x, 2.141, 0.089, 0.985, 4.567, 0.392);
                box(builder.matte, 0xbb_af_76, x, 0.548, 0.109, 1.002, 1.479, 0.419);
            }

            box(metal, ink, 0, 11.418, 0.025, 7.644, 0.137, 0.172);
        });
    }
};
