import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';

const {PI} = Math,
    sides = [-1, 1];

const forest = 0x28_47_35;
const black = 0x25_29_28;
const cream = 0xf3_ec_d7;
const coal = 0x30_33_38;
const steel = 0x45_47_3c;
const white = 0xe6_e3_d8;

const banner = builder => {
    const material = builder.graphic('ПроЗнания', 1024, 128, (ctx, w, h) => {
        ctx.fillStyle = '#155b4c';
        ctx.fillRect(0, 0, w, h);

        for (let j = 0; j < 34; j++) {
            const x = (j * 237 + 119) % w,
                y = 6 + ((j * 73) % h);

            if (x > 294 && x < 724) {
                continue;
            }

            if (j % 3 === 0) {
                ctx.fillStyle = '#fec463';
            } else {
                ctx.fillStyle = j % 3 === 1 ? '#e79273' : '#cee2c8';
            }

            ctx.beginPath();
            ctx.arc(x, y, j % 2 ? 7 : 16, 0, 2 * PI);
            ctx.fill();
        }

        ctx.fillStyle = '#fffbec';
        ctx.textAlign = 'center';
        ctx.font = '900 72px Arial';
        ctx.fillText('ПРОзнания', w / 2, 80, 404);
        ctx.font = '700 21px Arial';
        ctx.fillText('ПАРКИ КОРОЛЁВА', w / 2, 110, 297);
    });

    return material;
};

export const buildCentralParkLectureHall = builder => {
    const {box, pose, metal, matte} = builder;
    const wrap = banner(builder);
    box(matte, black, 0, 1.344, -1.178, 8.802, 3.09, 2.793);
    box(matte, coal, 1.173, 1.322, 1.319, 6.419, 3.11, 2.609);
    box(metal, black, 0, 0.063, 0.021, 8.828, 0.23, 5.287);

    buildShopBay(builder, 1.146, 2.681, 6.336, 0.04, 2.727, {
        n: 7,
        id: 10,
        transom: 6,
        sill: 0.013,
        frame: black,
    });

    buildShopBay(builder, -3.211, 0.269, 2.192, 0.048, 2.731, {
        n: 2,
        id: 1,
        door: 0,
        sill: 0.069,
        frame: black,
    });

    for (const s of sides) {
        pose(s * 4.391, 0, -1.213, -s * PI * 0.5, () => {
            buildShopBay(builder, 0, 0.036, 2.486, 0.055, 2.739, {
                n: 3,
                id: 10,
                frame: black,
                sill: 0.096,
                transom: 3.64,
            });
        });
    }

    pose(-2.041, 0, 1.449, PI * 0.5, () => {
        box(metal, 0x91_87_59, 0, 1.822, 0.033, 2.069, 0.947, 0.079);
        const caption = ['ЛЕКТОРИЙ', 'ПРОзнания'];

        for (let i = 0; i < 2; i++) {
            builder.panel(
                builder.letters(caption[i]),
                cream,
                0,
                1.974 - i * 0.316,
                0.085,
                1.746,
                0.251,
            );
        }
    });

    for (let i = 0; i < 23; i++) {
        box(metal, black, 4.371, 1.438, 0.409 + 0.101 * i, 0.081, 2.911, 0.036);
        box(metal, steel, -4.327 + 0.397 * i, 1.398, -2.599, 0.079, 2.916, 0.061);
    }

    for (const s of sides) {
        box(metal, black, 4.333 * s, 1.711, 2.507, 0.121, 3.698, 0.136);
        box(metal, black, 4.333 * s, 1.722, -2.531, 0.121, 3.718, 0.144);
        box(metal, black, 0, 3.315, s * 2.615, 8.822, 0.951, 0.123);
        box(metal, black, 0, 3.765, s * 2.612, 8.862, 0.063, 0.168);
    }

    box(metal, 0x6a_6b_63, 0, 2.92, 0, 8.911, 0.227, 5.411);

    for (const s of sides) {
        box(metal, black, 4.354 * s, 3.788, 0, 0.112, 0.087, 5.218);

        for (let i = 0; i < 5; i++) {
            box(metal, black, 4.353 * s, 3.337, 1.912 - i * 0.926, 0.095, 0.861, 0.064);
        }
    }

    builder.panel(wrap, 0xff_ff_ff, 0, 3.355, 2.707, 8.827, 0.811);
    builder.panel(wrap, 0xff_ff_ff, -4.461, 3.356, 0.015, 5.302, 0.796, PI * 0.5);
    box(metal, forest, -4.228, 1.391, 2.396, 0.146, 2.918, 0.147);
    box(builder.lamp, builder.light(0xff_ef_cf), -3.117, 2.715, 1.353, 1.259, 0.055, 0.523);
    box(matte, cream, -3.719, 1.772, 0.416, 0.782, 1.163, 0.041);

    for (let i = 0; i < 7; i++) {
        box(
            metal,
            i === 0 ? forest : coal,
            -3.754,
            2.14 - i * 0.101,
            0.446,
            i % 2 ? 0.492 : 0.621,
            i ? 0.014 : 0.083,
            0.023,
        );
    }
};

