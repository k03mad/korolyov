import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladdingSheets,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {isaevaTicketBooths, isaevaPlazaShops} from './station-square-plan.js';

const {PI} = Math;
const ash = 0x5c_5b_5c;
const lead = 0x35_36_39;
const black = 0x22_23_26;
const milk = 0xe6_e1_d7;
const grey = 0x97_98_95;
const ice = 0xed_ec_e4;
const red = 0xe5_24_29;
const plum = 0x64_32_35;
const navy = 0x35_57_77;
const blue = 0x58_78_9d;

const signs = [
    ['ОДЕЖДА • ОБУВЬ', '423331', 'ffcb7c'],
    ['Городская База Цветов', '39383d', 'ee2824', '', 'bold 83px Georgia'],
    ['авокадо', '39383d', 'e8ea3e', '', '900 89px Arial'],
    ['Пивная №1', '39383d', 'f7ede0', 'СЕТЬ МАГАЗИНОВ', 'bold 86px Arial'],
    'fixGreen',
    ['Сухофрукты', '313630', 'f1c15f', '', 'bold italic 95px Arial'],
    ['ФРУКТОВЫЙ РАЙ', '433735', 'ffeb76'],
    ['Сыр да масло', 'ffe3a2', 'ad3a32', '', 'bold italic 92px Georgia'],
    ['МЯСО ● ПТИЦА', '353539', 'fff7ed', 'РУССКИЙ ФЕРМЕР'],
    ['ХОЗТОВАРЫ', '3e3235', 'fece48'],
    ['Любимая ферма', '303031', 'fffcfa', '', 'bold italic 94px Georgia'],
    ['МЯСНАЯ ЛАВКА', '404038', 'f8efe9', 'ХАЛЯЛЬ'],
    ['ОВОЩИ И ФРУКТЫ', '28362d', 'ffe3ba'],
    ['РЕМОНТ ОДЕЖДЫ', '613c36', 'fff7de'],
    ['МАРТЕЛЬ', '553c36', 'ffe4b2'],
    ['КОРОЛЁВСКИЕ ШАШЛЫКИ', '481f1f', 'ffba3f', 'КАФЕ'],
    ['КЛЮЧИ', 'eaac3a', '2b2721'],
    ['ТАБАК', '3a3937', 'e6e5e3'],
    ['Кофе с собой', '422835', 'f7deb6', '', 'bold italic 79px Georgia'],
    ['ПРОЕЗДНЫЕ БИЛЕТЫ', '266d41', 'fffdef'],
    ['САЛОН СВЯЗИ', '3e2436', 'e997f8'],
];

const flowerOffers = (builder, x, n) => {
    const {box, metal, lamp} = builder;
    box(metal, 0xb3_2d_26, x, 1.635, 0.209, 1.725, 1.817, 0.2);
    box(metal, 0xee_e7_d8, x, 1.635, 0.319, 1.663, 1.731, 0.048);

    const mark = builder.graphic(`flower-billboard${n}`, 384, 384, ctx => {
        ctx.fillStyle = '#efe8d5';
        ctx.fillRect(0, 0, 384, 384);

        for (let i = 0; i < 103; i++) {
            const a = i * 2.402,
                d = 146 + ((i * 91) % 99);

            const u = 192 + Math.sin(a) * d,
                v = 190 + Math.cos(a) * d;

            const gradient = ctx.createRadialGradient(u, v, 1, u, v, 22);
            gradient.addColorStop(0, '#742319');
            gradient.addColorStop(0.7, i % 3 ? '#ed2d23' : '#c3161b');
            gradient.addColorStop(1, '#b20f23');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(u, v, 22, 0, 2 * PI);
            ctx.fill();
        }

        ctx.fillStyle = '#fff9e6';
        ctx.beginPath();
        ctx.arc(192, 190, 126, 0, 2 * PI);
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#b30f12';
        ctx.font = '900 28px Arial';
        ctx.fillText(n ? 'БУКЕТ' : 'ОТКРЫТО', 192, 140);
        ctx.fillStyle = '#201e1c';
        ctx.font = '900 93px Arial';
        ctx.fillText(n ? '101' : '24', 192, 227);
        ctx.font = '900 32px Arial';
        ctx.fillText(n ? 'РОЗА' : 'ЧАСА', 192, 264);
        ctx.fillStyle = '#fff4d8';
        ctx.font = '900 22px Arial';
        ctx.fillText('ГОРОДСКАЯ БАЗА ЦВЕТОВ', 192, 369, 346);
    });

    builder.panel(mark, 0xff_ff_ff, x, 1.637, 0.349, 1.634, 1.701);
    box(lamp, builder.light(ice, 0.891), x, 2.532, 0.35, 1.521, 0.033, 0.071);
};

