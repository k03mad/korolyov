import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGarageDoors} from '../../../../city/architecture/garage-doors.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildRoadSignGroup} from '../../../../city/roads/restriction-signs.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';

import {clinicOrigin, clinicSideDoor, clinicBackGate, clinicNoStop} from './clinic-plan.js';

const dark = 0x4c_42_3c;
const buff = 0xd8_b4_77;
const zinc = 0x90_90_8b;
const plaster = 0xd4_cd_b8;
const terracotta = 0x9b_5d_47;
const halfTurn = Math.PI * 0.5;

const buildWindowGrille = (builder, x, y, w, h) => {
    const {box, metal, level} = builder;
    level(154);

    for (const dir of [-1, 1]) {
        box(metal, dark, x + dir * w * 0.5, y, 0.093, 0.047, h + 0.089, 0.048);
        box(metal, dark, x, y + dir * h * 0.5, 0.093, w, 0.047, 0.048);
    }

    const n = Math.ceil(w / 0.149);

    for (let i = 1; i < n; i++) {
        box(metal, dark, x + w * (i / n - 0.5), y, 0.101, 0.017, h, 0.021);
    }

    box(metal, dark, x, y - 0.215, 0.098, w, 0.034, 0.048);
    level();
};

const buildFireEscape = (builder, base) => {
    const {box, metal, rod, line, level} = builder;
    const oxide = 0x66_45_33;
    const landing = 3.372;
    box(metal, 0x55_38_2d, 0, landing + 1.106, 0.037, 1.176, 2.214, 0.073);
    box(metal, 0xb8_89_59, 0, landing + 1.07, 0.084, 1.017, 2.116, 0.069);
    box(metal, oxide, 0, landing - 0.065, 0.498, 1.249, 0.137, 1.014);

    for (const s of [-1, 1]) {
        const x = s * 0.581;
        rod(metal, dark, [x, landing - 0.083, 0.967], [x, base - 0.07, 2.471], 0.093, 0.138);

        line(
            metal,
            oxide,
            [
                [x, landing, 0.063],
                [x, landing + 1, 0.063],
                [x, landing + 1, 0.986],
                [x, landing, 0.986],
            ],
            0.052,
            0.051,
        );

        rod(metal, oxide, [x, landing + 0.519, 0.063], [x, landing + 0.519, 0.986], 0.043, 0.042);
        rod(metal, oxide, [x, landing + 1, 0.986], [x, base + 0.934, 2.492], 0.046, 0.048);
        rod(metal, oxide, [x, base + 0.935, 2.493], [x, base - 0.043, 2.493], 0.045, 0.045);
    }

    level(184);

    for (let j = 1; j <= 14; j++) {
        box(
            metal,
            oxide,
            0,
            landing + ((base - landing) * j) / 15,
            0.967 + (1.511 * j) / 15,
            1.109,
            0.063,
            0.176,
        );
    }

    level();
};

const buildDepot = (builder, building) => {
    const {box, metal, pose, level} = builder;
    const top = 6.835;

    tracedWalls(
        builder,
        building,
        top,
        buff,
        (i, w, y) => {
            const end = i % 2 === 1;
            const n = end ? 1 : 4;
            const width = end ? 0 : 1.829;

            buildElevation(builder, {
                w,
                z: 0.031,
                h: 3.294,
                base: 0.178,
                rows: 1,
                width: 0,
                tile: wallFinish.silicate,
                color: buff,
            });

            buildElevation(builder, {
                w,
                z: 0.031,
                h: 3.225,
                base: 3.472,
                n,
                width,
                height: 1.641,
                tile: wallFinish.silicate,
                kind: wallStyle.transom,
                color: 0xdf_bf_8b,
            });

            if (!end) {
                for (let k = 0; k < n; k++) {
                    const x = w * ((k + 0.5) / n - 0.5);
                    buildWindowGrille(builder, x, 5.084, width, 1.641);
                    box(metal, zinc, x, 4.225, 0.101, width + 0.141, 0.077, 0.196);
                }
            }

            box(builder.brick, 0x9e_6b_42, 0, 6.608, 0.052, w + 0.091, 0.102, 0.127);
            box(builder.brick, 0xb8_88_52, 0, 6.735, 0.067, w + 0.156, 0.118, 0.217);
            box(metal, dark, 0, top, 0.079, w + 0.199, 0.11, 0.247);

            if (i === 2) {
                pose(-4.825, y, 0.035, 0, () =>
                    buildGarageDoors(builder, 3.257, 2.734, 0x77_57_42, 1, false),
                );
            }

            if (i !== 3) {
                return;
            }

            pose(1.758, 0, 0, 0, () => buildFireEscape(builder, y));
            // вытяжной короб у угла над лестницей
            const x = -2.476;
            box(metal, 0xc0_94_54, x, 5.369, 0.283, 0.532, 5.082, 0.511);
            box(metal, dark, x, 7.931, 0.287, 0.714, 0.089, 0.709);
            level(172);

            for (let k = 0; k < 6; k++) {
                box(metal, 0x80_54_35, x, 3.159 + k * 0.803, 0.291, 0.562, 0.06, 0.577);
            }

            builder.rod(metal, dark, [x, 2.35, 0.034], [x, 2.959, 0.532], 0.053, 0.052);
            level();
        },
        dark,
    );
};

