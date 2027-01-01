import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildCountryDoor,
    buildCountryHouse,
    buildCountryWindow,
} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildGardenWalls, buildLeanRoof} from '../../../streets/1-y-grazhdansky/garden-houses.js';

import {buildGrazhdanskayaCorner} from './grazhdanskaya-corner.js';
import {schoolStreet} from './street-plan.js';

const {PI} = Math;
const ivory = 0xed_e8_dc;
const charcoal = 0x49_45_43;
const chocolate = 0x63_51_4d;
const slate = 0x71_69_67;
const beige = 0xd7_c5_a4;

export const buildGable = (builder, w, base, peak, tone, tile) => {
    buildElevation(builder, {
        w,
        base: base - 0.046,
        h: peak - base + 0.046,
        topInset: w * 0.5 - 0.001,
        width: 0,
        color: tone,
        tile,
    });
};

const buildFrontDormer = (builder, z, base, peak) => {
    const {box, metal, matte, pose} = builder;
    const w = 2.978;
    const depth = 3.595;
    const y = 3.159;
    box(matte, chocolate, 0, (base + y) * 0.5, z - depth * 0.5, w, base - y, depth);

    pose(0, 0, z, 0, () => {
        buildElevation(builder, {
            w,
            base: y,
            h: base - y,
            width: 0,
            tile: wallFinish.brick,
            color: chocolate,
            z: 0.025,
        });

        buildGable(builder, w, base, peak, chocolate, wallFinish.brick);
        buildCountryWindow(builder, 0, 4.728, 0.044, 1.485, 1.278, ivory);
        box(metal, ivory, 0, 5.483, 0.098, 1.793, 0.089, 0.129);
    });

    for (const dir of [-1, 1]) {
        pose(w * 0.5 * dir, 0, z - depth * 0.5, -dir * PI * 0.5, () => {
            buildElevation(builder, {
                w: depth,
                base: y,
                h: base - y,
                width: 0,
                tile: wallFinish.brick,
                color: chocolate,
                z: 0.006,
            });
        });
    }

    pose(0, 0, z - depth * 0.5, PI * 0.5, () =>
        buildGabledRoof(
            builder,
            depth + 0.493,
            w + 0.461,
            base - 0.174,
            peak + 0.178,
            slate,
            ivory,
            false,
        ),
    );

    box(metal, charcoal, 0, 3.257, z - 0.042, 3.527, 0.126, 1.14, 0, 0.159);
};

// у дома 10/24 мансардное окно смотрит на Гражданскую, низкая пристройка на Школьную
const buildShkolnaya10 = (builder, {w, l, height: h}) => {
    const {box, metal, pose, level} = builder;
    const end = 2.364;
    const body = w - end;
    const peak = h + 2.921;
    const middle = -0.576;

    pose(-end * 0.5, 0, 0, 0, () => {
        buildGardenWalls(builder, body, l, h, chocolate, wallFinish.brick);

        buildGabledRoof(builder, body + 0.583, l + 0.675, h - 0.187, peak, slate, ivory, false, {
            1: [middle, 1.476, 0.437],
        });

        for (const side of [-1, 1]) {
            pose(side * body * 0.5, 0, 0, -side * PI * 0.5, () => {
                buildGable(builder, l, h, peak, chocolate, wallFinish.brick);
                buildCountryWindow(builder, 0.069, 5.18, 0.041, 0.957, 1.454, ivory, 1);

                if (side < 0) {
                    for (const x of [-2.814, 2.833]) {
                        buildCountryWindow(builder, x, 1.895, 0.049, 1.484, 1.551);
                    }

                    buildCountryDoor(builder, -0.169, 0x52_32_2c, charcoal);
                }
            });

            pose(0, 0, side * l * 0.5, side < 0 ? PI : 0, () => {
                for (const x of side > 0
                    ? [-3.624, -0.584, 2.506]
                    : [-3.746, -1.232, 1.306, 3.649]) {
                    buildCountryWindow(builder, x, 1.937, 0.059, 1.416, 1.481, ivory);
                }

                box(metal, charcoal, 0, h - 0.19, 0.297, body + 0.657, 0.144, 0.172);

                for (const x of [-1, 1]) {
                    box(
                        metal,
                        charcoal,
                        x * (body * 0.5 - 0.162),
                        h * 0.46,
                        0.127,
                        0.106,
                        h - 0.226,
                        0.119,
                    );
                }
            });
        }

        pose(middle, 0, 0, 0, () => buildFrontDormer(builder, l * 0.5 + 0.556, 5.872, 7.088));
        box(builder.brick, chocolate, 3.267, 7.158, -0.973, 0.587, 1.815, 0.581);
        box(metal, 0x50_47_43, 3.267, 8.068, -0.973, 0.753, 0.118, 0.747);

        level(158);

        // поперечные ряды тёмной металлочерепицы
        for (const dir of [-1, 1]) {
            for (let i = 1; i <= 9; i++) {
                const t = i * 0.098;
                const z = dir * t * (l * 0.5 + 0.337);
                const y = peak - (peak - h + 0.187) * t + 0.107;

                if (dir === 1 && t > 0.388) {
                    for (const k of [-1, 1]) {
                        const edge = k * (body * 0.5 + 0.249);
                        const inner = middle + k * 1.715;

                        box(
                            metal,
                            slate,
                            (inner + edge) * 0.5,
                            y,
                            z,
                            Math.abs(edge - inner),
                            0.049,
                            0.057,
                        );
                    }
                } else {
                    box(metal, slate, 0, y, z, body + 0.438, 0.049, 0.057);
                }
            }
        }

        level();
    });

    pose(body * 0.5, 0, 0, -PI * 0.5, () => {
        const low = 2.991;
        buildGardenWalls(builder, l - 0.358, end, low, chocolate, wallFinish.brick);
        buildLeanRoof(builder, l - 0.358, end, low, 0.173, slate, chocolate);

        for (const x of [-2.65, -0.068, 2.675]) {
            buildCountryWindow(builder, x, 1.777, end * 0.5 + 0.026, 1.266, 1.457, ivory);
        }

        pose(-(l - 0.356) * 0.5, 0, 0, PI * 0.5, () =>
            buildCountryWindow(builder, 0.016, 1.757, 0.015, 1.172, 1.453, ivory),
        );
    });
};

