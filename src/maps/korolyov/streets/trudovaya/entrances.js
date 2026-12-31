import {fanlight} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';

const red = 0x7d_38_30;
const light = 0xe9_e6_db;
const zinc = 0x6e_78_7b;
const steel = 0x36_36_3a;
const sides = [-1, 1];

export const pitchedHood = (builder, x, y, depth, width, lift, shade) => {
    const {box, metal, skin} = builder;
    const run = width * 0.5;
    const span = Math.hypot(run, lift);

    for (const s of sides) {
        box(
            metal,
            shade,
            x + s * run * 0.5,
            y + lift * 0.5,
            depth * 0.49,
            span + 0.096,
            0.091,
            depth + 0.093,
            0,
            0,
            -s * Math.atan2(lift, run),
        );
    }

    skin(metal, shade, [
        [
            [x - run, y, depth],
            [x + run, y, depth],
        ],
        [
            [x, y + lift, depth],
            [x, y + lift, depth],
        ],
    ]);

    box(metal, steel, x, y - 0.017, depth, width + 0.051, 0.059, 0.067);
};

export const curvedHood = (builder, x, y, depth, width, lift, shade) => {
    const {rod, metal, skin} = builder;

    const point = (i, z) => {
        const angle = (i * Math.PI) / 14;
        return [x - width * 0.5 * Math.cos(angle), y + lift * Math.sin(angle), z];
    };

    const front = [],
        rear = [];

    for (let i = 0; i <= 14; i++) {
        front.push(point(i, depth));
        rear.push(point(i, 0));

        if (i > 0) {
            rod(metal, steel, front[i - 1], front[i], 0.057);
        }
    }

    skin(metal, shade, [front, rear]);
    skin(metal, shade, [rear, front]);
};

const buildArch = (builder, isTrudovaya) => {
    const {box, metal, matte, rod} = builder;
    const y = 4.022;
    box(matte, 0xa2_85_62, 0, y - 0.204, 0.065, 2.899, 0.317, 0.203);
    box(metal, zinc, 0, y - 0.069, 0.151, 2.984, 0.073, 0.316);
    fanlight(builder, 0, 0.042, 1.569, y, 0.905, {n: isTrudovaya ? 1 : 3, base: 0.071, rail: 0});
    builder.level(118);

    if (isTrudovaya) {
        for (let i = 1; i <= 5; i++) {
            const a = (i * Math.PI) / 6;

            rod(
                metal,
                light,
                [0, y + 0.028, 0.112],
                [0.774 * Math.cos(a), y + 0.859 * Math.sin(a), 0.112],
                0.034,
            );
        }
    } else {
        box(metal, light, 0, y + 0.408, 0.107, 0.528, 0.029, 0.051);
        box(metal, light, 0, y + 0.418, 0.106, 0.034, 0.838, 0.041);
    }

    for (let i = 0; i < 15; i++) {
        const a = ((i + 0.5) * Math.PI) / 15;

        box(
            matte,
            0xb8_a2_80,
            0.962 * Math.cos(a),
            y + 0.053 + 1.013 * Math.sin(a),
            0.042,
            0.248,
            0.181,
            0.082,
            0,
            0,
            a,
        );
    }

    builder.level();
};

export const buildResidenceDoor = (builder, {x, n, depth}, ground, isTrudovaya) => {
    const {metal, matte, box, rod} = builder;

    if (n === 2) {
        buildArch(builder, isTrudovaya);
    }

    const y = ground + 0.148;
    buildStoop(builder, x, 0.002, 2.117, y, 1, 0.148, depth);

    for (const s of sides) {
        box(
            matte,
            isTrudovaya ? light : 0xbd_ab_8c,
            x + s * 0.996,
            y + 1.136,
            0.081,
            0.201,
            2.356,
            0.162,
        );
    }

    box(metal, steel, x, y + 1.127, 0.109, 1.834, 2.282, 0.226);
    box(metal, red, x, y + 1.102, 0.231, 1.749, 2.196, 0.074);
    box(metal, 0x55_25_22, x - 0.289, y + 1.089, 0.277, 0.021, 2.178, 0.023);
    box(metal, steel, x - 0.488, y + 1.186, 0.292, 0.121, 0.241, 0.059);
    box(metal, zinc, x - 0.126, y + 1.097, 0.341, 0.051, 0.251, 0.096);
    box(builder.lamp, builder.light(0xff_f0_d8), x - 1.026, y + 1.902, 0.207, 0.149, 0.189, 0.135);

    if (n === 1) {
        curvedHood(builder, x, y + 2.32, 1.163, 2.306, 0.451, red);

        if (!isTrudovaya) {
            for (const s of sides) {
                box(metal, steel, x + 1.103 * s, y + 1.039, 1.073, 0.053, 2.637, 0.049);
            }
        }
    } else if (isTrudovaya) {
        pitchedHood(builder, x, y + 2.351, 1.091, 2.24, 0.479, zinc);
    } else {
        const h = n === 2 ? 3.194 : 2.488;
        box(metal, zinc, x, y + h, 0.625, 2.389, 0.105, 1.396, 0, 0.249);

        for (const s of sides) {
            rod(
                metal,
                steel,
                [x + s * 1.078, y + h - 0.556, 0.116],
                [x + s * 1.078, y + h - 0.181, 1.248],
                0.042,
            );
        }
    }

    builder.level(101);

    const plaque = builder.graphic(`trudovaya-entrance-${n}`, 328, 113, (ctx, w, h) => {
        ctx.fillStyle = '#174578';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#e2e8ef';
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#faf9eb';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'italic bold 46px Georgia';
        ctx.fillText(`Подъезд № ${n}`, w * 0.5, n === 1 ? 36 : 57, w - 21);

        if (n === 1) {
            ctx.font = 'italic 39px Georgia';
            ctx.fillText('кв. 1–20', w * 0.5, 83);
        }
    });

    builder.panel(plaque, 0xff_ff_ff, x + 0.081, y + 1.908, 0.274, 0.386, 0.127);
    builder.level();
};
