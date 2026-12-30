import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildBladeSign,
    buildShopRails,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildChainLetters,
    buildCladding,
    buildEntryLights,
    rectangle,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {addRetailPhoto} from '../../../../city/shops/retail-photos.js';

import {gorkogoMarketEdge} from './market-plan.js';

const {PI} = Math;
const front = 7.321;
const back = -10.427;
const blue = 0x1b_35_73;
const cream = 0xc6_bd_a8;
const tin = 0xaa_ae_ad;
const stone = 0x88_86_84;
const green = 0x2d_85_35;
const ivory = 0xf2_ee_e6;
const iron = 0x39_3e_3d;

const signs = [
    ['В1   ПЕРВЫЙ ВЫБОР', 'f1e8dd', 'a72c2f'],
    ['М Маркет', '1e3331', 'ffe344'],
    ['СУШИ WOK', '2e322a', 'f39d37'],
    ['РАЗЛИВНОЕ', '183e34', 'e0cb55'],
    ['Автозапчасти', '233345', 'ffdc22', 'БИ-БИ'],
    ['LADA Деталь', '2a355d', 'acccff'],
    ['БИ-БИ', '202329', 'ffd129', 'АВТОЗАПЧАСТИ'],
    ['КОФЕ С СОБОЙ', '264a43', 'fff2e4'],
    ['8–22', '252725', 'ffd313'],
    ['СПОРТИВНОЕ ПИТАНИЕ', '3a2f29', 'fffcf6', 'аминокислоты и витамины'],
    ['АВТОЭМАЛИ', '373737', 'f9e48e'],
    ['КЛУБ 12.01', '333238', 'ffe8cc', 'КАРАОКЕ'],
    ['СВЕЖАЯ ВЫПЕЧКА', 'ab2731', 'fff7da', 'каждый день'],
    ['V1', 'f9f8f2', 'a32d29', 'ПРОДУКТЫ'],
    'berries',
    'cityDrug',
    'ozon',
    'chizh',
    'five',
];

const blade = (builder, x, z, i, color) => {
    buildBladeSign(builder, x, 4.387, z, 1.016, 1.081, color, (w, h) => {
        const logo = builder.graphic(
            `blade-gorky-${i}`,
            256,
            256,
            ctx => {
                ctx.fillStyle = ['#a72e2e', '#ffd534', '#e7352c'][i];
                ctx.beginPath();
                ctx.arc(128, 128, 125, 0, Math.PI * 2);
                ctx.fill();
                ctx.font = 'italic 900 179px Arial';
                ctx.fillStyle = i === 1 ? '#151d22' : '#fff';
                ctx.textAlign = 'center';
                ctx.fillText(['В1', 'Ч', '5'][i], 128, 190, 224);
            },
            true,
        );

        builder.panel(logo, 0xff_ff_ff, 0, 0, 0, w, h);
    });
};

const ramp = (builder, x, x1, y, y1, z) => {
    const u = (x + x1) * 0.5;
    const h = (y + y1) * 0.5;
    const a = Math.atan((y1 - y) / (x1 - x));

    builder.box(
        builder.concrete,
        stone,
        u,
        h - 0.112,
        z,
        Math.hypot(x1 - x, y1 - y),
        0.219,
        1.239,
        0,
        0,
        a,
    );

    buildShopRails(builder, x, x1, y, y1, z + 0.568, tin, 5);
    buildShopRails(builder, x, x1, y, y1, z - 0.568, tin, 5);
};

