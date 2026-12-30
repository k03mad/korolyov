import {
    buildBalconies,
    addAddressPlate,
    buildEntrance,
} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {buildSchoolVestibule, buildSchoolRoof} from '../../buildings/facades/campus.js';
import {casements, tracedWalls, buildOuterLadder} from '../../buildings/facades/civic-facades.js';

const {PI} = Math,
    sides = [-1, 1];

const pale = 0xe6_e1_d3;
const pink = 0xce_b9_a6;
const maroon = 0x8f_4b_43;
const ochre = 0xe3_aa_31;
const brick = 0xd4_b4_8c;
const black = 0x40_3e_3a;
const lightGrey = 0x93_95_94;

const yellowBay = (builder, x, z, w, s) => {
    for (let j = 0; j < 2; j++) {
        const u = x + (j === 0 ? s * 0.316 : 0);

        buildBalconies(builder, {
            x: u,
            z,
            w: w - (j === 0 ? 0.621 : 0),
            n: 3,
            base: 4.209 + j * 3.278,
            rows: 1,
            h: 3.251,
            depth: 1.381,
            seed: 0.488 + x * 0.07 + j * 0.197,
            kind: wallStyle.balcony,
            color: j > 0 ? 0xd1_d0_c9 : ochre,
            tile: wallFinish.rib,
        });

        if (j === 0 || x < 0) {
            builder.box(
                builder.matte,
                ochre,
                u,
                4.658 + j * 3.278,
                z + 1.399,
                w - (j === 0 ? 0.619 : 0),
                0.841,
                0.084,
            );
        }
    }
};

const plaque = builder => {
    const sign = builder.graphic('mpvo', 616, 329, ctx => {
        ctx.fillStyle = '#ded9cc';
        ctx.fillRect(0, 0, 616, 329);

        for (const x of [22, 594]) {
            for (const y of [26, 303]) {
                ctx.fillStyle = '#53504c';
                ctx.beginPath();
                ctx.arc(x, y, 7, 0, PI * 2);
                ctx.fill();
            }
        }

        ctx.fillStyle = '#453e39';
        ctx.textAlign = 'center';
        ctx.font = 'bold 34px Arial';

        const note = [
            'В ЭТОМ ЗДАНИИ В ГОДЫ',
            'ВЕЛИКОЙ ОТЕЧЕСТВЕННОЙ ВОЙНЫ',
            '1941–1945 гг. РАЗМЕЩАЛСЯ ГОРОДСКОЙ ШТАБ',
            'МЕСТНОЙ ПРОТИВОВОЗДУШНОЙ ОБОРОНЫ',
        ];

        note.forEach((v, j) => ctx.fillText(v, 308, 77 + 63 * j, 530));
    });

    builder.box(builder.concrete, 0xa0_98_8a, -9.043, 2.597, 6.353, 1.574, 0.882, 0.12);
    builder.panel(sign, 0xff_ff_ff, -9.043, 2.597, 6.425, 1.548, 0.836);

    for (const s of sides) {
        const x = -9.027 + s * 0.591;

        builder.rod(
            builder.matte,
            0x43_7a_40,
            [x, 1.866, 6.42],
            [x + s * 0.391, 2.267, 6.626],
            0.023,
        );

        builder.orb(builder.matte, 0xb8_2e_2d, x + s * 0.391, 2.262, 6.626, 0.091, 0.073, 0.093, 6);
    }
};

export const buildKominternaLeninaFlats = (builder, building) => {
    const third = building.id === 2220;

    tracedWalls(builder, building, 11.156, pale, (i, w) => {
        const front = i === (third ? 1 : 3);
        const n = w > 20 ? 17 : 3;

        casements(builder, 0, 0.106, w, 3, {
            n,
            base: 0.938,
            h: 3.269,
            width: 1.766,
            height: 1.986,
            cap: 0.411,
            tint: front ? pale : pink,
            tile: wallFinish.whitewash,
            kind: wallStyle.transom,
            seed: building.seed + i * 0.234,
            pipe: i % 2 === 0,
            plinth: maroon,
            units: 0.084,
        });

        for (const y of [4.041, 7.248, 10.934]) {
            builder.box(builder.matte, pale, 0, y, 0.147, w, 0.189, 0.246);
        }

        if (front) {
            yellowBay(builder, -23.592, 0.161, 6.186, -1);
            yellowBay(builder, 23.269, 0.161, 6.692, 1);
            yellowBay(builder, third ? 6.813 : -5.544, 0.161, 9.047, third ? 1 : -1);
        }
    });

    buildSlateRoof(builder, building.w + 0.771, building.l + 0.71, 11.211, 1.764, 0x65_51_4b, 5);

    for (const u of [-16.789, 15.711]) {
        const z = -building.l * 0.5 - 0.026;

        if (third) {
            buildSchoolVestibule(builder, u, z, PI, {
                steps: 5,
                w: 1.873,
                roof: 3.652,
                depth: 1.797,
                solid: true,
                trims: maroon,
                tint: 0xd9_c4_a6,
                rail: true,
            });
        } else {
            const y = builder.ground(u, z);
            builder.box(builder.metal, maroon, u, y + 1.317, z - 0.188, 1.623, 2.426, 0.233);
            builder.box(builder.metal, black, u, y + 2.693, z - 0.65, 2.107, 0.145, 1.352);
            builder.box(builder.concrete, 0xa5_93_83, u, y - 0.083, z - 0.327, 1.995, 0.451, 0.733);

            builder.box(
                builder.lamp,
                builder.light(0xff_e6_c1),
                u,
                y + 2.582,
                z - 0.676,
                0.491,
                0.057,
                0.128,
            );
        }
    }

    if (third) {
        plaque(builder);
    }

    addAddressPlate(
        builder,
        third ? 'Коминтерна' : 'Ленина',
        building.number,
        third ? -25.227 : 24.51,
        3.319,
        building.l * 0.5 + 0.327,
    );
};

