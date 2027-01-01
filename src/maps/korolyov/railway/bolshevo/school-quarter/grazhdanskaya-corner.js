import {buildConstructionFence} from '../../../../../city/infrastructure/construction/yard-equipment.js';
import {buildGardenStore} from '../../../streets/1-y-grazhdansky/garden-houses.js';
import {buildMetalGate} from '../../../streets/1-y-grazhdansky/shkolny-gates.js';

import {cornerEdges, cornerSheds} from './grazhdanskaya-plan.js';

const iron = 0x5b_5b_54;
const zinc = 0x9a_9e_92;
const ivory = 0xe6_e4_dc;
const pine = 0x21_5a_52;

const buildConcreteSlabs = (builder, points, h, tint) => {
    const {box, pose, level, ground, concrete, skin} = builder;

    for (let i = 1; i < points.length; i++) {
        const [x, z] = points[i - 1],
            [u, v] = points[i];

        const len = Math.hypot(u - x, v - z);
        const n = Math.max(1, Math.round(len / 2.63));
        const w = len / n;

        for (let j = 0; j < n; j++) {
            const t = (j + 0.5) / n;

            const a = x + t * (u - x),
                b = z + t * (v - z);

            pose(a, ground(a, b), b, Math.atan2(v - z, u - x), () => {
                box(concrete, tint, 0, h * 0.45, 0, w + 0.011, h + 0.196, 0.115);
                box(concrete, 0x88_89_7e, 0, h, 0.019, w + 0.076, 0.148, 0.173);
                box(concrete, zinc, -w * 0.5, h * 0.471, 0.036, 0.138, h + 0.227, 0.184);
                level(142);
                const step = (w - 0.168) / 5;
                const cell = (h - 0.24) / 4;

                for (let row = 0; row < 4; row++) {
                    for (let col = 0; col < 5; col++) {
                        const left = step * (col - 2.5);
                        const y = 0.114 + row * cell;
                        const top = y + cell - 0.022;
                        const right = left + step - 0.011;
                        const p = [left + step * 0.5, y + cell * 0.5, 0.162];

                        const ring = [
                            [left, y, 0.059],
                            [right, y, 0.059],
                            [right, top, 0.059],
                            [left, top, 0.059],
                        ];

                        for (let s = 0; s < 4; s++) {
                            skin(concrete, tint, [
                                [ring[s], ring[(s + 1) % 4]],
                                [p, p],
                            ]);
                        }
                    }
                }

                level();
            });
        }
    }
};

const buildGrazhdanskayaGate = builder => {
    const {box, metal, concrete, panel, letters, level} = builder;
    buildMetalGate(builder, 5.447, 2.489, pine, zinc, true);

    for (const dir of [-1, 1]) {
        box(concrete, 0xb3_b1_9f, dir * 2.731, 1.207, 0.034, 0.195, 2.709, 0.222);
    }

    level(147);
    box(metal, zinc, 0, 1.799, 0.209, 5.353, 0.043, 0.041);

    for (const x of [0.191, 1.183]) {
        box(metal, zinc, x, 0.914, 0.209, 0.041, 1.772, 0.042);
    }

    box(metal, zinc, 0.684, 0.081, 0.217, 0.978, 0.063, 0.071);
    box(metal, zinc, 0.684, 1.784, 0.217, 0.988, 0.056, 0.075);
    box(metal, 0x3e_4d_67, 0.388, 1.937, 0.237, 0.844, 0.238, 0.021);
    box(metal, 0x75_83_a5, 0.388, 1.937, 0.251, 0.825, 0.224, 0.017);
    panel(letters('улица'), ivory, 0.23, 1.986, 0.263, 0.172, 0.051);
    panel(letters('Гражданская'), ivory, 0.229, 1.889, 0.263, 0.444, 0.087);
    panel(letters('22/11'), ivory, 0.623, 1.934, 0.264, 0.296, 0.149);
    level();
};

