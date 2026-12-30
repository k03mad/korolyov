import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildOfficeLights,
    buildShowcaseBay,
    buildCondensers,
    buildRooftopEquipment,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildCladding,
    buildAirConditioner,
    buildEntryLights,
    buildStoop,
    buildChainLetters,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const {PI} = Math,
    half = PI * 0.5;

const dark = 0x32_35_3a;
const grey = 0x76_7a_7b;
const blue = 0x25_3b_6b;
const gold = 0xd2_c1_98;
const white = 0xee_ea_e0;
const green = 0x16_60_3b;
const sand = 0xcf_ba_97;

const bowling = builder => {
    const ink = builder.graphic('ultramarine-bowling', 464, 256, ctx => {
        ctx.strokeStyle = '#e7e4dc';
        ctx.lineWidth = 7;

        for (let i = 0; i < 3; i++) {
            ctx.fillStyle = ['#24396b', '#eba649', '#4f91ae'][i];
            ctx.beginPath();
            ctx.moveTo(12 + i * 4, 235 - i * 37);
            ctx.lineTo(261 + i * 19, 183 - i * 54);
            ctx.lineTo(336 - i * 39, 54 - i * 7);
            ctx.lineTo(131 - i * 13, 114 - i * 26);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }

        const a = ctx.createRadialGradient(361, 59, 2, 344, 104, 101);
        a.addColorStop(0, '#689bb8');
        a.addColorStop(0.59, '#254e83');
        a.addColorStop(1, '#20294f');
        ctx.fillStyle = a;
        ctx.beginPath();
        ctx.arc(342, 110, 97, 0, 2 * PI);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#8bc7ea';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(340, 109, 74, 0.56, 2.7);
        ctx.stroke();
        ctx.fillStyle = '#efe8d8';

        for (const [x, y] of [
            [358, 42],
            [386, 58],
            [349, 79],
        ]) {
            ctx.beginPath();
            ctx.arc(x, y, 9, 0, PI * 2);
            ctx.fill();
        }
    });

    builder.panel(ink, 0xff_ff_ff, 0.127, 11.754, 0.244, 3.535, 1.746);
};

const headline = (builder, x, z, y, w) => {
    buildChannelLetters(builder, 'УЛЬТРАМАРИН', x, y, z, w, 0.779, 0x24_3b_80, 0xe7_e4_d7, 0.116);

    buildChannelLetters(
        builder,
        'БОУЛИНГ-КАФЕ',
        x,
        y - 1.144,
        z,
        w * 0.869,
        0.642,
        0x2a_43_7c,
        white,
        0.107,
    );
};

const cladded = (builder, w, h, top, off = 0) => {
    buildCladding(builder, off, 0.108, w, h, top, gold, 1.293, 0.694, 0x88_7d_61);
};

// шкафы наружного освещения вынесены выше карниза с двух сторон
const floodlights = (builder, n, w, y) => {
    builder.level(369);

    for (let i = 0; i < n; i++) {
        const x = w * ((i + 0.5) / n - 0.5);
        builder.rod(builder.metal, grey, [x, y - 0.233, 0], [x, y + 0.551, 1.106], 0.052);
        builder.box(builder.metal, dark, x, y + 0.627, 1.175, 0.423, 0.127, 0.352, 0, -0.619);

        builder.box(
            builder.lamp,
            builder.light(0xff_ec_c8, 0.873),
            x,
            y + 0.566,
            1.076,
            0.371,
            0.038,
            0.289,
            0,
            -0.619,
        );
    }

    builder.level();
};

const fruitStand = (builder, x, y) => {
    const {box, metal} = builder;
    box(metal, 0xb7_b8_b2, x, y + 2.882, 0.926, 3.845, 0.122, 1.59, 0, 0.307);

    for (const s of [-1, 1]) {
        box(metal, white, x + s * 1.806, y + 1.336, 1.605, 0.081, 2.651, 0.092);
    }

    builder.level(121);

    for (let i = 0; i < 4; i++) {
        const tx = x + (i - 1.5) * 0.81;
        box(metal, 0x27_49_38, tx, y + 0.44, 1.171, 0.799, 0.764, 0.667);
        box(metal, 0x5f_49_33, tx, y + 0.774, 1.125, 0.774, 0.291, 0.655, 0, 0.22);

        for (let j = 0; j < 7; j++) {
            const color = [0xb1_28_17, 0xde_8e_34, 0x91_aa_43, 0xc4_5e_22][
                (i + (x > 0 ? 1 : 0)) % 4
            ];

            builder.orb(
                builder.matte,
                color,
                tx - 0.247 + (j % 3) * 0.243,
                y + 0.926 + Math.sin(j) * 0.048,
                1.032 + 0.127 * Math.floor(j / 3),
                0.14,
                0.122,
                0.147,
                6,
            );
        }
    }

    builder.level();
};

