import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';

import {logHouseDoors} from './drive-plan.js';

const both = [-1, 1];
const {PI} = Math;
const brown = 0x59_42_3a;
const wine = 0x83_3e_39;
const trim = 0xec_e9_df;
const slate = 0x74_75_73;
const dark = 0x3c_35_32;
const yTop = 6.693;
const bark = [0x71_5b_4c, 0x80_69_5d, 0x7c_68_5b, 0x77_63_57, 0x87_73_63, 0x69_54_49];

const courses = (builder, w, posts, patched = false) => {
    const {box, matte, rod} = builder;
    box(matte, dark, 0, yTop * 0.5, 0, w, yTop, 0.043);
    box(builder.concrete, wine, 0, -0.183, 0.041, w + 0.052, 1.076, 0.208);
    box(matte, wine, 0, 0.273, 0.126, w + 0.109, 0.099, 0.141);

    const log = (x, r, i, paint) => {
        const y = 0.475 + 0.247 * i;
        rod(matte, paint, [x, y, 0.019], [r, y, 0.019], 0.294, 0.282, 10);
    };

    for (let i = 0; i < 26; i++) {
        const color = bark[(i * 7 + Math.floor(i * 0.65)) % bark.length];

        if (!patched || i >= 10) {
            log(-w * 0.5, w * 0.5, i, color);
            continue;
        }

        // faded paint remains on the east gable facing the car park
        const u = [-2.411, -0.87, -0.87, 0.246][Math.max(0, i - 6)];
        log(-w * 0.5, u, i, color);
        log(u, w * 0.5, i, i % 2 ? 0xb4_80_70 : 0xc3_98_87);
    }

    for (const x of posts) {
        box(matte, brown, x, 3.396, 0.146, 0.234, 6.53, 0.129);
        box(matte, 0x82_69_57, x - 0.054, 3.404, 0.206, 0.067, 6.542, 0.025);
    }
};

const windowFrame = (builder, x, y, w, h, paint, panes, topLight = true) => {
    const {box, matte, metal, glass, level} = builder;
    const frame = paint === trim ? trim : 0x73_54_43;
    box(matte, paint, x, y, 0.161, w + 0.264, h + 0.237, 0.196);
    box(glass, paint === trim ? 0x75_80_87 : 0x59_5d_60, x, y, 0.267, w, h, 0.042);
    box(matte, paint, x, y + h * 0.5 + 0.108, 0.192, w + 0.392, 0.137, 0.246);
    box(metal, paint, x, y - h * 0.5 - 0.108, 0.214, w + 0.347, 0.093, 0.283, 0, 0.114);
    level(176);
    const top = topLight ? h * 0.247 : h * 0.5;

    for (let i = 0; i <= panes; i++) {
        const u = x + w * (i / panes - 0.5);
        box(matte, frame, u, y, 0.311, 0.048, h + 0.059, 0.058);
    }

    if (topLight) {
        box(matte, frame, x, y + top, 0.309, w, 0.055, 0.063);
    }

    if (panes === 3) {
        box(matte, frame, x, y + 0.027, 0.306, w / 3, 0.056, 0.067);
        box(metal, 0xa2_95_80, x + 0.199, y + 0.118, 0.337, 0.019, 0.157, 0.028);
    }

    level();
};

const porch = (builder, x, d) => {
    const {box, metal, matte, rod} = builder;
    const y = builder.ground(x, d + 0.644) + 0.154;
    box(builder.concrete, 0x95_84_77, x, y - 0.227, 0.524, 2.088, 0.453, 1.067);
    box(matte, dark, x, y + 1.071, 0.153, 1.956, 2.156, 0.128);
    box(metal, wine, x - 0.324, y + 1.063, 0.236, 1.198, 2.119, 0.061);
    box(metal, 0x76_38_33, x + 0.643, y + 1.063, 0.236, 0.682, 2.119, 0.061);
    box(metal, 0x4b_44_42, x + 0.119, y + 0.954, 0.321, 0.047, 0.294, 0.071);

    for (const s of both) {
        box(matte, wine, x + s * 0.982, y + 1.136, 0.207, 0.185, 2.311, 0.217);

        rod(
            metal,
            wine,
            [x + 0.999 * s, y + 1.573, 0.284],
            [x + 0.999 * s, y + 2.301, 1.277],
            0.063,
        );
    }

    box(metal, 0x57_35_37, x, y + 2.331, 0.716, 2.482, 0.071, 1.329, 0, 0.122);
    box(metal, slate, x, y + 2.379, 0.718, 2.549, 0.042, 1.401, 0, 0.122);
    box(metal, 0x55_43_40, x, y + 2.229, 1.392, 2.54, 0.136, 0.049);
    box(matte, trim, x, y + 2.151, 0.327, 0.137, 0.145, 0.151);
    builder.orb(builder.lamp, builder.light(0xff_ef_d7), x, y + 2.112, 0.417, 0.108, 0.107, 0.099);
    windowFrame(builder, x, 3.616, 0.842, 1.314, trim, 1, false);
    windowFrame(builder, x, 5.576, 0.877, 0.421, trim, 1, false);
};

