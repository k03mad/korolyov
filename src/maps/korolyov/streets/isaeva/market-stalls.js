import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {isaevaMarketStalls} from './houses-2-10-plan.js';
import {buildIsaevaPressKiosk} from './press-kiosk.js';
import {buildIsaevaProduceTent} from './station-fair.js';

const iron = 0x37_3d_44;
const white = 0xf1_ef_e5;
const cedar = 0x89_53_32;

const woodenPanel = (builder, x, z, width, top = 2.672) => {
    const {box, matte} = builder;
    box(matte, 0x67_3b_24, x, top * 0.5, z, width, top, 0.079);
    builder.level(118);
    const n = Math.round(width / 0.093);

    for (let i = 0; i < n; i++) {
        box(
            matte,
            cedar,
            x + ((i + 0.5) / n - 0.5) * width,
            top * 0.5,
            z + 0.043,
            (width * 0.815) / n,
            top,
            0.061,
        );
    }

    builder.level();
};

const phone = (builder, w, z) => {
    const {box, metal, panel, letters} = builder;
    box(metal, white, -w * 0.5 + 0.149, 1.58, z + 0.13, 0.323, 3.257, 0.319);
    buildShopBay(builder, -0.919, z + 0.068, 1.852, 0.075, 2.669, {id: 29, n: 2, frame: iron});

    buildShopBay(builder, 0.829, z + 0.072, 0.917, 0.05, 2.655, {
        id: 29,
        n: 1,
        door: 0,
        frame: iron,
    });

    woodenPanel(builder, 0.185, z + 0.102, 0.371, 3.287);
    woodenPanel(builder, 1.775, z + 0.102, 0.913, 3.287);
    box(metal, 0xdb_1b_26, 1.773, 2.387, z + 0.212, 0.849, 0.996, 0.117);

    for (const [letter, x, y] of [
        ['М', 1.583, 2.654],
        ['Т', 1.995, 2.654],
        ['С', 1.984, 2.102],
    ]) {
        panel(letters(letter), white, x, y, z + 0.302, 0.331, 0.405);
    }

    for (const y of [2.068, 2.122]) {
        box(metal, white, 1.58, y, z + 0.28, 0.233, 0.014, 0.019);
    }

    const offer = builder.graphic('isaeva-handset', 192, 384, ctx => {
        ctx.fillStyle = '#82c8e3';
        ctx.fillRect(0, 0, 192, 384);
        ctx.translate(95, 197);
        ctx.rotate(0.31);
        ctx.fillStyle = '#192530';
        ctx.beginPath();
        ctx.roundRect(-59, -128, 118, 256, 14);
        ctx.fill();
        const gradient = ctx.createLinearGradient(-53, -120, 53, 120);
        gradient.addColorStop(0, '#1552c7');
        gradient.addColorStop(0.52, '#67dfeb');
        gradient.addColorStop(1, '#faf4e5');
        ctx.fillStyle = gradient;
        ctx.fillRect(-53, -114, 106, 223);
    });

    panel(offer, white, -1.384, 1.295, z + 0.159, 0.836, 2.024);
    buildCondenser(builder, 1.249, 3.636, z - 0.86);
};

const shoes = (builder, w, z) => {
    const {box, metal} = builder;
    box(metal, 0xd3_d5_d0, -w * 0.5 + 0.228, 1.597, z + 0.131, 0.462, 3.33, 0.37);

    buildShopBay(builder, -0.951, z + 0.057, 3.661, 0.046, 2.628, {
        n: 4,
        id: 27,
        door: 2,
        frame: iron,
    });

    woodenPanel(builder, 1.127, z + 0.087, 0.426, 3.251);

    buildShopBay(builder, 2.018, z + 0.041, 1.214, 0.069, 2.614, {
        n: 1,
        id: 16,
        door: 0,
        doorFrame: white,
    });

    woodenPanel(builder, 2.992, z + 0.087, 0.661, 3.246);

    buildChannelLetters(
        builder,
        'ОБУВЬ',
        -0.927,
        2.946,
        z + 0.133,
        1.722,
        0.361,
        0xff_d6_3b,
        iron,
        0.078,
    );
};