export const buildCentralParkNoticeBoard = builder => {
    const {box, metal, panel} = builder;

    const pine = 0x23_65_31,
        yellow = 0xf2_bc_29;

    const paper = builder.graphic('У входа в парк', 768, 256, (ctx, w, h) => {
        ctx.fillStyle = '#efece3';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 4; i++) {
            const x = 12 + 190 * i;
            ctx.fillStyle = i % 2 ? '#8f3f21' : '#285d34';
            ctx.font = '900 14px Arial';
            ctx.fillText(['АФИША', 'ПРАВИЛА ПАРКА', 'ВЫСТАВКИ', 'ПЛАН ПАРКА'][i], x, 24, 164);

            for (let j = 0; j < 20; j++) {
                ctx.fillStyle = j % 6 === 0 ? '#364843' : '#6a6860';

                ctx.fillRect(
                    x,
                    36 + j * 10,
                    j % 8 === 7 ? 85 : 121 + Math.abs(Math.cos(i * j + 2)) * 41,
                    j % 6 === 0 ? 5 : 3,
                );
            }

            if (i === 2) {
                ctx.fillStyle = '#577396';
                ctx.fillRect(x, 40, 164, 108);
                ctx.fillStyle = '#ebb668';
                ctx.beginPath();
                ctx.arc(x + 70, 94, 47, 0, PI * 2);
                ctx.fill();
                ctx.fillStyle = '#a34432';
                ctx.fillRect(x + 32, 97, 96, 39);
            } else if (i === 3) {
                ctx.fillStyle = '#adc77c';
                ctx.fillRect(x, 40, 164, 188);
                ctx.fillStyle = '#fff7da';

                for (let l = 0; l < 3; l++) {
                    ctx.fillRect(x + 20 + l * 55, 41, 9, 175);
                }

                for (let l = 0; l < 2; l++) {
                    ctx.fillRect(x, 74 + l * 82, 164, 8);
                }

                ctx.fillStyle = '#42738e';
                ctx.fillRect(x + 45, 93, 26, 34);
            }
        }
    });

    for (const s of sides) {
        box(metal, 0x91_8b_73, s * 1.479, 1.052, 0, 0.057, 2.324, 0.065);
        box(metal, yellow, s * 0.932, 1.763, -0.036, 0.607, 1.608, 0.082);
        box(metal, yellow, s * 1.478, 1.234, 0.109, 0.032, 0.279, 0.043);
    }

    box(metal, pine, 0, 1.961, 0.033, 3.397, 1.175, 0.137);
    box(metal, pine, 0, 2.783, 0, 3.53, 0.504, 0.173);
    box(metal, 0x9f_9e_83, 0, 1.083, 0, 2.975, 0.034, 0.054);
    panel(paper, white, 0, 1.961, 0.108, 3.33, 1.108);
    panel(builder.letters('Центральный парк'), cream, 0, 2.798, 0.105, 3.105, 0.261);

    for (const x of [-0.831, 0, 0.831]) {
        box(metal, pine, x, 1.931, 0.116, 0.018, 1.178, 0.054);
    }

    box(metal, pine, -1.053, 3.175, 0, 0.754, 0.298, 0.078);
    panel(builder.letters('К О Р О Л Ё В'), white, -1.053, 3.174, 0.053, 0.602, 0.092);
};