// the hollow between the grocery sections is framed by steel V trusses
const gallery = (builder, sign) => {
    const {box, metal} = builder;
    const x = -28.531;
    const y = 1.006;
    const w = 6.824;

    builder.pose(x, 0, front, 0, () => {
        box(metal, 0x45_53_5a, 0, 6.287, -8.782, w + 0.156, 0.296, 18.028);
        box(metal, 0x6a_73_77, 0, 5.389, -8.833, w + 0.039, 0.241, 18.331);
        box(builder.concrete, 0xa6_96_82, 0, 0.276, -8.117, w + 0.221, 1.451, 18.529);

        for (const s of [-1, 1]) {
            const u = s * (w * 0.5 - 0.129);

            builder.pose(u, y, -7.707, PI * 0.5 * s, () => {
                buildCladding(builder, 0, 0.113, 15.224, 0, 4.979, 0x87_8a_82, 1.623, 1.271);

                buildShopBay(builder, s * 2.081, 0.213, 5.726, 0, 3.126, {
                    n: 6,
                    door: 2,
                    leaves: 2,
                    frame: s > 0 ? green : cream,
                    id: 16,
                    sill: 0.047,
                });

                sign(s > 0 ? 18 : 17, s * 2.081, 3.521, 0.39, 5.511, 0.939);
                sign(s > 0 ? 14 : 12, s * 5.927, 1.741, 0.194, 1.793, 1.439);
                addRetailPhoto(builder, s > 0 ? 4 : 2, -s * 4.226, 1.997, 0.191, 2.526, 2.134);
            });
        }

        for (const v of [0.338, -5.127, -10.944, -16.879]) {
            for (const s of [-1, 1]) {
                const hinge = [s * 2.309, 4.653, v];
                const foot = [s * 3.052, y, v];
                builder.rod(metal, cream, foot, hinge, 0.135, 0.153);
                builder.rod(metal, cream, hinge, [s * 3.257, 5.311, v], 0.136, 0.151);
                builder.rod(metal, cream, hinge, [0, 5.204, v], 0.141, 0.163);
                box(metal, cream, hinge[0], hinge[1], v, 0.417, 0.312, 0.156);
            }

            buildEntryLights(builder, 0, 5.065, v - 0.327, 3.278, 2);
        }

        buildStoop(builder, 0, 0.06, 3.887, y, 8, 0.153, 1.471, true);
        box(builder.concrete, 0xa7_94_80, 0, 0.293, 0.647, w + 0.592, 1.315, 1.324);

        for (const s of [-1, 1]) {
            ramp(builder, s * 3.237, s * 10.213, y, -0.021, 1.246);
        }

        for (let i = 0; i < 4; i++) {
            const u = 2.861;
            const k = i % 2;
            const lo = y + Math.floor(i * 0.5) * 0.371;
            box(metal, 0x6c_48_30, u, lo + 0.166, -3 - k * 0.662, 0.661, 0.337, 0.625);
            box(metal, 0xb1_7e_42, u, lo + 0.311, -3 - k * 0.662, 0.71, 0.058, 0.673);
        }

        builder.pose(0, 0, back - front, PI, () =>
            buildStoop(builder, 0, 0.047, w - 0.162, y, 6, 0.157, 0.764, true),
        );
    });
};

