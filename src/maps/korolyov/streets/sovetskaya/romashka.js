import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {
    buildClassroomWindows,
    buildSchoolRoof,
    buildSchoolVestibule,
} from '../../buildings/facades/campus.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';
import {buildSpringRider} from '../50-letiya-vlksm/youth-playground.js';
import {buildPreschoolPlayShelter} from '../sadovaya/preschool-yard.js';

import {canopies, nurseryToys} from './romashka-plan.js';

const {PI} = Math;

const blue = 0x27_61_8c,
    green = 0x1d_56_41,
    ivory = 0xd4_d8_d3,
    yellow = 0xea_c3_47;

const paints = [yellow, 0xbb_48_33, 0x37_92_67, 0x3f_85_b1];

const daisy = (builder, x) => {
    const {box, metal, panel, letters} = builder;
    builder.level(168);

    for (let i = 0; i < 16; i++) {
        const a = (i * PI) / 8;

        box(
            metal,
            0xf6_f4_ea,
            x + 0.574 * Math.cos(a),
            5.961 + 0.574 * Math.sin(a),
            0.211,
            0.531,
            0.146,
            0.14,
            0,
            0,
            a,
        );
    }

    builder.orb(metal, yellow, x, 5.961, 0.271, 0.441, 0.441, 0.063, 16);
    panel(letters('РОМАШКА'), 0x8e_4f_27, x, 5.961, 0.344, 0.753, 0.153);
    box(metal, 0x93_93_87, x - 2.197, 2.638, 0.192, 0.844, 0.566, 0.082);
    panel(letters('ДЕТСКИЙ САД'), 0x40_42_47, x - 2.197, 2.641, 0.239, 0.766, 0.133);
    builder.level();
};

const nursery = (builder, b) => {
    const {box, metal, matte, ground, pose, level} = builder;

    tracedWalls(builder, b, 7.979, ivory, (i, w) => {
        const n = Math.max(1, Math.round(w / 5.446));
        const dx = w / n;
        const doors = i === 12 || i === 2;

        for (let j = 0; j < n; j++) {
            const x = (j + 0.5 - n * 0.5) * dx;
            const emblem = i === 11 && j === 0;

            for (let k = 0; k < 2; k++) {
                buildClassroomWindows(builder, x, 0.106, dx, 1, 1, {
                    base: 0.778 + 3.312 * k,
                    h: 3.312,
                    color: ivory,
                    plinth: 0x42_4b_54,
                    cap: k ? 0.577 : 0,
                    baseWall: !k,
                    kind: wallStyle.transom,
                    tile: wallFinish.slab,
                    width: (emblem && k) || i === 4 || i === 14 ? 0 : Math.min(3.028, dx - 1.048),
                    height: 2.041,
                    seed: i * 0.793 + j * 1.637 + k * 2.351,
                });
            }

            if (emblem) {
                daisy(builder, x);
            }
        }

        if (doors) {
            for (const sign of [-1, 1]) {
                const x = w * 0.25 * sign;

                buildSchoolVestibule(builder, x, 0.178, 0, {
                    w: 2.137,
                    base: 0.608,
                    steps: 4,
                    tint: blue,
                    solid: true,
                    door: 0xd9_d6_c8,
                    roof: 2.686,
                    depth: 0.751,
                    stoop: 0.774,
                });
            }
        }
    });

    buildSchoolRoof(builder, -0.318, -15.103, 44.239, 11.518, 8.059, 4);
    buildSchoolRoof(builder, 0.168, 15.294, 44.498, 11.168, 8.059, 3);

    level(258);

    for (const [x, z, a] of canopies) {
        pose(x, ground(x, z), z, a, () => {
            buildPreschoolPlayShelter(builder, 0x66_89_55);

            for (let i = -2; i <= 2; i++) {
                box(metal, blue, i * 1.761, 1.391, 1.87, 0.176, 2.666, 0.201);
            }

            box(metal, yellow, 0, 1.406, -1.785, 7.107, 0.085, 0.137);

            for (let i = -4; i <= 4; i++) {
                box(metal, yellow, i * 0.756, 1.304, -1.786, 0.07, 2.692, 0.143);
            }

            for (const s of [-1, 1]) {
                box(matte, 0x71_9a_62, 2.301 * s, 0.764, 2.018, 2.513, 1.046, 0.091);
                box(metal, yellow, 2.301 * s, 1.302, 2.018, 2.55, 0.072, 0.128);
            }

            level(129);

            for (let j = 0; j < 24; j++) {
                const u = (j - 11.5) * 0.299;

                builder.skin(
                    matte,
                    paints[j % 4],
                    [
                        [
                            [u - 0.144, 2.722, 2.28],
                            [u + 0.144, 2.722, 2.28],
                        ],
                        [
                            [u - 0.011, 2.456, 2.28],
                            [u + 0.011, 2.456, 2.28],
                        ],
                    ],
                    true,
                );
            }

            level(258);
        });
    }

    for (const [j, [x, z]] of nurseryToys.entries()) {
        pose(
            x,
            ground(x, z),
            z,
            0.168 * j,
            () => buildSpringRider(builder, 0.132 * Math.sin(j), j % 2),
            0.739,
        );
    }

    level(164);

    for (let i = 0; i < 17; i++) {
        const x = -21.91 + i * 1.246;
        const z = 29.563;

        pose(x, ground(x, z), z, 0, () => {
            for (let j = 0; j < 8; j++) {
                const a = ((j + 0.5) * PI) / 8;

                box(
                    metal,
                    paints[Math.floor(i / 3) % 4],
                    0.618 * Math.cos(a),
                    0.61 * Math.sin(a),
                    0,
                    0.269,
                    0.041,
                    0.048,
                    0,
                    0,
                    a + PI * 0.5,
                );
            }
        });
    }

    level();

    pose(32.527, ground(32.527, 22.189), 22.189, -PI * 0.5, () => {
        for (const [x, w, h] of [
            [-1.446, 3.966, 1.663],
            [1.421, 1.491, 2.044],
        ]) {
            box(metal, green, x, h * 0.5, 0, w, h, 0.132);
            level(133);

            for (let j = 0.124; j < w; j += 0.138) {
                box(metal, 0x21_5b_47, x - w * 0.5 + j, h * 0.5, 0.074, 0.062, h, 0.056);
            }

            box(matte, ivory, x, 1.34, 0.127, 0.536, 0.303, 0.049);
            builder.panel(builder.letters('РОМАШКА'), green, x, 1.358, 0.165, 0.473, 0.109);
            level();
        }

        for (const x of [-3.491, 0.595, 2.242, 3.303]) {
            box(metal, green, x, 0.877, 0, 0.107, 1.974, 0.171);
        }
    });
};

export const registerRomashka = block => {
    block(8641, nursery, PI, 724);
};
