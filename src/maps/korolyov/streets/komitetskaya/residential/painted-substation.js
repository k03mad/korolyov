import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {random} from '../../../../../core/planar.js';

import {brickShed, substation, ventHouse} from './north-plots.js';

const iron = 0x5c_68_6c;
const rim = 0x55_86_95;
const sky = 0x86_b7_c9;
const sides = [-1, 1];

const meadow = (ctx, w, h, side) => {
    const rnd = random(640 + side);

    const dot = (color, x, y, a, b = a, angle = 0) => {
        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.ellipse(x, y, a, b, angle, 0, Math.PI * 2);
        ctx.fill();
    };

    const rect = (color, x, y, width, height) => {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, width, height);
    };

    const tree = (x, y, r) => {
        rect('#644b35', x - r * 0.058, y - r * 1.94, r * 0.117, r * 1.953);

        for (let i = 0; i < 70; i++) {
            const t = rnd() * Math.PI * 2;
            const d = rnd() * r;

            dot(
                ['#37674a', '#20704c', '#58853a', '#5b9543'][i % 4],
                x + Math.sin(t) * d,
                y - 1.752 * r + Math.cos(t) * d * 0.694,
                (0.133 + 0.138 * rnd()) * r,
            );
        }
    };

    const skyPaint = ctx.createLinearGradient(0, 0, 0, h);
    skyPaint.addColorStop(0, '#68abc9');
    skyPaint.addColorStop(0.55, '#c1d9cf');
    skyPaint.addColorStop(1, '#5297b0');
    rect(skyPaint, 0, 0, w, h);

    for (let i = 0; i < 31; i++) {
        dot('#ffffff22', w * rnd(), h * 0.387 * rnd(), 10 + 70 * rnd(), 6 + 9 * rnd());
    }

    for (let i = 0; i < 17; i++) {
        dot(i % 2 ? '#5c8763' : '#598d76', rnd() * w, 263, 61 + 94 * rnd(), 17 + 58 * rnd());
    }

    rect('#719fa1', 0, 251, w, 74);
    dot('#5b9b48', 0, h, w * 0.748, 155);
    dot('#5a9046', w, h, w * 0.812, 183);
    dot('#42834a', w * 0.563, h, w, 97);
    tree(w * 0.216, 293, 59);
    tree(w * 0.132, 323, 121);

    for (let i = 0; i < 11; i++) {
        tree(w * (0.891 + rnd() * 0.122), 274 + rnd() * 35, 29 + 21 * rnd());
    }

    for (let i = 0; i < 469; i++) {
        dot(i % 4 ? '#26462c44' : '#e2d76188', rnd() * w, h - 87 * rnd(), 1.72, 3.717, rnd() * 2);
    }

    if (side === 0) {
        // домик на холме и маленький футболист у настоящих ворот
        rect('#b27a44', 669, 119, 154, 109);

        for (let i = 0; i < 10; i++) {
            rect('#774b31', 662, 119 + 11 * i, 168, 2);
        }

        for (const x of [683, 761]) {
            rect('#f1bd76', x, 142, 36, 49);
            rect('#4d6270', x + 5, 147, 26, 38);
            rect('#dba860', x + 17, 145, 3, 44);
        }

        ctx.fillStyle = '#774834';
        ctx.beginPath();
        ctx.moveTo(632, 127);
        ctx.lineTo(742, 43);
        ctx.lineTo(853, 127);
        ctx.fill();
        tree(844, 263, 118);
        dot('#23618a', 568, 297, 29, 53, -0.634);
        dot('#253c50', 527, 333, 28, 12);
        dot('#255f83', 514, 292, 54, 23, 0.455);
        dot('#253c50', 470, 271, 25, 11, 0.337);
        dot('#6b442b', 624, 244, 56, 17, 0.285);
        dot('#e5b832', 567, 239, 57, 63, -0.354);
        dot('#f6d363', 548, 238, 34, 27);

        for (const x of [493, 558]) {
            dot('#533525', x, 134, 19);
        }

        dot('#845338', 529, 166, 54, 48);
        dot('#e5bd7f', 507, 182, 43, 22, -0.138);
        dot('#37271d', 473, 174, 11, 7);
        dot('#2d2420', 511, 151, 6, 9);
        dot('#f0e2d4', 512, 147, 2);
        dot('#eeeada', 412, 236, 31);

        for (let i = 0; i < 5; i++) {
            const angle = i * 0.4 * Math.PI;
            dot('#293035', 412 + Math.cos(angle) * 25, 236 + Math.sin(angle) * 25, 6, 9, angle);
        }

        dot('#31373a', 412, 236, 10);
    } else if (side === 3) {
        dot('#c28c54', 272, 291, 54, 19);
        dot('#814631', 295, 265, 36);
        dot('#c68249', 295, 265, 25);
        dot('#7a4730', 295, 265, 14);
        dot('#daae72', 226, 271, 17, 24);

        for (const x of [216, 232]) {
            rect('#734832', x, 227, 3, 34);
            dot('#f1e8cd', x, 227, 8);
            dot('#33352c', x - 3, 225, 4);
        }
    }

    for (let i = 0; i < 36; i++) {
        rect('#453b382e', 0, 11 * i, w, 1.26);

        for (let x = 14 * (i % 2); x < w; x += 29) {
            rect('#39392c26', x, 11 * i, 1.07, 11);
        }
    }

    for (let i = 0; i < 1100; i++) {
        rect('#fff4df18', rnd() * w, rnd() * h, 2 + 11 * rnd(), 1 + 3 * rnd());
    }
};