const buildBrickWing = (builder, building) => {
    const {box, metal, pose} = builder;

    tracedWalls(
        builder,
        building,
        7.239,
        plaster,
        (i, w, y) => {
            const side = i === 7;
            const n = side ? 6 : Math.max(1, Math.floor(w / 3.37));
            const red = i > 0 && i !== 6 && i !== 7;
            const door = i === 0 || i === 7;

            buildElevation(builder, {
                w,
                z: 0.032,
                base: 0.287,
                h: 3.246,
                n,
                width: door ? 0 : 1.52,
                height: 1.577,
                tile: red ? wallFinish.brick : wallFinish.weathered,
                color: red ? 0xbc_73_4e : 0xc2_af_92,
            });

            if (door) {
                const x = i === 0 ? -0.352 : -5.164;

                pose(x, y, 0.031, 0, () =>
                    buildGarageDoors(builder, 1.763, 2.426, 0x61_53_4c, 2, false),
                );

                box(metal, zinc, x, y + 2.538, 0.484, 2.413, 0.156, 1.038, 0, 0.117);
            }

            casements(builder, 0, 0.044, w, 1, {
                n,
                base: 3.536,
                h: 3.389,
                width: 1.712,
                height: 1.745,
                cap: 0.219,
                tile: wallFinish.silicate,
                tint: 0xdc_c6_a6,
                plinth: 0,
                seed: i * 0.688,
            });

            for (let j = 0; j < n; j++) {
                buildWindowGrille(builder, w * ((j + 0.5) / n - 0.5), 5.226, 1.725, 1.75);
            }

            if (i === 0 || i === 7 || i === 3) {
                buildRainPipe(builder, -w * 0.5 + 0.296, 7.193, 0.153);
            }
        },
        zinc,
    );

    const roof = (x, z, a, w, l, y, h) => {
        const [u, v] = builder.f.local(clinicOrigin[0] + x, clinicOrigin[1] + z);

        pose(u, 0, v, a - builder.f.a, () =>
            buildHippedRoof(builder, w, l, y, {
                hip: Math.min(w * 0.41, 4.39),
                lift: h,
                guards: false,
                tint: 0x9e_a6_aa,
                flues: 0,
            }),
        );
    };

    roof(29.973, -0.32, halfTurn - 0.013, 24.073, 13.153, 7.236, 1.513);
    roof(38.236, -2.047, 0.005, 11.311, 7.923, 7.245, 0.97);
};

const dormer = builder => {
    const {skin, metal, matte, rod, box, level} = builder;

    skin(matte, dark, [
        [
            [-0.729, 0, 0],
            [0.729, 0, 0],
        ],
        [
            [0, 1.142, 0],
            [0, 1.142, 0],
        ],
    ]);

    for (const s of [-1, 1]) {
        const foot = [s * 0.793, -0.033, 0.048];
        const top = [0, 1.241, 0.048];
        rod(metal, terracotta, foot, top, 0.131, 0.168);

        skin(metal, terracotta, [
            [foot, top],
            [
                [s * 0.763, -0.036, -3.912],
                [0, 1.237, -3.912],
            ],
        ]);
    }

    level(206);

    for (let i = 0; i < 6; i++) {
        box(metal, 0x71_62_51, 0, 0.074 + i * 0.152, 0.017, 1.255 - i * 0.178, 0.045, 0.086);
    }

    level();
};

