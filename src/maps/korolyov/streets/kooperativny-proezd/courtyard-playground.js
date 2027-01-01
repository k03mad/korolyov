import {
    buildPairedSwings,
    buildStraightSlide,
    buildRoundabout,
} from '../../../../city/furniture/slide-tower.js';
import {mat} from '../../../../city/furniture/sports-ground.js';

import {
    carParkIsland,
    courtOrigin,
    gardenBorders,
    playCentre,
    playItems,
    playRails,
} from './apartment-courts-plan.js';

const {PI} = Math;
const sides = [-1, 1];
const yellow = 0xf4_c3_31;
const blue = 0x29_71_bc;
const red = 0xdf_34_30;
const iron = 0x49_4e_4e;
const cream = 0xe6_e1_ca;
const green = 0x35_74_55;

const buildSunFence = (builder, x, z, length, a) => {
    const {pose, rod, metal, box, ground, level} = builder;
    const count = Math.round(length / 2.092);
    const step = length / count;
    const point = (u, y) => [x + Math.cos(a) * u, y, z + Math.sin(a) * u];

    for (let i = 0; i < count; i++) {
        const start = i * step - length * 0.5;
        const [u, , v] = point(start + step * 0.5, 0);
        const left = point(start, 0);
        const right = point(start + step, 0);
        const low = ground(left[0], left[2]);
        const high = ground(right[0], right[2]);

        pose(
            u,
            (low + high) * 0.5,
            v,
            a,
            () => {
                box(metal, yellow, -step / 2, 0.379, 0, 0.056, 0.925, 0.056);
                box(metal, yellow, 0, 0.147, 0, step + 0.07, 0.047, 0.055);

                if (i === count - 1) {
                    box(metal, yellow, step / 2, 0.379, 0, 0.056, 0.925, 0.056);
                }

                const arc = (t, r) => [
                    Math.cos(t) * step * r * 0.493,
                    0.141 + 0.826 * Math.sin(t) * r,
                    0,
                ];

                for (let k = 0; k < 12; k++) {
                    const t = (PI * k) / 12;
                    rod(metal, yellow, arc(t, 1), arc(t + PI / 12, 1), 0.047);
                }

                level(138);

                for (let k = 0; k < 8; k++) {
                    const t = (PI * k) / 8;
                    rod(metal, yellow, arc(t, 0.402), arc(t + PI / 8, 0.402), 0.035);

                    if (k) {
                        rod(metal, yellow, arc(t, 0.402), arc(t, 1), 0.031);
                    }
                }

                level();
            },
            1,
            0,
            Math.atan2(high - low, step),
        );
    }
};

const greyMetal = 0x90_93_95;

const ring = (x, y, r, open = false) => {
    const start = open ? PI : 0;

    return Array.from({length: 17}, (_, i) => {
        const a = start + ((2 * PI - start) * i) / 16;
        return [x, y + r * Math.sin(a), r * Math.cos(a)];
    });
};

// у трубы открытый нижний лоток и круглый выход с ободом
const buildTube = ({skin, matte, line, metal}) => {
    const pieces = [
        [-1.572, 2.284],
        [-2.299, 2.044],
        [-3.109, 1.411],
        [-3.936, 0.814],
        [-4.432, 0.68],
    ];

    for (let i = 1; i < pieces.length; i++) {
        const strip = r => [ring(...pieces[i - 1], r), ring(...pieces[i], r)];
        const paint = i === 3 ? yellow : blue;
        skin(matte, paint, strip(0.486));
        skin(matte, i === 3 ? 0xb6_85_2d : 0x23_53_84, strip(0.455), true);
        line(metal, paint, ring(...pieces[i], 0.49), 0.067, 0.071, 6);
    }

    const lip = [ring(-4.433, 0.68, 0.458, true), ring(-5.177, 0.634, 0.449, true)];
    skin(matte, blue, lip);
    skin(matte, blue, lip, true);
    line(matte, blue, lip[1], 0.061, 0.062, 6);

    for (const z of [-0.324, 0.324]) {
        line(
            matte,
            blue,
            [
                [-4.254, 0.458, z],
                [-4.25, 0, z],
            ],
            0.081,
            0.09,
        );
    }
};

