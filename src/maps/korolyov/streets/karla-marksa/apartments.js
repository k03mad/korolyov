import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {
    buildBalconies,
    addAddressPlate,
    buildEntrance,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {lattice} from '../../../../city/architecture/post-office-entrance.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildOfficeLights,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildAirConditioner,
    buildEntryLights,
    buildStoop,
    buildChainLetters,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math,
    h = 2.803,
    ledge = 14.739;

const biscuit = 0xca_bd_a6;
const pipe = 0xe7_b2_4b;
const red = 0xbe_25_27;
const boxRed = 0xc3_25_23;
const walnut = 0x5b_39_30;
const white = 0xe6_e1_d6;
const zinc = 0xb9_bf_c2;
const grey = 0x4d_51_52;
const blue = 0x1f_55_9c;
const gas = 3.291;

const utility = (builder, w, centres) => {
    const {rod, metal, line} = builder;

    rod(
        metal,
        pipe,
        [-w * 0.5 - 0.219, gas, 0.221],
        [w * 0.5 + 0.219, gas, 0.221],
        0.083,
        0.081,
        8,
    );

    for (const x of centres) {
        const u = x + 0.34;

        line(
            metal,
            pipe,
            [
                [x, gas, 0.221],
                [x, 0.342, 0.221],
                [u, 0.283, 0.221],
                [u, 0.981, 0.221],
                [u, 0.981, 0.041],
            ],
            0.051,
            0.051,
            7,
        );

        line(
            metal,
            pipe,
            [
                [x, 2.053, 0.221],
                [x - 0.448, 2.053, 0.221],
                [x - 0.448, 2.053, 0.044],
            ],
            0.048,
            0.048,
            7,
        );
    }
};

const officer = (builder, sign) => {
    const {box, metal, matte} = builder;
    box(matte, 0xe3_c6_b1, 30.204, 1.26, 0.163, 9.082, 3.911, 0.214);
    box(matte, 0xaa_38_41, 30.211, -0.448, 0.294, 9.043, 0.97, 0.113);
    box(metal, 0x67_1f_23, 27.068, 0.644, 0.311, 1.412, 2.377, 0.119);
    box(matte, 0x38_2a_29, 27.068, 0.659, 0.389, 0.038, 2.338, 0.047);

    for (const x of [26.539, 26.843, 27.293, 27.601]) {
        box(matte, 0xee_e9_e4, x, 1.073, 0.398, 0.234, 0.309, 0.032);
    }

    box(matte, zinc, 27.031, -0.511, 0.953, 2.892, 0.288, 1.347);
    box(metal, 0x96_3c_37, 27.109, 2.293, 0.863, 3.073, 0.107, 1.514, 0, 0.204);

    for (const x of [25.64, 28.55]) {
        builder.rod(metal, 0x46_27_28, [x, 1.545, 0.31], [x, 2.165, 1.538], 0.058);
    }

    sign(0, 27.087, 1.992, 0.431, 1.863, 0.287);
    builder.panel(builder.letters('МВД'), 0x98_61_25, 30.964, 1.916, 0.417, 0.499, 0.223);

    for (const x of [29.687, 33.007]) {
        buildOfficeLights(builder, x, 0.33, x < 30 ? 1 : 2, 0.511, 1.064, 1.592);
        lattice(builder, x, 1.296, 0.626, x < 30 ? 1.214 : 2.324, 1.659, 0x4c_49_46);
    }

    buildAirConditioner(builder, 30.931, 2.614, 0.276);
};

// отдельный спуск под пристройкой
const school = (builder, sign) => {
    const {metal, box} = builder;

    for (const x of [17.638, 25.32]) {
        box(metal, boxRed, x, 0.407, 1.615, 0.127, 2.142, 3.006);
    }

    box(metal, boxRed, 21.466, 0.467, 3.073, 7.743, 2.052, 0.137);
    builder.level(143);

    for (let j = 0; j < 41; j++) {
        box(metal, 0x97_1f_18, 17.711 + j * 0.186, 0.479, 3.164, 0.036, 2.012, 0.027);
    }

    builder.level();
    box(metal, 0x55_2f_28, 21.456, 1.653, 1.654, 7.985, 0.174, 3.37, 0, 0.125);

    builder.pose(25.361, 0, 1.731, -PI * 0.5, () => {
        buildShowcaseBay(builder, 0, 0.17, 2.592, -0.604, 24, 2, 0, 0x60_27_1c, 2.197);
        box(metal, 0x51_39_39, 0, 1.774, 0.189, 2.849, 0.309, 0.655);
    });

    box(metal, 0x56_49_3a, 21.586, 1.676, 3.181, 7.996, 1.628, 0.177);

    buildChannelLetters(
        builder,
        'АВТОШКОЛА',
        21.981,
        2.054,
        3.416,
        6.136,
        0.632,
        red,
        0x7d_13_0f,
        0.098,
    );

    buildChainLetters(builder, 'ozon', 21.541, 1.237, 3.441, 3.89, 0.792, 'ffffff');
    box(metal, 0x24_73_40, 18.181, 1.978, 3.353, 1.012, 1.19, 0.119);
    builder.panel(builder.letters('У'), 0xf8_f8_e9, 18.184, 2.007, 3.419, 0.665, 0.728);
    sign(1, 18.175, 2.697, 3.406, 1.23, 0.312);
    buildEntryLights(builder, 22.304, 2.53, 3.832, 5.595, 2);
};

const blueFlowers = (builder, w, x, z) => {
    const art = builder.graphic('optic-blue-flowers', 608, 363, (ctx, W, H) => {
        ctx.fillStyle = '#82cce4';
        ctx.fillRect(0, 0, W, H);
        let seed = 3411;
        const rnd = () => (seed = (seed * 16_807) % 2_147_483_647) / 2_147_483_647;

        for (let i = 0; i < 310; i++) {
            const u = rnd() * W;
            const v = H - rnd() * (54 + 140 * ((u / W - 0.5) ** 2 * 4) + 19 * Math.sin(u * 0.031));
            const r = 9 * rnd() + 1.43;

            ctx.fillStyle = ['#08448e', '#1673bd', '#1277b1', '#bfe6ed', '#305faa', '#539db3'][
                Math.floor(rnd() * 6)
            ];

            for (let j = 0; j < 5; j++) {
                const a = j * PI * 0.4;
                ctx.beginPath();

                ctx.ellipse(
                    u + Math.cos(a) * r,
                    v + Math.sin(a) * r,
                    r * 0.83,
                    r * 0.51,
                    a,
                    0,
                    PI * 2,
                );

                ctx.fill();
            }

            ctx.fillStyle = '#f6dc94';
            ctx.fillRect(u - 1.6, v - 1.6, 3.2, 3.2);
        }
    });

    builder.panel(art, 0xff_ff_ff, x, 1.112, z, w, 3.264);
    builder.box(builder.metal, blue, x, 2.904, z + 0.019, w + 0.053, 0.679, 0.092);

    buildChannelLetters(
        builder,
        'ОПТИКА',
        x,
        2.946,
        z + 0.124,
        w * 0.907,
        0.504,
        white,
        grey,
        0.116,
    );
};

const optics = builder => {
    const {box, metal} = builder;
    blueFlowers(builder, 5.894, -31.815, 0.329);
    buildShowcaseBay(builder, -31.618, 0.389, 1.972, -0.204, 6, 2, 0, white, 2.566);
    buildStoop(builder, -31.707, 0.325, 2.338, -0.191, 2, 0.142, 0.965);
    box(metal, grey, -31.625, 2.332, 1.01, 2.196, 0.061, 1.398, 0, 0.176);

    for (const x of [-32.607, -30.625]) {
        builder.rod(metal, grey, [x, 1.847, 0.453], [x, 2.241, 1.568], 0.056);
    }

    addAddressPlate(builder, 'Карла Маркса', '1', -27.881, 2.63, 0.179);
};

const endGable = (builder, third) => {
    const {metal, box} = builder;

    if (!third) {
        blueFlowers(builder, 4.413, 4.795, 0.256);
        return;
    }

    const tone = 0xe7_b7_3a;
    box(builder.matte, 0xd4_c9_a9, -0.465, 3.616, 0.159, 5.822, 1.374, 0.129);

    for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
            const x = (j - 0.5) * 1.852 - 0.489;
            box(metal, tone, x, 0.575 + i * 1.571, 0.716, 1.822, 1.547, 1.363);
        }
    }

    builder.pose(-0.473, 0, 1.46, 0, () => {
        buildShowcaseBay(builder, 0, 0.076, 1.875, -0.372, 19, 2, 0, walnut, 2.495);

        for (const s of [-1, 1]) {
            const x = s * 1.412;
            lattice(builder, x, 0.697, 0.023, 0.793, 2.773, walnut, true);
            box(metal, 0xe0_e4_e6, s * 0.962, 2.621, -0.587, 2.264, 0.142, 1.967, 0, 0, -s * 0.327);
        }
    });

    for (const x of [-4.668, -4.203]) {
        box(metal, grey, x, 7.663, 0.364, 0.048, 14.231, 0.04);
    }

    builder.level(135);

    for (let j = 0; j < 38; j++) {
        box(metal, grey, -4.439, 1.091 + j * 0.362, 0.376, 0.544, 0.036, 0.057);
    }

    builder.level();
};