const buildOldWing = (builder, building) => {
    const {box, metal, matte, pose, level} = builder;
    const top = 4.313;

    tracedWalls(
        builder,
        building,
        top,
        plaster,
        (i, w) => {
            const north = i === 4;
            const west = i === 1;
            const end = north || west;
            const n = end ? 3 : Math.max(1, Math.floor(w / 3.205));

            buildElevation(builder, {
                w,
                z: 0.033,
                h: top - 0.29,
                base: 0.29,
                width: 0,
                tile: north ? wallFinish.flaking : wallFinish.weathered,
                color: plaster,
            });

            box(matte, 0xc0_b7_9e, 0, top - 0.179, 0.032, w + 0.12, 0.227, 0.268);
            box(metal, terracotta, 0, top + 0.036, 0.123, w + 0.493, 0.118, 0.49);

            // окна на северном и западном торцах заложены
            for (let k = 0; k < n; k++) {
                if (west && k === 0) {
                    continue;
                }

                const x = west ? (k - 1) * 2.182 : w * ((k + 0.5) / n - 0.5);
                const opening = west && k === 1 ? 1.633 : 1.074;
                const width = north ? 1.812 : opening;
                box(matte, 0x68_5e_4d, x, 2.284, 0.038, width + 0.101, 2.014, 0.055);
                box(matte, north ? 0xe6_e3_dc : 0xc2_b8_a4, x, 2.259, 0.062, width, 1.963, 0.06);
                level(249);

                for (const s of [-1, 1]) {
                    box(
                        matte,
                        plaster,
                        x + s * (width * 0.5 + 0.087),
                        2.256,
                        0.089,
                        0.151,
                        2.105,
                        0.141,
                    );
                }

                box(metal, zinc, x, 1.244, 0.123, width + 0.33, 0.077, 0.231);
                level();
            }

            if (end) {
                pose(0, 4.863, -1.052, 0, () => dormer(builder));
            }
        },
        terracotta,
    );

    const cover = (x, z, a, w, l, y, rise, hip) => {
        const [u, v] = builder.f.local(clinicOrigin[0] + x, clinicOrigin[1] + z);

        pose(u, 0, v, a - builder.f.a, () => {
            buildHippedRoof(builder, w, l, y, {
                hip,
                lift: rise,
                guards: false,
                tint: terracotta,
                flues: 0,
            });

            level(295);

            for (const dir of [-1, 1]) {
                const b = 0.5 * l + 0.457;

                for (let k = -w * 0.5 + 0.732; k < w * 0.5; k += 0.932) {
                    const d = Math.min(1, (w * 0.5 + 0.467 - Math.abs(k)) / hip);

                    builder.rod(
                        metal,
                        0x78_48_37,
                        [k, 0.081 + y, dir * b],
                        [k, y + 0.078 + rise * d, dir * b * (1 - d)],
                        0.026,
                        0.041,
                    );
                }
            }

            level();
        });
    };

    cover(-7.431, 52.373, -0.008, 48.361, 10.871, 4.319, 2.477, 5.673);
    cover(-9.882, 39.157, halfTurn - 0.011, 26.716, 12.453, 4.347, 2.633, 5.839);

    for (const [x, z] of [
        [-25.881, 55.601],
        [-17.876, 50.142],
        [5.914, 55.388],
        [-8.212, 37.433],
    ]) {
        const [u, v] = builder.f.local(clinicOrigin[0] + x, clinicOrigin[1] + z);
        box(builder.brick, 0x6a_45_38, u, 5.351, v, 0.583, 3.713, 0.678);
        box(metal, dark, u, 7.284, v, 0.731, 0.164, 0.823);
    }
};

const buildServiceHall = (builder, building) => {
    const {box, metal, pose} = builder;

    tracedWalls(
        builder,
        building,
        4.852,
        0xcf_bf_9c,
        (i, w, y) => {
            const short = i % 2 === 0;

            casements(builder, 0, 0.043, w, 1, {
                base: 0.496,
                n: short ? 3 : 7,
                h: 3.853,
                width: short ? 0 : 1.636,
                height: 1.228,
                tile: wallFinish.silicate,
                tint: 0xd9_c6_a6,
                cap: 0.434,
                pipe: true,
            });

            if (short) {
                for (const s of [-1, 1]) {
                    pose(s * 2.628, y, 0.043, 0, () =>
                        buildGarageDoors(builder, 3.496, 3.489, 0x64_66_66, 1, false),
                    );
                }
            }
        },
        zinc,
    );

    for (const x of [-6.031, 5.566]) {
        box(builder.concrete, 0xa0_99_8a, x, 5.185, -1.19, 1.872, 0.811, 1.429);
        box(metal, dark, x, 5.637, -1.19, 2.104, 0.125, 1.604);
    }
};

