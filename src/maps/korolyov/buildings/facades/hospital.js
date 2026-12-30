import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';

import {buildClassroomWindows} from './campus.js';

const {PI} = Math;
const metalTint = 0x9e_a5_a8;
const white = 0xe6_e5_e0;
const blue = 0x26_50_78;

const dark = 0x34_3b_3e,
    floor = 0x9a_95_8e,
    slate = 0x78_77_77;

export const drawClinicSymbol = (ctx, x, y, size) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 100, size / 100);
    ctx.lineWidth = 7;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const draw = (color, points, close = false) => {
        ctx.strokeStyle = color;
        ctx.beginPath();

        for (const [pointsX, pointsY] of points) {
            ctx.lineTo(pointsX, pointsY);
        }

        if (close) {
            ctx.closePath();
        }

        ctx.stroke();
    };

    draw('#103a74', [
        [-37, -2],
        [-37, -13],
        [-15, -13],
        [-15, -37],
        [13, -37],
        [13, -14],
        [36, -14],
        [36, -6],
    ]);

    draw('#dd242d', [
        [-37, 9],
        [-37, 16],
        [-13, 16],
        [-13, 37],
        [16, 37],
        [16, 15],
        [36, 15],
        [36, 6],
    ]);

    ctx.beginPath();
    ctx.strokeStyle = '#c92229';
    ctx.lineWidth = 3.8;
    ctx.moveTo(20, -30);
    ctx.bezierCurveTo(58, -25, 54, -8, 39, 7);
    ctx.stroke();
    ctx.strokeStyle = '#103a74';
    ctx.beginPath();
    ctx.moveTo(-44, 12);
    ctx.bezierCurveTo(-51, 38, -2, 31, 29, 19);
    ctx.stroke();
    ctx.lineWidth = 2.2;

    draw('#cc1826', [
        [-42, 2],
        [-18, 2],
        [-13, -1],
        [-6, 4],
        [1, -10],
        [5, 11],
        [9, 0],
        [14, 2],
        [25, 2],
    ]);

    ctx.restore();
};

export const buildClinicName = (builder, caption, x, y, z, w, h, official = false) => {
    const sign = builder.graphic(
        `kkb ${caption}`,
        official ? 1792 : 832,
        148,
        (ctx, cw, ch) => {
            ctx.textBaseline = 'middle';
            ctx.textAlign = 'center';
            ctx.lineJoin = 'round';

            if (official) {
                drawClinicSymbol(ctx, 83, 73, 137);
            }

            const inset = official ? 156 : 0;
            ctx.font = official ? 'bold 76px Arial' : 'bold 84px Arial';
            const cx = (cw + inset) * 0.5;
            ctx.fillStyle = '#625e5e';
            ctx.fillText(caption, cx + 3, ch * 0.548 + 5, cw - inset - 19);
            ctx.fillStyle = '#f6fbf9';
            ctx.fillText(caption, cx, ch * 0.548, cw - inset - 23);
        },
        true,
    );

    builder.panel(sign, builder.light(0xff_ff_ff, 0.941), x, y, z, w, h);
};

export const buildHandrail = (
    builder,
    points,
    h = 1.003,
    paint = metalTint,
    low = 0.597,
    gap = 1.481,
) => {
    const {rod, line} = builder;

    for (const height of [h, low]) {
        line(
            builder.metal,
            paint,
            points.map(([x, y, z]) => [x, y + height, z]),
            height === h ? 0.051 : 0.038,
            0.042,
            6,
        );
    }

    for (let i = 1; i < points.length; i++) {
        const [x, y, z] = points[i - 1],
            [u, v, w] = points[i];

        const n = Math.max(Math.ceil(Math.hypot(u - x, w - z) / gap), 1);

        for (let j = i === 1 ? 0 : 1; j <= n; j++) {
            const a = x + ((u - x) * j) / n,
                b = y + ((v - y) * j) / n,
                c = z + ((w - z) * j) / n;

            rod(builder.metal, paint, [a, b - 0.087, c], [a, b + h, c], 0.042, 0.042, 6);
            builder.drum(builder.metal, slate, a, b + 0.017, c, 0.061, 0.059, 0.044, 7);
        }
    }
};

export const buildClinicSteps = (
    builder,
    x,
    z,
    width,
    y,
    rise,
    count,
    run = 0.35,
    color = 0xaa_a7_9f,
) => {
    const {box, metal} = builder;
    const h = rise / count;

    for (let j = 0; j < count; j++) {
        const top = y + rise - j * h,
            v = z + run * (j + 0.5);

        box(builder.concrete, color, x, top - h * 0.5 - 0.084, v, width, h + 0.167, run + 0.009);
        box(metal, 0x73_70_6d, x, top - 0.014, v + run * 0.5, width + 0.013, 0.033, 0.024);
    }
};

export const buildClinicRamp = (builder, x, z, w, y, rise, length) => {
    const {box, metal} = builder;
    const rampAngle = Math.atan2(rise, length);
    const l = Math.hypot(rise, length);

    box(
        builder.concrete,
        0xa6_9f_94,
        x,
        y + rise * 0.5 - 0.162,
        z + length * 0.5,
        w,
        0.318,
        l,
        0,
        rampAngle,
    );

    for (const s of [-1, 1]) {
        const u = x + s * (w * 0.5 - 0.096);

        box(
            metal,
            0x77_7c_7d,
            u,
            y + rise * 0.5 + 0.036,
            z + length * 0.5,
            0.058,
            0.099,
            l,
            0,
            rampAngle,
        );

        buildHandrail(
            builder,
            [
                [u, y + rise, z],
                [u, y, z + length],
            ],
            0.986,
            0xc0_c0_b9,
        );
    }
};

