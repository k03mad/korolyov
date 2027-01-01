import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {
    buildCountryHouse,
    buildCountryWindow,
    buildCountryDoor,
} from '../../../../city/architecture/country-house.js';
import {
    buildGabledRoof,
    buildWallMountedAcUnit,
} from '../../../../city/architecture/gabled-facades.js';

const {PI} = Math;
const ivory = 0xe7_e3_d8;
const grey = 0x94_99_9a;
const charcoal = 0x45_4b_4a;
const wood = 0x87_5b_40;
const cream = 0xd6_cb_b5;

export const buildGardenWalls = (builder, w, l, h, tint, material = wallFinish.siding) => {
    const {box, concrete, matte, pose} = builder;
    box(matte, tint, 0, h * 0.5 - 0.122, 0, w, h + 0.244, l);
    box(concrete, 0x88_83_78, 0, 0.094, 0, w + 0.12, 0.586, l + 0.12);

    for (let i = 0; i < 4; i++) {
        const [width, distance] = i % 2 ? [l, w] : [w, l];

        pose(0, 0, 0, PI * 0.5 * i, () => {
            buildElevation(builder, {
                w: width,
                z: distance * 0.5 + 0.019,
                base: 0.363,
                h: h - 0.359,
                width: 0,
                tile: material,
                color: tint,
            });

            if (material === wallFinish.siding || material === wallFinish.timber) {
                box(matte, tint, width * 0.5 - 0.034, h * 0.5, distance * 0.5, 0.135, h, 0.114);
            }
        });
    }
};

// у двух мансард и у кирпичного гаража ломаные скаты с коротким коньком
export const buildGardenMansard = (
    builder,
    w,
    l,
    h,
    knee,
    peak,
    tone,
    roof,
    fascia,
    tile = wallFinish.siding,
) => {
    const {box, metal, level, rod} = builder;

    const run = w * 0.5,
        shoulder = run * 0.731;

    const profile = [
        [-run, h],
        [-shoulder, knee],
        [0, peak],
        [shoulder, knee],
        [run, h],
    ];

    for (const dir of [-1, 1]) {
        const end = l * 0.5 * dir;

        builder.pose(0, 0, end, dir > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w: 2 * run,
                base: h - 0.048,
                h: knee - h + 0.048,
                width: 0,
                tile,
                color: tone,
                topInset: run - shoulder,
            });

            buildElevation(builder, {
                w: 2 * shoulder,
                base: knee,
                h: peak - knee,
                width: 0,
                tile,
                color: tone,
                topInset: shoulder - 0.001,
            });
        });
    }

    for (let i = 1; i < profile.length; i++) {
        const [x, y] = profile[i - 1],
            [u, v] = profile[i];

        const len = Math.hypot(u - x, v - y);
        const angle = Math.atan2(v - y, u - x);

        box(
            metal,
            roof,
            (x + u) * 0.5,
            (y + v) * 0.5 + 0.063,
            0,
            len + 0.131,
            0.14,
            l + 0.64,
            0,
            0,
            angle,
        );

        for (const z of [-1, 1]) {
            const p = (l * 0.5 + 0.339) * z;
            rod(metal, fascia, [x, y, p], [u, v, p], 0.156, 0.116);
        }

        level(177);
        const n = Math.ceil(l / 0.852);

        for (let j = 1; j <= n; j++) {
            const t = l * ((j - 0.5) / n - 0.5);

            box(
                metal,
                roof,
                (x + u) * 0.5,
                (y + v) * 0.5 + 0.128,
                t,
                len + 0.073,
                0.071,
                0.032,
                0,
                0,
                angle,
            );
        }

        level();
    }

    box(metal, fascia, 0, peak + 0.108, 0, 0.18, 0.093, l + 0.766);
};

const flue = (builder, x, z, top) => {
    builder.drum(builder.metal, grey, x, (top + 3) * 0.5, z, 0.201, top - 3, 0.201, 12);
    builder.drum(builder.metal, charcoal, x, top + 0.036, z, 0.33, 0.109, 0.33, 12);
};

