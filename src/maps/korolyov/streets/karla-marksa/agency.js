import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildArchedAwning,
    buildShopRails,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {buildMarksaPlate} from './brick-flats.js';
import {agencyX} from './north-plan.js';

const blue = 0x26_4e_a5;
const ivory = 0xe6_e6_e1;
const chrome = 0xb6_b4_ae;

// у крыльца два застеклённых стенда с рядами карточек
const buildCabinet = (builder, h) => {
    const {box, metal, panel, graphic} = builder;

    const cases = graphic('marksa/agency/offers', 488, 313, (ctx, w, t) => {
        ctx.fillStyle = '#cad9df';
        ctx.fillRect(0, 0, w, t);

        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < 3; j++) {
                if (j === 2 && (i === 2 || i === 5)) {
                    continue;
                }

                const x = 5 + i * 80,
                    y = 6 + j * 101;

                ctx.fillStyle = '#efece5';
                ctx.fillRect(x, y, 74, 96);
                ctx.fillStyle = ['#898681', '#a3acb0', '#807061', '#a1a29b'][(i + j * 3) % 4];
                ctx.fillRect(x + 5, y + 6, 63, 41);
                ctx.fillStyle = '#e2dacf';

                for (let k = 0; k < 4; k++) {
                    ctx.fillRect(x + 8 + 11 * k, y + 13 + 8 * (k % 2), 6, 14);
                }

                ctx.fillStyle = '#7a7c7c';

                for (let k = 0; k < 6; k++) {
                    ctx.fillRect(x + 6, y + 53 + k * 6, 59 - (k % 3) * 7, 2);
                }
            }
        }
    });

    box(metal, 0x4f_4c_43, 0, h + 0.459, 1.813, 1.864, 1.264, 0.109);
    panel(cases, 0xff_ff_ff, 0, h + 0.459, 1.873, 1.794, 1.184);
    box(metal, 0x56_5b_56, 0, h + 0.46, 1.881, 0.057, 1.214, 0.033);
};

const buildDoor = (builder, h) => {
    const {box, panel, metal, graphic} = builder;

    const sash = graphic('marksa/agency/entry', 236, 382, (ctx, w, t) => {
        ctx.fillStyle = '#f6f5f2';
        ctx.fillRect(0, 0, w, t);
        ctx.fillStyle = '#263c62';
        ctx.textAlign = 'center';
        ctx.font = 'italic 35px Georgia';
        ctx.fillText('Эрия-М', w / 2, 47);
        ctx.font = 'bold 22px Georgia';

        for (const [j, label] of ['АГЕНТСТВО', 'НЕДВИЖИМОСТИ'].entries()) {
            for (const [k, letter] of [...label].entries()) {
                ctx.fillText(letter, 72 + j * 91, 92 + k * 24);
            }
        }
    });

    box(metal, 0x75_74_69, 0, h + 1.141, 0.161, 1.449, 2.284, 0.143);
    box(metal, ivory, 0, h + 1.131, 0.237, 1.372, 2.21, 0.094);
    panel(sash, 0xff_ff_ff, 0.152, h + 1.142, 0.294, 0.918, 2.068);
    box(metal, 0xb0_b1_b4, -0.356, h + 1.141, 0.311, 0.052, 2.115, 0.054);
    box(metal, ivory, -0.217, h + 1.058, 0.391, 0.053, 0.346, 0.166);
    buildArchedAwning(builder, 0, h + 2.457, 2.158, 1.736, 0.486, 0x79_50_3d);
};

const buildParapet = (builder, h, run) => {
    const base = 0xa7_64_54;
    const {box, concrete, metal} = builder;
    const start = 0.965;
    box(concrete, base, 0, h * 0.5 - 0.127, 0.897, 2 * start, h + 0.254, 1.794);
    box(concrete, 0xb7_a4_92, 0, h - 0.036, 0.893, 1.968, 0.074, 1.804);

    for (let i = 0; i < 9; i++) {
        const dy = h - 0.159 * (i + 1);
        const x = start + (run * (i + 0.5)) / 9;
        box(concrete, base, x, dy * 0.5 - 0.121, 0.897, run / 9, dy + 0.242, 1.794);
        box(concrete, 0xac_9c_8f, x + 0.017, dy - 0.039, 0.891, run / 9 + 0.036, 0.078, 1.787);
    }

    for (const z of [0.174, 1.712]) {
        buildShopRails(builder, start, start + run - 0.139, h, 0.161, z, chrome, 2);
        builder.rod(metal, chrome, [start, h + 0.644, z], [start + run - 0.139, 0.805, z], 0.032);
    }

    buildShopRails(builder, -start, start, h, h, 1.718, chrome, 1);
    builder.level(125);

    for (let j = 0; j < 13; j++) {
        const y = h - j * 0.14 - 0.099;
        const w = 2 * start + Math.min(run, j * 0.276);
        box(metal, 0xbf_8d_7e, w * 0.5 - start, y, 1.801, w, 0.012, 0.01);

        for (let x = 0.137 + (j % 2) * 0.149; x < w - 0.027; x += 0.311) {
            box(metal, 0xc3_8f_82, x - start, y - 0.071, 1.802, 0.012, 0.14, 0.011);
        }
    }

    buildCabinet(builder, h);
    builder.level();
};

export const buildAgency = (builder, b) => {
    const {box, metal, panel} = builder;
    const z = b.l * 0.5;
    const low = builder.ground(-agencyX - 3.568, -z - 1.153);
    const h = 1.59;

    builder.pose(-agencyX, low, -z, Math.PI, () => {
        buildParapet(builder, h, 2.799);
        buildDoor(builder, h);
        buildCondenser(builder, 0.34, h + 3.455, 0.071, 1, 0.798);
        builder.level(216);

        const logo = builder.graphic('marksa/agency/logo', 304, 102, (ctx, w) => {
            ctx.fillStyle = '#9e252b';
            ctx.textAlign = 'center';
            ctx.font = 'bold italic 85px Georgia';
            ctx.fillText('Эрия-М', w * 0.5, 83, w - 5);
        });

        panel(logo, 0xff_ff_ff, -6.534, 3.649 - low, 0.213, 1.267, 0.469);

        buildChannelLetters(
            builder,
            'АГЕНТСТВО НЕДВИЖИМОСТИ',
            -3.494,
            3.663 - low,
            0.124,
            4.745,
            0.223,
            blue,
            0x36_3c_4c,
            0.078,
            1.063,
            false,
        );

        for (const x of [-6.12, -3.286]) {
            box(metal, ivory, x, 2.628 - low, 0.146, 0.302, 1.418, 0.03);

            for (const [i, l] of [...'НЕДВИЖИМОСТИ'].entries()) {
                panel(builder.letters(l), blue, x, 3.237 - low - 0.111 * i, 0.166, 0.081, 0.087);
            }
        }

        builder.level();
        buildMarksaPlate(builder, '2', 2.579);
    });

    builder.pose(-b.w * 0.5, low, 0, Math.PI / 2, () => {
        for (const [k, label] of ['АГЕНТСТВО', 'НЕДВИЖИМОСТИ'].entries()) {
            buildChannelLetters(
                builder,
                label,
                -4.631,
                h + 2.684 - k * 0.374,
                0.13,
                k ? 3.271 : 2.435,
                0.286,
                blue,
                0x47_46_41,
                0.091,
                1.379,
                false,
            );
        }
    });
};