const bakery = (builder, w, z) => {
    buildShopBay(builder, 0, z + 0.054, w - 0.455, 0.072, 2.63, {
        id: 4,
        n: 5,
        door: 2,
        frame: iron,
        sill: 0.382,
    });

    for (const side of [-1, 1]) {
        woodenPanel(builder, side * (w * 0.5 - 0.096), z + 0.086, 0.194);
    }

    const badge = builder.graphic('isaeva-bread', 384, 240, ctx => {
        ctx.beginPath();
        ctx.ellipse(192, 120, 186, 114, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#fff5e0';
        ctx.fill();
        ctx.strokeStyle = '#8c3936';
        ctx.lineWidth = 7;
        ctx.stroke();
        ctx.lineWidth = 12;

        ctx.stroke(
            new Path2D(
                'M226 115 C214 139 156 131 149 79 C143 24 231 56 194 108 C156 151 139 64 203 48 C273 30 243 133 162 122',
            ),
        );

        ctx.fillStyle = '#773f32';
        ctx.font = 'bold 34px Georgia';
        ctx.textAlign = 'center';
        ctx.fillText('ХЛЕБНЫЙ', 192, 180, 273);
    });

    builder.orb(builder.metal, 0x82_69_59, 0, 2.98, z + 0.133, 0.764, 0.493, 0.107, 24);
    builder.panel(badge, white, 0, 2.98, z + 0.247, 1.535, 0.972);
    builder.box(builder.metal, iron, 0, 0.057, z + 0.522, 1.715, 0.122, 0.854);
};

const fruit = (builder, w, z) => {
    const {box, metal, matte} = builder;

    buildShopBay(builder, 0, z + 0.055, w - 0.341, 0.008, 2.594, {
        n: 4,
        id: 3,
        door: 3,
        frame: white,
        sill: 0.27,
    });

    buildChannelLetters(
        builder,
        'ФРУКТЫ',
        -0.363,
        2.957,
        z + 0.13,
        2.491,
        0.368,
        0x85_ce_35,
        iron,
        0.081,
    );

    box(metal, white, -0.422, 2.54, z + 0.219, 2.674, 0.179, 0.486);
    builder.level(111);

    for (let j = 0; j < 3; j++) {
        const x = -1.263 + j * 0.85;

        for (let i = 0; i < 2; i++) {
            const t = z + 0.361 - i * 0.288;
            box(matte, 0x60_40_22, x, 0.519 + i * 0.223, t, 0.807, 0.72, 0.425);
            box(matte, 0xa9_71_37, x, 0.849 + i * 0.223, t + 0.214, 0.841, 0.178, 0.047);

            for (let k = 0; k < 4; k++) {
                builder.orb(
                    matte,
                    [0xfe_92_17, 0xab_b7_4d, 0xf7_b1_28][(j + i) % 3],
                    x - 0.304 + k * 0.203,
                    0.951 + i * 0.223,
                    t + 0.057,
                    0.112,
                    0.096,
                    0.101,
                    6,
                );
            }
        }
    }

    builder.level();
};

const meat = (builder, w, z) => {
    buildShopBay(builder, -0.813, z + 0.056, 2.513, 0.022, 2.613, {
        n: 3,
        id: 18,
        door: 2,
        frame: iron,
    });

    woodenPanel(builder, -2.62, z + 0.087, 1.014);
    woodenPanel(builder, 1.811, z + 0.087, w - 3.654);

    buildChannelLetters(
        builder,
        'МЯСНОЙ ГУРМАН',
        -0.398,
        2.965,
        z + 0.15,
        4.876,
        0.353,
        white,
        iron,
        0.094,
    );

    for (const [u, h, r, first, last] of [
        [2.509, 2.949, 0.426, 'МЯСНОЙ', 'ГУРМАН'],
        [1.781, 2.034, 0.583, 'СДЕЛАНО', 'В КОСТРОМЕ'],
    ]) {
        builder.orb(builder.metal, 0xb0_1d_33, u, h, z + 0.191, r, r * 0.87, 0.096, 18);

        for (const [row, text] of [first, last].entries()) {
            builder.panel(
                builder.letters(text),
                white,
                u,
                h + (0.5 - row) * r * 0.312,
                z + 0.296,
                r * 1.526,
                r * 0.294,
            );
        }
    }
};

const windows = {phone, shoes, bakery, fruit, meat};

export const buildIsaevaMarket = builder => {
    for (const [kind, x, z, w, d] of isaevaMarketStalls) {
        const y = builder.ground(x, z);

        if (kind === 'tent') {
            builder.pose(x, y, z, Math.PI * 0.5, () => buildIsaevaProduceTent(builder), 0.82);
            continue;
        }

        builder.pose(x, y, z, 0, () => {
            if (kind === 'press') {
                buildIsaevaPressKiosk(builder, w, d);
                return;
            }

            const {box, metal} = builder;
            box(metal, iron, 0, 1.181, 0, w, 3.54, d);
            box(metal, 0x44_48_4c, 0, 2.971, 0, w + 0.118, 0.643, d + 0.212);
            box(metal, 0x67_73_76, 0, 3.318, 0, w + 0.147, 0.062, d + 0.387);
            windows[kind](builder, w, d * 0.5);
        });
    }
};