export const buildClinicDoor = (builder, x, z, a, caption, settings = {}) => {
    const y = builder.ground(x, z);

    const {
        width = 5.644,
        rise = 0.639,
        depth = 2.748,
        roof = 3.838,
        paint = white,
        door = 0xbe_bd_b9,
        posts = true,
        solid = false,
        n = 4,
        rampAlong = 0,
    } = settings;

    builder.pose(x, y, z, a, () => {
        const {box, metal, matte} = builder;
        const platform = depth - 0.271;
        const stepWidth = width - 0.683;

        box(
            builder.concrete,
            floor,
            0,
            rise * 0.5 - 0.334,
            platform * 0.5,
            width,
            rise + 0.665,
            platform,
        );

        box(
            builder.granite,
            0xb5_b6_b3,
            0,
            rise - 0.033,
            platform * 0.5,
            width + 0.033,
            0.088,
            platform + 0.102,
        );

        buildClinicSteps(builder, 0, platform, stepWidth, 0, rise, n);

        for (const s of [-1, 1]) {
            const u = s * (stepWidth * 0.5 - 0.091);

            if (posts) {
                box(
                    builder.plaster,
                    paint,
                    (width * 0.5 - 0.248) * s,
                    (roof + rise) * 0.5 - 0.119,
                    platform - 0.369,
                    0.298,
                    roof - rise + 0.182,
                    0.299,
                );
            }

            const points = [
                [u, rise, platform],
                [u, 0.036, platform + n * 0.35],
            ];

            if (s !== rampAlong) {
                points.unshift([u, rise, 0.174]);
            }

            buildHandrail(builder, points, 0.957);

            if (s === rampAlong) {
                builder.pose(width * 0.5 * s, 0, platform * 0.5, -s * PI * 0.5, () => {
                    buildClinicRamp(builder, 0, 0, 1.396, 0, rise, 7.012);
                });
            }
        }

        const leaves = Math.min(3.627, width - 0.836);

        if (solid) {
            box(matte, dark, 0, rise + 1.174, 0.083, 2.127, 2.351, 0.176);
            box(metal, door, 0, rise + 1.141, 0.186, 1.926, 2.253, 0.134);
            box(metal, slate, 0, rise + 1.13, 0.263, 0.041, 2.225, 0.024);
            box(metal, metalTint, 0.153, rise + 1.126, 0.294, 0.037, 0.365, 0.105);
        } else {
            buildShopBay(builder, 0, 0.109, leaves, rise, 2.654, {
                n: 4,
                door: 1,
                leaves: 2,
                frame: door,
                transom: 2.294,
                sill: 0.023,
                id: 5,
                tint: 0xaa_bd_c1,
            });
        }

        box(metal, blue, -1.993, rise + 1.678, 0.14, 0.604, 0.365, 0.084);
        builder.level(98);

        for (let j = 0; j < 3; j++) {
            box(
                metal,
                0xdb_dd_d5,
                -1.993,
                rise + 1.746 - j * 0.067,
                0.194,
                j === 1 ? 0.488 : 0.353,
                0.033,
                0.016,
            );
        }

        builder.level();

        box(
            builder.concrete,
            0xbf_c1_bf,
            0,
            roof - 0.19,
            depth * 0.495,
            width + 0.499,
            0.333,
            depth + 0.277,
        );

        box(metal, paint, 0, roof - 0.149, depth + 0.136, width + 0.571, 0.514, 0.146);
        box(metal, slate, 0, roof + 0.078, depth * 0.5, width + 0.67, 0.082, depth + 0.422);

        box(
            builder.lamp,
            builder.light(0xff_ee_d1),
            0,
            roof - 0.374,
            depth * 0.562,
            0.813,
            0.086,
            0.371,
        );

        if (caption) {
            box(metal, blue, 0, roof - 0.141, depth + 0.214, width + 0.166, 0.465, 0.061);
            buildClinicName(builder, caption, 0, roof - 0.112, depth + 0.256, width - 0.143, 0.479);
        }
    });
};

export const buildWardWall = (builder, w, n, rows, options = {}) => {
    const {
        x = 0,
        z = 0.056,
        base = 0.891,
        h = 3.524,
        cap = 0.81,
        seed = 0.391,
        color = 0xe5_cf_b2,
        width = 2.09,
        tile = wallFinish.silicate,
        kind = wallStyle.transom,
        height = 1.903,
        band = false,
        units = 0,
        baseWall = true,
        plinth,
    } = options;

    buildClassroomWindows(builder, x, z, w, n, rows, {
        base,
        h,
        cap,
        seed,
        color,
        width,
        tile,
        kind,
        height,
        baseWall,
        plinth,
    });

    if (band) {
        for (let j = 1; j <= rows; j++) {
            builder.box(
                builder.matte,
                band,
                x,
                base + h * j + 0.049,
                z + 0.044,
                w + 0.021,
                0.124,
                0.091,
            );
        }
    }

    for (let i = 0; i < units; i++) {
        const u = ((i + 1) * w) / (units + 1) - w * 0.5;
        const j = Math.floor(((u + w * 0.5) * n) / w);

        buildCondenser(
            builder,
            x + w * ((j + 0.5) / n - 0.5),
            base + h * ((i * 3 + 1) % rows) + 0.387,
            z + 0.033,
        );
    }
};

export const buildWallVent = (builder, x, y, z, w = 0.694, height = 0.391) => {
    builder.box(builder.matte, 0x51_53_54, x, y, z, w, height, 0.078);
    builder.level(179);

    for (let i = -2; i <= 2; i++) {
        builder.box(
            builder.metal,
            0xb6_b8_b7,
            x,
            y + height * 0.184 * i,
            z + 0.058,
            w + 0.037,
            height * 0.097,
            0.082,
            0,
            0.22,
        );
    }

    builder.level();
};
