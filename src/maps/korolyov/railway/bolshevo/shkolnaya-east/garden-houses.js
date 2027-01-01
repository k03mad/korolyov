import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildCountryDoor,
    buildCountryWindow,
} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {
    buildGardenWalls,
    buildGardenMansard,
} from '../../../streets/1-y-grazhdansky/garden-houses.js';
import {buildGable} from '../school-quarter/grazhdanskaya.js';

const {PI} = Math;
const iron = 0x59_46_3d;
const zinc = 0x93_9d_a9;
const slate = 0x69_6b_69;
const white = 0xe6_e1_d7;
const brown = 0x6a_48_36;
const red = 0x90_42_37;
const peach = 0xbc_67_59;

// из-за кирпичной пристройки видны ломаный фронтон и красная кровля задней части
export const buildShkolnaya14 = (builder, {w, l, height: h}) => {
    const {box, metal, matte, pose} = builder;
    const siding = 0xbd_ae_9c;
    const back = 4.308;
    const length = w - back;
    buildGardenWalls(builder, w, l, h, siding);

    pose(back * 0.5, 0, 0, PI * 0.5, () =>
        buildGardenMansard(
            builder,
            l + 0.764,
            length,
            h - 0.188,
            h + 2.199,
            h + 3.41,
            siding,
            0xb7_bb_b9,
            white,
        ),
    );

    pose(-length * 0.5, 0, 0, 0, () => {
        buildGabledRoof(builder, back + 0.433, l + 0.482, h - 0.157, h + 2.641, red, white, false);

        pose(-back * 0.5, 0, 0, PI * 0.5, () => {
            buildGable(builder, l, h, h + 2.641, siding, wallFinish.siding);
            buildCountryWindow(builder, 0, 4.528, 0.054, 1.31, 1.11);
            buildCountryDoor(builder, 0.854, 0x64_50_40, red);
            buildCountryWindow(builder, -1.811, 1.93, 0.058, 1.449, 1.392);
        });
    });

    pose(w * 0.5, 0, 0, -PI * 0.5, () => {
        buildCountryWindow(builder, 0.087, 4.945, 0.061, 1.447, 1.354);
        buildCountryWindow(builder, -1.57, 2.1, 0.059, 1.324, 1.473);
        buildCountryWindow(builder, 1.373, 2.1, 0.059, 1.324, 1.473);
        box(metal, white, 0, h - 0.154, 0.29, l + 0.693, 0.139, 0.118);
    });

    for (const dir of [-1, 1]) {
        pose(0, 0, dir * l * 0.5, dir === 1 ? 0 : PI, () => {
            for (const x of [-4.855, -1.23, 1.578, 4.866]) {
                buildCountryWindow(builder, x * dir, 1.942, 0.048, 1.491, 1.546);
            }

            box(matte, white, -dir * (w * 0.5 - back), 1.861, 0.061, 0.125, 3.54, 0.12);
            box(metal, slate, w * 0.453, 1.6, 0.165, 0.113, 3.463, 0.121);
        });
    }
};

const buildBrokenSlope = (builder, width, depth, base, knee, opening) => {
    const {box, metal, matte, skin, level, rod} = builder;
    const reach = depth * 0.5 + 0.476;
    const inset = 1.177;
    const half = width * 0.5 + 0.476;

    const point = (side, t) => [
        side * (half - t * inset),
        base + t * (knee - base),
        reach - t * inset,
    ];

    const left = opening ? opening - 0.5 * 4.348 : 0;
    const right = opening ? opening + 0.5 * 4.348 : 0;
    const ridge = reach - inset;

    if (opening) {
        const u = [left, base, reach],
            v = [right, base, reach];

        const cut = (x, t) => [x, base + t * (knee - base), reach - t * inset];
        const upper = 0.864;

        skin(metal, zinc, [
            [point(-1, 0), u],
            [point(-1, 1), cut(left, 1)],
        ]);

        skin(metal, zinc, [
            [v, point(1, 0)],
            [cut(right, 1), point(1, 1)],
        ]);

        skin(metal, zinc, [
            [cut(left, upper), cut(right, upper)],
            [cut(left, 1), cut(right, 1)],
        ]);

        for (const [x, side] of [
            [left, -1],
            [right, 1],
        ]) {
            skin(
                matte,
                iron,
                [
                    [
                        [x, base, ridge],
                        [x, base, reach],
                    ],
                    [[x, knee, ridge], cut(x, upper)],
                ],
                side > 0,
            );

            rod(metal, slate, cut(x, 0), cut(x, upper), 0.079);
        }

        box(matte, brown, opening, (base + knee) * 0.5, ridge - 0.021, 4.35, knee - base, 0.254);

        for (const x of [opening - 1.159, opening + 1.159]) {
            buildCountryWindow(builder, x, base + 1.096, ridge + 0.109, 1.079, 1.064, white, 1);
        }

        box(metal, slate, opening, base + 0.102, reach - 0.307, 4.726, 0.092, 2.127, 0, 0.131);
    } else {
        skin(metal, zinc, [
            [point(-1, 0), point(1, 0)],
            [point(-1, 1), point(1, 1)],
        ]);
    }

    box(metal, slate, 0, base - 0.033, reach, 2 * half, 0.149, 0.106);
    rod(metal, slate, point(-1, 0), point(-1, 1), 0.101);
    level(185);

    for (let x = -half + 0.354; x < half; x += 0.548) {
        if (opening && x > left && x < right) {
            continue;
        }

        const t = Math.min(1, (half - Math.abs(x)) / inset);

        rod(
            metal,
            0x75_80_8a,
            [x, base, reach + 0.022],
            [x, base + t * (knee - base), reach - t * inset + 0.022],
            0.038,
        );
    }

    level();
};

