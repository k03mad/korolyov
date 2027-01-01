import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const iron = 0x48_4a_4b;
const white = 0xe7_e6_e1;
const nickel = 0xaa_ae_ae;
const sides = [-1, 1];
const length = 2.076;
const landing = 1.859;
const stairsX = 0.725;

const buildDisplayForm = (builder, tee, pants, bent) => {
    const {matte, drum, rod, orb} = builder;
    const ivory = 0xd6_cd_b9;
    drum(builder.metal, nickel, 0, 0.014, 0, 0.204, 0.023, 0.204, 9);
    drum(matte, tee, 0, 1.072, 0, 0.221, 0.46, 0.206, 10, 0, 0.651);
    drum(matte, tee, 0, 1.322, 0, 0.207, 0.064, 0.104, 10, 0, 0.67);
    drum(matte, ivory, 0, 1.392, 0, 0.057, 0.127, 0.072, 8);
    orb(matte, ivory, 0, 1.523, 0.012, 0.097, 0.142, 0.109, 8);

    for (const side of sides) {
        const u = side * 0.095;
        const foot = [u * 1.117, 0.149, side * 0.046];
        rod(matte, pants, [u, 0.891, 0], foot, 0.164, 0.186, 8);
        orb(matte, ivory, foot[0], 0.088, foot[2], 0.051, 0.095, 0.064, 6);
        orb(matte, ivory, foot[0], 0.065, foot[2] + 0.057, 0.05, 0.044, 0.108, 6);
        const elbow = [side * 0.249, 1.016, 0.005];
        const cuff = [side * 0.23, 1.13, 0];
        rod(matte, tee, [side * 0.163, 1.298, 0], cuff, 0.163, 0.179, 7);
        rod(matte, ivory, cuff, elbow, 0.072, 0.077, 7);
        const palm = bent && side === 1 ? [0.317, 0.922, 0.218] : [side * 0.242, 0.772, 0.103];
        rod(matte, ivory, elbow, palm, 0.063, 0.071, 7);
        orb(matte, ivory, ...palm, 0.041, 0.067, 0.039, 6);
    }
};

const buildFrontSteps = (builder, ground) => {
    const {metal, box, rod} = builder;
    const top = ground + 1.084;
    box(metal, 0x71_6b_67, 0, top - 0.099, landing * 0.5, 8.231, 0.136, landing);
    box(builder.concrete, 0xa0_99_94, 0, top - 0.023, landing * 0.5, 8.223, 0.049, landing);

    for (const x of [-4.071, -0.834, 2.284, 4.071]) {
        box(metal, iron, x, (top + 3.356) * 0.5 - 0.26, landing - 0.047, 0.064, 3.876 - top, 0.068);
    }

    const edge = landing + length;

    for (const side of sides) {
        const x = stairsX + side * 1.565;

        rod(
            metal,
            iron,
            [x, top - 0.051, landing - 0.083],
            [x, ground - 0.04, edge + 0.035],
            0.092,
            0.137,
        );

        for (const z of [edge, landing + length * 0.5]) {
            const y = ground + (1.084 * (edge - z)) / length;
            box(metal, nickel, x, y + 0.48, z, 0.044, 1.177, 0.044);
        }

        for (const h of [0.347, 0.631, 1.002]) {
            rod(metal, nickel, [x, top + h, landing], [x, ground + h, edge], 0.041, 0.041, 7);

            rod(
                metal,
                nickel,
                [x, top + h, landing],
                [side * 4.071, top + h, landing],
                0.04,
                0.04,
                7,
            );

            rod(
                metal,
                nickel,
                [side * 4.071, top + h, landing],
                [side * 4.071, top + h, 0.041],
                0.04,
                0.04,
                7,
            );
        }

        box(metal, nickel, side * 4.071, top + 0.486, 0.043, 0.039, 1.04, 0.036);
    }

    for (let i = 0; i < 6; i++) {
        box(
            metal,
            0x8e_8f_91,
            stairsX,
            top - (1.084 * (i + 1)) / 7 - 0.031,
            landing + (length * (i + 0.5)) / 6,
            3.142,
            0.077,
            length / 6 - 0.017,
        );
    }

    for (const u of [1.052, 1.842]) {
        rod(
            metal,
            0x3e_4d_60,
            [u, top + 0.045, landing],
            [u, ground + 0.061, edge + 0.04],
            0.219,
            0.056,
        );

        for (const side of sides) {
            const x = u + side * 0.11;

            rod(
                metal,
                0x38_42_50,
                [x, top + 0.072, landing],
                [x, ground + 0.09, edge + 0.04],
                0.027,
                0.1,
            );
        }
    }

    return top;
};

