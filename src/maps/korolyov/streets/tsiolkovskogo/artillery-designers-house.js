import {
    buildCondenser,
    addAddressPlate,
    buildEntrance,
} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildClassicalFacade} from '../../../../city/architecture/classical-bays.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math,
    half = PI * 0.5;

const lemon = 0xf4_bc_6e;
const buff = 0xe6_a6_52;
const yellow = 0xf8_c7_80;

const black = 0x24_23_24,
    dark = 0x46_38_32,
    white = 0xe8_e5_de;

const row = {
    base: 4.388,
    dy: 3.251,
    wall: lemon,
    edge: buff,
    low: 0xb8_81_44,
    paint: yellow,
    full: false,
    tile: wallFinish.render,
    aperture: 1.473,
    height: 1.799,
};

const blocks = (builder, w, z) => {
    const {box, metal} = builder;
    box(builder.granite, 0xb0_7d_5a, 0, -0.339, z - 0.119, w, 1.116, 0.284);
    box(builder.plaster, lemon, 0, 2.184, z - 0.266, w, 4.319, 0.572);
    box(builder.plaster, buff, 0, 4.16, z + 0.023, w + 0.047, 0.279, 0.236);
    builder.level(164);
    const n = Math.floor(w / 1.49);

    for (let i = 0; i < 8; i++) {
        const y = 0.223 + i * 0.479;
        box(metal, 0xb5_7e_48, 0, y, z + 0.024, w, 0.015, 0.022);

        for (let j = 1; j < n; j++) {
            const u = w * ((j + 0.516 * (i % 2)) / n - 0.5);
            box(metal, 0xc5_8b_4d, u, y + 0.241, z + 0.024, 0.017, 0.47, 0.018);
        }
    }

    builder.level();
};

const shopDoor = (builder, u, y, width = 1.625, trim = black, backdrop = 24) => {
    const {box, matte} = builder;

    const sill = y + 0.072,
        top = 3.032;

    buildShopBay(builder, u, 0.122, width, sill, top - sill, {
        id: backdrop,
        n: 2,
        door: 0,
        leaves: 2,
        sill: 0.032,
        transom: 2.328,
        frame: trim,
        doorFrame: trim,
        tint: 0xa3_af_b1,
    });

    const w = width + 0.322;

    for (const s of [-1, 1]) {
        box(
            builder.plaster,
            buff,
            u + s * w * 0.475,
            (sill + top) * 0.5,
            0.117,
            0.164,
            top - sill,
            0.184,
        );
    }

    for (const [h, t, d, col, lip] of [
        [0.171, 0.166, 0.237, 0xb6_86_50, 0.21],
        [0.086, 0.329, 0.135, lemon, 0.382],
        [0.067, 0.415, 0.087, 0xc1_92_61, 0.514],
    ]) {
        box(matte, col, u, top + t, d * 0.5, w + lip, h, d);
    }

    box(builder.granite, 0x89_7d_6d, u, y + 0.003, 0.313, w, 0.119, 0.692);

    box(
        builder.lamp,
        builder.light(0xff_ec_c8, 0.59),
        u,
        3.051,
        0.289,
        width * 0.587,
        0.032,
        0.084,
    );
};

const display = (builder, u, y, w, family, frame = black, division = 1, blind = false) => {
    const {box, metal} = builder;
    const sill = y + 0.332;
    const top = 3.249;
    box(metal, dark, u, (top + sill) * 0.5, 0.056, w + 0.195, top - sill + 0.174, 0.137);

    buildShopBay(builder, u, 0.138, w, sill, top - sill, {
        n: division,
        id: family,
        transom: division > 1 ? top - sill - 0.66 : 0,
        tint: blind ? 0x9d_9e_ae : 0xc2_cb_ce,
        frame,
        sill: 0.019,
    });

    box(metal, 0x50_40_3a, u, sill - 0.069, 0.187, w + 0.249, 0.103, 0.31);

    if (blind) {
        builder.level(193);
        const n = Math.floor(w / 0.121);

        for (let i = 0; i < n; i++) {
            box(
                metal,
                0xa7_a4_aa,
                u + w * ((i + 0.5) / n - 0.5),
                sill + (top - sill) * 0.438,
                0.183,
                0.074,
                (top - sill) * 0.794,
                0.019,
                -0.433,
            );
        }

        builder.level();
    }
};

const star = (ctx, x, y) => {
    ctx.save();
    ctx.translate(x, y);

    for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 ? '#194487' : '#fa7324';
        ctx.beginPath();
        ctx.moveTo(0, -8);
        ctx.lineTo(9, -8);
        ctx.lineTo(2, -55);
        ctx.lineTo(-14, -29);
        ctx.fill();
        ctx.rotate(half);
    }

    ctx.restore();
};