export const buildLenina4Orthopedics = (builder, building) => {
    const {box, metal, matte} = builder;

    tracedWalls(builder, building, 14.407, brick, (i, w) => {
        casements(builder, 0, 0.097, w, 4, {
            h: 3.159,
            base: 0.984,
            cap: 0.814,
            tint: brick,
            width: w < 12 ? 1.438 : 1.636,
            height: 1.591,
            n: Math.max(1, Math.round(w / 3.877)),
            tile: wallFinish.brick,
            kind: wallStyle.flat,
            plinth: maroon,
            pipe: i % 3 === 0,
            units: 0.087,
            seed: i * 0.408,
        });

        box(matte, 0xa3_50_33, 0, 14.13, 0.185, w + 0.084, 0.544, 0.176);
        box(matte, 0x8d_42_2d, 0, 13.868, 0.233, w + 0.173, 0.182, 0.264);

        if (i === 1) {
            box(metal, 0x9d_9c_95, 0, 15.022, 0.117, w, 0.063, 0.071);

            for (let j = 0; j <= 32; j++) {
                box(metal, 0x84_85_82, (j / 32 - 0.5) * w, 14.742, 0.11, 0.053, 0.648, 0.061);
            }
        }

        if (i === 5) {
            buildOuterLadder(builder, -w * 0.31, 0.202, 14.514);
        }
    });

    buildSchoolRoof(builder, 0.19, 4.926, 59.978, 11.327, 14.572, 5);

    for (const s of sides) {
        buildSchoolRoof(builder, 26.917 * s, -4.249, 11.197, 12.113, 14.598, 1);
    }

    buildSchoolVestibule(builder, -0.464, 11.696, 0, {
        steps: 4,
        w: 3.647,
        depth: 2.409,
        tint: maroon,
        door: 0x62_4b_3e,
        solid: true,
        roof: 4.282,
        posts: true,
        trims: 0xac_6c_4a,
    });

    const sign = buildStoreStrips(builder, 'orthopedics', [
        ['ОРТОПЕДИЧЕСКАЯ ИНДУСТРИЯ МОСКВЫ', '2f5985', 'fef7df', 'ЭНЕРГИЯ'],
    ]);

    sign(0, 2.306, 2.307, 11.939, 1.792, 0.672, 0.055);
    addAddressPlate(builder, 'Ленина', '4', -31.414, 3.217, 11.947);
};