export const buildLeanRoof = (builder, w, l, h, angle, tone, fascia = tone) => {
    const {box, metal, level} = builder;
    const length = (l + 0.298) / Math.cos(angle);
    const slope = Math.tan(angle);
    const rise = Math.abs(slope) * l;
    const y = h + rise * 0.5;

    // оба торца и высокая кромка закрывают просвет над стенами при любом направлении ската
    const end = l * 0.5;

    for (const dir of [-1, 1]) {
        const x = dir * (w * 0.5 - 0.011);

        builder.skin(
            builder.matte,
            fascia,
            [
                [
                    [x, h - 0.055, -end],
                    [x, h - 0.055, end],
                ],
                [
                    [x, y + end * slope, -end],
                    [x, y - end * slope, end],
                ],
            ],
            dir > 0,
        );
    }

    box(
        builder.matte,
        fascia,
        0,
        y - 0.024,
        -Math.sign(angle) * (end - 0.043),
        w - 0.023,
        rise + 0.048,
        0.088,
    );

    box(metal, tone, 0, y, 0, w + 0.321, 0.114, length, 0, angle);
    level(175);
    const n = Math.ceil(w / 0.388);

    for (let i = 0; i < n; i++) {
        box(metal, tone, ((i + 0.5) / n - 0.5) * w, y + 0.066, 0, 0.039, 0.037, length, 0, angle);
    }

    level();
};

// под белой обшивкой дома 11 видна граница между мансардой и боковой пристройкой
const buildWhiteHouse = builder => {
    const {box, metal, matte, pose} = builder;

    pose(2.007, 0, 0, 0, () => {
        buildGardenWalls(builder, 7.344, 12.531, 3.575, ivory);
        buildGardenMansard(builder, 7.583, 12.731, 3.507, 5.484, 6.949, ivory, 0xa2_a2_9c, wood);

        for (const s of [-1, 1]) {
            pose(0, 0, s * 6.265, s === 1 ? 0 : PI, () => {
                for (const x of [-1.612, 1.361]) {
                    buildCountryWindow(builder, x, 1.974, 0.025, 1.446, 1.545);
                }

                box(matte, wood, 0, 5.917, 0.147, 0.374, 0.491, 0.072);

                for (const x of [-3.514, 3.514]) {
                    box(matte, wood, x, 1.815, 0.068, 0.187, 3.613, 0.078);
                }
            });
        }

        // заменённая полоса на западном скате
        box(metal, 0x9d_5d_42, -1.392, 6.343, 1.463, 3.038, 0.052, 2.073, 0, 0, 0.487);
        flue(builder, -2.842, 1.202, 7.076);
    });

    pose(7.741, 0, 0, 0, () => {
        buildGardenWalls(builder, 4.163, 12.532, 3.528, 0xe3_db_c8);

        pose(0, 0, 6.268, 0, () =>
            buildCountryWindow(builder, 0.087, 1.824, 0.036, 2.197, 1.68, ivory, 3),
        );

        pose(2.079, 0, 0, -PI * 0.5, () => {
            for (const x of [-4.713, 2.348, 4.641]) {
                buildCountryWindow(builder, x, 1.825, 0.02, 1.405, 1.388);
            }

            buildCountryDoor(builder, -1.476);
        });

        pose(0, 0, 0, -PI * 0.5, () => buildLeanRoof(builder, 12.912, 4.591, 3.489, 0.206, grey));
    });

    pose(-5.747, 0, 0.101, 0, () => {
        buildGardenWalls(builder, 8.187, 8.09, 2.676, 0x85_73_60, wallFinish.timber);
        pose(0, 0, 0, PI * 0.5, () => buildLeanRoof(builder, 8.297, 8.328, 2.659, 0.146, grey));

        for (const x of [-2.145, 1.393]) {
            buildCountryWindow(builder, x, 1.638, 4.067, 1.294, 1.142);
        }
    });

    builder.rod(metal, charcoal, [6.089, 3.313, 6.274], [6.152, 4.582, 6.865], 0.07);
    builder.orb(matte, ivory, 6.153, 4.538, 6.897, 0.424, 0.419, 0.107, 12, 0);
    builder.rod(metal, grey, [6.124, 4.247, 6.972], [6.125, 4.593, 7.302], 0.044);
};