const groceryRun = (builder, sign) => {
    const {metal, box} = builder;
    box(metal, grey, -7.2, 3.914, 0.114, 40.695, 0.912, 0.248);
    buildCladding(builder, -17.418, 0.149, 14.427, -0.371, 3.78, green, 1.032, 1.313);

    buildShopBay(builder, -18.799, 0.251, 7.639, -0.174, 3.504, {
        n: 6,
        door: 2,
        leaves: 2,
        frame: white,
        id: 17,
    });

    buildShopBay(builder, -12.855, 0.223, 3.532, -0.136, 3.26, {
        n: 3,
        door: 1,
        frame: green,
        id: 17,
    });

    for (const s of [-1, 1]) {
        box(metal, 0x17_83_32, -20.127 + s * 2.965, 1.256, 0.465, 0.889, 3.175, 0.453);
    }

    box(metal, 0x03_94_3a, -17.896, 3.611, 0.519, 13.553, 1.507, 0.941);
    buildChainLetters(builder, 'five', -17.943, 3.646, 1.049, 10.564, 1.139);
    buildEntryLights(builder, -17.99, 2.888, 0.891, 12.338, 6);
    buildShowcaseBay(builder, -8.622, 0.248, 4.637, 0.134, 29, 4, 0, white, 3.049, 2);
    sign(0, -8.57, 3.593, 0.449, 5.219, 1.309);
    buildCladding(builder, 3.521, 0.195, 19.034, -0.181, 3.266, 0xc4_c3_b9, 1.181, 1.654);
    buildShowcaseBay(builder, -4.328, 0.34, 2.147, 0.144, 17, 2, 0, white, 2.696);
    buildShowcaseBay(builder, 1.141, 0.288, 8.225, 0.285, 17, 7, -1, grey, 2.743);

    for (const [i, x] of [-0.919, 3.154].entries()) {
        const y = 0.224 + i * 0.087;
        fruitStand(builder, x, y);
        sign(i + 1, x, y + 2.688, 1.711, 3.733, 0.449);
    }

    box(metal, 0x15_64_92, 6.553, 1.317, 0.591, 1.441, 1.843, 0.642);
    buildShowcase(builder, 13, 6.552, 1.535, 0.923, 1.412, 1.256);
    buildShopBay(builder, 10.472, 0.271, 6.132, 0.41, 2.91, {n: 5, id: 2, frame: white, door: 3});
    box(metal, 0xe6_e5_d7, 10.463, 3.815, 0.328, 7.066, 1.037, 0.292);
    buildChainLetters(builder, 'april', 10.652, 3.772, 0.535, 5.947, 0.895);
    buildStoop(builder, 11.747, 0.275, 2.11, 0.407, 2, 0.146, 0.696);

    for (const x of [-10.594, -6.294, 5.436, 7.424, 13.794]) {
        buildAirConditioner(builder, x, 4.711, 0.231);
    }

    // на фасаде у старого входа сохранились ромбы облицовки и маленькие световые окна
    const screen = builder.graphic('boldyreva-plinth', 864, 256, ctx => {
        ctx.fillStyle = '#e2d9bf';
        ctx.fillRect(0, 0, 864, 256);

        for (let j = 0; j < 7; j++) {
            for (let i = 0; i < 23; i++) {
                const x = (i + 0.5) * 38,
                    y = (j + 0.5) * 38;

                if (j === 0 || j === 6 || i <= 8 || Math.cos(i * 0.418 + j * 2) > 0.86) {
                    ctx.fillStyle = (i + j) % 3 ? '#ae8150' : '#977343';
                    ctx.save();
                    ctx.translate(x, y);
                    ctx.rotate(PI / 4);
                    ctx.fillRect(-6, -6, 12, 12);
                    ctx.restore();
                }
            }
        }
    });

    const sx = 20.872;
    box(builder.matte, sand, sx, 2.421, 0.089, 13.437, 4.139, 0.182);
    builder.panel(screen, 0xee_e3_d7, sx, 2.417, 0.209, 13.458, 4.081);

    for (const x of [15.103, 19.34, 24.65]) {
        buildShowcaseBay(
            builder,
            x,
            0.269,
            1.478,
            x === 15.103 ? 0.627 : 1.877,
            1,
            1,
            x === 15.103 ? 0 : -1,
            white,
            x === 15.103 ? 2.379 : 1.063,
        );
    }

    buildAirConditioner(builder, 16.847, 3.838, 0.237);
    buildAirConditioner(builder, 21.778, 3.661, 0.239);
};

