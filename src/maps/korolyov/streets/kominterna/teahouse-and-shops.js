import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildCondensers,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildCladding,
    buildEntryLights,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';

const {PI} = Math,
    half = PI * 0.5;

const brown = 0x5b_39_30;
const oak = 0x80_4d_36;
const ink = 0x23_25_2c;
const white = 0xe6_e5_de;
const creamText = 0xef_ee_d8;
const zinc = 0x97_9e_9f;
const iron = 0x34_39_36;

const carving = builder => {
    const m = builder.graphic('halva-lace', 747, 361, ctx => {
        ctx.fillStyle = '#ffefbc';
        ctx.strokeStyle = '#ffefbc';

        for (const s of [-1, 1]) {
            ctx.save();
            ctx.translate(s === 1 ? 0 : 747, 0);
            ctx.scale(s, 1);
            ctx.lineWidth = 7;

            for (const y of [8, 123, 136, 157]) {
                ctx.fillRect(0, y, 374, 6);
            }

            ctx.lineWidth = 6;

            for (let j = 0; j < 4; j++) {
                ctx.save();
                ctx.translate(92 * j + 12, 74);

                for (let l = 0; l < 2; l++) {
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.bezierCurveTo(44, -40, 77, 69, 62, 20);
                    ctx.bezierCurveTo(33, -30, -24, 67, 0, 0);
                    ctx.stroke();
                    ctx.scale(1, -1);
                }

                ctx.restore();
            }

            ctx.lineWidth = 11;
            ctx.beginPath();
            ctx.moveTo(0, 346);
            ctx.bezierCurveTo(139, 322, 37, 206, 173, 228);
            ctx.bezierCurveTo(298, 247, 205, 166, 374, 161);
            ctx.stroke();

            for (let j = 0; j < 4; j++) {
                const x = 38 + j * 51;
                ctx.beginPath();
                ctx.arc(x, 182 + (j === 0 ? 49 : 13), j === 0 ? 31 : 15, 0, PI * 2);
                ctx.stroke();
            }

            ctx.restore();
        }

        ctx.fillStyle = '#343027';
        ctx.lineWidth = 5;
        ctx.beginPath();

        for (let i = 0; i < 16; i++) {
            const radius = i % 2 ? 54 : 69;

            ctx.lineTo(
                373.5 + radius * Math.cos((i * PI) / 8),
                69 + radius * Math.sin((i * PI) / 8),
            );
        }

        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.font = '900 43px Georgia';
        ctx.fillStyle = '#f9eabc';
        ctx.textAlign = 'center';
        ctx.fillText('Х', 373, 85);
    });

    return (x, y, z, w, h, color = white) => builder.panel(m, color, x, y, z, w, h);
};

const deck = (builder, lace) => {
    const {box, metal, lamp} = builder;
    const w = 4.168;
    const d = 10.12;

    const x = -13.196,
        z = 1.579;

    box(builder.matte, brown, x, 0.068, z, w, 0.501, d);
    box(metal, 0x44_33_2f, x, 3.567, z, w + 0.266, 0.323, d + 0.311);
    box(metal, 0x39_36_38, x, 3.781, z, w + 0.351, 0.181, d + 0.379);

    for (const s of [-1, 1]) {
        box(builder.matte, oak, x + s * w * 0.5, 1.867, z - d * 0.5, 0.144, 3.272, 0.142);
    }

    for (let i = 0; i < 5; i++) {
        const u = x - w * 0.5,
            v = z - d * 0.5 + i * d * 0.25;

        box(builder.matte, oak, u, 1.93, v, 0.166, 3.155, 0.172);

        if (i === 4) {
            continue;
        }

        for (const y of [0.404, 1.176]) {
            box(builder.matte, brown, u, y, v + 1.267, 0.154, 0.132, 2.526);
        }

        builder.rod(builder.matte, oak, [u, 0.431, v], [u, 1.164, v + 2.55], 0.089);
        builder.rod(builder.matte, oak, [u, 1.144, v], [u, 0.422, v + 2.56], 0.089);
        builder.pose(u, 0, v + 1.262, half, () => lace(0, 2.912, 0.089, 2.527, 1.29, oak));
        const dx = x - 0.349;
        box(builder.matte, 0x9a_65_49, dx, 1.091, v + 1.362, 1.568, 0.083, 0.814);
        box(metal, ink, dx, 0.702, v + 1.36, 0.129, 0.791, 0.124);

        for (const s of [-1, 1]) {
            box(builder.matte, oak, dx, 0.493, v + 1.267 + s * 0.738, 1.518, 0.415, 0.501);
            box(builder.matte, 0x34_64_57, dx, 0.782, v + 1.267 + s * 0.738, 1.628, 0.185, 0.555);
        }

        box(metal, ink, dx, 3.258, v + 1.267, 0.053, 0.51, 0.053);
        builder.drum(metal, 0x7d_54_29, dx, 2.878, v + 1.267, 0.234, 0.293, 0.074, 8);

        builder.orb(
            lamp,
            builder.light(0xff_cc_79, 1.42),
            dx,
            2.769,
            v + 1.267,
            0.17,
            0.158,
            0.17,
            7,
        );
    }

    lace(x, 2.913, z + d * 0.5 + 0.023, w, 1.254, oak);
    box(builder.matte, brown, x, 1.123, z + d * 0.5, w, 0.096, 0.135);

    for (let i = 0; i < 9; i++) {
        box(
            builder.matte,
            oak,
            x + w * ((i + 0.5) / 9 - 0.5),
            0.737,
            z + d * 0.5,
            0.063,
            0.758,
            0.082,
        );
    }

    builder.level(91);

    for (let i = 0; i < 28; i++) {
        box(
            builder.matte,
            0x96_60_48,
            x,
            0.329,
            z + d * ((i + 0.5) / 28 - 0.5),
            w,
            0.054,
            d / 28 - 0.025,
        );
    }

    builder.level();
};