const letters = (builder, key, label, x, y, z, w, h, color, features) => {
    const material = builder.graphic(
        `tsio ${key}`,
        1024,
        144,
        ctx => {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = '900 96px Arial';
            ctx.lineWidth = 7;
            ctx.lineJoin = 'round';
            ctx.shadowColor = '#43352d';
            ctx.shadowOffsetX = 4;
            ctx.shadowOffsetY = 6;
            ctx.shadowBlur = 4;
            ctx.fillStyle = color;
            ctx.strokeStyle = '#fff9ed';

            if (features) {
                ctx.save();
                features(ctx);
                ctx.restore();
            }

            const u = features ? 564 : 512;
            const span = features ? 870 : 1002;
            ctx.strokeText(label, u, 74, span);
            ctx.fillText(label, u, 74, span);
        },
        true,
    );

    builder.panel(material, builder.light(0xff_ff_ff, 0.824), x, y, z, w, h);
};

const pharmacy = (builder, x, z, w) => {
    const ink = builder.graphic(
        'Столички вывеска',
        1152,
        181,
        ctx => {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = '900 114px Georgia';
            ctx.shadowColor = '#3c2616';
            ctx.shadowOffsetX = 4;
            ctx.shadowOffsetY = 6;
            ctx.shadowBlur = 4;
            ctx.fillStyle = '#fff6d8';
            ctx.lineJoin = 'round';
            ctx.lineWidth = 6;
            ctx.strokeStyle = '#fffbea';
            ctx.strokeText('АПТЕКА', 305, 101, 584);
            ctx.fillStyle = '#237246';
            ctx.fillText('АПТЕКА', 305, 101, 584);
            ctx.fillStyle = '#d5352d';
            ctx.fillRect(174, 19, 306, 32);
            ctx.font = 'bold 27px Arial';
            ctx.fillStyle = 'white';
            ctx.fillText('СОЦИАЛЬНАЯ', 326, 37, 278);
            ctx.font = 'bold italic 94px Georgia';
            ctx.fillStyle = '#902331';
            ctx.strokeText('Столички', 861, 109, 517);
            ctx.fillText('Столички', 861, 109, 517);
        },
        true,
    );

    builder.panel(ink, builder.light(0xff_ff_ff, 0.966), x, 3.719, z, w, 0.822);
};

const plaque = (builder, x, z) => {
    const material = builder.graphic('Дом ЦАКБ · доска', 616, 659, (ctx, w, h) => {
        ctx.fillStyle = '#282724';
        ctx.fillRect(0, 0, w, h);
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#e2d9bf';
        ctx.font = 'bold 22px Arial';
        ctx.fillText('В ЭТОМ ДОМЕ В ГОДЫ ВЕЛИКОЙ ОТЕЧЕСТВЕННОЙ ВОЙНЫ', w * 0.5, 42, w - 52);
        ctx.fillText('ЖИЛИ КОНСТРУКТОРЫ ЦАКБ', w * 0.5, 73);
        ctx.font = 'bold 27px Arial';
        ctx.fillText('ЛАУРЕАТЫ СТАЛИНСКОЙ ПРЕМИИ', w * 0.5, 116, w - 104);

        for (const s of [-1, 1]) {
            for (let i = 0; i < 6; i++) {
                const u = w * (0.5 + s * 0.221),
                    v = 169 + 77 * i;

                ctx.fillRect(u - 81, v, 162, 9);
                ctx.fillRect(u - 96 + Math.sin(i) * 7, v + 19, 192, 6);
                ctx.fillRect(u - 56, v + 34, 111, 5);
            }
        }

        for (const u of [16, w - 16]) {
            for (const v of [17, h - 17]) {
                ctx.beginPath();
                ctx.arc(u, v, 5, 0, 2 * PI);
                ctx.fill();
            }
        }
    });

    builder.box(builder.granite, 0x28_25_1f, x, 2.179, z, 0.996, 1.167, 0.116);
    builder.panel(material, 0xff_ff_ff, x, 2.18, z + 0.074, 0.953, 1.107);
};

