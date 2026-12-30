import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {lattice} from '../../../../city/architecture/post-office-entrance.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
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
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math,
    half = PI * 0.5;

const brown = 0x5b_39_30;
const oak = 0x80_4d_36;
const ink = 0x23_25_2c;
const red = 0xa2_3f_46;
const white = 0xe6_e5_de;
const zinc = 0x97_9e_9f;
const yellow = 0xec_d3_54;
const olive = 0x6a_94_1e;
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
        ['ЗОООПТТОРГ.РФ', '333334', '98c535', 'ЗООМАГАЗИН • ВЕТАПТЕКА'],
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
            buildShowcaseBay(builder, -3.897, 0.189, 6.571, 0.114, 19, 6, 2, iron, 3.146, 2);
            buildShowcaseBay(builder, 3.541, 0.195, 7.387, 0.118, 24, 6, 2, iron, 3.138, 2);

            for (const dx of [-5.724, -2.324]) {
                builder.orb(builder.matte, 0xba_9c_28, dx, 2.936, 0.221, 0.46, 0.322, 0.03, 15);
                builder.panel(builder.letters('−15%'), white, dx, 2.909, 0.264, 0.739, 0.26);
            }

            for (const u of [-3.866, 3.528]) {
                buildEntryLights(builder, u, 3.211, 0.316, 5.693, 3);
            }
        } else if (k === 2) {
            sign(0, 0, 3.907, 0.428, 7.219, 0.878);
            buildShowcaseBay(builder, 0, 0.194, w - 0.247, 0.218, 3, 6, 2, ink, 3.055, 2);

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
                3,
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

const creamText = 0xef_ee_d8;

const officeLightsForShop = builder => {
    buildShopBay(builder, 6.409, 4.017, 6.281, 3.932, 0.518, {
        id: 17,
        n: 4,
        sill: 0.025,
        transom: 0,
        frame: white,
    });
};

export const buildAvocadoShop = (builder, building) => {
    const {box, metal} = builder;

    buildArcadeShell(builder, corners(building, builder.f), 3.894, yellow, (k, w) => {
        box(metal, red, 0, 0.125, 0.132, w + 0.127, 0.636, 0.212);
        box(metal, white, 0, 3.765, 0.171, w + 0.152, 0.174, 0.379);

        if (k !== 3) {
            return;
        }

        for (const [x, span, door] of [
            [-5.704, 7.84, 1],
            [1.623, 4.652, -1],
            [6.94, 4.867, 1],
        ]) {
            const y = x < 0 ? 0.138 : 0.233;
            const n = Math.round(span / 1.125);

            buildShopBay(builder, x, 0.108, span, y, 2.546, {
                id: 17,
                n,
                frame: white,
                door,
                doorFrame: x > 0 ? yellow : white,
                leaves: 2,
                sill: 0.396,
            });

            for (let i = 0; i < n; i++) {
                if (door !== -1 && (i === door || i === door + 1)) {
                    continue;
                }

                const u = x + span * ((i + 0.5) / n - 0.5);
                lattice(builder, u, 1.598, 0.214, span / n - 0.081, 2.069, white, true);
            }

            box(metal, 0xa3_a5_a1, x, 3.166, 0.703, span + 0.896, 0.173, 1.376, 0, 0.365);
            builder.level(168);

            for (let u = -span * 0.5; u < span * 0.5 + 0.348; u += 0.152) {
                box(metal, 0x68_6f_70, x + u, 3.299, 0.689, 0.048, 0.045, 1.478, 0, 0.365);
            }

            builder.level();

            if (door >= 0) {
                buildEntryLights(builder, x, 2.781, 0.684, 2.735, 2);
            }
        }

        buildChannelLetters(builder, 'ПРОДУКТЫ', -6.089, 3.784, 1.224, 4.545, 0.589, white, iron);
        buildChannelLetters(builder, 'АВОКАДО', -1.397, 3.821, 1.239, 4.351, 0.696, olive, iron);
        builder.orb(metal, olive, 1.422, 3.777, 1.241, 0.411, 0.413, 0.094, 12);
        builder.panel(builder.letters('24'), creamText, 1.422, 3.777, 1.354, 0.526, 0.42);
        buildAirConditioner(builder, 3.11, 3.135, 0.338);
    });

    box(metal, 0xdb_bc_49, 6.398, 4.108, -0.741, 7.061, 0.841, 9.403);
    officeLightsForShop(builder);

    for (const s of [-1, 1]) {
        box(metal, 0x81_85_85, 6.442, 4.759, -0.6 + s * 2.568, 7.579, 0.144, 5.551, 0, s * 0.188);
    }
};

export const buildVictoriaShop = (builder, building) => {
    const sign = buildStoreStrips(builder, 'second-hand', [
        ['ВИКТОРИЯ-5', 'c8af97', '423733'],
        ['СЕКОНД ХЕНД', 'eee5d9', '924a34'],
        ['ОДЕЖДА', 'd0cfc3', '786954'],
    ]);

    const {metal, box} = builder;

    buildArcadeShell(builder, corners(building, builder.f), 3.84, creamText, (k, w) => {
        box(metal, 0x77_40_38, 0, 0.194, 0.042, w, 0.657, 0.127);
        box(metal, 0x39_45_3b, 0, 3.843, 0.293, w + 0.766, 0.382, 0.847);

        if (k !== 3 && k !== 0) {
            return;
        }

        const n = Math.round(w / 1.289);
        buildShowcaseBay(builder, 0, 0.102, w - 0.478, 0.227, 7, n, k ? 4 : -1, white, 2.883);

        for (let i = -1; i <= 1; i++) {
            if (k === 3 && i === 0) {
                continue;
            }

            sign(i > 0 ? 2 : 1, w * i * 0.255, 1.76, 0.161, w * 0.241, 0.811);
        }

        if (!k) {
            return;
        }

        box(metal, 0x91_45_3e, 0, 1.871, 0.293, 2.351, 3.566, 0.235);
        buildShutter(builder, 0, 0.411, 1.621, 0.349, 2.136, ink);
        sign(0, 0, 3.045, 0.506, 3.158, 0.546);
        buildStoop(builder, 0, 0.383, 2.753, 0.349, 3, 0.12, 0.583);
    });
};