// дом 12 смотрит на переулок зелёным фронтоном с кондиционером
const buildGreenHouse = builder => {
    const {box, metal, matte, pose, level} = builder;
    const green = 0x5d_af_9d;
    const trim = 0x2a_63_51;

    pose(0, 0, 2.279, PI * 0.5, () => {
        buildGardenWalls(builder, 6.471, 12.91, 3.54, green, wallFinish.timber);

        buildGardenMansard(
            builder,
            6.61,
            12.952,
            3.526,
            5.593,
            6.424,
            0x4c_9c_85,
            0xb7_bc_be,
            trim,
        );

        pose(0, 0, 6.498, 0, () => {
            for (const x of [-1.457, 1.053]) {
                buildCountryWindow(builder, x, 1.944, 0.03, 1.182, 1.506);
            }

            buildCountryWindow(builder, 0.018, 4.75, 0.026, 1.007, 1.248);
            buildWallMountedAcUnit(builder, -0.991, 4.873, 0.042);
            box(matte, trim, 0, 3.68, 0.041, 6.534, 0.281, 0.209);
            box(metal, green, 0, 3.498, 0.263, 6.711, 0.087, 0.552, 0, 0.41);
            builder.orb(metal, trim, 0, 5.879, 0.073, 0.097, 0.097, 0.045, 7, 0);
            level(174);

            for (const dir of [-1, 1]) {
                for (let i = 0; i < 5; i++) {
                    const v = dir * (1.304 + i * 0.194);

                    builder.rod(
                        matte,
                        trim,
                        [v, 3.861, 0.075],
                        [v + 0.73 * dir, 4.632, 0.075],
                        0.027,
                    );
                }
            }

            level();
        });

        pose(3.235, 0, 0, -PI * 0.5, () => {
            for (const x of [-4.861, -1.759, 1.22, 4.689]) {
                buildCountryWindow(builder, x, 1.895, 0.039, 1.21, 1.58);
            }
        });

        pose(-3.235, 0, 0, PI * 0.5, () => {
            buildCountryWindow(builder, 2.172, 1.842, 0.037, 1.219, 1.407);
            buildCountryDoor(builder, 4.572);
        });

        flue(builder, -1.98, 4.076, 6.804);
    });

    pose(-3.87, 0, -3.22, PI * 0.5, () => {
        buildGardenWalls(builder, 4.578, 5.16, 3.091, 0xd1_bc_9b);

        pose(0, 0, 2.589, 0, () => {
            buildCountryWindow(builder, 0.294, 1.827, 0.03, 2.048, 1.394, ivory, 3);
            box(metal, grey, 1.171, 3.013, 0.891, 6.93, 0.107, 2.029, 0, 0.181);
            box(metal, 0x89_60_44, -0.743, 3.077, 0.768, 0.812, 0.025, 1.485, 0, 0.181);

            for (const x of [-2.12, 4.444]) {
                box(metal, trim, x, 1.403, 1.819, 0.079, 2.906, 0.071);
            }
        });

        pose(0, 0, 0, -PI * 0.5, () => buildLeanRoof(builder, 5.47, 4.774, 3.108, -0.249, grey));
    });

    builder.rod(metal, charcoal, [-6.691, 2.78, -1.367], [-6.691, 5.601, -1.367], 0.048);
    box(metal, grey, -6.692, 5.647, -1.368, 0.728, 0.044, 0.055);
};

const buildBlueHouse = builder => {
    const tint = 0x40_68_8a;
    const {pose, box, matte} = builder;

    pose(-2.362, 0, -0.867, 0, () => {
        buildGardenWalls(builder, 8.904, 11.02, 3.221, tint, wallFinish.timber);
        buildGabledRoof(builder, 9.394, 11.495, 3.256, 5.935, 0x88_84_73, tint);

        pose(-4.451, 0, 0, PI * 0.5, () => {
            for (const x of [-3.883, -1.571, 1.169]) {
                buildCountryWindow(builder, x, 1.781, 0.035, 1.324, 1.584, cream);
            }

            buildCountryDoor(builder, 3.71, 0x44_73_63);
            box(matte, 0x56_9d_87, 0, 3.135, 0.173, 11.172, 0.237, 0.305);
            box(matte, cream, 0, 4.217, 0.276, 0.598, 0.723, 0.062);
            box(matte, charcoal, 0, 4.217, 0.315, 0.512, 0.614, 0.047);
        });

        for (const z of [-5.508, 5.508]) {
            pose(0, 0, z, z < 0 ? PI : 0, () => {
                for (const x of [-2.845, 0.105, 2.733]) {
                    buildCountryWindow(builder, x, 1.893, 0.034, 1.284, 1.422, cream);
                }
            });
        }
    });

    pose(4.44, 0, 1.399, 0, () => {
        buildGardenWalls(builder, 4.734, 9.941, 2.899, 0x96_a6_a5);
        pose(0, 0, 0, -PI * 0.5, () => buildLeanRoof(builder, 10.313, 4.901, 2.859, 0.152, grey));
        buildCountryWindow(builder, 0.202, 1.786, 4.997, 1.676, 1.222);
    });
};