const buildSlides = builder => {
    const {pose, box, rod, matte, drum, level} = builder;
    const wood = 0x65_47_38;

    for (const s of sides) {
        const x = s * 0.938;
        const y = s === 1 ? 1.274 : 1.824;
        box(matte, green, x, y, 0, 1.542, 0.123, 1.537);

        for (const t of sides) {
            for (const q of sides) {
                const u = x + t * 0.706;
                const z = q * 0.721;
                box(matte, wood, u, (y + 1.173) / 2, z, 0.137, y + 1.264, 0.136);
                drum(matte, cream, u, y + 1.269, z, 0.097, 0.121, 0.061, 8);
            }

            if (s < 0 || t === 1) {
                box(matte, red, x, y + 0.581, t * 0.735, 1.382, 1.113, 0.087);
                box(matte, yellow, x, y + 0.565, t * 0.79, 1.107, 0.853, 0.061);
            }
        }

        if (s < 0) {
            drum(matte, blue, x, y + 1.448, 0, 1.127, 0.636, 0.121, 10);
            drum(matte, blue, x, y + 1.237, 0, 1.138, 0.113, 1.109, 10);
            builder.orb(matte, yellow, x, y + 1.821, 0, 0.118, 0.164, 0.119, 8);
        } else {
            for (const t of sides) {
                box(matte, red, x + t * 0.507, y + 1.513, 0, 1.207, 0.131, 1.67, 0, 0, -t * 0.521);
            }

            box(matte, red, x, y + 1.787, 0, 0.142, 0.151, 1.776);
        }
    }

    buildTube(builder);
    pose(-0.15, 0, -0.102, PI / 2, () => buildStraightSlide(builder, red));

    for (let i = 0; i < 5; i++) {
        box(matte, green, 1.755 + i * 0.245, 1.057 - i * 0.212, 0, 0.286, 0.118, 0.983);
    }

    for (const s of sides) {
        rod(builder.metal, red, [1.609, 2.029, s * 0.487], [2.935, 0.833, s * 0.487], 0.075);
        rod(builder.metal, wood, [2.935, 0, s * 0.487], [2.935, 0.833, s * 0.487], 0.074);
        rod(builder.metal, yellow, [-0.258, 2.769, s * 0.654], [0.321, 2.233, s * 0.654], 0.075);
    }

    box(matte, wood, 0, 1.568, 0, 0.448, 0.123, 1.21);
    level(97);

    // крестики-нолики на боковой панели
    for (const k of [-1, 0, 1]) {
        for (const i of [-1, 0, 1]) {
            const x = -0.938 + k * 0.298,
                y = 2.406 + i * 0.271;

            if ((k + i) % 2) {
                for (const s of sides) {
                    box(matte, iron, x, y, -0.842, 0.041, 0.235, 0.047, 0, 0, (s * PI) / 4);
                }
            } else {
                const circle = Array.from({length: 9}, (_, j) => [
                    x + 0.082 * Math.cos((j * PI) / 4),
                    y + 0.082 * Math.sin((j * PI) / 4),
                    -0.845,
                ]);

                builder.line(matte, iron, circle, 0.034, 0.043);
            }
        }
    }

    level();
};

const buildClimber = ({box, metal, rod}) => {
    for (const s of sides) {
        for (const t of sides) {
            box(metal, blue, s * 0.746, 1.163, t * 0.737, 0.09, 2.457, 0.092);
        }

        box(metal, cream, 0, 2.291, s * 0.737, 1.538, 0.061, 0.061);
        box(metal, blue, s * 0.735, 2.291, 0, 0.076, 0.071, 1.552);

        for (let i = 0; i < 7; i++) {
            const h = 0.247 + i * 0.305;
            rod(metal, blue, [s * 0.743, h, -0.736], [s * 0.743, h, 0.736], 0.058);
        }
    }

    for (let i = 0; i < 5; i++) {
        box(metal, blue, 0, 2.296, 0.229 * (i - 2), 1.473, 0.058, 0.058);
    }
};