const display = (builder, tag, start, end, key) => {
    const {box, metal, matte} = builder;
    const w = end - start;
    const x = (end + start) * 0.5;
    let depth;

    if (key < 4) {
        depth = -13.531;
    } else if (key < 7) {
        depth = -14.221;
    } else {
        depth = key < 11 ? -13.811 : -13.351;
    }

    const y = builder.ground(x, depth);

    builder.pose(x, y, depth, 0, () => {
        const dark = key === 3 || key === 6 || key === 10;
        let frames;

        if (key === 8 || key === 3) {
            frames = 0xee_85_33;
        } else if (key === 1) {
            frames = lead;
        } else {
            frames = dark ? black : ice;
        }

        const entry = w > 6.315 ? 2.157 : 1.168;
        const room = (w - entry - 1.071) * 0.5;

        let claddingColor;

        if (dark) {
            claddingColor = lead;
        } else {
            claddingColor = key === 10 ? 0x31_8e_7c : milk;
        }

        buildCladdingSheets(builder, claddingColor, 0, 0.063, w, -0.16, 3.257, 1.049, 0.766, grey);

        for (const s of [-1, 1]) {
            const u = s * (entry * 0.5 + room * 0.5 + 0.214);

            buildShopBay(builder, u, 0.114, room, 0.23, 2.472, {
                id: [4, 2, 2, 5, 3][key % 5],
                n: room < 1.726 ? 1 : 2,
                frame: frames,
                sill: 0.394,
                transom: 0,
            });

            if (key === 1) {
                flowerOffers(builder, u, s > 0 ? 1 : 0);
            }

            if (key === 8) {
                box(metal, 0xb1_28_17, u, 1.619, 0.219, room, 1.775, 0.114);
                tag(8, u, 2.273, 0.312, room * 0.98, 0.348, 0.04);
                builder.orb(matte, 0xf5_c5_76, u, 1.587, 0.313, 0.451, 0.463, 0.024, 12);
                builder.orb(matte, 0xc9_6a_49, u, 1.577, 0.34, 0.372, 0.393, 0.029, 12);
                builder.orb(matte, 0xcc_3b_29, u - 0.161, 1.471, 0.37, 0.126, 0.154, 0.054, 8);
            }
        }

        const leaves = entry > 1.5 ? 2 : 1;

        buildShopBay(builder, 0, 0.12, entry, 0.158, 2.541, {
            n: leaves,
            leaves,
            door: 0,
            doorFrame: frames,
            frame: frames,
            sill: 0.04,
            transom: 2.156,
            id: key % 6,
        });

        box(builder.concrete, ash, 0, 0.036, 0.217, entry + 0.817, 0.27, 1.158);

        if (key === 2) {
            buildChannelLetters(
                builder,
                'АВОКАДО',
                0,
                3.397,
                1.316,
                w - 0.921,
                0.405,
                0xdc_dc_43,
                0x4e_5e_23,
                0.075,
            );
        } else if (key === 1) {
            buildChannelLetters(
                builder,
                'Городская База Цветов',
                0,
                3.451,
                1.367,
                w - 0.392,
                0.467,
                red,
                0x48_1d_17,
                0.103,
            );

            for (const s of [-1, 1]) {
                for (let i = 0; i < 14; i++) {
                    builder.orb(
                        matte,
                        [0xd3_42_39, 0x89_16_24, 0xdd_8c_33][i % 3],
                        (entry * 0.5 + 0.097 + s * 0.06) * s,
                        0.357 + i * 0.173,
                        0.287,
                        0.097,
                        0.119,
                        0.078,
                        6,
                    );
                }
            }
        } else if (key === 9) {
            buildChannelLetters(
                builder,
                'ХОЗТОВАРЫ',
                0,
                3.339,
                1.342,
                w - 0.683,
                0.377,
                0xfc_b6_43,
                0x66_43_32,
                0.079,
            );
        } else {
            tag(key, 0, 3.397, 1.379, w - 0.23, 0.693, 0.088);
        }

        for (const t of [-1, 1]) {
            box(metal, lead, w * 0.477 * t, 1.391, 0.164, 0.085, 2.904, 0.112);

            box(
                builder.lamp,
                builder.light(0xff_ef_da, 0.97),
                w * 0.25 * t,
                2.767,
                0.384,
                w * 0.248,
                0.059,
                0.174,
            );
        }
    });
};

