import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {buildRainPipe, addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse, buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {lattice} from '../../../../city/architecture/post-office-entrance.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildOfficeLights,
    buildShowcaseBay,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildStoop,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math,
    half = PI * 0.5;

const iron = 0x47_4a_4b;
const white = 0xe6_e5_de;
const gray = 0x79_7e_7d;
const umber = 0x6a_45_3b;
const brick = 0xd0_b3_96;

const peach = 0xc2_83_61,
    pink = 0x93_53_4c,
    red = 0x98_2b_30,
    slate = 0x30_40_4f;

// полоса стилизованных волн на торце у кирпичных гаражей
const waves = (builder, x, y, z, w, h) => {
    const art = builder.graphic('reeds-boldyreva', 1256, 562, (ctx, canvasWidth, canvasHeight) => {
        ctx.fillStyle = '#c89c69';
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        ctx.strokeStyle = '#4a4036';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 7;
        ctx.fillStyle = '#efdabc';
        ctx.beginPath();
        ctx.arc(888, 141, 83, 0, 2 * PI);
        ctx.fill();
        ctx.stroke();

        for (let i = 0; i < 14; i++) {
            ctx.save();
            ctx.translate(888, 141);
            ctx.rotate((i * 2 * PI) / 14);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(13, -52, 73, -25, 77, -31);
            ctx.stroke();
            ctx.restore();
        }

        for (const [graphicX, graphicY, s] of [
            [45, 213, 0.754],
            [171, 113, 1.169],
            [305, 221, 0.726],
            [462, 77, 0.791],
            [592, 161, 1.08],
            [1081, 161, 0.793],
            [1123, 246, 0.614],
        ]) {
            ctx.save();
            ctx.translate(graphicX, graphicY);
            ctx.scale(s, s);
            ctx.fillStyle = '#c8d2cd';
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.quadraticCurveTo(14, -48, 42, -39);
            ctx.bezierCurveTo(51, -93, 113, -79, 107, -5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = '#8299a6';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(13, -9);
            ctx.quadraticCurveTo(16, -36, 47, -29);
            ctx.bezierCurveTo(57, -79, 103, -69, 98, -12);
            ctx.stroke();
            ctx.restore();
        }

        for (let j = 0; j < 20; j++) {
            const wave = waveX =>
                339 +
                j * 13 -
                77 * Math.cos(0.009 * waveX - 0.009 * j - 4.1) -
                23 * Math.sin(0.023 * waveX + 0.1 * j);

            ctx.strokeStyle = '#23424a';
            ctx.lineWidth = 5;

            ctx.fillStyle = ['#7b9aa9', '#78a8c9', '#84a4b3', '#678f9b', '#448699'][
                Math.floor(j / 4)
            ];

            ctx.beginPath();
            ctx.moveTo(-9, canvasHeight);

            for (let loopX = -9; loopX < canvasWidth + 10; loopX += 5) {
                ctx.lineTo(loopX, wave(loopX));
            }

            ctx.lineTo(canvasWidth + 9, canvasHeight);
            ctx.fill();
            ctx.stroke();

            if (j % 3 === 0) {
                for (let i = 0; i < 43; i++) {
                    const graphicX = i * 31 - j * 1.41;
                    ctx.beginPath();
                    ctx.moveTo(graphicX, wave(graphicX));

                    ctx.quadraticCurveTo(
                        graphicX + 10,
                        wave(graphicX) + 6,
                        graphicX + 16,
                        wave(graphicX + 16) + 33,
                    );

                    ctx.stroke();
                }
            }
        }

        for (const graphicX of [88, 215, 541, 668, 815, 1134]) {
            ctx.fillStyle = '#668d5b';
            ctx.strokeStyle = '#314932';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(graphicX - 188, canvasHeight);
            ctx.quadraticCurveTo(graphicX - 19, 337, graphicX + 144, canvasHeight);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            for (let j = 0; j < 5; j++) {
                ctx.beginPath();
                ctx.moveTo(graphicX - 169 + j * 23, canvasHeight);

                ctx.quadraticCurveTo(
                    graphicX - 41 + j * 21,
                    366 + j * 8,
                    graphicX + 131,
                    canvasHeight,
                );

                ctx.stroke();
            }
        }
    });

    builder.panel(art, 0xff_ff_ff, x, y, z, w, h);
};

export const buildBoldyrevaWaveGarage = (builder, building) => {
    buildArcadeShell(builder, corners(building, builder.f), 5.541, 0xd7_b0_84, (k, w) => {
        buildElevation(builder, {
            w,
            h: 5.951,
            base: -0.391,
            z: 0.084,
            tile: wallFinish.brick,
            width: 0,
            color: 0xd9_b0_88,
        });

        if (k === 0) {
            waves(builder, 0, 2.597, 0.102, w - 0.148, 5.084);
        } else if (k === 2) {
            for (const x of [-3.517, 3.389]) {
                buildShutter(builder, x, 0.203, 3.714, 0.069, 3.023, 0x64_53_46, true);
            }
        }

        builder.box(builder.metal, 0x72_6c_61, 0, 5.454, 0.106, w + 0.521, 0.243, 0.546);
    });
};

const brownWindow = 0x59_42_3b;

export const buildBoldyrevaOffice = (builder, building) => {
    const {box, metal} = builder;
    const publicOffice = building.id === 2469;
    const n = publicOffice ? 3 : 2;
    const h = publicOffice ? 3.408 : 3.853;
    const base = 0.739;
    const hi = base + n * h + 0.411;
    const shade = publicOffice ? 0xd4_c0_9a : 0xe4_dd_ca;
    const band = publicOffice ? 0xa5_80_60 : peach;

    buildArcadeShell(builder, corners(building, builder.f), hi, shade, (k, w) => {
        const main = publicOffice ? k === 1 : k === 3;
        const front = k === 1 || k === 3;
        const count = Math.floor(w / (publicOffice ? 3.271 : 4.052));
        const dx = w / count;

        const face = {
            w,
            base,
            n: count,
            z: 0.087,
            h,
            rows: n,
            width: dx * (publicOffice ? 0.531 : 0.759),
            height: publicOffice ? 1.781 : 2.342,
            color: shade,
            tile: publicOffice ? wallFinish.silicate : wallFinish.stucco,
            seed: building.seed + 0.1132 * k,
        };

        buildElevation(builder, face);
        box(builder.matte, pink, 0, -0.077, 0.116, w, 1.623, 0.181);
        box(builder.matte, band, 0, hi - 0.261, 0.121, w + 0.184, 0.478, 0.197);
        box(metal, gray, 0, hi, 0.129, w + 0.371, 0.158, 0.383);

        if (!publicOffice) {
            box(builder.matte, peach, 0, base + h - 0.122, 0.176, w + 0.036, 0.347, 0.184);

            for (let i = 0; i < count; i++) {
                const x = dx * (i + 0.5 - count * 0.5);

                if (main && Math.abs(x) < 1.9) {
                    continue;
                }

                lattice(builder, x, base + h * 0.5, 0.201, dx * 0.761, 2.372, iron, true);

                if (i % 3 === 0 && front) {
                    buildAirConditioner(builder, x + 1.547, 4.728, 0.242);
                }
            }
        }

        if (main) {
            const x = dx * (count % 2 ? 0 : -0.5);
            const roof = publicOffice ? 3.462 : 3.758;
            box(builder.matte, band, x, 1.942, 0.239, 4.984, 4.382, 0.334);

            buildShowcaseBay(
                builder,
                x,
                0.468,
                3.516,
                0.627,
                29,
                4,
                1,
                publicOffice ? iron : brownWindow,
                2.715,
                2,
            );

            buildStoop(builder, x, 0.498, 4.878, 0.631, 5, 0.159, 1.444, true);

            box(
                metal,
                publicOffice ? 0x5a_4b_3f : 0xae_82_65,
                x,
                roof,
                1.154,
                5.658,
                0.174,
                2.421,
                0,
                0.074,
            );

            if (publicOffice) {
                box(metal, 0x85_2b_2c, x + 2.996, 2.132, 0.223, 1.075, 0.766, 0.122);

                builder.panel(
                    builder.letters('ВОЕННЫЙ'),
                    0xef_cb_72,
                    x + 2.991,
                    2.268,
                    0.294,
                    0.922,
                    0.169,
                );

                builder.panel(
                    builder.letters('КОМИССАРИАТ'),
                    0xef_cb_72,
                    x + 2.991,
                    2.037,
                    0.294,
                    0.938,
                    0.14,
                );
            } else {
                box(metal, slate, x + 2.892, 2.001, 0.246, 1.304, 0.891, 0.143);

                builder.panel(
                    builder.letters('БОЛДЫРЕВА  1'),
                    white,
                    x + 2.869,
                    2.022,
                    0.33,
                    1.101,
                    0.206,
                );
            }

            buildEntryLights(builder, x, roof - 0.142, 1.228, 4.341, 3);
            addAddressPlate(builder, 'Болдырева', building.number, w * 0.5 - 1.557, 3.543, 0.236);
        }

        buildRainPipe(builder, w * 0.5 - 0.28, hi, 0.261);
    });

    if (publicOffice) {
        buildHippedRoof(builder, building.w, building.l, hi, {
            hip: 5.467,
            lift: 1.324,
            tint: 0x70_74_72,
            flues: 3,
        });
    } else {
        for (let j = 0; j < 3; j++) {
            box(metal, 0x90_8f_86, -16.176 + j * 16.572, hi + 0.692, 2.267, 1.832, 1.472, 1.182);
        }
    }
};

const bristol = (builder, building) => {
    const {metal, box} = builder;

    const logo = (x, y, z, t) => {
        builder.pose(x, y, z, t, () => {
            builder.pose(
                0,
                0,
                0,
                0,
                () => builder.drum(metal, red, 0, 0, 0, 0.536, 0.139, 0.536, 21),
                1,
                half,
            );

            builder.panel(builder.letters('Б'), builder.light(white), 0, 0, 0.103, 0.524, 0.647);
        });
    };

    builder.pose(0, 0, building.l * 0.5, 0, () => {
        const x = 29.2;
        box(builder.matte, brick, 24.214, 2.36, 0.097, 3.466, 3.393, 0.236);
        buildShowcaseBay(builder, 24.268, 0.242, 1.736, 0.828, 17, 2, 0, white, 2.396, 2);
        buildStoop(builder, 24.258, 0.241, 2.382, 0.826, 3, 0.154, 0.827);
        box(metal, 0x75_49_42, 24.213, 3.321, 0.696, 2.78, 0.121, 1.504, 0, 0.136);

        for (const [i, u] of [27.076, 30.798].entries()) {
            buildOfficeLights(builder, u, 0.243, 3, 1.368, 0.835, 1.981, white);
            lattice(builder, u, 2.371, 0.498, 2.536, 2.035, gray, true);
            box(metal, 0x8c_86_7e, u, 1.281, 0.516, 2.828, 0.133, 0.516);

            if (i) {
                buildAirConditioner(builder, u, 4.178, 0.245);
            }
        }

        buildChannelLetters(builder, 'Бристоль', x, 3.828, 0.438, 4.516, 0.663, red, iron, 0.104);
        logo(32.314, 3.833, 0.422, 0);
        buildEntryLights(builder, x, 3.492, 0.384, 5.244, 3);
    });

    builder.pose(building.w * 0.5, 0, 0, -half, () => {
        buildChannelLetters(builder, 'Бристоль', -3.618, 3.79, 0.356, 3.939, 0.61, red, umber);
        logo(-6.191, 3.788, 0.392, 0);
    });
};

export const buildBoldyrevaFlats = (builder, building) => {
    const {id} = building;
    const warm = id === 2461 || id === 2460;

    let color;

    if (id === 2459) {
        color = 0xd4_ca_bb;
    } else if (warm) {
        color = 0xd8_b8_97;
    } else {
        color = id === 2463 ? 0xcb_c6_ae : 0xdc_ce_b5;
    }

    const flip = id === 2459 || id === 2460;

    builder.pose(0, 0, 0, flip ? PI : 0, () =>
        buildLowRiseHouse(builder, building, {
            sections: 4,
            color,
            fronts: [1, 4],
            backs: [0],
            liner: 0x87_52_4c,
            base: 0.826,
            h: 2.826,
            cornice: 0.569,
            brick: id === 2459 ? wallFinish.whiteBrick : wallFinish.silicate,
            door: warm ? 0x46_65_4e : 0x50_39_36,
            shutters: [
                [0, 2, 1, 2],
                [1, 1, 0, 2],
                [1, 3, 0, 2],
                [0, 2, 2, 1],
            ],
            paintedRails:
                id === 2459
                    ? [0x9d_90_47, 0x58_69_52, 0x69_7f_6d]
                    : [0xad_79_65, 0x7d_89_81, 0x8b_7b_63],
            roof: {hip: 3.598, lift: 1.129, tint: 0x73_7a_7a, flues: 5},
        }),
    );

    if (id === 2459) {
        bristol(builder, building);
    }
};