const buildWorkshops = (builder, building) => {
    const {box, metal, pose} = builder;

    tracedWalls(
        builder,
        building,
        7.615,
        buff,
        (i, w, y) => {
            const short = i % 2 === 0;
            const n = short ? 3 : 7;

            casements(builder, 0, 0.032, w, 1, {
                base: 3.972,
                h: 3.212,
                n,
                width: short ? 0 : 1.577,
                height: 1.588,
                tint: 0xd6_b3_87,
                tile: wallFinish.brick,
                plinth: 0,
                cap: 0.354,
            });

            buildElevation(builder, {
                w,
                z: 0.038,
                base: 0.249,
                h: 3.723,
                n,
                width: i === 3 ? 1.558 : 0,
                height: 1.694,
                color: 0xb1_70_58,
                tile: wallFinish.brick,
            });

            if (i === 1) {
                for (let k = 0; k < 4; k++) {
                    pose(-8.432 + k * 5.313, y, 0.045, 0, () =>
                        buildGarageDoors(builder, 3.839, 3.282, 0x99_48_34, k, false),
                    );
                }
            }

            if (!short) {
                buildRainPipe(builder, -w * 0.5 + 0.269, 7.481, 0.153);
            }

            box(metal, 0x88_6c_5f, 0, 3.921, 0.089, w + 0.082, 0.158, 0.186);
        },
        zinc,
    );
};

const buildVehicleBays = (builder, building) => {
    const {pose, box, metal} = builder;

    tracedWalls(
        builder,
        building,
        5.234,
        plaster,
        (i, w, y) => {
            buildElevation(builder, {
                w,
                z: 0.036,
                base: 0.288,
                h: 4.811,
                n: 7,
                width: i === 1 ? 1.56 : 0,
                height: 1.295,
                tile: wallFinish.whiteBrick,
                color: 0xdb_d0_b8,
            });

            if (i === 3) {
                for (let k = 0; k < 6; k++) {
                    pose(w * ((k + 0.5) / 6 - 0.5), y, 0.042, 0, () =>
                        buildGarageDoors(
                            builder,
                            3.773,
                            3.827,
                            k % 3 === 0 ? 0xa9_54_41 : 0x9a_47_38,
                            k,
                            false,
                        ),
                    );
                }
            }

            box(metal, 0x83_61_53, 0, 5.167, 0.075, w + 0.129, 0.181, 0.22);
        },
        dark,
    );
};

const buildClinicGates = builder => {
    const {drum, metal, box, pose, ground, level} = builder;
    buildRoadSignGroup(builder, [[...clinicNoStop, halfTurn, 'stop']]);
    const [x, z] = clinicSideDoor;

    for (const dir of [-1, 1]) {
        const v = z + dir * 0.748;
        drum(metal, 0xb5_43_31, x, ground(x, v) + 0.948, v, 0.079, 2.341, 0.077, 10);
    }

    const [gx, gz] = clinicBackGate;
    const u = gx + 0.142;
    const v = gz + 3.371;
    level(259);

    pose(u, ground(u, v), v, halfTurn + 0.087, () => {
        drum(metal, zinc, 0, 1.393, 0, 0.045, 3.071, 0.041, 10);

        pose(
            0,
            2.814,
            0.086,
            0,
            () => {
                drum(metal, 0xe2_dc_cf, 0, 0, 0, 0.383, 0.064, 0.383, 28);
                drum(metal, 0xbb_28_22, 0, 0.036, 0, 0.363, 0.021, 0.363, 28);
            },
            1,
            halfTurn,
        );

        box(builder.matte, 0xf5_f1_e6, 0, 2.814, 0.144, 0.528, 0.152, 0.025);
    });

    level();
};

export const registerClinicServices = (block, site, frame) => {
    block(5588, buildDepot);
    block(5092, buildBrickWing);
    block(5134, buildOldWing);
    block(5128, buildServiceHall);
    block(5095, buildWorkshops);
    block(5133, buildVehicleBays);
    site(frame(...clinicOrigin), buildClinicGates, 391, 102);
};