const frunze = (builder, w, sign) => {
    const {box, metal} = builder;

    buildElevation(builder, {
        w,
        h: 8.529,
        z: 0.031,
        width: 0,
        color: 0xdf_db_ca,
        tile: wallFinish.painted,
    });

    cladded(builder, w + 0.126, 7.937, 12.78);
    box(metal, gold, 0, 12.823, 0.219, w + 0.32, 0.227, 0.442);
    buildOfficeLights(builder, -6.303, 0.165, 21, 4.838, 1.914, 2.639, 0xbe_c5_c8);

    for (let i = 0; i < 6; i++) {
        box(metal, 0xb4_a9_89, -24.352 + i * 7.143, 6.093, 0.261, 0.437, 3.692, 0.343);
    }

    cladded(builder, 13.669, 4.34, 8.046, 20.778);
    box(metal, 0x9c_93_7d, 0, 4.433, 0.283, w, 0.194, 0.603);
    groceryRun(builder, sign);
    headline(builder, 13.995, 0.262, 10.86, 8.272);

    for (const [i, t] of ['ОЦЕНКА', 'ЭКСПЕРТИЗА', 'НЕДВИЖИМОСТЬ', 'СТРАХОВЫЕ УСЛУГИ'].entries()) {
        buildChannelLetters(
            builder,
            t,
            22.335,
            8.592 - i * 0.921,
            0.281,
            3.412 + i * 0.706,
            0.396,
            0x70_34_2e,
            0x9d_8e_6e,
        );
    }

    for (const u of [3.827, 23.442]) {
        builder.pose(
            u,
            10.684,
            0.212,
            0,
            () => builder.drum(metal, 0x58_50_43, 0, 0, 0, 0.683, 0.113, 0.683, 21, 0, 1.439),
            1,
            half,
        );

        builder.panel(builder.letters('◉'), blue, u, 10.647, 0.349, 1.198, 0.927);
    }

    addAddressPlate(builder, 'Болдырева', '3', 26.284, 5.022, 0.31);
    floodlights(builder, 10, w, 12.892);
};

const paintedWall = builder => {
    const art = builder.graphic('boldyreva-blue-city', 832, 418, (ctx, w, h) => {
        const gradient = ctx.createLinearGradient(0, 0, 0, h);
        gradient.addColorStop(0, '#bcdde6');
        gradient.addColorStop(1, '#77c9ea');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#ffe650';
        ctx.beginPath();
        ctx.arc(707, 226, 79, 0, PI * 2);
        ctx.fill();

        for (let j = 0; j < 24; j++) {
            const x = 35 * j,
                y = 218 + 42 * Math.sin(1.47 * j) + 38 * Math.cos(2.893 * j);

            ctx.fillStyle = ['#308ad3', '#337ab2', '#467fae', '#4c8eb5'][j % 4];
            ctx.fillRect(x, y, 39, 346 - y + 118);
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + 17, y - (j % 3 === 0 ? 37 : 16));
            ctx.lineTo(x + 39, y);
            ctx.fill();
            ctx.fillStyle = '#acceea';

            for (let i = 0; i < 5; i++) {
                ctx.fillRect(x + 6, y + 11 + i * 23, 22, 6);
            }
        }

        ctx.font = 'italic 103px Georgia';
        ctx.fillStyle = '#24345c';
        ctx.textAlign = 'center';
        ctx.fillText('ГОРОДОК', 396, 106, 688);
        ctx.fillStyle = '#f8ca53';
        ctx.fillText('ГОРОДОК', 398, 102, 689);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 30px Georgia';
        ctx.fillText('Агентство недвижимости', 419, 146, 431);
    });

    builder.panel(art, white, 13.04, 2.457, 0.216, 7.413, 4.157);
    buildOfficeLights(builder, 13.31, 0.249, 2, 1.235, 0.741, 1.685, white);
};