// в скате со стороны гаражей окна отодвинуты за линию свеса
export const buildShkolnaya16A = (builder, {w, l, height: h}) => {
    const {box, metal, matte, level, pose, drum} = builder;
    const boards = 0x78_3c_31;
    const knee = h + 2.356;
    buildGardenWalls(builder, w, l, h, boards, wallFinish.timber);
    box(matte, brown, 0, h - 0.08, 0, w + 0.949, 0.213, l + 0.949);

    for (let i = 0; i < 4; i++) {
        const [width, depth] = i % 2 ? [l, w] : [w, l];

        pose(0, 0, 0, i * PI * 0.5, () => {
            buildBrokenSlope(builder, width, depth, h - 0.18, knee, [null, 0.023, 1.375, null][i]);

            pose(0, 0, depth * 0.5, 0, () => {
                if (i === 2) {
                    buildCountryDoor(builder, 2.671, 0x60_37_2a, slate);

                    for (const x of [-4.26, -1.815, 0.661]) {
                        buildCountryWindow(builder, x, 1.937, 0.055, 1.469, 1.563);
                    }
                } else {
                    for (const x of i === 1 ? [-4.236, 4.169] : [-3.755, -1.073, 1.326, 3.892]) {
                        buildCountryWindow(builder, x, 1.96, 0.053, 1.248, 1.492);
                    }
                }

                for (const s of [-1, 1]) {
                    box(
                        matte,
                        white,
                        s * (width * 0.5 - 0.046),
                        h * 0.477,
                        0.059,
                        0.14,
                        h + 0.159,
                        0.14,
                    );
                }
            });
        });
    }

    buildHippedRoof(builder, w - 2.354, l - 2.354, knee + 0.023, {
        hip: 4.765,
        lift: 2.688,
        tint: zinc,
        guards: false,
        flues: 0,
    });

    pose(-2.346, knee, 0, PI * 0.5, () => {
        box(matte, iron, 0, 1.811, -0.85, 1.744, 1.118, 2.074);
        buildGable(builder, 1.744, 2.363, 2.848, brown, wallFinish.timber);

        pose(0, 0, -0.851, PI * 0.5, () =>
            buildGabledRoof(builder, 2.225, 1.913, 2.299, 2.926, slate, zinc, false),
        );

        buildCountryWindow(builder, 0, 2.011, 0.209, 1.094, 0.413);
    });

    level(179);

    for (let i = 0; i < 9; i++) {
        const x = (i - 4) * 0.499;
        const z = l * 0.5 - 0.737;

        builder.rod(
            metal,
            0x73_7d_87,
            [x, knee + 0.105, z],
            [x * 0.143, knee + 2.681, 0.284],
            0.043,
        );

        builder.rod(
            metal,
            0x73_7d_87,
            [x, knee + 0.105, -z],
            [x * 0.143, knee + 2.681, -0.284],
            0.043,
        );
    }

    level();
    drum(metal, zinc, -w * 0.5 - 0.833, 4.833, 0.359, 0.133, 3.036, 0.133, 12);
    drum(metal, slate, -w * 0.5 - 0.833, 6.346, 0.359, 0.194, 0.118, 0.218, 12);
};