const roof = (builder, x, u, z, y) => {
    const {metal, box} = builder;
    const width = u - x;
    const mid = (x + u) * 0.5;
    box(metal, ash, mid, y + 3.516, z + 0.272, width, 0.877, 1.216, 0, 0.047);
    box(metal, lead, mid, y + 3.484, z + 0.707, width, 0.095, 1.843, 0, 0.759);
    box(metal, lead, mid, y + 3.372, z + 1.085, width, 0.748, 0.267);
    box(metal, lead, mid, y + 2.782, z + 0.915, width, 0.159, 0.217);
    box(metal, black, mid, y + 2.652, z + 0.956, width, 0.023, 0.079);
    box(metal, ash, mid, y + 4.138, z - 0.064, width, 0.178, 0.326);
    builder.level(199);
    const n = Math.round(width / 0.316);

    for (let i = 0; i <= n; i++) {
        box(metal, black, x + (i * width) / n, y + 3.478, z + 0.739, 0.038, 0.129, 1.847, 0, 0.759);
    }

    for (let i = 0; i <= 5; i++) {
        box(metal, black, mid, y + 2.879 + 0.233 * i, z + 1.384 - i * 0.221, width, 0.047, 0.042);
    }

    builder.level();
};

const arch = (x, i, h = 0) => {
    const t = (2 * i) / 14 - 1;
    return [x, 3.742 - 0.604 * t * t + h, -3.816 + t * 2.661];
};

const path = (x, h) => Array.from({length: 15}, (_, i) => arch(x, i, h));

