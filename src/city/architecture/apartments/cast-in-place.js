import {DoubleSide} from 'three';

import {buildConcreteFrame} from '../concrete-frame.js';

const iron = 0x46_50_59;
const steel = 0x89_91_95;
const yellow = 0xc4_81_2b;
const red = 0xc7_37_25;
const gray = 0xd6_cf_c6;
const brown = 0x98_63_3e;
const edge = 0xc3_b9_ab;

// nets supported by a row of cantilever arms, with the fabric dipping between them
const catchNet = (builder, w, y, seed) => {
    const {rod, skin, metal, line} = builder;

    const mesh = builder.graphic('Улавливающая сетка', 160, 64, (ctx, W, H) => {
        ctx.strokeStyle = '#696a67';
        ctx.lineWidth = 0.927;
        ctx.beginPath();

        for (let i = -16; i <= 40; i++) {
            ctx.moveTo(i * 4, 0);
            ctx.lineTo(i * 4 + H, H);
            ctx.moveTo(i * 4, H);
            ctx.lineTo(i * 4 + H, 0);
        }

        ctx.stroke();
    });

    mesh.side = DoubleSide;
    mesh.alphaTest = 0.488;
    const n = Math.ceil(w / 4.83);
    const dx = w / n;

    for (let i = 0; i <= n; i++) {
        const x = -w * 0.5 + i * dx;
        const lift = 0.894 + 0.085 * Math.cos(i * 0.434 + seed);
        rod(metal, iron, [x, y - 0.216, 0.131], [x, y + lift, 2.427], 0.065);
        rod(metal, steel, [x, y + 1.689, 0.071], [x, y + lift, 2.427], 0.018);

        if (i === n) {
            break;
        }

        const hem = [],
            sheet = [[], [], []];

        for (let j = 0; j <= 4; j++) {
            const u = x + j * dx * 0.25;
            const fall = 0.421 * Math.sin(j * Math.PI * 0.25);
            hem.push([u, y + lift - fall, 2.427 - 0.237 * fall]);
            sheet[0].push([u, y - 0.027, 0.171, j * 0.25, 0]);
            sheet[1].push([u, y - 0.333 - fall, 1.486, j * 0.25, 0.5]);
            sheet[2].push([...hem[j], j * 0.25, 1]);
        }

        line(metal, iron, hem, 0.029);
        skin(mesh, 0x93_96_98, sheet);
    }
};

