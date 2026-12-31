import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildLetterBox, lattice} from '../../../../city/architecture/post-office-entrance.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildArchedAwning,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';

import {postDoor, serviceDoor, officeDoor, northDoor, southDoor} from './post-office-plan.js';

const iron = 0x40_3c_3c;
const brick = 0xda_ce_b8;
const paper = 0xea_e9_e6;
const blue = 0x1c_45_90;
const burgundy = 0x74_37_36;
const sides = [-1, 1];
const head = 3.543;

const postSign = (ctx, w, h) => {
    ctx.translate(w / 2, h / 2);

    for (const [color, d] of [
        ['#f7f7f4', 0],
        ['#1b4e98', 6],
    ]) {
        ctx.fillStyle = color;
        ctx.fillRect(-w / 2 + d, -h * 0.326 + d, w - d * 2, h * 0.652 - d * 2);
        ctx.beginPath();
        ctx.arc(0, 0, h / 2 - d, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.fillStyle = '#f9faf7';
    ctx.font = 'bold 65px Arial';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillText('П О Ч Т А', -210, 6, 263);
    ctx.fillText('Р О С С И И', 207, 6, 264);

    // narrow feathered wings on the round centre of the old blue fascia
    for (const s of sides) {
        ctx.save();
        ctx.scale(s, 1);

        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(6, -6 + i * 5);
            ctx.lineTo(55 - i * 3, -39 + i * 13);
            ctx.lineTo(48 - i * 3, -25 + i * 12);
            ctx.lineTo(10, 4 + i * 4);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillRect(6, -28, 6, 34);
        ctx.fillRect(8, -33, 17, 7);
        ctx.fillRect(12, -43, 9, 7);
        ctx.fillRect(0, 25, 5, 21);
        ctx.restore();
    }

    ctx.fillRect(-12, -7, 24, 32);
    ctx.fillStyle = '#255098';
    ctx.fillRect(-7, -3, 14, 20);
};

const buildPostalEntry = (builder, walkLevel) => {
    const {box, metal, matte, level, concrete, rod} = builder;
    const frame = 0xbc_c4_c7;
    const ledge = 0.158;

    buildShopBay(builder, 0, 0.163, 1.654, ledge, 2.788, {
        n: 2,
        id: 24,
        door: 0,
        leaves: 2,
        frame,
        sill: 0.018,
        transom: 2.037,
    });

    box(metal, blue, 0, 1.178, 0.307, 1.547, 0.078, 0.019);
    buildCondenser(builder, 1.514, 2.879, 0.101, 1, 0.701);
    buildLetterBox(builder, 1.463, 1.138, 0.13, 0x1a_41_8c);
    const sign = builder.graphic('pavlova-post', 774, 152, postSign);
    const signY = 3.915 - walkLevel;
    box(metal, blue, 0, signY, 0.178, 2.872, 0.39, 0.32);
    builder.panel(sign, 0xff_ff_ff, 0, signY, 0.352, 2.888, 0.567);

    // the tiled approach rises directly to the door without a vertical step
    const slope = 0.081;
    box(concrete, 0xbf_b7_a9, 0, -0.032, 1.162, 2.241, 0.209, 2.281, 0, slope);
    box(metal, 0x68_6c_6f, 0, 3.216, 0.742, 2.498, 0.111, 1.527, 0, 0.069);

    for (const s of sides) {
        rod(metal, iron, [s * 1.194, 2.218, 0.132], [s * 1.194, 3.156, 1.403], 0.042);
        box(metal, iron, s * 1.22, 3.196, 0.742, 0.062, 0.173, 1.535, 0, 0.069);
    }

    box(builder.lamp, builder.light(0xff_f2_d8), 0, 3.069, 1.029, 0.256, 0.076, 0.236);
    level(112);

    for (let i = 0; i < 6; i++) {
        box(metal, iron, 0, 3.196 - i * 0.018, 0.188 + i * 0.245, 2.487, 0.047, 0.052);
    }

    for (let i = 0; i < 5; i++) {
        const z = 0.357 + i * 0.374;
        box(matte, 0x8e_8b_87, 0, 0.169 - z * slope, z, 2.233, 0.011, 0.019, 0, slope);
        box(matte, 0x8e_8b_87, -0.745 + i * 0.373, 0.078, 1.162, 0.018, 0.011, 2.257, 0, slope);
    }

    box(matte, 0xe3_bd_61, 0.238, 0.097, 1.019, 0.954, 0.018, 0.664, 0, slope);

    for (let row = 0; row < 5; row++) {
        const z = 0.758 + row * 0.131;

        for (let k = 0; k < 8; k++) {
            box(metal, 0xb7_94_42, -0.161 + k * 0.116, 0.19 - z * slope, z, 0.057, 0.028, 0.063);
        }
    }

    box(metal, blue, -1.416, 1.454, 0.123, 0.479, 0.942, 0.058);
    box(metal, burgundy, -1.641, 2.174, 0.13, 0.453, 0.412, 0.073);
    builder.panel(builder.letters('141071'), 0xff_ff_ff, -1.416, 1.812, 0.161, 0.391, 0.104);

    for (let i = 0; i < 6; i++) {
        box(matte, paper, -1.419, 1.197 + i * 0.077, 0.157, 0.379, 0.033, 0.023);
    }

    box(metal, 0xf2_c9_3a, -1.528, 0.926, 0.14, 0.227, 0.222, 0.046);
    box(metal, 0x25_79_44, -1.288, 0.926, 0.14, 0.224, 0.222, 0.046);
    box(metal, blue, -1.446, 0.414, 0.465, 0.314, 0.464, 0.304);
    box(metal, iron, -1.446, 0.651, 0.465, 0.274, 0.031, 0.268);

    for (const s of sides) {
        box(metal, iron, -1.446 + s * 0.174, 0.293, 0.462, 0.025, 0.624, 0.033);
    }

    level();
};

const paintWall = (builder, l, r, siding = false) => {
    const w = r - l,
        x = (l + r) / 2;

    const y = siding ? 0.312 : 0.508;

    builder.box(
        builder.concrete,
        siding ? 0x9b_92_85 : 0xa4_63_59,
        x,
        (y - 0.692) / 2,
        -0.089,
        w,
        y + 0.693,
        0.239,
    );

    buildElevation(builder, {
        x,
        w,
        h: head - y,
        base: y,
        color: siding ? 0xed_e1_c4 : brick,
        tile: siding ? wallFinish.siding : wallFinish.silicate,
        width: 0,
    });

    if (siding) {
        builder.box(builder.metal, burgundy, x, 3.822, 0.428, w + 0.176, 0.115, 1.334, 0, 0.61);
        builder.box(builder.metal, iron, x, 3.455, 0.942, w + 0.194, 0.129, 0.086);
        builder.box(builder.matte, paper, x, 3.463, 0.434, w + 0.178, 0.069, 1.033);
    } else {
        builder.box(builder.concrete, 0x8c_89_80, x, 3.439, 0.253, w, 0.165, 0.642);
        builder.box(builder.metal, iron, x, 3.523, 0.54, w, 0.062, 0.073);
    }
};

const windowBay = (builder, x, w, diamond = false) => {
    const col = diamond ? 0x60_4b_41 : paper;
    const y = diamond ? 0.705 : 0.753;
    const h = diamond ? 2.104 : 1.885;

    buildShopBay(builder, x, 0.082, w, y, h, {
        n: diamond ? 1 : 2,
        id: 24,
        frame: col,
        sill: 0.026,
        transom: diamond ? 2.26 : 1.448,
        tint: 0x9c_ac_af,
    });

    builder.box(builder.metal, col, x, y - 0.032, 0.198, w + 0.182, 0.094, 0.303, 0, 0.089);

    if (!diamond) {
        lattice(builder, x, y + 0.5 * h, 0.281, w, h, iron);
        return;
    }

    builder.level(126);

    for (const s of sides) {
        const slope = 1.417;

        for (let i = -6; i <= 6; i++) {
            const mid = i * 0.401;
            const a = Math.max(-w / 2, (-h / 2 - mid) / slope);
            const b = Math.min(w / 2, (h / 2 - mid) / slope);

            if (b <= a) {
                continue;
            }

            builder.rod(
                builder.metal,
                iron,
                [x + s * a, y + h / 2 + mid + a * slope, 0.212],
                [x + s * b, y + h / 2 + mid + b * slope, 0.212],
                0.02,
            );
        }
    }

    builder.level();
};

const canopyDoor = (builder, x) => {
    const {box, metal} = builder;
    box(metal, iron, x, 1.376, 0.118, 1.604, 2.421, 0.177);
    box(metal, 0x5d_42_38, x, 1.241, 0.219, 1.418, 2.095, 0.064);
    box(metal, paper, x + 0.467, 1.224, 0.305, 0.099, 0.336, 0.08);
    buildArchedAwning(builder, x, 2.709, 2.777, 2.308, 0.411, burgundy);
    box(builder.concrete, 0xb5_ae_a4, x, -0.032, 1.061, 2.557, 0.401, 2.161);

    for (const s of sides) {
        box(builder.concrete, 0xd1_bd_a5, x + s * 1.196, 0.182, 1.096, 0.162, 0.491, 2.173);
        builder.rod(metal, iron, [x + s * 1.18, 0.431, 1.554], [x + s * 1.18, 2.689, 2.247], 0.082);
    }
};

export const buildPavlovaPostOffice = (builder, w, halfDepth) => {
    const a = w / 2;
    paintWall(builder, -a, 5.668);
    paintWall(builder, 5.668, a, true);
    const pitch = w / 24;

    for (let i = 0; i < 8; i++) {
        windowBay(builder, (i - 11.5) * pitch, i < 3 ? 1.38 : 1.813, i >= 3);
    }

    const walkLevel = builder.ground(-postDoor, -halfDepth - 2.291) - 0.011;
    builder.pose(postDoor, walkLevel, 0, 0, () => buildPostalEntry(builder, walkLevel));

    for (let i = 1; i <= 4; i++) {
        buildShutter(builder, postDoor + pitch * i, 0.108, 1.848, 0.731, 2.077, 0xbe_bf_b9, true);
    }

    for (const y of [2.216, 2.878]) {
        buildCondenser(builder, 0.194, y, 0.127, -1, 0.637);
    }

    buildShutter(builder, serviceDoor, 0.135, 1.623, 0.197, 2.592, 0x57_38_30);
    builder.box(builder.concrete, 0xbe_b7_aa, serviceDoor, -0.041, 0.73, 1.827, 0.442, 1.546);

    for (const x of [6.982, 9.725, 12.621, 15.447, 21.293, 24.074, 26.883]) {
        windowBay(builder, x, 1.473);
    }

    canopyDoor(builder, officeDoor);
};

export const buildPostOfficeEnd = (builder, span, side) => {
    const south = side < 0;
    paintWall(builder, -span / 2, span / 2, south);

    if (south) {
        windowBay(builder, -4.126, 1.394);
        windowBay(builder, 2.837, 1.352);
        canopyDoor(builder, southDoor);

        const plate = builder.graphic('pavlova-2', 297, 237, (ctx, w, h) => {
            ctx.fillStyle = '#eff0ed';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#245082';
            ctx.lineWidth = 7;
            ctx.strokeRect(4, 4, w - 8, h - 8);
            ctx.fillStyle = '#1f4772';
            ctx.textAlign = 'center';
            ctx.font = 'bold 94px Arial';
            ctx.fillText('2', w / 2, 91);
            ctx.font = '44px Arial';
            ctx.fillText('улица', w / 2, 147);
            ctx.font = 'bold 50px Arial';
            ctx.fillText('ПАВЛОВА', w / 2, 205);
        });

        builder.panel(plate, 0xff_ff_ff, -6.372, 2.284, 0.105, 1.017, 0.795);
    } else {
        windowBay(builder, -3.39, 1.442);
        buildShutter(builder, northDoor, 0.128, 1.434, 0.49, 2.29, 0x56_3c_36);

        for (let i = 0; i < 3; i++) {
            builder.box(
                builder.concrete,
                0xac_a5_9a,
                northDoor,
                -0.172 - i * 0.164,
                0.691 + i * 0.309,
                2.561,
                1.321,
                1.369,
            );
        }

        for (const s of sides) {
            builder.box(
                builder.metal,
                0x74_77_78,
                northDoor + s * 0.684,
                3.191,
                0.816,
                1.47,
                0.114,
                1.784,
                0,
                0,
                -s * 0.307,
            );
        }

        builder.box(builder.plaster, 0xc3_bd_b7, 5.321, 0.823, 0.043, 3.828, 1.234, 0.102);
    }
};