export const buildHalvaTeahouse = (builder, building) => {
    const {metal, box} = builder;

    const sign = buildStoreStrips(builder, 'komintern14a', [
        ['ЧАЙХАНА  ❁  ХАЛВА', '303031', '95cf84'],
        ['ЗОООПТТОРГ.РФ', '333334', '98c535', 'ЗООМАГАЗИН ВЕТАПТЕКА'],
        ['WILDBERRIES', '353439', 'ea80be', '', 'bold 86px Arial'],
    ]);

    const lace = carving(builder);

    buildArcadeShell(builder, corners(building, builder.f), 4.452, 0x90_86_7b, (k, w) => {
        buildCladding(
            builder,
            0,
            0.146,
            w + 0.052,
            0,
            3.465,
            k === 0 || k === 2 ? 0x91_85_7e : 0xb5_ab_9a,
            0.912,
            3.47,
            0x74_6e_6c,
        );

        buildCladding(
            builder,
            0,
            0.385,
            w + 0.125,
            3.297,
            4.52,
            0x3c_39_34,
            1.321,
            1.26,
            0x2c_2d_30,
        );

        box(metal, 0x51_4f_50, 0, 3.28, 0.193, w + 0.215, 0.074, 0.459);
        box(metal, zinc, 0, 4.542, 0.153, w + 0.241, 0.081, 0.587);

        if (k === 0) {
            sign(1, -3.993, 3.906, 0.415, 5.481, 0.878);
            sign(2, 3.617, 3.892, 0.421, 6.544, 0.869);
            buildShowcaseBay(builder, -3.897, 0.189, 6.571, 0.114, 14, 6, 2, iron, 3.146, 2);
            buildShowcaseBay(builder, 3.541, 0.195, 7.387, 0.118, 24, 6, 2, iron, 3.138, 2);

            for (const dx of [-5.724, -2.324]) {
                builder.orb(builder.matte, 0xba_9c_28, dx, 2.936, 0.221, 0.46, 0.322, 0.03, 15);
                builder.orb(builder.matte, creamText, dx, 2.879, 0.267, 0.115, 0.084, 0.013, 8);

                for (const offset of [-0.135, -0.045, 0.045, 0.135]) {
                    builder.orb(
                        builder.matte,
                        creamText,
                        dx + offset,
                        3.065 - Math.abs(offset) * 0.53,
                        0.268,
                        0.035,
                        0.048,
                        0.009,
                        7,
                    );
                }
            }

            for (const u of [-3.866, 3.528]) {
                buildEntryLights(builder, u, 3.211, 0.316, 5.693, 3);
            }
        } else if (k === 2) {
            sign(0, 0, 3.907, 0.428, 7.219, 0.878);
            buildShowcaseBay(builder, 0, 0.194, w - 0.247, 0.218, 0, 6, 2, ink, 3.055, 2);

            for (let i = -1; i < 2; i++) {
                lace((i * w) / 3, 2.734, 0.293, w / 3 - 0.17, 1.112);
            }

            buildStoop(builder, 0, 0.214, 5.114, 0.219, 2, 0.157, 1.028);
            buildEntryLights(builder, 0, 3.168, 0.352, 5.754, 4);
        } else if (k === 1 || k === 3) {
            const width = k === 3 ? w - 0.503 : w - 0.19;

            buildShowcaseBay(
                builder,
                0,
                0.186,
                width,
                0.207,
                0,
                k === 3 ? 9 : 3,
                k === 3 ? 4 : -1,
                ink,
                3.055,
            );

            const n = k === 3 ? 4 : 1;

            for (let i = 0; i < n; i++) {
                lace(width * ((i + 0.5) / n - 0.5), 2.726, 0.307, width / n - 0.07, 1.16);
            }
        } else if (k === 4) {
            buildShutter(builder, -7.411, 0.219, 1.282, 0.197, 2.559, brown);
            buildAirConditioner(builder, 7.869, 2.597, 0.146);
        } else {
            buildShowcaseBay(builder, 3.013, 0.191, 3.137, 0.113, 24, 3, -1, iron, 3.047);
            box(metal, 0x9e_31_6f, 0, 3.865, 0.491, 0.678, 0.696, 0.142);

            builder.panel(
                builder.letters('WB'),
                builder.light(white),
                0,
                3.851,
                0.577,
                0.633,
                0.336,
            );

            addAddressPlate(builder, 'Коминтерна', '14А', -2.459, 2.595, 0.213);
        }
    });

    deck(builder, lace);
    buildCondensers(builder, -8.595, -3.182, 4.483, 2);
};

