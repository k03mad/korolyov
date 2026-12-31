import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';

import {getShelterSupportRows} from './shelter-plan.js';

const iron = 0x32_38_40,
    slate = 0x50_59_63,
    wood = 0xb1_87_65;

const half = Math.PI * 0.5;

export const buildCourtyardAwning = (builder, building) => {
    const {w, l, height} = building;
    const {box, metal, matte} = builder;
    const woodwork = building.id === 799;
    const corner = building.id === 2607;
    const small = woodwork || corner;

    const h = height - 0.169,
        size = small ? 0.126 : 0.244;

    let paint;

    if (woodwork) {
        paint = 0x9d_69_43;
    } else {
        paint = corner ? 0x55_39_33 : slate;
    }

    for (const [x, z] of getShelterSupportRows(building)) {
        const y = builder.ground(x, z);
        box(metal, paint, x, (y + h) * 0.5 - 0.017, z, size, h - y + 0.128, size);
        box(matte, iron, x, y + 0.066, z, size + 0.144, 0.39, size + 0.144);
        box(metal, paint, x, h - 0.14, z, 0.845, 0.101, size - 0.033, 0, 0, x > 0 ? -0.374 : 0.374);
    }

    for (const s of [-1, 1]) {
        box(metal, paint, 0, h - 0.065, s * (l * 0.5 - (small ? 0.206 : 0.918)), w, 0.147, size);

        if (!small) {
            box(metal, 0xb0_bc_c4, 0, h, s * l * 0.5, w + 0.08, 0.319, 0.121);
        }
    }

    let cap;

    if (woodwork) {
        cap = 0x75_56_43;
    } else {
        cap = corner ? 0x39_30_30 : 0x80_86_89;
    }

    box(metal, cap, 0, h + 0.062, 0, w + 0.286, 0.164, l + 0.283);

    if (woodwork) {
        for (let i = 0; i < 32; i++) {
            box(matte, wood, (i - 15.5) * 0.251, h - 0.189, 0, 0.131, 0.182, l + 0.199);
        }

        for (const s of [-1, 1]) {
            const x = s * 1.838;

            for (let j = 0; j < 4; j++) {
                box(matte, wood, x, 0.481, (j - 1.5) * 0.141, 2.617, 0.096, 0.126);
            }

            box(matte, wood, x, 0.792, 0.267, 2.617, 0.328, 0.085, 0, 0.142);

            for (const d of [-1, 1]) {
                box(metal, iron, x + d * 1.04, 0.183, 0.017, 0.089, 0.587, 0.583);
            }
        }
    } else if (corner) {
        for (const s of [-1, 1]) {
            box(metal, 0x69_71_6b, s * (w * 0.5 - 0.19), 0.41, 0, 0.069, 0.994, l - 0.307);
            box(matte, wood, s * (w * 0.5 - 0.346), 0.462, 0, 0.419, 0.068, l - 0.311);
        }

        box(metal, 0x6a_72_6d, 0, 0.404, -l * 0.5 + 0.186, w - 0.427, 0.991, 0.072);
        box(matte, wood, 0, 0.456, -l * 0.5 + 0.41, w - 0.478, 0.093, 0.494);

        const board = buildStoreStrips(builder, 'shelter-sign', [
            ['МЕСТО ДЛЯ КУРЕНИЯ', '256f49', 'ffffff'],
        ]);

        board(0, -0.967, h - 0.358, l * 0.5 + 0.016, 1.554, 0.347, 0.092);
    }
};

