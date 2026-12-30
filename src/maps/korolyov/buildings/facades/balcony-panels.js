import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';

import {sheetWall, edgePose} from './precast.js';

const dark = 0x5c_54_51;
const old = 0x9a_86_74;
const steel = 0x3f_45_4a;
const ivory = 0xd7_d1_bf;

const brick = [
    0xaa_49_33, 0x9b_47_2f, 0x99_36_30, 0x99_31_31, 0xb7_69_38, 0xc1_7b_3d, 0x99_43_2e, 0x86_32_28,
    0xa0_41_32, 0xc8_5f_32,
];

const grey = [
    0x49_50_56, 0x48_47_49, 0x52_50_51, 0x49_50_57, 0x3b_41_46, 0x38_3e_44, 0x55_59_5e, 0x44_48_4a,
];

// fitted balcony glazing above the original solid railing. A few have only the railing
const strip = (builder, points, y, h, warm, seed, exposed, replace) => {
    const n = (((Math.floor(seed * 153_421) + 15_501) % 2041) + 2041) % 2041;
    const paint = warm ? brick[(n * 37 + Math.floor(n / 41)) % 10] : grey[n % 8];
    let surface;

    if (replace) {
        surface = wallFinish.siding;
    } else {
        surface = warm ? wallFinish.weathered : wallFinish.rib;
    }

    for (let i = 0; i < points.length - 1; i++) {
        const side = points.length > 2 && i !== 1;

        edgePose(builder, points[i], points[i + 1], w => {
            const original = side && !warm && !exposed;
            const tile = original ? wallFinish.tar : surface;
            let color;

            if (original) {
                color = 0xbc_bb_b6;
            } else {
                color = replace ? ivory : paint;
            }

            const crown = exposed ? 0.946 : h;

            if (exposed) {
                sheetWall(builder, 0, w, y, y + crown, tile, color, seed);
            } else {
                buildElevation(builder, {
                    w,
                    h,
                    seed,
                    tile,
                    color,
                    base: y,
                    width: original ? 0 : w - (side ? 0.069 : 0.113),
                    height: h - 1.071,
                    kind: side ? wallStyle.verandaSide : wallStyle.metalFrame,
                });
            }

            builder.level(327);

            builder.box(
                builder.metal,
                replace ? 0x9c_94_8a : steel,
                0,
                y + 0.943,
                0.026,
                w,
                0.057,
                0.091,
            );

            if (!side && warm && !replace) {
                const div = w > 5.3 ? 5 : 3;

                for (let j = 1; j < div; j++) {
                    builder.box(
                        builder.metal,
                        n % 5 ? dark : old,
                        w * (j / div - 0.5),
                        y + 0.45,
                        0.027,
                        0.039,
                        0.922,
                        0.049,
                    );
                }
            }

            if (!exposed && !original && n % 4 === 0) {
                builder.box(
                    builder.metal,
                    n % 3 ? ivory : dark,
                    0,
                    y + 1.138,
                    0.014,
                    w,
                    0.069,
                    0.069,
                );
            }

            builder.level();
        });
    }
};

// the same run can have an open bay between two stacks of enclosed ones
export const buildIronBays = (
    builder,
    {
        x,
        z = 0,
        w,
        depth = 1.173,
        floor,
        from = 0,
        to = 9,
        seed = 0.32,
        warm = false,
        open = [],
        pvc = [],
        wrap = warm,
        first = true,
        last = true,
    },
) => {
    const {box, metal, matte} = builder;

    const a = x - w * 0.5 + 0.054,
        b = x + w * 0.5 - 0.054,
        d = z + depth,
        u = w - 0.105;

    const outer = [
        [a, z - 0.052],
        [a, d],
        [b, d],
        [b, z - 0.052],
    ];

    const points = wrap ? outer : outer.slice(1, 3);

    if (!wrap) {
        for (const s of [-1, 1]) {
            const mid = x + s * (w * 0.5 - 0.057);
            const low = floor(from);
            const high = floor(to);

            box(
                matte,
                0x9c_9b_95,
                mid,
                (low + high) * 0.5,
                z + depth * 0.5,
                0.096,
                high - low,
                depth + 0.122,
            );
        }
    }

    for (let i = from; i < to; i++) {
        const y = floor(i);
        const h = floor(i + 1) - y;
        const bare = open.includes(i);
        const key = seed + 0.2818 * i;

        if (bare) {
            buildElevation(builder, {
                x,
                z,
                w,
                base: y,
                h,
                width: Math.min(u - 0.654, 2.669),
                height: 1.824,
                color: 0x7d_77_71,
                seed: key,
                tile: wallFinish.weathered,
            });

            box(matte, 0x65_5b_4e, x + w * 0.216, y + 0.471, z + 0.035, 0.831, 0.903, 0.067);

            if (i % 3 === 0) {
                box(metal, 0x3e_3a_34, x, y + 1.011, d + 0.105, w, 0.068, 0.071);
            }
        }

        strip(builder, points, y, h, warm, key, bare, pvc.includes(i));

        if (first || i > from) {
            box(
                matte,
                warm ? 0x66_59_54 : 0x81_7d_73,
                x,
                y - 0.044,
                z + depth * 0.486,
                u + 0.086,
                0.139,
                depth + 0.141,
            );

            builder.level(227);
            box(metal, dark, x, y - 0.029, d + 0.061, u + 0.026, 0.066, 0.062);
            builder.level();
        }
    }

    if (last) {
        const y = floor(to);

        box(
            matte,
            warm ? old : 0x87_84_79,
            x,
            y - 0.031,
            z + depth * 0.496,
            w + 0.014,
            0.163,
            depth + 0.241,
        );

        box(metal, dark, x, y + 0.063, z + depth + 0.076, w + 0.114, 0.047, 0.287, 0, 0.126);
    }
};
