import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {drawMagazineRack} from '../../../../city/shops/magazine-rack.js';

const iron = 0x34_38_3b;
const gilt = 0xe9_ce_87;
const wood = 0x93_60_3c;

export const buildIsaevaPressKiosk = (builder, w, d) => {
    const {box, metal, matte, level, pose} = builder;

    const covers = builder.graphic('isaeva-press', 1024, 768, ctx =>
        drawMagazineRack(ctx, builder.w.posters),
    );

    const z = d * 0.5;
    box(metal, iron, 0, 1.237, 0, w, 3.151, d);
    box(metal, 0x74_79_79, 0, 2.573, 0, w + 0.078, 0.323, d + 0.078);
    box(metal, iron, 0, 2.913, 0, w + 0.161, 0.614, d + 0.185);
    box(metal, 0x62_66_64, 0, 3.231, 0, w + 0.208, 0.075, d + 0.25);

    for (const side of [-1, 1]) {
        pose(side * w * 0.5, 0, 0, -side * Math.PI * 0.5, () => {
            box(matte, wood, 0, 1.279, 0.025, d - 0.051, 2.655, 0.076);

            for (const sign of [-1, 1]) {
                const x = sign * d * 0.199;
                box(metal, iron, x, 1.351, 0.069, d * 0.415, 2.224, 0.1);
                builder.panel(covers, 0xc3_bf_b1, x, 1.388, 0.126, d * 0.369, 2.014);
            }

            box(metal, 0x7d_84_82, 0, 0.245, 0.162, d * 0.849, 0.075, 0.174);
        });
    }

    const half = w * 0.5;
    const wing = half - 0.561;

    for (const side of [-1, 1]) {
        const mid = side * (0.446 + wing * 0.5);
        box(metal, 0x8e_93_90, mid, 1.339, z + 0.024, wing, 2.338, 0.081);
        builder.panel(covers, 0xe3_de_ce, mid, 1.338, z + 0.071, wing - 0.095, 2.237);

        for (let k = 0; k < 4; k++) {
            box(
                matte,
                wood,
                side * (half - 0.034 - 0.052 * k),
                1.338,
                z + 0.052,
                0.042,
                2.641,
                0.065,
            );
        }
    }

    box(builder.glass, 0x53_64_68, 0, 1.303, z + 0.043, 0.841, 2.372, 0.046);
    box(metal, 0x80_82_7f, 0, 0.73, z + 0.127, 0.977, 0.061, 0.337);
    box(metal, 0x80_82_7f, 0, 1.694, z + 0.119, 0.946, 0.057, 0.145);
    builder.panel(covers, 0xf5_ed_db, 0, 2.095, z + 0.082, 0.811, 0.725);
    builder.panel(covers, 0xd4_ca_bc, 0, 0.393, z + 0.082, 0.811, 0.511);
    box(metal, 0x87_8a_85, 0, 0.121, z + 0.079, w + 0.079, 0.086, 0.243);
    box(metal, iron, 0, 2.921, z + 0.107, w + 0.211, 0.616, 0.172);

    buildChannelLetters(
        builder,
        'ПРЕССА',
        0,
        2.903,
        z + 0.21,
        w - 1.228,
        0.322,
        gilt,
        0x65_51_2f,
        0.048,
    );

    level(124);

    for (const side of [-1, 1]) {
        const x = side * (half - 0.214);
        builder.orb(metal, gilt, x, 2.924, z + 0.211, 0.241, 0.241, 0.025, 18);
        builder.orb(metal, 0xa8_8b_51, x, 2.924, z + 0.237, 0.199, 0.199, 0.022, 18);

        for (const t of [-1, 1]) {
            box(
                metal,
                0xff_eb_ad,
                x + t * 0.058,
                2.92,
                z + 0.264,
                0.104,
                0.152,
                0.022,
                0,
                0,
                t * 0.109,
            );
        }
    }

    level();
};