// two alternating prints across the corner glazing on Kominterna
const windowPrint = (builder, layout) =>
    builder.graphic(`victoria-window-${layout}`, 278, 442, (ctx, w, h) => {
        ctx.fillStyle = '#efece1';
        ctx.fillRect(0, 0, w, h);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#593e37';

        const slogan = (a, b, y) => {
            ctx.font = '700 51px Arial';
            ctx.fillText(a, w * 0.5, y, 238);
            ctx.fillText(b, w * 0.5, y + 54, 238);
        };

        if (layout === 0) {
            slogan('СЕКОНД', 'ХЕНД', 94);
        } else if (layout === 1) {
            slogan('СТОЛИЧНЫЙ', 'ГАРДЕРОБ', 89);
        } else {
            slogan('СТОЛИЧНЫЙ', 'ГАРДЕРОБ', 312);
        }

        const left = layout === 2 ? 78 : 13;
        const top = layout === 2 ? 42 : 329;
        ctx.beginPath();
        ctx.moveTo(left, top + 119);
        ctx.bezierCurveTo(left + 18, top - 16, left + 104, top - 18, left + 126, top + 119);
        ctx.lineTo(left + 94, top + 119);
        ctx.bezierCurveTo(left + 74, top + 27, left + 56, top + 25, left + 32, top + 119);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(left + 41, top + 19);
        ctx.lineTo(left + 34, top - 17);
        ctx.lineTo(left + 54, top - 8);
        ctx.lineTo(left + 63, top - 25);
        ctx.lineTo(left + 74, top - 8);
        ctx.lineTo(left + 94, top - 17);
        ctx.lineTo(left + 86, top + 19);
        ctx.fill();

        if (layout !== 2) {
            ctx.fillStyle = '#484a47';

            for (let i = 0; i < 34; i++) {
                const v = 26 + Math.abs(Math.cos(i * 13.02) * 33) + (i % 9 === 1 ? 52 : 0);
                ctx.fillRect(i * 8.418, h - v, 8.868, v);
            }
        }
    });

export const buildVictoriaShop = (builder, building) => {
    const prints = [0, 1, 2].map(n => windowPrint(builder, n));
    const {metal, box} = builder;

    buildArcadeShell(builder, corners(building, builder.f), 3.466, creamText, (k, w) => {
        box(metal, 0x86_4a_37, 0, 0.017, 0.041, w, 0.719, 0.147);
        box(metal, 0x6d_3a_31, 0, 3.456, 0.113, w + 0.283, 0.134, 0.327);

        if (k !== 3 && k !== 0) {
            buildCladding(builder, 0, 0.061, w, 0.299, 3.362, 0xe6_da_bc, w, 0.193);
            return;
        }

        const pane = (x, width, n, layout) => {
            const step = width / n;
            buildShowcaseBay(builder, x, 0.105, width, 0.193, 15, n, -1, white, 3.057);

            for (let i = 0; i < n; i++) {
                const u = x + (i - (n - 1) * 0.5) * step;
                builder.panel(prints[layout[i]], 0xfc_fb_f2, u, 1.658, 0.175, step - 0.076, 2.127);
                box(metal, creamText, u, 1.638, 0.211, step, 0.046, 0.039);
            }
        };

        if (!k) {
            const width = w * 0.39;
            pane(w * 0.5 - width * 0.5 - 0.231, width, 3, [0, 1, 0]);
            return;
        }

        const width = (w - 2.577) * 0.5;
        pane(-width * 0.5 - 1.071, width, 4, [0, 2, 0, 1]);
        pane(width * 0.5 + 1.071, width, 4, [1, 0, 2, 0]);
        box(metal, 0x91_45_3e, 0, 1.846, 0.17, 2.132, 3.049, 0.276);
        buildShutter(builder, 0, 0.332, 1.666, 0.346, 2.183, ink);
        box(metal, 0xc8_af_97, 0, 3.077, 0.364, 2.129, 0.494, 0.108);
        builder.panel(builder.letters('ВИКТОРИЯ'), 0x42_37_33, 0, 3.071, 0.432, 1.812, 0.291);
        buildStoop(builder, 0, 0.337, 2.537, 0.349, 3, 0.12, 0.58);
    });

    for (const s of [-1, 1]) {
        const z = s * (building.l * 0.25 + 0.084);

        box(
            metal,
            0x89_48_3a,
            0,
            3.649,
            z,
            building.w + 0.427,
            0.114,
            building.l * 0.5 + 0.242,
            0,
            s * 0.076,
        );
    }
};