const groceries = (builder, sign) => {
    const {box, metal} = builder;
    const frame = 0x2b_49_44;

    builder.pose(0, 0, front, 0, () => {
        buildCladding(builder, -61.01, 0.094, 58.136, -0.436, 5.493, 0xa3_a5_a5, 2.534, 0.927);
        buildCladding(builder, 0, 0.125, 50.236, -0.44, 5.557, cream, 1.816, 0.939);

        for (const [x, w, c] of [
            [-60.992, 58.116, 0x16_3b_36],
            [-0.045, 50.093, green],
        ]) {
            box(metal, c, x, 5.166, 0.184, w, 0.863, 0.403);
            box(metal, 0x2d_43_63, x, 5.637, 0.177, w, 0.117, 0.467);
            box(metal, 0x77_77_79, x, 5.912, 0.455, w, 0.336, 1.037);
            box(metal, 0xa7_a4_9f, x, 6.226, 0.933, w, 0.326, 0.168);
            buildEntryLights(builder, x, 5.704, 0.673, w, 11);

            for (let i = 0; i < 8; i++) {
                const u = x + w * ((i + 0.394) / 8 - 0.5);
                box(metal, tin, u, 5.501, 0.413, 0.041, 0.301, 0.592);
            }
        }

        for (const [x, w, id] of [
            [-80.221, 18.594, 17],
            [-53.071, 33.421, 17],
            [-35.601, 6.251, 17],
            [-17.781, 9.183, 16],
            [-6.181, 10.715, 2],
            [13.491, 13.044, 24],
        ]) {
            const till = id === 16 || x > 10 || x === -35.601;
            const high = till ? 2.53 : 1.161;

            buildShopBay(builder, x, 0.178, w, 4.702 - high, high, {
                n: Math.round(w / 1.373),
                frame: id === 17 ? frame : tin,
                id,
                depth: 3.72,
                transom: till ? 1.347 : 0,
                sill: 0.021,
            });
        }

        buildChainLetters(builder, 'chizh', -41.873, 5.16, 0.439, 8.448, 0.845, '#ffcf16');
        sign(1, -52.038, 5.16, 0.44, 5.263, 0.77);
        sign(0, -34.908, 5.16, 0.469, 5.657, 0.774);
        sign(14, -35.738, 4.312, 0.438, 3.618, 0.628);
        buildChainLetters(builder, 'five', -16.895, 5.15, 0.465, 7.355, 0.916);

        buildChannelLetters(
            builder,
            'АПТЕКА',
            -8.781,
            5.143,
            0.433,
            3.117,
            0.414,
            ivory,
            iron,
            0.049,
        );

        buildChannelLetters(
            builder,
            'ГОРЗДРАВ',
            -3.682,
            5.139,
            0.431,
            4.823,
            0.453,
            ivory,
            iron,
            0.061,
        );

        for (let i = 0; i < 2; i++) {
            box(
                builder.lamp,
                builder.light(0xcc_ff_b9),
                -6.871,
                5.151,
                0.485,
                i ? 0.211 : 0.659,
                i ? 0.729 : 0.203,
                0.091,
            );
        }

        for (const x of [-89.862, -65.011, -32.131, 4.177, 24.717]) {
            const shade = x < 0 ? frame : 0x57_59_55;

            builder.line(
                metal,
                shade,
                [
                    [x, 6.314, 0.891],
                    [x, 5.589, 0.397],
                    [x, 0.223, 0.384],
                    [x, 0.093, 0.591],
                ],
                0.103,
                0.103,
                7,
            );
        }

        for (const [x, id] of [
            [-31.837, 1],
            [-24.302, 2],
        ]) {
            blade(builder, x, 0.365, id, id === 2 ? green : iron);
        }

        buildBladeSign(builder, -32.349, 3.198, 0.248, 1.173, 0.795, ivory, () =>
            sign(13, 0, 0, 0.016, 1.168, 0.771, 0),
        );

        sign(2, 20.91, 5.185, 0.477, 5.887, 0.723);
        sign(3, 14.618, 5.185, 0.456, 5.374, 0.731);

        buildChannelLetters(
            builder,
            'OZON',
            9.523,
            5.17,
            0.423,
            3.721,
            0.493,
            0x23_73_ec,
            iron,
            0.118,
        );

        buildChannelLetters(
            builder,
            'Кофелапка',
            13.938,
            2.747,
            0.357,
            4.116,
            0.43,
            0x21_a3_8c,
            iron,
            0.071,
        );

        sign(7, 14.138, 2.221, 0.393, 2.627, 0.411, 0.026);

        for (const [x, w] of [
            [-0.944, 1.447],
            [3.537, 1.862],
        ]) {
            buildShutter(builder, x, 0.149, w, 1.008, 2.378, 0xb7_b5_af);
        }

        box(builder.concrete, 0x9e_8e_79, 14.524, 0.413, 0.932, 30.734, 1.156, 1.825);
        box(metal, tin, 14.524, 1.005, 0.934, 30.751, 0.065, 1.909);

        buildShopBay(builder, 20.193, 0.222, 4.418, 1.045, 3.605, {
            n: 4,
            door: 1,
            leaves: 2,
            frame: tin,
            id: 24,
            depth: 2.366,
            sill: 0.02,
        });

        for (const u of [4.041, 19.219, 24.789]) {
            buildShopRails(builder, u - 3.023, u + 1.528, 1.034, 1.034, 1.783, tin, 3);
        }

        builder.pose(28.582, 0, 0, -PI * 0.5, () =>
            buildStoop(builder, -1.011, 0.023, 1.947, 1.005, 8, 0.162, 1.436, true),
        );

        for (const x of [-65.671, -21.23, -4.829, 5.158]) {
            box(metal, 0x80_7d_70, x, 1.367, 0.214, 1.31, 1.311, 0.123);
            builder.level(171);

            for (let i = 0; i < 12; i++) {
                box(metal, 0xa6_a0_94, x, 0.796 + i * 0.104, 0.278, 1.196, 0.053, 0.079, 0, 0.261);
            }

            builder.level();
        }
    });
};