const buildPlayCar = ({box, matte, metal, rod, orb}) => {
    const turquoise = 0x5c_a6_ae;
    box(matte, blue, 0, 0.422, 0, 2.507, 0.247, 1.349);
    box(matte, turquoise, 0.895, 0.677, 0, 0.667, 0.354, 1.376);
    box(matte, turquoise, -0.256, 1.721, 0, 1.987, 0.086, 1.547);

    for (const s of sides) {
        box(matte, blue, -0.365, 0.893, 0.683 * s, 1.66, 0.566, 0.069);

        for (const x of [-1.104, 0.579]) {
            rod(metal, blue, [x, 0.481, 0.677 * s], [x, 1.706, s * 0.677], 0.061);
        }

        for (const x of [-0.803, 0.808]) {
            orb(matte, iron, x, 0.331, 0.713 * s, 0.356, 0.356, 0.159, 12);
            orb(metal, cream, x, 0.331, 0.836 * s, 0.134, 0.134, 0.054, 8);
        }

        box(matte, yellow, 1.231, 0.722, s * 0.485, 0.067, 0.164, 0.231);
    }

    box(matte, iron, -0.679, 0.649, 0, 0.572, 0.132, 1.268);
};

const buildPlayground = builder => {
    mat(builder, -8.941, -8.528, 8.941, 8.528, 0x42_3e_43, 0.047);

    for (const row of playRails) {
        buildSunFence(builder, ...row);
    }

    const at = (index, make) => {
        const [x, z] = playItems[index];
        builder.pose(x, builder.ground(x, z) + 0.051, z, 0, () => make(builder));
    };

    at(0, buildSlides);
    at(3, b => buildPairedSwings(b, false));
    at(4, buildClimber);
    at(5, b => buildRoundabout(b, blue, green));
    at(6, buildPlayCar);
    const y = builder.ground(-10.352, -0.238);
    builder.drum(builder.concrete, 0xa9_a8_9f, -10.352, y + 3.83, -0.238, 0.149, 8.13, 0.092, 8);
    builder.drum(builder.matte, cream, -10.352, y + 0.673, -0.238, 0.156, 1.494, 0.145, 8);

    builder.rod(
        builder.metal,
        iron,
        [-10.352, y + 7.343, -0.238],
        [-9.397, y + 7.828, -0.238],
        0.065,
    );

    builder.box(builder.metal, greyMetal, -9.198, y + 7.84, -0.238, 0.711, 0.16, 0.342);

    builder.box(
        builder.lamp,
        builder.light(0xff_e6_be),
        -9.198,
        y + 7.728,
        -0.238,
        0.584,
        0.08,
        0.278,
    );
};

const buildIsland = builder => {
    const {box, concrete, ground} = builder;

    for (let i = -11; i <= 11; i++) {
        box(concrete, 0x99_97_8c, i * 1.022, ground(i * 1.022, 0) + 0.044, 0, 1.013, 0.201, 1.028);
    }

    for (const s of sides) {
        builder.drum(
            concrete,
            0x99_97_8c,
            s * 11.703,
            ground(11.703 * s, 0) + 0.044,
            0,
            0.521,
            0.201,
            0.521,
            12,
        );
    }
};

// в палисаднике дома 13 торчат верхние половины окрашенных покрышек
const buildGardenBorder = ({ground, matte, rod}) => {
    const paint = [0x93_53_4a, 0xcb_a4_55, 0x4b_80_57, 0x8e_4d_41, 0x4e_7e_5c];

    for (let i = 0; i < paint.length; i++) {
        const z = (i - 2) * 0.688;
        const y = ground(0, z) + 0.015;
        const point = t => [0, y + 0.243 * Math.sin(t), z + 0.243 * Math.cos(t)];

        for (let k = 0; k < 9; k++) {
            rod(
                matte,
                paint[i],
                point(((k - 0.186) * PI) / 9),
                point(((k + 1.186) * PI) / 9),
                0.192,
                0.158,
            );
        }
    }
};

export const registerStroiteleyYard = (site, frame) => {
    const f = frame(...courtOrigin);
    const spot = ([x, z]) => frame(...f.at(x, z), f.a);
    site(spot(playCentre), buildPlayground, 337, 16);
    site(spot(carParkIsland), buildIsland, 242, 14);

    for (const border of gardenBorders) {
        site(spot(border), buildGardenBorder, 96, 2);
    }
};
