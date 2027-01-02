import {buildCondenser} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';

import {officeBend} from './north-plots.js';

const blue = 0x22_42_9b,
    porcelain = 0xde_e1_e4,
    slate = 0xab_b7_c1;

const edge = 0x85_91_97;
const enamel = 0xe6_e3_dc;
const brass = 0xb6_8a_73;
const pane = 0x3c_4b_59;
const h = 3.022;
const start = 0.276;

const wall = (builder, w, n, curve = false, blind = false) => {
    const {box, metal, matte, level} = builder;
    box(matte, porcelain, 0, 4.728, -0.239, w + 0.009, 10.229, 0.419);

    for (let i = 0; i < 3; i++) {
        const color = i > 0 ? slate : porcelain;
        const y = start + i * h;
        box(matte, color, 0, y + h * 0.5, -0.088, w, h, 0.152);

        buildElevation(builder, {
            z: 0.018,
            w,
            h,
            n,
            rows: 1,
            width: blind || (curve && !i) ? 0 : 0.885,
            height: 1.591,
            base: y,
            tile: wallFinish.squares,
            color,
            seed: w * 0.241,
            kind: wallStyle.porcelain,
        });

        if (i && !curve) {
            box(matte, porcelain, 0, y - 0.578, 0.032, w, 0.992, 0.057);
        }

        level(204);
        box(metal, edge, 0, y + 0.113, 0.059, w, 0.027, 0.021);

        for (let j = 0; j < n; j++) {
            const x = w * ((j + 0.5) / n - 0.5);
            box(metal, edge, x - (w * 0.5) / n, y + h * 0.5, 0.062, 0.021, h, 0.026);

            if (!curve && !blind && i === 0) {
                for (let k = -2; k <= 2; k++) {
                    box(metal, 0x52_59_5a, x + 0.174 * k, 1.823, 0.114, 0.025, 1.612, 0.022);
                }
            }
        }

        level();
    }

    const crown = curve ? 1.241 : 0.425;
    box(matte, porcelain, 0, 9.342 + crown * 0.5, -0.152, w + 0.041, crown, 0.438);
    box(metal, edge, 0, 9.329 + crown, -0.143, w + 0.061, 0.127, 0.553);
};

// закруглённый фасад с шестью узкими окнами на каждом из двух верхних этажей
export const buildCornerOffice = builder => {
    const {box, metal, matte, pose, drum, level, glass} = builder;
    const [x, z, r] = officeBend;
    const phi = Math.PI / 12;
    const radius = r * Math.cos(phi / 2);
    const span = 2 * r * Math.sin(phi / 2);

    const arc = (angle, d, draw) =>
        pose(x + d * Math.sin(angle), 0, z - d * Math.cos(angle), Math.PI + angle, draw);

    const y = builder.ground(30, -109);

    pose(0, y, 0, 0, () => {
        for (const [u, v, w, d] of [
            [18.154, -104.108, 9.546, 18.145],
            [26.74, -97.153, 15.863, 9.835],
        ]) {
            box(matte, porcelain, u, 4.629, v, w, 10.017, d);
            box(metal, edge, u, 9.671, v, w, 0.161, d);
        }

        drum(matte, slate, x, 5.017, z, r - 0.233, 10.627, r - 0.233, 24);
        drum(metal, edge, x, 10.539, z, r, 0.137, r, 24);

        for (const [u, v, a, w, n, blind] of [
            [17.923, -113.553, Math.PI - 0.009, 10.289, 4],
            [23.042, -111.504, -Math.PI / 2, 4.186, 2],
            [32.423, -102.3, Math.PI, 4.492, 2],
            [34.83, -97.293, -1.605, 10.014, 5],
            [15.96, -94.702, -0.032, 5.458, 2, true],
            [13.026, -111.435, 1.538, 4.217, 2, true],
            [18.75, -93.27, 1.54, 3.019, 1, true],
            [26.862, -92.05, -0.031, 16.298, 6, true],
        ]) {
            pose(u, 0, v, a, () => wall(builder, w, n, false, blind));
        }

        for (let i = 0; i < 6; i++) {
            arc((i + 0.5) * phi, radius, () => wall(builder, span, 1, true));
        }

        pose(18.795, 0, -113.607, Math.PI, () => buildCondenser(builder, 0, 3.282));

        arc(3 * phi, radius, () => {
            box(metal, 0x61_65_6b, 0, 1.453, 0.154, 2.565, 2.429, 0.277);
            box(metal, enamel, 0, 1.395, 0.327, 2.241, 2.333, 0.158);

            for (const s of [-1, 1]) {
                box(glass, pane, s * 0.513, 1.497, 0.438, 0.881, 1.879, 0.102);
                box(metal, edge, s * 0.149, 1.374, 0.538, 0.052, 0.657, 0.089);
            }

            box(builder.concrete, 0xa0_9b_9a, 0, 0.011, 1.776, 4.26, 0.438, 3.677);
            box(builder.concrete, 0xa8_a3_9d, 0, 0, 3.741, 4.347, 0.246, 0.34);
        });

        for (let i = 0; i < 12; i++) {
            arc(((i + 0.5) * phi) / 2, r + 1.642, () => {
                box(metal, edge, 0, 3.241, 0, 1.346, 0.241, 3.811);
                box(metal, blue, 0, 3.26, 1.888, 1.413, 0.727, 0.152);
            });
        }

        for (const t of [0.138, 0.493, 1.078, 1.433]) {
            arc(t, r + 2.657, () => {
                box(matte, brass, 0, 1.383, 0, 0.631, 3.284, 0.631);
                box(matte, enamel, 0, 2.67, 0, 0.783, 0.224, 0.783);
                box(matte, brass, 0, 2.904, 0, 0.871, 0.266, 0.871);
                level(192);
                box(metal, edge, 0, 0.102, 0, 0.839, 0.253, 0.839);
                level();
            });
        }

        arc(phi, r + 1.493, () => buildCondenser(builder, 0, 3.973, 0, 1, 1.15));
    });
};