export const buildKarlaMarksaApartments = (builder, building) => {
    const third = building.id === 2409;

    const sign = buildStoreStrips(builder, 'marks-row', [
        ['УЧАСТКОВЫЙ ПУНКТ ПОЛИЦИИ', '352635', 'f0deba', 'МВД РОССИИ'],
        ['АВТО-КУРС', 'f5d735', 'a5251a'],
        ['СПЕЦОДЕЖДА', 'd9ba4d', '252323'],
    ]);

    const {box, metal} = builder;

    buildArcadeShell(builder, corners(building, builder.f), ledge, 0xad_a1_8f, (i, w) => {
        const yard = i === (third ? 1 : 3);

        const n = i % 2 ? 25 : 5,
            simple = i % 2 === 0;

        buildElevation(builder, {
            w,
            n,
            base: 0.668,
            rows: 5,
            h,
            width: simple ? 0 : 1.524,
            height: 1.59,
            z: 0.03,
            seed: building.seed + i * 0.33,
            tile: wallFinish.silicate,
            color: biscuit,
        });

        box(builder.matte, 0x80_36_35, 0, -0.183, 0.067, w + 0.011, 1.779, 0.157);

        if (i === 0) {
            endGable(builder, third);
        }

        if (!simple) {
            const offset = third ? 1 : -1;

            for (const k of [-10.981, -8.002, -5.013, -2, 2, 5, 8, 11]) {
                const x = (k * w) / n;

                if (yard && Math.abs(k) > 10.6 && k * offset > 0) {
                    continue;
                }

                const base = 3.458;

                buildBalconies(builder, {
                    x,
                    z: 0.093,
                    w: 2.998,
                    base,
                    h,
                    rows: 4,
                    depth: 0.934,
                    seed: i * 0.42 + building.seed + k * 0.112,
                    color: [0xba_a8_90, 0xb7_ae_9f, 0x8c_82_75, 0xb9_77_51, 0x90_81_76][
                        Math.abs(Math.round(k)) % 5
                    ],
                });
            }

            for (const x of [-w * 0.475, -w * 0.169, w * 0.174, w * 0.469]) {
                buildRainPipe(builder, x, ledge, 0.192);
            }

            if (yard) {
                for (const [j, x] of [-25.008, -8.321, 8.318, 25.043].entries()) {
                    if (third && j === 3) {
                        continue;
                    }

                    const height = builder.ground(offset * x, 7 * offset);

                    buildEntrance(builder, x, 0.136, height - 0.151, {
                        color: biscuit,
                        door: 0x68_2b_28,
                        index: j + 1,
                        posts: false,
                    });

                    box(metal, 0x83_3b_32, x, height + 2.921, 1.115, 4.986, 0.114, 2.286, 0, 0.149);
                }

                utility(builder, w, [-21.667, -5.823, 10.664, third ? 28.784 : 27.936]);

                if (third) {
                    officer(builder, sign);
                    school(builder, sign);
                } else {
                    optics(builder);
                }
            } else {
                utility(builder, w, [-24.673, 9.797]);

                for (let j = 0; j < 7; j++) {
                    buildAirConditioner(builder, (j - 3) * 7.689, 4.017 + (j % 3) * h, 0.193);
                }

                if (third) {
                    sign(2, -28.484, 2.675, 0.366, 5.934, 0.635);

                    buildShowcaseBay(
                        builder,
                        -28.486,
                        0.223,
                        3.916,
                        -0.344,
                        15,
                        3,
                        1,
                        white,
                        2.595,
                    );
                }
            }
        }
    });

    buildGabledRoof(
        builder,
        building.w + 0.727,
        building.l + 0.714,
        ledge,
        15.945,
        0x6a_59_4e,
        0x77_6a_5d,
    );

    for (let j = 0; j < 7; j++) {
        const x = (j - 3) * 10.981;
        box(builder.matte, 0xb2_a5_8e, x, 15.819, -0.751, 1.027, 1.485, 0.948);
        box(metal, grey, x, 16.627, -0.751, 1.129, 0.151, 1.089);
    }
};