const buildSigns = builder => {
    const yellow = builder.graphic('kalinina-clothing', 840, 176, (ctx, w, h) => {
        ctx.fillStyle = '#dca13a';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8c3424';
        ctx.lineWidth = 7;
        ctx.strokeRect(10, 9, w - 20, h - 18);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 110px Arial';
        ctx.fillStyle = '#99334a';
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#efa4b2';

        for (const [text, x] of [
            ['ЖЕНСКАЯ', 187],
            ['ОДЕЖДА', 654],
        ]) {
            ctx.fillText(text, x, 94, 305);
            ctx.strokeText(text, x, 94, 305);
        }

        ctx.fillStyle = '#e7bb67';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 64, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#9e6d34';
        ctx.lineWidth = 6;
        ctx.stroke();
    });

    builder.box(builder.metal, 0x93_66_34, 0.774, 3.124, 0.068, 2.77, 0.564, 0.153);
    builder.panel(yellow, 0xff_ff_ff, 0.774, 3.124, 0.15, 2.762, 0.55);

    buildChannelLetters(
        builder,
        'ЛОМБАРД',
        -1.444,
        3.131,
        0.064,
        1.528,
        0.282,
        0xed_ef_ff,
        iron,
        0.076,
    );

    buildChannelLetters(builder, 'М', -2.398, 3.131, 0.071, 0.32, 0.281, white, iron, 0.076);

    builder.box(
        builder.metal,
        0xbb_13_37,
        -2.398,
        3.133,
        0.176,
        0.107,
        0.116,
        0.024,
        0,
        0,
        Math.PI * 0.25,
    );
};

// оба магазина делят открытую площадку, витрина с одеждой вынесена под козырёк
export const buildClothingShop = (builder, ground) => {
    const {metal, box, level, glass, pose} = builder;
    const top = buildFrontSteps(builder, ground);
    box(metal, 0x56_3c_3c, 0, 3.545, 1.014, 8.593, 0.139, 2.148, 0, 0.056);
    box(metal, 0x69_50_4b, 0, 3.481, 2.043, 8.644, 0.213, 0.112);

    for (const side of sides) {
        const x = 3.293 * side;
        box(metal, white, x, 1.723 + top * 0.5, 0.064, 1.368, 3.432 - top, 0.121);
        box(glass, 0x3f_49_49, x, 1.894 + top * 0.5, 0.133, 1.237, 2.874 - top, 0.043);
        box(metal, white, x - 0.344 * side, 1.713 + top * 0.5, 0.179, 0.077, 3.398 - top, 0.071);
        box(metal, white, x, top + 0.411, 0.151, 1.277, 0.044, 0.067);
        box(metal, nickel, x - 0.226 * side, 1.038 + top, 0.249, 0.036, 0.414, 0.048);
        box(builder.lamp, builder.light(0xff_f1_ca), x, 3.384, 1.035, 0.379, 0.078, 0.297);
    }

    buildSigns(builder);
    level(113);

    const outfits = [
        [-0.291, 0.494, 0x10_38_35, 0x12_30_2d],
        [0.338, 0.463, 0xca_c5_ce, 0x9a_73_5e],
        [1.01, 0.471, 0x4a_4b_46, 0x52_4f_4c],
        [2.302, 1.386, 0xe8_e7_e5, 0xa5_ad_b1],
        [2.964, 1.407, 0x51_78_6f, 0x4f_75_68],
        [3.636, 1.285, 0xad_9e_7f, 0xad_9e_7f],
    ];

    for (const [i, [x, z, shirt, pants]] of outfits.entries()) {
        pose(x, top, z, 0.155 * Math.sin(i * 3.179 + 0.953), () =>
            buildDisplayForm(builder, shirt, pants, i === 1 || i === 3),
        );
    }

    for (let i = 0; i < 32; i++) {
        box(metal, 0xa6_99_8e, (i - 15.5) * 0.264, 3.464, 1.003, 0.021, 0.022, 2.008, 0, 0.056);
    }

    box(metal, iron, 0.721, 3.342, 1.789, 4.173, 0.085, 0.082);

    for (const x of [-0.736, 0.07, 0.87, 1.682, 2.16]) {
        box(metal, iron, x, 3.413, 1.779, 0.027, 0.161, 0.033);
    }

    level();
};