// the yard structure at Sadovaya 4B is enclosed right up to its vented gables
export const buildSadovaya4B = (builder, building) => {
    const {box, matte, metal} = builder;
    const {w} = building;
    const {l} = building;
    const r = w * 0.5;
    const d = l * 0.5;
    const h = 6.294;
    const siding = 0x66_3b_2d;
    const trim = 0x59_2f_2b;
    const frame = 0x60_34_32;
    box(matte, siding, 0, h * 0.5 - 0.187, 0, w, h + 0.346, l);
    box(metal, 0x34_47_70, 0, 0.027, 0, w + 0.122, 0.446, l + 0.123);
    const rise = 1.358;

    for (const s of [-1, 1]) {
        const face = s > 0 ? 0 : Math.PI;

        builder.pose(0, 0, s * d, face, () => {
            builder.skin(matte, siding, [
                [
                    [-r, h - 0.037, 0],
                    [r, h - 0.037, 0],
                ],
                [
                    [0, h + rise, 0],
                    [0, h + rise, 0],
                ],
            ]);

            for (const x of [-r, -r / 3, r / 3, r]) {
                box(metal, frame, x, h * 0.5, 0.053, 0.141, h, 0.123);
            }

            box(metal, trim, 0, h * 0.5, 0.105, w, 0.111, 0.066);
            builder.level(166);

            for (let i = 2; i < 39; i++) {
                box(matte, trim, 0, (i * h) / 39, 0.014, w, 0.024, 0.038);
            }

            builder.level();
        });

        builder.pose(s * r, 0, 0, -s * half, () => {
            for (const x of [-d, -1.69, 1.69, d]) {
                box(metal, frame, x, h * 0.5, 0.037, 0.117, h, 0.153);
            }

            box(metal, trim, 0, h * 0.5, 0.081, l, 0.123, 0.093);
            builder.level(166);

            for (let i = 2; i < 39; i++) {
                box(matte, trim, 0, (i * h) / 39, 0.014, l, 0.024, 0.038);
            }

            builder.level();

            for (const x of [-3.34, 0, 3.34]) {
                box(metal, 0x26_1d_1e, x, 5.02, 0.094, 1.521, 1.319, 0.113);

                for (let j = 0; j < 9; j++) {
                    box(
                        metal,
                        0x63_3f_36,
                        x,
                        4.478 + j * 0.136,
                        0.174,
                        1.514,
                        0.069,
                        0.096,
                        0,
                        0.19,
                    );
                }
            }
        });

        const angle = Math.atan(rise / r);

        box(
            metal,
            trim,
            s * (r * 0.5 + 0.127),
            h + rise * 0.5,
            0,
            Math.hypot(r, rise) + 0.382,
            0.159,
            l + 0.792,
            0,
            0,
            -s * angle,
        );
    }

    const plaque = buildStoreStrips(builder, 'sadovaya-4b', [
        ['ул. Садовая   4Б', '144b97', 'ffffff'],
    ]);

    const sign = builder.graphic('botsman-sauna', 640, 276, ctx => {
        ctx.fillStyle = '#efe247';
        ctx.fillRect(0, 0, 640, 276);
        ctx.strokeStyle = '#bea139';
        ctx.lineWidth = 7;
        ctx.strokeRect(4, 4, 632, 268);
        ctx.fillStyle = '#303c79';
        ctx.textAlign = 'center';
        ctx.font = 'bold 34px Arial';
        ctx.fillText('ОЗДОРОВИТЕЛЬНЫЙ', 275, 52, 401);
        ctx.fillText('ЦЕНТР', 275, 90);
        ctx.font = '900 110px Arial';
        ctx.fillText('САУНА', 257, 194, 413);
        ctx.fillStyle = '#863f27';
        ctx.strokeStyle = '#b35e2e';
        ctx.beginPath();
        ctx.arc(542, 126, 69, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = 'bold 69px Arial';
        ctx.fillText('24', 542, 134);
        ctx.font = 'bold 26px Arial';
        ctx.fillText('ЧАСА', 542, 164);
        ctx.fillText('БОЦМАН', 320, 246);
    });

    box(metal, 0x68_62_52, 0.234, 4.379, d + 0.163, 4.366, 1.93, 0.074);
    builder.panel(sign, 0xff_ff_ff, 0.234, 4.379, d + 0.207, 4.346, 1.91);
    plaque(0, -r + 0.931, 3.358, d + 0.214, 1.326, 0.238, 0.052);

    builder.pose(-r, 0, 0.376, half, () => {
        box(metal, frame, 0, 1.166, 0.651, 3.451, 2.673, 1.345);
        buildShutter(builder, 0, 1.359, 2.697, -0.017, 2.279, 0x55_31_2d);
        box(metal, trim, 0, 2.651, 0.716, 3.714, 0.146, 1.718, 0, 0.235);
    });
};