const endFacade = (builder, w, sign) => {
    const {box, metal} = builder;
    cladded(builder, w, 4.161, 12.834);

    for (let j = 0; j < 2; j++) {
        const y = 4.78 + j * 4.131;

        for (const s of [-1, 1]) {
            buildOfficeLights(builder, s * 5.513, 0.193, 2, y, 1.153, 2.389, white);
        }
    }

    buildOfficeLights(builder, 0.075, 0.193, 2, 4.787, 1.373, 2.264, white);
    headline(builder, -0.142, 0.286, 10.264, 7.116);
    bowling(builder);
    floodlights(builder, 4, w, 12.811);
    buildCladding(builder, 0, 0.098, w, -0.279, 4.349, 0xc4_b4_9f, 0.877, 1.431);

    for (const [x, id] of [
        [-7.335, 5],
        [-4.139, 16],
        [-1.28, 24],
        [2.233, 9],
    ]) {
        buildShowcaseBay(builder, x, 0.287, 2.599, 0.623, id, 2, 0, white, 2.844);
        buildStoop(builder, x, 0.278, 2.373, 0.619, 2, 0.159, 0.759);
    }

    sign(3, -7.181, 3.311, 0.41, 2.939, 0.663);
    sign(4, -4.189, 3.269, 0.429, 2.804, 0.583);
    box(metal, 0xc7_c3_b8, 2.635, 3.779, 0.848, 11.922, 0.831, 1.766);

    for (const h of [3.362, 4.179]) {
        box(metal, 0x5a_ac_c6, 2.611, h, 0.849, 12.087, 0.152, 1.893);
    }

    for (const x of [-2.611, 2.936, 7.984]) {
        builder.drum(builder.matte, white, x, 1.874, 1.511, 0.239, 3.935, 0.254, 12);
    }

    sign(5, -0.711, 3.745, 1.791, 3.885, 0.693);
    buildAirConditioner(builder, 4.697, 2.912, 0.313);
    builder.level(190);

    for (let i = 0; i < 14; i++) {
        box(metal, dark, 3.714 + i * 0.394, 1.033, 1.549, 0.044, 0.847, 0.044);
    }

    box(metal, 0x60_4a_41, 6.269, 1.474, 1.549, 5.274, 0.093, 0.092);
    builder.level();
    paintedWall(builder);
};

export const buildUltramarinCentre = (builder, building) => {
    const sign = buildStoreStrips(builder, 'boldyreva-day', [
        ['Строй Дом', '253575', 'f5f6ef', 'ИНСТРУМЕНТЫ И КРЕПЁЖ'],
        ['ОВОЩИ', 'f6eddb', 'a73419'],
        ['ФРУКТЫ', 'f6eddb', 'a73419'],
        ['БИСТРО', '464637', 'ffefd5'],
        ['РЕМОНТ', '403934', 'ebdac0'],
        ['СОКОСУШИ', '1b3643', 'f7ede6', 'ДОСТАВКА И САМОВЫВОЗ'],
    ]);

    const h = 12.853;

    buildArcadeShell(builder, corners(building, builder.f), h, 0xe1_df_d5, (i, w) => {
        if (i === 2) {
            frunze(builder, w, sign);
        } else if (i === 1) {
            endFacade(builder, w, sign);
        } else if (i) {
            buildCladding(builder, 0, 0.135, w, -0.632, 11.943, 0xa0_ab_b2, 1.54, 1.091);
            buildCladding(builder, 0, 0.166, w, 3.014, 3.996, blue, 1.469, 0.982);

            for (const x of [-5.91, -3.876, 2.108]) {
                buildOfficeLights(builder, x, 0.224, 2, 0.876, 0.69, 0.912, white);
            }

            buildShowcaseBay(builder, 5.673, 0.241, 1.832, -0.149, 24, 2, 0, white, 2.747);
            buildCladding(builder, 2.279, 0.258, 10.1, 4.207, 12.82, 0x88_9d_a7, 1.319, 1.518);
        } else {
            buildElevation(builder, {
                w,
                h: 3.721,
                n: 12,
                z: 0.061,
                base: 1.018,
                rows: 2,
                width: 1.567,
                height: 1.531,
                color: 0xef_ee_e4,
                tile: wallFinish.painted,
            });

            for (const x of [6.031, 15.148, 21.283]) {
                buildShutter(builder, x, 0.135, 1.988, 0.014, 2.552);
            }

            for (let j = 0; j < 4; j++) {
                buildAirConditioner(builder, -18.17 + j * 4.472, 4.422, 0.24);
            }
        }
    });

    buildArcadeShell(
        builder,
        [
            [17.408, -16.775],
            [27.581, -16.775],
            [27.581, -9.173],
            [17.467, -9.173],
        ],
        4.499,
        0xcc_c6_a9,
        (j, w) => {
            if (j !== 1) {
                buildCladding(builder, 0, 0.135, w, 0.364, 4.582, 0xe2_df_d8, 1.114, 4.331);
            }
        },
    );

    buildCondensers(builder, 20.863, -12.771, 4.869, 2);
    buildRooftopEquipment(builder, building.w, building.l, h, 5);
};