const paintedBox = builder => {
    const {box, panel, metal, matte} = builder;
    box(matte, sky, 0, 1.996, 0, 10.717, 4.608, 6.311);
    box(metal, rim, 0, 4.308, 0, 10.893, 0.116, 6.47, 0, 0.019);

    for (let i = 0; i < 4; i++) {
        const w = i % 2 ? 6.297 : 10.703;
        const z = i % 2 ? 5.367 : 3.164;

        const paint = builder.graphic(
            `komitetskaya-turf-${i}`,
            i % 2 ? 574 : 970,
            384,
            (ctx, u, v) => meadow(ctx, u, v, i),
        );

        builder.pose(0, 0, 0, Math.PI - (i * Math.PI) / 2, () => {
            panel(paint, 0xff_ff_ff, 0, 2.035, z, w, 4.406);
            box(metal, rim, 0, 4.196, z + 0.036, w + 0.023, 0.113, 0.129);

            for (const s of sides) {
                box(metal, rim, s * (w * 0.5 - 0.027), 3.782, z + 0.03, 0.087, 1.067, 0.124);
            }

            if (i === 2) {
                for (const u of [-3.428, 0, 3.428]) {
                    box(metal, 0x33_64_54, u, 1.103, z + 0.064, 1.759, 2.287, 0.108);
                    box(metal, 0x9c_a9_9e, u, 1.118, z + 0.137, 0.043, 2.216, 0.053);
                    box(metal, iron, u, 2.447, z + 0.115, 1.976, 0.093, 0.488, 0, 0.193);
                }
            }
        });
    }
};

const redShed = builder => {
    const {box, metal, matte, pose} = builder;
    box(matte, 0x98_5f_41, 0, 2.042, 0, 14.505, 5.041, 10.406);
    box(metal, iron, 0, 4.618, 0, 14.668, 0.155, 10.591);

    for (let i = 0; i < 4; i++) {
        const w = i % 2 ? 10.401 : 14.516;
        const z = i % 2 ? 7.268 : 5.211;

        pose(0, 0, 0, (Math.PI * i) / 2, () => {
            for (const [base, h, color] of [
                [-0.201, 2.465, 0x71_93_b8],
                [2.264, 2.297, 0xc0_81_64],
            ]) {
                buildElevation(builder, {
                    w,
                    width: 0,
                    base,
                    h,
                    tile: wallFinish.brick,
                    color,
                    z: z + 0.021,
                });
            }

            box(matte, 0x8e_59_41, 0, 4.449, z + 0.035, w, 0.154, 0.107);

            if (i === 1 || i === 2) {
                for (const x of i === 1 ? [-2.046] : [-4.832, 4.832]) {
                    box(metal, 0x9c_9f_a7, x, 1.602, z + 0.084, 1.972, 3.314, 0.157);
                    box(metal, iron, x, 2.783, z + 0.163, 1.684, 0.689, 0.143);
                    box(metal, 0x92_9e_ad, x, 2.574, z + 0.322, 1.718, 0.999, 0.107, 0, 0.294);
                    box(metal, iron, x, 1.121, z + 0.172, 0.058, 2.217, 0.059);
                }
            }
        });
    }
};

const blueShed = builder => {
    const {box, metal, matte} = builder;
    const [w, d] = ventHouse.slice(3);
    box(matte, 0x93_ba_d2, 0, 1.359, 0, w, 3.588, d);
    box(metal, 0x48_67_78, 0, 3.206, 0, w + 0.308, 0.152, d + 0.306);
    box(metal, 0x73_8b_98, 0, 3.313, 0, w + 0.163, 0.071, d + 0.176);

    for (const x of [-1.583, 0, 1.583]) {
        for (const y of [0.634, 2.369]) {
            const z = d * 0.5;
            box(metal, 0x73_9a_b3, x, y, z + 0.014, 1.073, 0.911, 0.112);
            box(metal, 0x45_63_72, x, y, z + 0.082, 0.956, 0.818, 0.046);

            for (let i = 0; i < 9; i++) {
                box(
                    metal,
                    0x73_97_aa,
                    x,
                    y - 0.365 + i * 0.091,
                    z + 0.142,
                    0.973,
                    0.065,
                    0.115,
                    0,
                    0.392,
                );
            }
        }
    }

    box(metal, 0x6a_8d_a4, w * 0.5, 1.021, -0.389, 0.122, 2.21, 1.126);
    box(metal, 0x42_59_69, w * 0.5 + 0.132, 1.057, 0.011, 0.197, 0.052, 0.09);
};

export const buildSubstations = builder => {
    for (const [[x, z, a], draw] of [
        [substation, paintedBox],
        [brickShed, redShed],
        [ventHouse, blueShed],
    ]) {
        builder.pose(x, builder.ground(x, z), z, a, () => draw(builder));
    }
};