const corner = builder => {
    const {box, metal} = builder;

    builder.pose(-28.856, 0, 10.177, 0, () => {
        buildClassicalFacade(builder, 11.337, 3, {
            ...row,
            major: [1],
            shell: [[1, 1, 1]],
            seed: 0.637,
        });

        blocks(builder, 11.34, 0);
        display(builder, -2.631, 0.46, 3.081, 2, white, 3, true);
        display(builder, 1.431, 0.394, 4.227, 2, white, 4);
        pharmacy(builder, -0.499, 0.298, 8.678);
        plaque(builder, 4.645, 0.163);
        addAddressPlate(builder, 'Циолковского', '23/11', -4.034, 1.658, 0.341);
    });

    builder.pose(-34.461, 0, -0.317, half, () => {
        buildClassicalFacade(builder, 21.034, 6, {
            ...row,
            major: [1, 4],
            shell: [
                [0, 2, 1],
                [1, 1, 1],
            ],
            seed: 0.742,
        });

        blocks(builder, 21.053, 0);

        for (const [u, w, n] of [
            [-3.714, 3.244, 3],
            [0.796, 4.156, 4],
            [4.696, 2.573, 2],
        ]) {
            display(builder, u, 0.379, w, 2, white, n, true);
        }

        shopDoor(builder, 7.921, 0.421, 1.804, white, 2);
        shopDoor(builder, -8.163, 0.28, 1.955, dark, 24);
        pharmacy(builder, -0.541, 0.276, 10.105);

        letters(
            builder,
            'пункт выдачи за углом',
            'OZON',
            -8.174,
            3.746,
            0.481,
            3.583,
            0.749,
            '#2055df',
        );

        box(metal, 0xc3_39_4f, -8.171, 3.422, 0.358, 2.991, 0.069, 0.189);

        for (const s of [-1, 1]) {
            const x = 9.224 * s;
            builder.drum(metal, 0x7d_7a_75, x, 2.798, 0.179, 0.063, 5.064, 0.065, 8);
        }
    });

    for (const [l, h, v] of [
        [0.652, 0.276, 0.876],
        [3.926, 0.231, 0.923],
        [16.189, 0.127, 1.06],
    ]) {
        box(builder.plaster, buff, -23.154, l, 10.497, 0.251, h, v);
    }

    box(builder.plaster, lemon, -23.195, 8.564, 10.487, 0.228, 18.652, 0.741);

    for (const s of [-1, 1]) {
        const x = -34.444,
            y = 3.546,
            z = 10.236;

        box(metal, 0x3e_54_43, x - 0.348, y, z + 0.215, 0.937, 0.227, 0.098);
        box(metal, 0x3e_54_43, x - 0.348, y, z + 0.215, 0.257, 0.834, 0.092);

        for (let j = -4; j <= 4; j++) {
            box(
                builder.lamp,
                builder.light(0x24_cd_75, 0.823),
                x - 0.348,
                y + j * 0.082,
                z + 0.283 * s,
                Math.abs(j) < 2 ? 0.771 : 0.207,
                0.047,
                0.049,
            );
        }
    }
};