// an illustrated strip occupies the lower panes of the car parts shop
const motorPrint = (ctx, w, h) => {
    ctx.fillStyle = '#ffda05';
    ctx.fillRect(0, 0, w, h);
    ctx.scale(w / 1800, h / 342);

    for (let i = 0; i < 10; i++) {
        ctx.save();
        ctx.translate(90 + i * 180, 175);
        const grad = ctx.createLinearGradient(-61, -26, 68, 31);

        for (const [t, col] of [
            [0, '#2d3237'],
            [0.23, '#848e91'],
            [0.45, '#d7dcde'],
            [1, '#3b3e45'],
        ]) {
            grad.addColorStop(t, col);
        }

        if (i === 1 || i === 5) {
            for (const [r, color] of [
                [80, '#212128'],
                [69, grad],
                [54, '#2e2f32'],
                [48, grad],
                [20, '#444956'],
            ]) {
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.arc(0, 0, r, 0, Math.PI * 2);
                ctx.fill();
            }

            for (let j = 0; j < 6; j++) {
                ctx.rotate(Math.PI / 3);
                ctx.fillStyle = '#313438';
                ctx.fillRect(-6, 18, 12, 43);
            }
        } else if (i === 2 || i === 8) {
            ctx.fillStyle = grad;
            ctx.fillRect(-76, -78, 154, 156);

            for (let j = 0; j < 4; j++) {
                for (let k = 0; k < 4; k++) {
                    ctx.fillStyle = '#24282f';
                    ctx.beginPath();
                    ctx.arc(-55 + 36 * k, -52 + j * 36, 13, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#c8c0ab';
                    ctx.beginPath();
                    ctx.arc(-55 + 36 * k, -52 + j * 36, 6, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        } else {
            ctx.rotate(i === 4 ? -0.111 : 0.107);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.roundRect(-61, -71, 124, 165, 11);
            ctx.fill();
            ctx.fillRect(-39, -104, 39, 41);
            ctx.fillStyle = '#22262b';
            ctx.fillRect(-44, -108, 49, 22);
            ctx.fillStyle = i % 3 ? '#1f4376' : '#bb2628';
            ctx.fillRect(-53, -49, 106, 108);
            ctx.fillStyle = '#f0eee3';
            ctx.font = 'bold 30px Arial';
            ctx.fillText('МОТОР', -46, -9, 93);
            ctx.font = '900 23px Arial';
            ctx.fillText('5W–40', -41, 33, 83);
        }

        ctx.restore();
    }
};

const autoParts = (builder, sign) => {
    const {box, metal} = builder;
    const art = builder.graphic('автотовары', 1800, 342, motorPrint);

    builder.pose(0, 0, front, 0, () => {
        buildCladding(builder, 51.944, 0.074, 53.725, -0.383, 5.883, 0xb9_b6_b3, 2.432, 2.124);
        box(metal, blue, 52.041, 5.317, 0.543, 53.811, 0.152, 1.596, 0, 0.124);

        for (const [x, w] of [
            [35.825, 9.253],
            [55.496, 16.891],
            [70.453, 10.148],
        ]) {
            const xn = Math.ceil(w / 1.671);

            buildShopBay(builder, x, 0.13, w, 1.029, 2.824, {
                n: xn,
                frame: blue,
                transom: 2.26,
                id: 14,
                sill: 0.126,
            });

            if (x < 69) {
                builder.panel(art, 0xff_ff_ff, x, 2.267, 0.154, w - 0.147, 2.058);
            }
        }

        for (const x of [44.036, 65.836]) {
            buildShopBay(builder, x, 0.173, 2.451, 1.069, 2.798, {
                n: 2,
                door: 0,
                leaves: 2,
                id: 14,
                frame: blue,
                transom: 2.245,
                sill: 0.008,
            });

            buildStoop(builder, x, 0.121, 3.327, 1.049, 8, 0.174, 1.155, true);
            sign(6, x, 4.441, 0.278, 4.635, 0.908);
            buildEntryLights(builder, x, 5.207, 0.719, 5.977, 2);
            box(metal, blue, x, 5.031, 1.163, 7.011, 0.151, 2.51, 0, 0.137);

            for (const s of [-1, 1]) {
                box(metal, blue, x + 3.41 * s, 2.418, 2.318, 0.116, 5.117, 0.108);
            }
        }

        sign(5, 28.638, 4.417, 0.234, 5.721, 0.883);
        sign(8, 73.125, 4.184, 0.259, 3.192, 1.07);

        for (let u = 25.9; u < 79; u += 10.661) {
            builder.line(
                metal,
                blue,
                [
                    [u, 5.391, 1.276],
                    [u, 4.816, 0.301],
                    [u, -0.117, 0.286],
                ],
                0.118,
                0.124,
                7,
            );
        }

        box(metal, cream, 41.884, 0.321, 0.731, 2.638, 1.401, 1.511);
        ramp(builder, 40.571, 33.411, 1.054, -0.212, 1.264);
    });
};

const service = (builder, w, sign) => {
    const {box, metal} = builder;
    buildCladding(builder, 0, 0.121, w, -0.522, 5.772, 0x92_8e_87, 2.141, 1.586);
    const n = Math.max(1, Math.floor(w / 11.351));

    for (let i = 0; i < n; i++) {
        const u = ((i + 0.5) / n - 0.5) * w;

        if (i === 3 || i === 7) {
            buildShutter(builder, u, 0.201, 4.019, 0.409, 3.68, 0x73_75_76, true);
        } else if (i % 4 === 2 || w < 24) {
            buildShutter(builder, u, 0.165, 1.54, 0.122, 2.567, tin);
            buildAirConditioner(builder, u - 1.719, 3.372, 0.31);
            box(metal, iron, u, 2.939, 0.664, 2.191, 0.096, 1.501, 0, 0.091);

            if (i === 2) {
                sign(11, u, 3.781, 0.387, 4.073, 0.98);
            }
        } else {
            buildShopBay(builder, u, 0.158, 4.269, 2.613, 1.337, {
                n: 4,
                id: 25,
                transom: 0,
                frame: tin,
            });
        }
    }
};

export const buildGorkogo14GMarket = builder => {
    const {box, metal} = builder;
    const sign = buildStoreStrips(builder, 'Ряд на Горького', signs);

    const left = [
        gorkogoMarketEdge[0],
        [-31.943, back],
        [-31.943, front],
        gorkogoMarketEdge.at(-1),
    ];

    const right = [[-25.119, back], ...gorkogoMarketEdge.slice(1, -1), [-25.119, front]];

    for (const loop of [left, right]) {
        buildArcadeShell(builder, loop, 6.519, 0xb0_ac_a3, (i, w) => {
            if (!i) {
                service(builder, w, sign);
                return;
            }

            if (i === loop.length - 2) {
                return;
            }

            if (loop === right && i < 9) {
                box(metal, stone, 0, 0.111, 0.201, w + 0.161, 1.481, 0.207);
                box(metal, blue, 0, 6.105, 0.206, w + 0.457, 0.117, 0.591);

                if (i !== 8 && w > 2.112) {
                    buildShopBay(builder, 0, 0.103, w * 0.548, 3.289, 1.522, {
                        frame: tin,
                        n: 2,
                        id: 14,
                        sill: 0.413,
                    });

                    box(metal, iron, 0, 2.014, 0.14, 1.521, 1.352, 0.109);
                    sign(9, 0, 2.219, 0.244, 1.414, 0.822, 0.019);
                }
            } else if (w > 12 && ((loop === left && i === 3) || (loop === right && i === 1))) {
                service(builder, w, sign);
            }
        });
    }

    for (const x of [-72, -44, 8, 35, 59]) {
        box(builder.concrete, 0xb7_b0_a7, x, 6.932, -1.052, 2.367, 1.739, 2.148);
        box(metal, iron, x, 7.876, -1.052, 2.604, 0.171, 2.417);

        for (const s of [-1, 1]) {
            box(metal, iron, x, 7.327, -1.059 + s * 1.092, 2.008, 0.479, 0.054);
        }
    }

    gallery(builder, sign);
    groceries(builder, sign);
    autoParts(builder, sign);
};

export const buildGorkogo14VAutoPaintShop = builder => {
    const {box, metal} = builder;

    buildArcadeShell(builder, rectangle(17.515, 10.218), 4.159, 0x96_49_38, (i, w) => {
        box(metal, 0x49_44_45, 0, 3.563, 0.138, w + 0.052, 1.285, 0.482);

        if (i === 3) {
            buildChannelLetters(
                builder,
                'АВТОЭМАЛИ',
                0,
                3.577,
                0.431,
                6.344,
                0.715,
                0xff_cb_53,
                iron,
                0.092,
            );
        }

        if (i % 2 !== 0) {
            return;
        }

        if (i === 0) {
            buildChannelLetters(
                builder,
                'АВТОЭМАЛИ',
                0,
                3.577,
                0.431,
                6.344,
                0.715,
                0xff_cb_53,
                iron,
                0.092,
            );
        }

        for (let j = -3; j <= 3; j++) {
            const u = j * 2.352;

            buildShopBay(builder, u, 0.087, 1.159, 0.374, 2.371, {
                n: 2,
                id: 14,
                frame: ivory,
                transom: 1.781,
                door: !i && !j ? 0 : -1,
            });

            if (!i && !j) {
                continue;
            }

            for (let k = 0; k < 6; k++) {
                box(metal, tin, u + (k - 2.5) * 0.185, 1.682, 0.239, 0.027, 2.079, 0.024);
            }

            for (const y of [0.812, 1.683, 2.61]) {
                box(metal, tin, u, y, 0.246, 1.19, 0.042, 0.025);
            }
        }
    });
};