export const buildShkolnaya16 = (builder, {w, l, height: h}) => {
    const {box, metal, matte, level, pose, rod} = builder;
    const pine = 0xbd_8d_50;
    const high = h + 1.949;
    const peak = h + 3.516;
    buildGardenWalls(builder, w, l, h, 0x96_4e_38, wallFinish.timber);
    box(matte, pine, 0, (high + h) * 0.5, 0, w - 0.11, high - h, l - 0.083);
    buildGabledRoof(builder, w + 0.779, l + 0.789, high - 0.196, peak, zinc, white, false);

    for (const dir of [-1, 1]) {
        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            buildGable(builder, l, high, peak, pine, wallFinish.timber);
            box(metal, 0x84_6e_56, 0, h - 0.049, 0.409, l + 0.257, 0.104, 1.197, 0, 0.197);

            if (dir === 1) {
                buildCountryDoor(builder, -2.142, 0x6d_44_2f, zinc);
                buildCountryWindow(builder, -0.269, 1.934, 0.061, 1.294, 1.426, pine);
                buildCountryWindow(builder, -2.546, 4.582, 0.037, 1.335, 1.28);
                buildCountryWindow(builder, 2.012, 4.602, 0.047, 2.883, 1.333, 0xc3_94_5e, 3);
                box(matte, pine, 1.941, 5.981, 0.072, 1.337, 1.016, 0.246);
                buildCountryWindow(builder, 1.942, 6.072, 0.232, 0.668, 0.479);

                pose(1.942, 0, -0.331, PI * 0.5, () =>
                    buildGabledRoof(builder, 1.689, 1.714, 6.485, 6.916, zinc, iron, true),
                );
            } else {
                for (const x of [-3.649, -0.196, 3.396]) {
                    buildCountryWindow(builder, x, 1.874, 0.052, 1.43, 1.395, pine);
                    buildCountryWindow(builder, x, 4.679, 0.052, 1.326, 1.289);
                }
            }

            level(153);

            for (let i = 0; i < 17; i++) {
                const x = (i - 8) * 0.127;
                box(matte, 0x9a_70_44, x, 4.493, 0.043, 0.115, 1.903, 0.04);
            }

            level();
        });

        pose(0, 0, dir * l * 0.5, dir === 1 ? 0 : PI, () => {
            for (const x of [-4.797, -1.682, 1.554, 4.64]) {
                buildCountryWindow(builder, x, 1.961, 0.067, 1.365, 1.545, pine);
                buildCountryWindow(builder, x, 4.593, 0.051, 1.47, 1.146, white);
            }

            box(metal, slate, 0, h - 0.103, 0.383, w + 0.659, 0.097, 1.388, 0, 0.158);
            level(168);

            for (let i = 0; i < 14; i++) {
                const y = 0.44 + 0.218 * i;

                rod(
                    matte,
                    i % 4 ? 0x8e_46_32 : 0x9b_54_3d,
                    [-w * 0.5 - 0.088, y, 0.013],
                    [w * 0.5 + 0.088, y, 0.013],
                    0.193,
                    0.185,
                    10,
                );
            }

            level();
        });
    }
};

export const buildSalmonWing = (builder, {w, l, height: h}) => {
    const {box, metal, pose} = builder;
    buildGardenWalls(builder, w, l, h, peach, wallFinish.stucco);

    buildHippedRoof(builder, w, l, h, {
        hip: 4.624,
        lift: 2.678,
        tint: zinc,
        guards: false,
        flues: 1,
    });

    for (const dir of [-1, 1]) {
        pose(0, 0, dir * l * 0.5, dir > 0 ? 0 : PI, () => {
            for (const x of [-4.175, -1.418, 4.421]) {
                buildCountryWindow(builder, x, 1.988, 0.048, 1.419, 1.479);
            }

            if (dir < 0) {
                buildCountryDoor(builder, 1.321, brown, zinc);
            } else {
                buildCountryWindow(builder, 1.344, 1.988, 0.052, 1.169, 1.534);
            }
        });

        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            buildCountryWindow(builder, 0.202, 2.579, 0.052, 0.819, 0.797);
            box(metal, zinc, l * 0.5 - 0.245, 1.864, 0.129, 0.124, 3.834, 0.133);
        });
    }
};
