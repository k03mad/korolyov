import {verandaDepth, verandaWidth} from './villa-plan.js';

const dark = 0x52_31_29;
const cedar = 0x77_44_35;
const cream = 0xe7_de_c8;
const sides = [-1, 1];

const buildTrellis = (builder, w, low, high, depth) => {
    const {box, matte} = builder;
    const h = high - low;
    builder.level(112);

    for (const dir of sides) {
        // обрезаем диагонали по краям проёма между стойками
        for (let x = -h + 0.157; x < w; x += 0.339) {
            const from = Math.max(0, -x),
                to = Math.min(h, w - x);

            if (to - from < 0.044) {
                continue;
            }

            const span = to - from;
            const y = (from + to) * 0.5;

            box(
                matte,
                dark,
                dir * (x + y - w * 0.5),
                low + y,
                depth + dir * 0.009,
                0.026,
                span * Math.SQRT2,
                0.023,
                0,
                0,
                -dir * Math.PI * 0.25,
            );
        }
    }

    builder.level();
};

const buildVerandaRail = (builder, w, d, top, sections, hasTrellis) => {
    const {box, matte} = builder;
    box(matte, cedar, 0, 0.528, d, w, 0.878, 0.088);
    box(matte, dark, 0, 1.016, d, w + 0.036, 0.132, 0.179);
    box(matte, cedar, 0, 0.122, d, w, 0.114, 0.171);
    box(matte, cream, 0, top - 0.119, d, w + 0.073, 0.236, 0.191);

    for (let i = 0; i <= sections; i++) {
        const x = w * (i / sections - 0.5);
        box(matte, cream, x, top * 0.5, d, 0.148, top, 0.157);
        box(matte, cedar, x, 0.561, d + 0.038, 0.179, 1.078, 0.168);

        for (const y of [top - 0.572, top - 0.428, 1.109]) {
            box(matte, dark, x, y, d, 0.165, 0.062, 0.171);
        }
    }

    builder.level(181);
    const n = Math.floor(w / 0.153);

    for (let i = 0; i < n; i++) {
        box(
            matte,
            i % 3 ? cedar : 0x65_3a_2d,
            w * ((i + 0.5) / n - 0.5),
            0.556,
            d + 0.067,
            0.11,
            0.843,
            0.083,
        );
    }

    builder.level();

    if (hasTrellis) {
        buildTrellis(builder, w - 0.108, 1.059, top - 0.222, d - 0.069);
    }
};

export const buildTimberVeranda = (builder, wall, top, hasTrellis) => {
    const {box, metal, matte, plaster} = builder;
    const w = verandaWidth;
    const d = verandaDepth;
    const y = wall.base + wall.h;
    const opening = top - y - 0.233;
    const border = 0x9d_8e_78;

    // неглубокий ризалит под балконом
    box(plaster, wall.color, 0, y * 0.5, 0.122, w - 0.044, y, 0.248);
    box(builder.concrete, 0x63_54_4a, 0, wall.base - 0.641, 0.117, w + 0.025, 1.282, 0.308);

    for (const s of sides) {
        const x = s * (w * 0.5 - 0.251);

        for (let k = 0; k < 7; k++) {
            const h = (y - wall.base) / 7;
            box(plaster, cream, x, wall.base + (k + 0.5) * h, 0.223, 0.521, h - 0.016, 0.247);
        }

        box(plaster, cream, x, y - 0.572, 0.236, 0.668, 0.133, 0.336);
    }

    builder.pose(0, y, 0, 0, () => {
        box(matte, cream, 0, -0.183, d * 0.5, w + 0.251, 0.441, d + 0.209);

        for (let i = 0; i < 3; i++) {
            const v = -0.313 + i * 0.127;
            box(matte, border, 0, v, d + 0.106, w + 0.262, 0.032, 0.029);

            for (const s of sides) {
                box(matte, border, s * (w * 0.5 + 0.124), v, d * 0.5, 0.034, 0.032, d + 0.224);
            }
        }

        buildVerandaRail(builder, w, d, opening, 2, hasTrellis);

        for (const s of sides) {
            builder.pose(s * w * 0.5, 0, d * 0.5, -s * Math.PI * 0.5, () =>
                buildVerandaRail(builder, d, 0, opening, 1, hasTrellis),
            );
        }

        box(matte, cream, 0, opening + 0.061, d * 0.5, w + 0.442, 0.16, d + 0.554, 0, 0.148);
        box(metal, 0x74_74_6b, 0, opening + 0.166, d * 0.5, w + 0.612, 0.09, d + 0.716, 0, 0.148);
    });
};