const tradingFloor = builder => {
    const {box, metal} = builder;

    const center = 5.634,
        w = 57.716;

    builder.pose(center, 0, 10.827, 0, () => {
        buildClassicalFacade(builder, w, 17, {
            ...row,
            major: [1, 5, 10, 15],
            shell: [
                [0, 1, 0],
                [0, 0, 0],
                [0, 0, 0],
                [0, 2, 1],
            ],
        });

        blocks(builder, w, 0);
    });

    builder.pose(0, 0, 10.827, 0, () => {
        display(builder, -20.873, 0.391, 2.456, 15, white, 2);
        shopDoor(builder, -18.239, 0.361, 1.834, white, 15);

        buildChannelLetters(
            builder,
            'ОДЕЖДА',
            -19.774,
            3.743,
            0.177,
            4.664,
            0.418,
            0xee_e1_d4,
            0x87_75_66,
            0.061,
            1.414,
            false,
        );

        const sign = buildStoreStrips(builder, 'комод на Циолковского', [
            ['КОМОД', '65466d', 'ffffff'],
        ]);

        sign(0, -20.86, 2.718, 0.283, 2.341, 0.603, 0.049);
        shopDoor(builder, -14.986, 0.317, 1.819, black, 14);

        for (const [i, [x, entriesWidth]] of [
            [-11.504, 3.241],
            [-7.422, 3.728],
            [-3.127, 3.766],
            [0.471, 2.449],
        ].entries()) {
            display(builder, x, 0.24 - 0.008 * x, entriesWidth, i === 2 ? 24 : 14, black);
        }

        letters(
            builder,
            'радуга',
            'УЛЫБКА РАДУГИ',
            -6.517,
            3.761,
            0.267,
            10.287,
            0.703,
            '#bf2744',
            ctx => {
                ctx.lineWidth = 18;

                for (const [i, col] of ['#ffd038', '#52ae43', '#167fb3'].entries()) {
                    ctx.strokeStyle = col;
                    ctx.beginPath();
                    ctx.arc(66, 96, 59 - 17 * i, PI, PI * 2);
                    ctx.stroke();
                }
            },
        );

        shopDoor(builder, 3.824, 0.103, 1.74, black, 24);
        letters(builder, 'выдача', 'WILDBERRIES', 3.845, 3.737, 0.376, 4.846, 0.629, '#b82267');
        box(metal, 0xba_27_79, 2.541, 1.95, 0.208, 0.441, 0.441, 0.15);
        builder.panel(builder.letters('WB'), 0xff_ff_ff, 2.543, 1.948, 0.292, 0.377, 0.204);
        box(metal, 0x88_5a_b2, 0.467, 0.927, 0.218, 2.359, 1.122, 0.027);

        for (const [i, [x, entriesWidth]] of [
            [7.154, 2.429],
            [10.822, 3.515],
            [14.994, 3.725],
            [19.271, 3.486],
        ].entries()) {
            display(builder, x, 0.112 - x * 0.0063, entriesWidth, i % 2 ? 30 : 15, black, 1);
        }

        shopDoor(builder, 22.427, -0.048, 1.747, black, 15);

        letters(
            builder,
            'восток',
            'ВОСТОК-СЕРВИС',
            11.158,
            3.761,
            0.328,
            9.583,
            0.717,
            '#164990',
            c => star(c, 63, 73),
        );

        letters(builder, 'спецодежда', 'СПЕЦОДЕЖДА', 18.45, 3.751, 0.313, 4.631, 0.51, '#15438d');

        for (const [x, innerWidth] of [
            [25.291, 2.136],
            [29.147, 2.524],
            [32.322, 2.058],
        ]) {
            display(builder, x, -0.186, innerWidth, 2, black);
        }

        shopDoor(builder, 27.133, -0.146, 1.259, black, 2);

        buildChannelLetters(
            builder,
            'АПТЕКА',
            29.146,
            3.718,
            0.168,
            4.743,
            0.462,
            0xdb_4d_5e,
            0x99_32_35,
            0.064,
            1.487,
        );

        addAddressPlate(builder, 'Циолковского', '23/11', 32.819, 3.716, 0.243);

        for (const x of [-16.581, -2.992, 6.519, 12.741, 22.888]) {
            buildCondenser(builder, x, x < -14 ? 4.219 : 5.438, 0.133);
        }

        box(metal, 0x2d_52_39, 33.673, 4.317, 0.446, 0.113, 0.083, 1.146);
        box(builder.lamp, builder.light(0x3e_e2_84), 33.673, 4.354, 0.772, 0.103, 0.842, 0.232);
        box(builder.lamp, builder.light(0x3e_e2_84), 33.676, 4.354, 0.772, 0.109, 0.232, 0.776);
    });
};

export const buildTsiolkovskogoArtilleryHouse = builder => {
    builder.box(builder.concrete, buff, 5.541, 8.697, 5.361, 57.561, 18.831, 10.634);
    builder.box(builder.concrete, lemon, -28.83, 8.694, -0.388, 11.115, 18.831, 20.768);
    corner(builder);
    tradingFloor(builder);

    const buffWall = {
        ...row,
        wall: 0xe6_a8_55,
        paint: 0xe5_a4_4f,
        edge: 0xcf_89_39,
        full: true,
        low: 0x9c_66_3a,
    };

    for (const [x, z, a, w, n, slots] of [
        [-28.78, -10.835, PI, 11.412, 3, [1]],
        [-23.112, -5.408, -half, 10.786, 3, []],
        [5.665, -0.166, PI, 57.544, 17, [0, 4, 8, 11, 15]],
        [34.451, 5.34, -half, 11.108, 3, [1]],
    ]) {
        builder.pose(x, 0, z, a, () => {
            buildClassicalFacade(builder, w, n, {
                ...buffWall,
                seed: x * 0.294,
                major: slots,
                aged: true,
                shell: slots.map((_, i) => (i % 2 ? [2, 1, 1] : [0, 0, 1])),
            });
        });
    }

    for (const [i, x] of [-11.239, 5.823, 22.871].entries()) {
        const y = builder.ground(x, -2.367);

        builder.pose(x, y, -0.235, PI, () =>
            buildEntrance(builder, 0, 0, 0, {
                index: i + 1,
                color: 0xdf_a9_53,
                door: 0x98_37_33,
                posts: false,
            }),
        );
    }

    builder.pose(5.581, 0, 5.337, 0, () =>
        buildSlateRoof(builder, 58.296, 12.271, 18.173, 1.85, 0x5e_5e_5c, 6),
    );

    builder.pose(-28.775, 0, -0.096, half, () =>
        buildSlateRoof(builder, 22.076, 12.448, 18.169, 1.842, 0x5e_5e_5c, 2),
    );
};