const pour = (builder, w, count, h, base, side, seed, nets) => {
    const {box, metal, matte, concrete, level} = builder;
    const end = side % 2;

    // window rhythm of the climbing formwork, mirrored on the two long elevations
    const slots = end
        ? [1.884, 5.172, 1.173, 1.768, 1.215, 3.051, 1.269, 1.182]
        : [1.052, 1.156, 5.584, 1.468, 1.112, 1.034, 1.158, 1.693, 4.982, 1.071, 1.073];

    if (side > 1) {
        slots.reverse();
    }

    const top = base + count * h;
    const total = slots.reduce((a, b) => a + b, 0);
    const reveal = 0.367;
    const post = (w - total) / (slots.length + 1);
    let x = -w * 0.5;

    const left = side % 2 ? -w * 0.5 + 3.546 : -w * 0.5 + 2.882,
        wide = end ? 3.72 : 2.539;

    const foundation = (a, b) =>
        box(concrete, gray, (a + b) * 0.5, base * 0.5 - 0.682, 0.014, b - a, base + 1.352, reveal);

    foundation(-w * 0.5, left - wide * 0.5);
    foundation(left + wide * 0.5, w * 0.5);
    box(concrete, edge, left, base - 0.214, 0.012, wide, 0.431, reveal);
    box(matte, 0x3e_39_36, left, base * 0.5 - 0.305, -0.416, wide, base + 0.287, 0.095);

    for (let i = 0; i <= slots.length; i++) {
        box(
            concrete,
            i % 3 ? gray : edge,
            x + post * 0.5,
            (top + base) * 0.5,
            0.017,
            post + 0.007,
            top - base,
            reveal,
        );

        x += post;

        if (i === slots.length) {
            break;
        }

        const r = slots[i];
        const cx = x + r * 0.5;
        x += r;

        if (r > 2.897) {
            level(351);

            for (let j = 0; j < count; j++) {
                const y = base + h * j + 0.724;

                if (j % 4 === 0) {
                    box(matte, brown, cx, y - 0.693, 0.843, r - 0.231, 0.173, 1.895);
                    box(metal, iron, cx, y - 0.588, 1.766, r - 0.189, 0.131, 0.072);

                    for (const s of [-1, 1]) {
                        box(
                            metal,
                            yellow,
                            cx + s * r * 0.366,
                            y - 0.68,
                            0.793,
                            0.226,
                            0.173,
                            2.511,
                        );
                    }
                }

                if ((j + side) % 5 === 1) {
                    continue;
                }

                box(matte, red, cx, y, 0.04, r, 0.122, 0.069);
                box(matte, red, cx, y + 0.534, 0.04, r, 0.093, 0.069);
                const m = Math.ceil(r / 0.452);

                for (let l = 0; l < m; l += 2) {
                    box(
                        matte,
                        0xe9_e9_da,
                        x - r + ((l + 0.5) * r) / m,
                        y,
                        0.089,
                        r / m,
                        0.119,
                        0.034,
                    );
                }
            }

            level();
        }
    }

    for (let i = 0; i < count; i++) {
        box(concrete, edge, 0, base + h * (i + 1) - 0.348, 0.016, w, 0.694, reveal);
        box(concrete, gray, 0, base + h * i + 0.16, 0.017, w, 0.33, reveal);
    }

    box(concrete, edge, 0, top - 0.097, 0.045, w + 0.172, 0.239, 0.417);
    level(517);
    // projecting wall shutters, guard posts and bundles of starter bars
    const countX = Math.max(2, Math.round(w / 2.446));

    for (let i = 0; i < countX; i++) {
        const u = ((i + 0.5 - countX * 0.5) * w) / countX;
        const shoring = Math.sin(i + side * 2.7 + seed) > 0.21;

        if (shoring) {
            box(matte, brown, u, top + 0.449, 0.28, w / countX - 0.032, 1.073, 0.156);

            for (let k = 0; k < 2; k++) {
                box(metal, yellow, u - 0.571 + 1.174 * k, top + 0.461, 0.399, 0.104, 1.252, 0.092);
            }
        }

        box(metal, iron, u, top + 0.59, -0.116, 0.048, 1.212, 0.048);

        for (const delta of [-0.224, 0.106]) {
            box(
                matte,
                iron,
                u + delta,
                top + 0.379,
                -0.213,
                0.036,
                1.293 + Math.sin(i + seed) * 0.751,
                0.043,
            );
        }
    }

    box(metal, red, 0, top + 1.116, -0.055, w, 0.054, 0.072);
    level(255);

    for (let j = 0; j <= countX; j++) {
        const u = (j / countX - 0.5) * w;
        box(matte, 0x75_6c_61, u, base * 0.5, 0.204, 0.043, base, 0.038);

        for (let v = 0.76; v < base; v += 1.081) {
            box(matte, 0x52_4a_42, u + 0.164, v, 0.207, 0.055, 0.057, 0.032);
        }
    }

    if (nets && count > 5) {
        catchNet(builder, w, top - h * 2 + 0.287, seed + side);

        if (count > 9) {
            catchNet(builder, w, top - h * 6 + 0.341, seed * 2 + side);
        }
    }

    level();
};

export const buildCastTower = (builder, width, depth, n, base = 4.283, h = 3.012, seed = 1) => {
    const m = n - 1;

    buildConcreteFrame(builder, width - 0.314, depth - 0.313, m, {
        exposed: false,
        base,
        h,
        works: 0,
    });

    const faces = [
        [0, depth * 0.5, 0, width],
        [width * 0.5, 0, -Math.PI * 0.5, depth],
        [0, -depth * 0.5, Math.PI, width],
        [-width * 0.5, 0, Math.PI * 0.5, depth],
    ];

    for (const [side, [x, z, a, w]] of faces.entries()) {
        builder.pose(x, 0, z, a, () => pour(builder, w, m, h, base, side, seed, side !== 1));
    }

    const top = base + m * h;

    for (let i = 0; i < 2; i++) {
        const x = i ? width * 0.19 : -width * 0.17;
        builder.box(builder.concrete, edge, x, top + 0.884, 1.895, 5.232, 1.732, 0.427);
        builder.box(builder.concrete, gray, x + 2.421, top + 0.884, -0.323, 0.416, 1.732, 4.826);
        builder.box(builder.corrugated, brown, x, top + 1.664, 1.561, 5.231, 0.958, 0.331);
        builder.box(builder.matte, yellow, x, top + 1.367, 1.285, 5.61, 0.111, 0.144);
    }
};