// девичий виноград спускается по стыкам листов
export const buildClimbingVine = (builder, length, phase) => {
    const {rod, matte, skin, level} = builder;
    const greens = [0x4c_72_2c, 0x79_93_36, 0x68_8b_2e, 0x48_6e_24];
    level(101);

    for (const dir of [-1, 1]) {
        let last = [0, 0.18, 0.146];
        const n = Math.ceil(length / 0.103);

        for (let i = 1; i < n; i++) {
            const s = i / n;
            const x = dir * (0.133 * (1 - s) + 0.057 * Math.cos(8 * s + phase));
            const y = 0.194 - s * length * (dir > 0 ? 1 : 0.809);
            const z = 0.164 + 0.066 * Math.sin(s * 9.423 + phase);
            const next = [x, y, z];
            rod(matte, 0x51_52_23, last, next, 0.018);
            last = next;

            const k = i % 2 ? 1 : -1;
            const r = (0.12 + 0.071 * Math.sin(i * 2.446 + phase) ** 2) * (1 - 0.332 * s);
            const side = x + k * r * 0.677;
            const tip = [x + k * r, y - r * 0.808, z + 0.093];
            const base = [x, y, z];
            const middle = [side, y - r * 0.329, z + 0.128];

            skin(
                matte,
                greens[(i + (dir + 1)) % 4],
                [
                    [base, [x + k * r * 0.789, y + 0.018, z + 0.043]],
                    [[x + k * r * 0.196, y - r * 0.522, z + 0.069], middle],
                    [tip, tip],
                ],
                dir < 0,
            );
        }
    }

    level();
};

export const buildGrazhdanskayaCorner = builder => {
    const {ground, box, pose, level, metal, letters, panel} = builder;
    const place = (x, z, a, draw) => pose(x, ground(x, z), z, a, draw);

    for (const [tint, high, points, kind] of cornerEdges) {
        if (kind === 'slabs') {
            buildConcreteSlabs(builder, points, high, tint);
        } else if (kind === 'gate') {
            place(185.393, -47.113, -1.959, () => buildGrazhdanskayaGate(builder));
        } else {
            // лицевая сторона листов на внешней границе обращена к дороге
            const reverse = points[0][0] >= 194 || (points[0][1] < 0 && points[0][1] > -11);
            buildConstructionFence(builder, reverse ? points.toReversed() : points, {tint, high});
        }
    }

    for (const [x, z, r, ...size] of cornerSheds) {
        place(x, z, r, () => buildGardenStore(builder, ...size));
    }

    place(181.793, 39.438, -0.185, () => buildMetalGate(builder, 4.421, 1.932, 0x4f_60_45, iron));
    place(210.416, 34.162, -0.18, () => buildMetalGate(builder, 4.487, 2.11, 0x61_3a_31, iron));

    place(214.672, 31.324, -1.847, () => {
        level(156);
        box(metal, iron, 0, 1.663, 0.142, 0.73, 0.291, 0.045);
        box(metal, ivory, 0, 1.663, 0.17, 0.707, 0.278, 0.021);
        panel(letters('улица'), 0x3c_47_54, 0, 1.727, 0.188, 0.291, 0.077);
        panel(letters('ГРАЖДАНСКАЯ'), 0x25_33_46, 0, 1.605, 0.188, 0.623, 0.091);
        level();
    });

    for (const [x, z, a, high, len] of [
        [161.43, -10.345, 3.133, 2.38, 1.937],
        [178.994, -10.481, 3.14, 2.384, 2.153],
        [195.356, -10.472, 3.14, 2.382, 1.674],
        [203.749, -1.312, -1.881, 1.87, 1.079],
        [206.112, 6.193, -1.883, 2.043, 1.547],
        [207.764, 11.148, -1.903, 2.214, 2.096],
        [209.16, 15.229, -1.909, 2.471, 1.442],
        [210.58, 19.442, -1.913, 2.458, 2.381],
        [210.93, 20.435, -1.914, 2.479, 2.123],
        [214.169, 29.514, -1.848, 2.441, 1.412],
    ]) {
        pose(x, ground(x, z) + high, z, a, () => buildClimbingVine(builder, len, x));
    }
};
