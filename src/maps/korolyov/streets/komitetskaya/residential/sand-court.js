import {mat} from '../../../../../city/furniture/sports-ground.js';
import {random} from '../../../../../core/planar.js';

import {courtPaving} from './south-walks.js';

const red = 0xc6_42_36;
const blue = 0x26_57_9c;
const yellow = 0xee_b7_37;
const steel = 0x5d_60_64;
const sides = [-1, 1];
const sand = [-28.517, -76.449, -5.166, -66.479];

const swings = builder => {
    const {box, metal, matte, line, rod} = builder;

    for (const s of sides) {
        const x = 1.872 * s;

        for (const t of sides) {
            rod(metal, blue, [x, -0.076, t * 1.097], [x, 2.526, t * 0.206], 0.071);

            rod(
                metal,
                steel,
                [s * 0.918 + 0.244 * t, 2.658, 0],
                [s * 0.918 + 0.238 * t, 0.444, 0],
                0.026,
            );

            line(
                metal,
                blue,
                [
                    [x, 0.511, 0.838 * t],
                    [x, 0.817, 0.591 * t],
                    [x, 1.411, 0.429 * t],
                    [x, 1.496, 0.571 * t],
                ],
                0.04,
            );
        }

        line(
            metal,
            blue,
            [
                [x, 2.514, -0.203],
                [x, 2.66, -0.131],
                [x, 2.731, 0],
                [x, 2.66, 0.131],
                [x, 2.514, 0.203],
            ],
            0.079,
        );

        box(matte, red, 0.918 * s, 0.466, 0, 0.528, 0.089, 0.337);

        if (s === 1) {
            box(matte, red, 0.918, 0.573, -0.137, 0.53, 0.291, 0.077);

            for (const t of sides) {
                box(matte, red, 0.918 + 0.228 * t, 0.57, 0, 0.061, 0.177, 0.324);
            }
        }
    }

    rod(metal, blue, [-1.88, 2.678, 0], [1.88, 2.678, 0], 0.091);
};

const rocker = builder => {
    const {box, metal, matte, drum} = builder;
    box(metal, yellow, 0, 0.346, 0, 0.418, 0.879, 0.344);
    box(metal, blue, 0, 0.536, 0, 3.682, 0.097, 0.157, 0, 0, 0.171);

    for (const s of sides) {
        const y = 0.614 + 0.26 * s;
        box(matte, blue, s * 1.577, y, 0, 0.541, 0.066, 0.314, 0, 0, 0.171);
        box(metal, steel, 1.261 * s, y + 0.178, 0, 0.042, 0.486, 0.043);
        box(metal, blue, 1.261 * s, y + 0.392, 0, 0.069, 0.066, 0.488);

        builder.pose(
            1.862 * s,
            y + 0.1,
            0,
            0,
            () => drum(matte, red, 0, 0, 0, 0.239, 0.074, 0.239, 12),
            1,
            0,
            Math.PI / 2,
        );
    }
};

const climb = builder => {
    const {box, metal, matte, line, orb, rod, level} = builder;

    for (const s of sides) {
        for (const t of sides) {
            const x = 1.663 * s,
                z = 1.023 * t;

            rod(metal, blue, [x, -0.138, z], [x, 2.27, z], 0.093);
            box(metal, yellow, x, 2.272, 0, 0.085, 0.079, 2.117);
            box(metal, blue, 0, 2.269, z, 3.341, 0.081, 0.082);
            box(metal, red, -0.633 * s, 1.027, z, 0.058, 2.246, 0.059);
            box(metal, blue, x, 1.085, z * 0.085, 0.054, 2.261, 0.058);
        }

        for (let i = 1; i <= 7; i++) {
            const t = (i - 4) * 0.432;
            box(metal, yellow, t, 2.278, 0, 0.036, 0.055, 2.041);
            box(metal, blue, 1.655 * s, 0.284 * i, 0.51 * s, 0.048, 0.044, 0.929);
            box(metal, steel, 0, 0.288 * i, s * 1.024, 1.24, 0.029, 0.032);
        }

        for (let i = 0; i < 3; i++) {
            box(
                matte,
                (i + s) % 2 ? red : yellow,
                1.15 * s,
                0.509 + 0.478 * i,
                s * 1.031,
                0.969,
                0.46,
                0.045,
            );

            for (const t of sides) {
                orb(
                    matte,
                    0xc0_af_8d,
                    1.15 * s + 0.247 * t,
                    0.509 + 0.478 * i + 0.098 * t,
                    s * 1.064,
                    0.059,
                    0.043,
                    0.048,
                    7,
                );
            }
        }

        for (let i = -1; i < 2; i++) {
            box(metal, steel, i * 0.33, 1.093, 1.021 * s, 0.024, 2.183, 0.026);
        }

        line(
            metal,
            red,
            [
                [1.642 * s, 2.254, -0.724 * s],
                [2.233 * s, 2.254, -0.72 * s],
                [2.369 * s, 2.046, -0.721 * s],
                [2.369 * s, 0.014, -0.72 * s],
            ],
            0.055,
        );
    }

    level(146);

    line(
        metal,
        red,
        Array.from({length: 44}, (_, i) => [
            2.132 + 0.292 * Math.cos(i * 0.331),
            0.147 + i * 0.046,
            -0.633 + 0.306 * Math.sin(i * 0.331),
        ]),
        0.039,
    );

    level();
};