// blue barrel vault over the open aisle between the two kiosks by the minibus stop
const ticketHall = (builder, tag) => {
    const {box, metal, matte, skin, rod} = builder;
    const violet = 0x9a_6f_9c;
    const trim = 0x60_49_67;
    const base = builder.ground(-3.552, -3.421);

    builder.pose(0, base, 0, 0, () => {
        const [x, z, u, v, h] = isaevaTicketBooths[0];
        const w = u - x;
        const d = v - z;
        const m = (x + u) * 0.5;
        box(matte, grey, m, 1.437, v - d * 0.5, w, 3.54, d);
        box(metal, 0x73_2f_24, m, 3.695, v - d * 0.5, w + 0.127, h - 3.056, d + 0.142);
        box(metal, plum, m, h + 0.076, v - d * 0.5, w + 0.288, 0.154, d + 0.273);
        box(metal, violet, m, 0.317, v, w + 0.074, 0.728, 0.133);
        tag(20, x + 2.659, 3.639, v + 0.173, 4.561, 0.667);
        buildShutter(builder, m, v + 0.061, w - 0.348, 0.668, 2.573, 0xbd_af_a6, true);

        builder.pose(x, 0, z + d * 0.5, PI * 0.5, () => {
            buildShutter(builder, 0, 0.131, d - 0.289, 0.314, 2.86, 0xb7_b5_ab, true);
            tag(20, 0, 3.714, 0.146, d - 0.258, 0.826);
        });

        builder.pose(u, 0, z + d * 0.5, -PI * 0.5, () =>
            buildShopBay(builder, 0, 0.072, d - 0.436, 0.142, 2.942, {
                door: 0,
                n: 4,
                id: 4,
                frame: ash,
            }),
        );

        const [a, b, c, e] = isaevaTicketBooths[1];
        box(matte, violet, (a + c) * 0.5, 1.523, (b + e) * 0.5, c - a, 3.57, e - b);

        for (const dir of [1, -1]) {
            const innerX = dir > 0 ? e : b;
            box(metal, trim, (a + c) * 0.5, 1.728, innerX, c - a + 0.028, 0.098, 0.073);
            box(metal, trim, (a + c) * 0.5, 0.161, innerX, c - a + 0.06, 0.167, 0.112);
            box(metal, navy, (a + c) * 0.5, 3.132, innerX, c - a + 0.073, 0.548, 0.091);

            for (let j = 0; j <= 12; j++) {
                box(metal, 0xa3_7c_a4, a + (j * (c - a)) / 12, 1.535, innerX, 0.02, 2.757, 0.113);
            }
        }

        for (const side of [-1, 1]) {
            builder.pose(side > 0 ? c : a, 0, (b + e) * 0.5, -side * PI * 0.5, () => {
                box(metal, trim, 0, 0.179, 0, e - b + 0.112, 0.158, 0.087);

                if (side < 0) {
                    buildShopBay(builder, 0, 0.064, e - b - 0.276, 0.197, 2.676, {
                        n: 3,
                        id: 2,
                        frame: grey,
                        door: 0,
                    });

                    tag(19, 0, 2.718, 0.141, 2.819, 0.516);
                } else {
                    box(metal, trim, 0, 1.713, 0, e - b + 0.102, 0.036, 0.076);

                    for (let i = 0; i < 16; i++) {
                        box(
                            metal,
                            0xae_86_b0,
                            ((i - 7.5) * (e - b)) / 16,
                            1.49,
                            0.018,
                            0.014,
                            2.647,
                            0.051,
                        );
                    }
                }
            });
        }

        const ends = [-6.107, 6.826];

        const color = blue;
        skin(metal, color, [path(ends[1], 0), path(ends[0], 0)], true);
        skin(metal, navy, [path(ends[1], -0.071), path(ends[0], -0.071)]);

        for (const i of [0, 14]) {
            rod(metal, navy, arch(ends[0], i), arch(ends[1], i), 0.136, 0.129);
        }

        for (let i = 0; i <= 6; i++) {
            const innerU = ends[0] + ((ends[1] - ends[0]) * i) / 6;
            builder.line(metal, navy, path(innerU, 0.014), 0.049, 0.054);
            builder.line(metal, grey, path(innerU, -0.151), 0.103, 0.097);
        }

        for (const innerX of [-3.141, 1.624, 6.513]) {
            for (const innerZ of [-5.996, -1.517]) {
                box(metal, grey, innerX, 1.592, innerZ, 0.117, 3.314, 0.114);
                box(metal, ash, innerX, 0.141, innerZ, 0.211, 0.416, 0.218);
            }
        }

        for (const innerX of [-1.67, 0.811]) {
            box(
                builder.lamp,
                builder.light(milk, 0.93),
                innerX,
                3.257,
                -3.794,
                0.113,
                0.087,
                2.493,
            );
        }

        tag(19, 3.628, 2.823, -1.354, 3.866, 0.547);
    });
};