export const buildLenina15AdvocatesHouse = (builder, building) => {
    const {box, metal, matte} = builder;

    tracedWalls(builder, building, 11.122, pink, (i, w) => {
        const yard = i < 9;
        const n = Math.max(1, Math.round(w / 3.437));

        casements(builder, 0, 0.106, w, 3, {
            n,
            base: 0.921,
            h: 3.263,
            width: 1.903,
            height: 1.877,
            cap: 0.511,
            tint: yard ? pink : pale,
            tile: wallFinish.whiteBrick,
            kind: wallStyle.transom,
            seed: building.seed + i * 0.234,
            pipe: i % 4 === 0,
            plinth: maroon,
            units: i % 2 === 0 ? 0.083 : 0,
        });

        for (const y of [4.094, 7.333, 11.081]) {
            box(matte, y > 10 ? 0xa3_8b_75 : pale, 0, y, 0.188, w + 0.013, 0.152, 0.246);

            if (y > 10) {
                box(metal, black, 0, y + 0.105, 0.181, w + 0.099, 0.094, 0.387);
            }
        }

        if (i === 15 || i === 13) {
            yellowBay(builder, w * 0.224, 0.171, 5.529, -1);
        }

        if (yard && w > 6) {
            for (let k = 0; k < n; k++) {
                for (let j = 0; j < 3; j++) {
                    const u = w * ((k + 0.5) / n - 0.5);
                    box(matte, 0xe3_d3_bd, u, 3.606 + j * 3.268, 0.167, 2.209, 0.361, 0.159);
                }
            }
        }
    });

    for (const [x, z] of [
        [-21.443, 22.633],
        [-9.64, 19.259],
        [-4.821, -0.901],
        [5.772, -5.844],
        [19.748, -12.33],
    ]) {
        box(matte, 0x8d_59_43, x, 11.749, z, 1.217, 1.623, 0.778);
        box(metal, black, x, 12.603, z, 1.353, 0.117, 0.862);
    }

    buildSchoolVestibule(builder, -23.668, 15.305, 2.882, {
        steps: 4,
        w: 1.77,
        depth: 2.398,
        roof: 3.582,
        solid: true,
        tint: pink,
        door: maroon,
        trims: maroon,
    });

    buildSchoolVestibule(builder, 9.897, -10.51, PI - 0.451, {
        steps: 3,
        w: 1.861,
        depth: 2.314,
        roof: 3.773,
        solid: true,
        door: black,
        tint: 0xcf_bf_a8,
    });

    const sign = buildStoreStrips(builder, 'kominterna-first', [
        'berries',
        ['АДВОКАТЫ', 'f0dfc7', 'a5251a'],
    ]);

    builder.pose(10.103, 0, -10.577, PI - 0.451, () => {
        box(matte, 0xcd_bc_a6, 0, 1.453, 4.287, 3.143, 3.795, 8.376);
        box(metal, 0x74_6e_62, 0, 3.409, 4.27, 3.296, 0.161, 8.587);
        box(metal, 0x6a_48_3d, 0, 1.204, 8.513, 1.284, 2.379, 0.162);
        sign(1, 0, 2.957, 8.623, 2.814, 0.524);
    });

    const x = -29.894,
        z = 14.831;

    builder.pose(x, builder.ground(x, z), z, -1.415 + PI, () => {
        box(matte, 0xde_da_cc, 0, 1.422, -0.688, 3.437, 3.786, 2.957);
        box(metal, lightGrey, 0, 1.243, 0.865, 1.164, 2.464, 0.161);
        box(metal, black, 0.364, 1.243, 0.955, 0.039, 0.384, 0.059);
        box(builder.concrete, 0xaf_a5_9b, 0, 0.023, 1.216, 2.085, 0.211, 1.155);

        arch(builder, 0, 3.044, 1.987, 1.774, 4.217, {
            rise: 0.696,
            rim: 0xa9_a8_a4,
            top: 0x7d_8c_93,
            fill: 0,
            width: 0.064,
        });

        sign(0, 0, 2.796, 1.011, 2.872, 0.527);
        builder.pose(1.784, 0, -0.619, -PI * 0.5, () => sign(0, 0, 2.662, 0.017, 2.638, 0.48));
        box(builder.lamp, builder.light(0xff_cc_66), 0, 3.062, 1.489, 0.439, 0.078, 0.213);
    });

    addAddressPlate(builder, 'Ленина', '15/1', -27.553, 3.282, 27.608);
};

export const buildOktyabrskaya8 = (builder, building) => {
    tracedWalls(builder, building, 15.373, 0xce_be_a6, (i, w) => {
        if (i === 1 || i === 3) {
            casements(builder, 0, 0.134, w, 5, {
                n: 3,
                width: 1.5,
                h: 2.857,
                base: 0.72,
                height: 1.597,
                cap: 0.37,
                tint: 0xbc_ae_9f,
                tile: wallFinish.silicate,
                kind: wallStyle.flat,
                seed: i * 0.171,
            });

            return;
        }

        casements(builder, 0, 0.106, w, 5, {
            n: 24,
            width: 1.778,
            h: 2.857,
            base: 0.72,
            height: 1.583,
            cap: 0.37,
            tint: 0xb9_ae_9a,
            tile: wallFinish.silicate,
            kind: wallStyle.sash,
            units: 0.036,
            pipe: true,
            seed: 0.934 + i * 0.137,
        });

        if (i === 2) {
            for (let j = 0; j < 8; j++) {
                const u = (j - 3.5) * 9.037 + (j % 2 ? -1 : 1) * 0.719;

                buildBalconies(builder, {
                    x: u,
                    z: 0.093,
                    w: 3.012,
                    n: 2,
                    rows: 4,
                    h: 2.857,
                    base: 3.588,
                    depth: 0.961,
                    color: [0xe5_dd_d3, 0xc8_bc_9c, 0xa6_9b_88, 0xe1_e4_e6][j % 4],
                    seed: 0.443 + j * 0.938,
                });
            }
        }
    });

    buildSlateRoof(builder, 73.43, 14.7, 15.435, 1.733, 0x75_6f_61, 5);

    for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 17.976;

        builder.pose(x, builder.ground(x, 7.034), 7.032, 0, () =>
            buildEntrance(builder, 0, 0, 0, {index: i + 1, color: 0xbb_af_96, door: 0x51_48_3e}),
        );
    }

    builder.pose(30.832, 0, -7.263, PI, () =>
        addAddressPlate(builder, 'Октябрьская', '8', 0, 3.245, 0.114),
    );
};