export const sandItems = [
    [swings, -24.12, -71.883, 0, 3.862, 2.234, 2.779],
    [climb, -12.732, -71.726, -0.011, 4.817, 2.231, 2.312],
    [rocker, -17.29, -67.296, 0, 3.827, 0.511, 1.32],
    [rocker, -19.088, -75.603, 0, 3.827, 0.511, 1.32],
];

const sandSurface = builder =>
    builder.graphic('komitetskaya-26-sand', 960, 408, (ctx, w, h) => {
        const rand = random(3619);
        ctx.fillStyle = '#dbc39e';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 1797; i++) {
            const x = rand() * w,
                y = rand() * h;

            const alpha = rand() * 0.177;

            ctx.fillStyle =
                rand() < 0.52 ? `rgba(152,118,84,${alpha})` : `rgba(255,244,219,${alpha})`;

            ctx.beginPath();
            ctx.ellipse(x, y, 7 + rand() * 29, 4 + rand() * 14, rand() * Math.PI, 0, Math.PI * 2);
            ctx.fill();
        }

        // отталкиваясь, дети выбивают две продольные ямки под сиденьями
        for (const delta of [-0.918, 0.918]) {
            const x = ((-24.12 + delta - sand[0]) / (sand[2] - sand[0])) * w;
            const y = ((-71.883 - sand[1]) / (sand[3] - sand[1])) * h;
            const pool = ctx.createRadialGradient(x, y, 2, x, y, 23);
            pool.addColorStop(0, 'rgba(100,67,44,0.42)');
            pool.addColorStop(0.71, 'rgba(141,91,57,0.23)');
            pool.addColorStop(1, 'rgba(255,234,189,0)');
            ctx.save();
            ctx.translate(x, y);
            ctx.scale(1, 2.25);
            ctx.translate(-x, -y);
            ctx.fillStyle = pool;
            ctx.fillRect(x - 25, y - 25, 50, 50);
            ctx.restore();
        }

        for (let i = 0; i < 4128; i++) {
            const x = rand() * w,
                y = rand() * h;

            const a = Math.PI * rand();

            const length = 1.12 + rand() ** 3 * 5.48,
                r = 0.69 + rand() ** 2 * 1.78;

            for (const s of [-1, 1]) {
                ctx.fillStyle = s < 0 ? 'rgba(95,65,41,0.24)' : 'rgba(255,248,200,0.29)';
                ctx.beginPath();
                ctx.ellipse(x + s * 0.461, y + s * 0.84, length, r, a, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    });

export const buildSandCourt = builder => {
    mat(builder, ...sand, 0xff_ff_ff, 0.028, sandSurface(builder));

    for (const [draw, x, z, a] of sandItems) {
        builder.pose(x, builder.ground(x, z), z, a, () => draw(builder));
    }
};

export const placeSandCourt = (f, {tiles, block}, cover) => {
    const {square} = courtPaving(f, tiles, cover);
    square(...sand, 'earth');

    for (const [, x, z, a, w, l, h] of sandItems) {
        block(f, x, z, w, l, h, 'rail', a);
    }
};