export const buildIsaevaSquareShops = builder => {
    const tag = buildStoreStrips(builder, 'isaeva', signs);
    const {metal, box, matte} = builder;

    buildArcadeShell(
        builder,
        isaevaPlazaShops,
        3.819,
        ash,
        (i, w, y) => {
            if (i === 0) {
                const step = w / 16;

                for (let j = 0; j < 16; j++) {
                    const x = (j - 7.5) * step;

                    if (j % 3 === 2) {
                        buildCondenser(builder, x, 2.951, 0.163);
                    }

                    if (j % 2 === 0) {
                        buildShutter(builder, x, 0.146, 1.187, y, 2.394, lead);
                    }

                    if (j % 6 === 1) {
                        buildRainPipe(builder, x, 3.712);
                    }

                    if (j === 3 || j === 8 || j === 13) {
                        let selectedSignId;

                        if (j === 3) {
                            selectedSignId = 7;
                        } else {
                            selectedSignId = j === 8 ? 4 : 17;
                        }

                        tag(selectedSignId, x, 2.894, 0.228, 3.771, 0.657);
                    }
                }
            } else if (i === 9 || i === 10 || i === 1) {
                const length = w / (i === 9 ? 1 : 2);

                for (let j = 0; j < Math.round(w / length); j++) {
                    const x = (j + 0.5) * length - w * 0.5;

                    buildShopBay(builder, x, 0.156, length - 0.238, y + 0.117, 2.645, {
                        n: Math.round(length),
                        door: 0,
                        id: 3,
                    });

                    let signId;

                    if (i === 1) {
                        signId = j ? 11 : 12;
                    } else {
                        signId = j ? 13 : 16;
                    }

                    tag(signId, x, 3.291, 0.209, length - 0.253, 0.646);
                }
            }
        },
        lead,
    );

    const spans = [
        -39.472, -34.464, -27.58, -22.611, -17.781, -10.433, -5.431, 3.316, 7.931, 13.553, 18.067,
        22.057, 25.279, 28.247,
    ];

    for (let i = 0; i < spans.length - 1; i++) {
        display(builder, tag, spans[i], spans[i + 1], i);
    }

    for (const [i, j, v] of [
        [0, 4, -13.531],
        [4, 7, -14.221],
        [7, 11, -13.811],
        [11, 13, -13.351],
    ]) {
        const l = spans[i],
            r = spans[j];

        roof(builder, l, r, v, builder.ground((l + r) * 0.5, v));

        for (const x of [l, r]) {
            buildRainPipe(builder, x, 3.297, v + 0.235);
        }
    }

    for (const x of [-32.791, -19.444, -8.938, 7.461, 19.667]) {
        const z = -11.674;
        const g = builder.ground(x, z);
        box(metal, ash, x, g + 1.724, z, 0.069, 3.452, 0.066);
        box(matte, lead, x, g + 3.487, z, 0.198, 0.102, 0.193);

        builder.orb(
            builder.lamp,
            builder.light(0xff_ed_c2, 0.894),
            x,
            g + 3.716,
            z,
            0.228,
            0.221,
            0.224,
            9,
        );
    }

    ticketHall(builder, tag);
};

export const buildIsaevaShashlikKiosks = builder => {
    const tag = buildStoreStrips(builder, 'isaeva', signs);
    const {metal, matte, box} = builder;

    for (const [x, w, k] of [
        [-8.337, 9.282, 14],
        [4.693, 16.648, 15],
    ]) {
        const c = builder.ground(x, 4.644);
        box(matte, k === 15 ? 0x9d_71_50 : milk, x, c + 1.543, 0, w, 3.927, 9.622);
        box(metal, plum, x, c + 3.773, 0.121, w + 0.106, 0.55, 10.06);

        buildShopBay(builder, x, 4.967, w - 0.729, c + 0.177, 2.697, {
            id: k === 14 ? 2 : 5,
            n: Math.round(w / 1.211),
            door: 2,
        });

        tag(k, x, c + 3.531, 5.384, Math.min(w - 0.743, 7.88), 0.906);
        box(metal, 0x72_23_1c, x, c + 2.924, 5.612, w + 0.014, 0.119, 1.61, 0, 0.143);

        for (let j = 0; j < Math.ceil(w / 2.5); j++) {
            const u = x + w * ((j + 0.5) / Math.ceil(w / 2.5) - 0.5);
            box(metal, 0x9b_62_2f, u, c + 1.323, 6.072, 0.106, 2.866, 0.085);
            box(builder.lamp, builder.light(milk, 0.94), u, c + 2.774, 5.612, 1.187, 0.076, 0.143);
        }

        if (k === 14) {
            builder.pose(-12.982, c, 0, PI * 0.5, () => {
                buildShopBay(builder, 0, 0.06, 8.925, 0.203, 2.693, {id: 5, n: 8, door: 1});
                tag(14, 0, 3.572, 0.283, 5.628, 0.746);
            });
        }

        for (const s of [-1, 1]) {
            builder.pose(x + s * 3.579, c, -4.931, PI, () => buildCondenser(builder, 0, 2.711));
        }
    }
};
