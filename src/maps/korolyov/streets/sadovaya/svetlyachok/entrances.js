import {masonryStairs} from '../../../buildings/facades/civic-facades.js';

const deepGreen = 0x1e_71_59;
const cream = 0xef_ec_e5;

const buildAwning = builder => {
    const {box, metal, matte} = builder;

    for (const s of [-1, 1]) {
        box(metal, deepGreen, s * 0.844, 3.376, 1.016, 1.813, 0.101, 2.246, 0, 0, -0.312 * s);
        box(matte, 0x33_88_72, s * 0.843, 3.274, 2.103, 1.803, 0.221, 0.073, 0, 0, -0.312 * s);
        box(metal, deepGreen, s * 1.351, 1.759, 1.636, 0.075, 2.697, 0.075);
        box(metal, deepGreen, s * 1.348, 3.028, 0.953, 0.105, 0.143, 1.983);
    }

    box(metal, deepGreen, 0, 3.658, 1.013, 0.137, 0.118, 2.294);
};

export const buildEntry = (builder, main) => {
    const {box, matte, metal, glass, rod, level} = builder;
    const colour = main ? deepGreen : 0x58_65_70;
    masonryStairs(builder, 0, 0.595, 0, 4, 2.336);
    box(metal, cream, 0, 1.842, 0.064, 1.722, 2.557, 0.141);

    for (const side of [-1, 1]) {
        box(glass, 0x4c_65_72, side * 0.389, 2.164, 0.156, 0.697, 1.241, 0.056);
        box(metal, colour, side * 0.138, 1.544, 0.238, 0.038, 0.354, 0.056);
        box(builder.concrete, 0xa6_ad_ae, side * 1.22, 0.24, 0.704, 0.176, 0.916, 1.563);
        box(metal, colour, side * 1.229, 1.531, 0.732, 0.063, 0.066, 1.495);
        rod(metal, colour, [side * 1.229, 1.531, 1.47], [side * 1.229, 0.936, 2.527], 0.06);

        for (let i = 0; i < 12; i++) {
            const z = 0.142 + i * 0.214;
            const y = 1.521 - Math.max(0, z - 1.465) * 0.566;
            box(metal, colour, side * 1.229, y - 0.427, z, 0.032, 0.915, 0.032);
        }
    }

    if (main) {
        buildAwning(builder);
        box(matte, 0x4b_82_64, 1.649, 2.073, 0.103, 0.647, 0.779, 0.063);
        level(136);

        const info = builder.graphic('svetlyachok-14', 338, 394, (ctx, w, h) => {
            ctx.fillStyle = '#317061';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#e2e8de';
            ctx.lineWidth = 4;
            ctx.strokeRect(7, 7, w - 14, h - 14);
            ctx.textAlign = 'center';
            ctx.fillStyle = '#fffbec';
            ctx.font = '600 35px Arial';
            ctx.fillText('Детский сад', w / 2, 80);
            ctx.font = 'bold 86px Arial';
            ctx.fillText('№ 14', w / 2, 196);
            ctx.font = 'bold 39px Arial';
            ctx.fillText('«Светлячок»', w / 2, 268);
            ctx.font = '26px Arial';
            ctx.fillText('ул. Садовая, 4А', w / 2, 350);
        });

        builder.panel(info, 0xff_ff_ff, 1.649, 2.073, 0.144, 0.619, 0.747);
        level();
    } else {
        box(metal, 0x66_72_7d, 0, 3.251, 0.837, 2.954, 0.183, 1.879, 0, 0.047);

        for (const s of [-1, 1]) {
            rod(metal, colour, [1.212 * s, 2.744, 0.036], [1.212 * s, 3.21, 1.553], 0.056);
        }
    }

    box(builder.lamp, builder.light(0xff_eb_c3), 0, 3.058, 1.113, 0.45, 0.115, 0.254);
    level(154);
    box(matte, 0x9a_a3_a8, 0, 1.74, 0.165, 0.019, 2.237, 0.018);
    box(metal, 0xee_c3_4a, 0, 0.541, 1.579, 2.258, 0.065, 0.051);
    box(metal, 0xee_c3_4a, 0, 0.093, 2.545, 2.438, 0.065, 0.047);
    level();
};