const buildShkolnaya10A = (builder, building) => {
    const {w, l} = building;

    builder.pose(0, 0, 0, PI * 0.5, () => {
        buildCountryHouse(builder, building, {
            turn: 1,
            color: 0xbb_99_72,
            tile: wallFinish.timber,
            roof: 0x79_6d_60,
            trim: 0xda_ce_af,
            frame: ivory,
            lintel: 0x69_4e_38,
            rise: 2.501,
            hip: 2.27,
            front: [-2.914, 0.047, 2.868],
            rear: [-2.874, 0.111, 2.944],
            width: 1.381,
            door: -0.016,
            side: 4,
        });

        builder.box(builder.metal, 0x82_7c_76, 0, 3.299, w * 0.5 + 0.174, l + 0.269, 0.116, 0.195);
    });
};

// вытянутый светлый дом виден со Школьной сбоку, за зелёными воротами открыт фронтон
const buildGrazhdanskaya22 = (builder, {w, l, height: h}) => {
    const {box, pose, metal, level} = builder;
    const roof = 0x79_6f_61;
    const peak = h + 3.718;
    buildGardenWalls(builder, w, l, h, beige, wallFinish.siding);
    buildGabledRoof(builder, w + 0.704, l + 0.745, h - 0.207, peak, roof, ivory, false);

    for (const dir of [-1, 1]) {
        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            buildGable(builder, l, h, peak, beige, wallFinish.siding);
            buildCountryWindow(builder, 0, 4.231, 0.04, 2.929, 1.461, ivory, 3);
            box(builder.glass, 0x45_4c_4b, 0, 5.576, 0.032, 2.067, 0.485, 0.053);

            for (const x of [-1.631, 1.631]) {
                box(builder.matte, ivory, x, 4.229, 0.114, 0.09, 1.951, 0.149);
            }

            for (const x of [-3.539, -1.331, 1.296, 3.556]) {
                if (dir > 0 && x > 3) {
                    buildCountryDoor(builder, x, 0x54_46_39, roof);
                } else {
                    buildCountryWindow(builder, x, 1.865, 0.029, 1.157, 1.373, ivory);
                }
            }
        });

        pose(0, 0, dir * l * 0.5, dir === 1 ? 0 : PI, () => {
            for (const x of dir > 0
                ? [-4.92, -2.576, 0.014]
                : [-4.951, -2.377, 0.243, 2.442, 4.861]) {
                buildCountryWindow(builder, x, 1.874, 0.038, 1.246, 1.39, ivory);
            }

            box(metal, charcoal, 0, h - 0.211, 0.395, w + 0.78, 0.127, 0.154);

            for (const x of [-1, 1]) {
                box(
                    metal,
                    0x72_70_64,
                    x * (w * 0.5 - 0.127),
                    h * 0.467,
                    0.14,
                    0.123,
                    h - 0.136,
                    0.126,
                );
            }
        });
    }

    pose(3.616, 0, l * 0.5 + 0.786, 0, () => {
        buildGardenWalls(builder, 5.15, 1.687, 2.687, beige, wallFinish.siding);
        buildLeanRoof(builder, 5.15, 1.687, 2.687, 0.143, roof, beige);

        for (const x of [-1.299, 1.299]) {
            buildCountryWindow(builder, x, 1.717, 0.87, 1.538, 1.136);
        }
    });

    level(147);

    for (const dir of [-1, 1]) {
        for (let i = 1; i < 12; i++) {
            const t = i / 12;

            box(
                metal,
                0x6a_60_55,
                0,
                peak - (peak - h + 0.207) * t + 0.087,
                dir * (l * 0.5 + 0.373) * t,
                w + 0.602,
                0.049,
                0.062,
            );
        }
    }

    level();
};

export const registerGrazhdanskayaCorner = (block, site, frame) => {
    block(5852, buildShkolnaya10A, 0, 521);
    block(5853, buildShkolnaya10, 0, 644);
    block(5950, buildGrazhdanskaya22, PI, 602);
    const f = frame(...schoolStreet);

    const x = 184,
        z = -5;

    site(
        frame(...f.at(x, z), f.a),
        builder => {
            builder.pose(-x, 0, -z, 0, () =>
                buildGrazhdanskayaCorner({
                    ...builder,
                    ground: (u, v) => builder.ground(u - x, v - z),
                }),
            );
        },
        496,
        79,
    );
};