const buildBrickGarage = (builder, {w, l}) => {
    const {pose, box, metal, matte, level} = builder;
    const trim = 0x50_3a_31;
    const brick = 0xfe_ca_87;
    buildGardenWalls(builder, w, l, 2.947, brick, wallFinish.brick);

    pose(0, 0, 0, PI * 0.5, () => {
        buildGardenMansard(
            builder,
            l + 0.13,
            w + 0.188,
            2.972,
            3.78,
            4.394,
            brick,
            0x73_4b_3d,
            trim,
            wallFinish.brick,
        );

        pose(0, 0, w * 0.5, 0, () => {
            box(matte, 0xb9_6b_45, 0, 2.793, 0.089, l + 0.098, 0.116, 0.173);
            box(metal, 0x79_35_30, 0, 2.452, 0.082, 3.19, 0.102, 0.107);

            for (const s of [-1, 1]) {
                box(
                    metal,
                    s < 0 ? 0x8e_39_31 : 0x9e_46_3a,
                    s * 0.714,
                    1.191,
                    0.086,
                    1.411,
                    2.401,
                    0.092,
                );
            }

            level(128);

            for (const y of [0.492, 1.965]) {
                for (const s of [-1, 1]) {
                    box(metal, trim, s * 1.418, y, 0.159, 0.059, 0.183, 0.076);
                }
            }

            box(metal, trim, 0.118, 1.259, 0.155, 0.171, 0.067, 0.053);
            level();
        });

        box(metal, trim, -2.974, 2.713, 2.205, 1.673, 0.094, 6.99, 0, 0, 0.252);
    });
};

export const buildGardenStore = (builder, w, l, h, tint, roof) => {
    const {box, metal} = builder;
    box(builder.corrugated, tint, 0, h * 0.5 - 0.165, 0, w, h + 0.322, l);
    buildLeanRoof(builder, w, l, h, 0.072, roof, tint);
    box(metal, charcoal, w * 0.174, 1.049, l * 0.5, 1.231, 2.138, 0.108);
    box(metal, tint, w * 0.174, 1.033, l * 0.5 + 0.058, 1.158, 2.097, 0.092);

    for (const s of [-1, 1]) {
        box(metal, charcoal, s * w * 0.492, h * 0.5, l * 0.5, 0.111, h, 0.127);
    }
};

const buildGardenBrickShed = (builder, {w, l}) => {
    buildGardenWalls(builder, w, l, 2.542, 0xc3_b6_98, wallFinish.whiteBrick);
    buildLeanRoof(builder, w, l, 2.537, 0.05, 0x98_57_42);

    for (const x of [-1.987, 1.713]) {
        builder.box(builder.matte, charcoal, x, 2.163, l * 0.5 + 0.027, 0.217, 0.254, 0.103);
    }

    builder.box(builder.metal, 0x68_56_42, w * 0.5, 1.029, 0.882, 0.113, 2.108, 1.363);
};

export const registerGrazhdanskyHouses = block => {
    block(5970, buildWhiteHouse, -PI * 0.5, 529);
    block(5959, buildGreenHouse, PI, 512);
    block(5926, buildBlueHouse, PI * 0.5, 514);
    block(5960, buildBrickGarage, PI, 412);
    block(5958, buildGardenBrickShed, PI, 387);

    block(
        5823,
        (builder, building) =>
            buildCountryHouse(builder, building, {
                turn: 0,
                front: [-6.49, -4.114, -1.713, 1.162, 3.814],
                door: 6.472,
                side: 2,
                axis: true,
                loft: 0,
                rise: 2.144,
                roof: 0x80_7d_74,
                color: 0xbb_af_96,
                tile: wallFinish.timber,
                trim: 0x9e_91_77,
            }),
        0,
        518,
    );

    for (const [id, tint, roof] of [
        [5967, 0x91_7f_62, grey],
        [5968, 0x82_73_65, 0x89_85_77],
        [5969, 0x91_8c_78, grey],
    ]) {
        block(id, (b, {w, l, height}) => buildGardenStore(b, w, l, height, tint, roof), 0, 329);
    }
};