const numberPlate = builder => {
    const plaque = builder.graphic('grabina-4b', 512, 185, (ctx, w, h) => {
        ctx.fillStyle = '#e3e7e5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2f4158';
        ctx.fillRect(328, 1, 6, h);
        ctx.textAlign = 'center';
        ctx.font = 'bold 44px Georgia';
        ctx.fillText('улица', 164, 63);
        ctx.font = 'bold 59px Georgia';
        ctx.fillText('ГРАБИНА', 164, 144, 307);
        ctx.font = 'bold 106px Georgia';
        ctx.fillText('4Б', 423, 129, 161);
    });

    builder.box(builder.metal, dark, -13.351, 3.372, 0.201, 1.677, 0.616, 0.112);
    builder.panel(plaque, 0xff_ff_ff, -13.351, 3.372, 0.265, 1.634, 0.591);
};

const roof = (builder, w, l) => {
    const {box, metal, level, rod} = builder;
    const lift = 2.147;
    buildHippedRoof(builder, w, l, yTop, {tint: slate, hip: 5.392, lift, flues: 0, guards: false});

    for (const s of both) {
        const x = 8.666 * s;
        box(builder.brick, 0xb7_80_5e, x, yTop + 1.19, -1.774, 0.894, 2.407, 0.841);
        box(builder.matte, dark, x, yTop + 2.51, -1.774, 0.765, 0.276, 0.737);
        box(metal, slate, x, yTop + 2.68, -1.774, 1.127, 0.083, 1.026);
    }

    builder.pose(-w * 0.5 + 1.837, 0, 0, PI / 2, () => {
        box(builder.matte, brown, 0, 7.665, -0.67, 1.857, 1.352, 1.414);
        box(metal, slate, 0, 8.376, -0.644, 2.233, 0.112, 1.946, 0, 0.07);

        for (const s of both) {
            box(builder.matte, dark, s * 0.449, 7.827, 0.047, 0.853, 0.908, 0.098);

            for (let i = 0; i < 7; i++) {
                box(
                    metal,
                    0xad_a6_99,
                    s * 0.449,
                    7.431 + 0.137 * i,
                    0.117,
                    0.827,
                    0.063,
                    0.078,
                    0,
                    -0.397,
                );
            }
        }

        builder.orb(metal, 0xd7_d5_c6, 0.558, 8.382, 0.203, 0.362, 0.358, 0.094, 16);
        rod(metal, dark, [0.51, 8.092, 0.228], [0.5, 8.259, 0.659], 0.041);
    });

    level(144);

    for (let i = -85; i <= 85; i++) {
        const x = i * 0.209;
        const t = Math.max(0, (Math.abs(x) - w * 0.5 - 0.476 + 5.392) / 5.392);

        for (const s of both) {
            const r = l * 0.5 + 0.513;

            rod(
                metal,
                0x88_88_87,
                [x, yTop + 0.055, s * r],
                [x, yTop + lift - (lift - 0.043) * t + 0.012, s * r * t],
                0.029,
                0.026,
            );
        }
    }

    level();
};

export const buildLogHouse = (builder, {w, l}) => {
    const {box, matte, pose} = builder;
    const d = l * 0.5;
    box(matte, dark, 0, 2.961, 0, w, 7.241, l);

    pose(0, 0, d, 0, () => {
        courses(builder, w, [-w * 0.5, -11.121, -8.66, 0, 8.66, 11.121, w * 0.5]);

        for (const [i, x] of [
            -15.79, -12.625, -6.483, -2.253, 2.253, 6.483, 12.625, 15.79,
        ].entries()) {
            for (const row of [0, 1]) {
                const modern = !row && i >= 4;
                const wood = i < 2 ? 0x72_4d_40 : 0x91_69_4c;
                const paint = modern ? trim : wood;

                windowFrame(
                    builder,
                    x,
                    1.996 + row * 2.997,
                    1.413,
                    1.442,
                    paint,
                    modern ? 2 : 3,
                    !modern,
                );
            }
        }

        for (const x of logHouseDoors) {
            porch(builder, x, d);
        }

        numberPlate(builder);
        builder.level(127);
        box(builder.metal, 0xba_a6_6c, 0, 2.868, 0.266, w, 0.044, 0.054);
        builder.level();
    });

    pose(0, 0, -d, PI, () => {
        courses(builder, w, [-w * 0.5, -10.284, -3.427, 3.427, 10.284, w * 0.5]);

        for (let i = 0; i < 10; i++) {
            for (const row of [0, 1]) {
                const older = (i + 3 * row) % 4 === 1;

                windowFrame(
                    builder,
                    (i - 4.5) * 3.397,
                    1.996 + row * 2.997,
                    1.411,
                    1.452,
                    older ? brown : trim,
                    older ? 3 : 2,
                    older,
                );
            }
        }
    });

    for (const s of both) {
        pose(s * w * 0.5, 0, 0, (-s * PI) / 2, () => courses(builder, l, [-d, 0, d], s === -1));
    }

    roof(builder, w, l);
};
