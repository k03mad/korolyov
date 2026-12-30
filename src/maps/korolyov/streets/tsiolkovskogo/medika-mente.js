import {
    addAddressPlate,
    buildRainPipe,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    wallFinish,
    wallStyle,
    buildElevation,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildGlassRibbon,
    ellipse,
    buildGlassRoof,
} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {casements, tracedWalls, masonryStairs} from '../../buildings/facades/civic-facades.js';
import {buildStairwellEntryDoor} from '../kominterna/shops.js';

const {PI} = Math,
    sides = [-1, 1];

const concrete = 0xcb_c8_c0;
const white = 0xe6_e5_df;
const frame = 0xbc_be_ba;
const navy = 0x1d_43_7b;

const floor = 0xb3_8e_61,
    red = 0x87_47_32,
    steel = 0x74_76_78,
    turquoise = 0x75_b4_cc;

const glazedEntrance = builder => {
    const {box, metal, lamp, light} = builder;

    const signs = buildStoreStrips(builder, 'medicamentetsio', [
        ['КТ   СТОМАТОЛОГИЯ', '16498c', 'f8f8fe', '', 'bold 73px Arial'],
        ['МЕДИЦИНСКИЙ ЦЕНТР', '16498c', 'f8f8fe', '', 'bold 73px Arial'],
        ['Медика   Менте', '1c5188', 'f8faff', '', 'bold 102px Arial'],
    ]);

    const build = builder.graphic('pharmacy-elevation', 173, 688, (ctx, w, h) => {
        ctx.fillStyle = '#153e78';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#f8fbff';
        ctx.textAlign = 'center';
        ctx.font = '900 83px Arial';
        [...'АПТЕКА'].forEach((a, i) => ctx.fillText(a, 86, 92 + i * 106));
    });

    const edge = ellipse(6.011, -0.038, 1.562, 1.463, PI * 0.5, -PI * 0.5, 12);

    const front = [
        [-6.631, 1.425],
        [6.011, 1.425],
    ];

    buildGlassRibbon(builder, front, 3.682, 10.664, {
        n: 10,
        rows: 2,
        unit: 2,
        tint: turquoise,
        blue: true,
        seed: 0.796,
    });

    buildGlassRibbon(builder, edge, 1.261, 10.669, {
        n: 5,
        rows: 3,
        unit: 1,
        tint: turquoise,
        blue: true,
        seed: 0.794,
    });

    buildGlassRoof(
        builder,
        [[-6.727, -1.546], ...edge.toReversed(), [-6.715, 1.466]],
        10.781,
        0.146,
        frame,
    );

    for (const [x, w] of [
        [-6.784, 0.397],
        [6.082, 0.293],
    ]) {
        box(metal, concrete, x, 5.035, 0.737, w, 11.551, 1.761);
    }

    for (const y of [4.464, 6.598, 7.194, 9.066, 9.833, 10.619]) {
        box(metal, frame, -0.326, y, 1.474, 12.823, 0.063, 0.078);

        builder.line(
            metal,
            frame,
            edge.map(([u, v]) => [u + 0.052, y, v + 0.037]),
            0.061,
            0.069,
        );
    }

    for (let j = 0; j <= 10; j++) {
        box(metal, frame, -6.531 + j * 1.253, 7.172, 1.487, 0.052, 6.931, 0.059);
    }

    for (const id of [1, 2, 4, 5, 7, 8]) {
        const x = -6.531 + (id - 0.5) * 1.253;
        box(builder.glass, 0x33_72_92, x, 8.118, 1.473, 1.17, 1.776, 0.046);
    }

    box(metal, concrete, 0, 1.781, 0.497, 13.236, 4.138, 1.48);

    buildElevation(builder, {
        w: 13.05,
        x: 0,
        z: 1.248,
        base: -0.5,
        h: 1.955,
        color: floor,
        width: 0,
        tile: wallFinish.terracotta,
    });

    for (const [u, w, n, door, id] of [
        [-4.771, 2.994, 3, -1, 6],
        [-1.331, 3.527, 3, 1, 6],
        [3.658, 4.163, 4, 0, 25],
    ]) {
        buildShopBay(builder, u, 1.292, w, 0.565, 2.767, {
            n,
            door,
            id,
            frame: white,
            sill: door < 0 ? 0.716 : 0.019,
            transom: 2.245,
        });
    }

    box(metal, navy, -0.232, 3.682, 2.239, 13.424, 0.607, 2.286);
    signs(0, -4.186, 3.682, 3.416, 5.219, 0.559, 0.078);
    signs(1, 2.286, 3.682, 3.419, 7.789, 0.562, 0.078);

    for (const u of [-5.103, -2.889, -0.918, 1.072, 2.988, 5.056]) {
        builder.drum(lamp, light(0xff_f1_de), u, 3.355, 2.572, 0.083, 0.045, 0.086, 8);
    }

    signs(2, 1.148, 4.751, 1.771, 6.793, 0.923);
    box(metal, white, -2.893, 4.763, 1.669, 0.785, 0.784, 0.231, 0, 0, PI * 0.25);
    box(metal, 0x03_91_54, -2.836, 4.763, 1.842, 0.537, 0.542, 0.15, 0, 0, PI * 0.25);
    box(metal, navy, -3.18, 4.741, 1.896, 0.369, 0.366, 0.16, 0, 0, PI * 0.25);

    for (const a of [0, -PI * 0.5]) {
        builder.pose(6.422, 0, 1.673, a, () => {
            box(metal, navy, 0, 6.879, 0.011, 0.59, 3.104, 0.348);
            builder.panel(build, 0xff_ff_ff, 0, 6.879, 0.203, 0.584, 3.078);
            const glow = light(0x15_df_6b, 1.47);
            box(lamp, glow, 0, 4.675, 0.191, 0.239, 0.914, 0.109);
            box(lamp, glow, 0, 4.675, 0.194, 0.86, 0.216, 0.122);
        });
    }

    for (const z of [-0.128, 1.974]) {
        box(metal, white, 0.967, 2.069, z, 1.114, 3.628, 0.316);
    }

    box(metal, 0xcc_a2_67, 0.954, 2.09, 2.16, 0.671, 1.011, 0.086);
    addAddressPlate(builder, 'ЦИОЛКОВСКОГО', '7', -5.347, 2.762, 1.551);
    masonryStairs(builder, 0.474, 0.569, 1.452, 4, 9.017);

    for (const u of [-4.117, 5.046]) {
        for (const dy of [0.61, 0.911]) {
            builder.line(
                metal,
                frame,
                [
                    [u, 0.569 + dy, 1.414],
                    [u, 0.569 + dy, 2.986],
                    [u, dy, 4.373],
                ],
                0.047,
                0.048,
                6,
            );
        }

        for (const [v, y] of [
            [1.661, 0.56],
            [2.901, 0.56],
            [4.255, 0.02],
        ]) {
            box(metal, frame, u, y + 0.431, v, 0.05, 0.937, 0.054);
        }
    }
};

const clinicBack = builder => {
    const {box, matte, metal} = builder;
    box(matte, red, 0, 5.188, 0.091, 13.521, 11.423, 0.363);

    for (const s of sides) {
        casements(builder, 4.581 * s, 0.366, 4.219, 3, {
            n: 1,
            h: 3.292,
            base: 0.556,
            cap: 0.26,
            tint: 0xb8_6a_51,
            plinth: 0x9e_8d_7c,
            kind: wallStyle.flat,
            tile: wallFinish.clinker,
            units: 0.347,
            width: 1.528,
            height: 1.637,
        });
    }

    buildGlassRibbon(
        builder,
        [
            [-2.331, 0.62],
            [2.335, 0.62],
        ],
        3.726,
        10.522,
        {n: 3, rows: 2, unit: 1, seed: 0.728, blue: true},
    );

    buildShopBay(builder, 0, 0.543, 4.694, 0.415, 2.922, {
        n: 4,
        door: 1,
        leaves: 2,
        id: 6,
        frame: concrete,
        sill: 0.063,
    });

    box(metal, red, 0, 3.516, 1.147, 5.117, 0.423, 1.836);
    masonryStairs(builder, 0, 0.424, 0.433, 3, 3.359);

    for (const x of [-2.526, 2.526]) {
        box(metal, white, x, 1.737, 1.829, 0.102, 3.299, 0.104);
    }
};

export const buildMedikaMenteClinic = (builder, building) => {
    tracedWalls(builder, building, 10.771, red, (i, w) => {
        if (i === 1) {
            glazedEntrance(builder);
        } else if (i === 3) {
            clinicBack(builder);
        } else {
            casements(builder, 0, 0.129, w, 3, {
                n: 9,
                h: 3.314,
                base: 0.482,
                tint: 0xaf_66_52,
                kind: wallStyle.transom,
                tile: wallFinish.clinker,
                width: 1.553,
                height: 1.687,
                cap: 0.271,
                plinth: 0x89_7e_70,
                units: 0.192,
            });

            const u = i === 0 ? -1 : 1;
            builder.box(builder.matte, red, 11.63 * u, 5.35, 0.172, 7.379, 10.823, 0.168);

            buildElevation(builder, {
                x: 11.576 * u,
                z: 0.305,
                w: 7.651,
                base: 0,
                h: 10.72,
                tile: wallFinish.travertine,
                color: 0xdf_db_cb,
                width: 0,
            });

            buildRainPipe(builder, 6.84 * u, 10.744, 0.337, 0.444);

            if (i === 0) {
                buildStairwellEntryDoor(builder, 12.594, 0.411, 0.338, steel);

                for (const y of [1.223, 2.072, 2.924]) {
                    buildCondenser(builder, 10.711, y, 0.398, 1, 1.223);
                }
            }
        }
    });

    for (let j = 0; j < 3; j++) {
        const u = j * 6.342 - 6.664;
        builder.box(builder.matte, frame, u, 11.137, -0.522, 3.212, 0.974, 2.051);
        builder.box(builder.metal, steel, u, 11.679, -0.522, 3.285, 0.139, 2.152);

        for (const s of sides) {
            builder.drum(
                builder.metal,
                0x40_41_41,
                u + s * 0.681,
                11.774,
                -0.521,
                0.528,
                0.086,
                0.541,
                12,
            );
        }
    }

    // white utility annex and the pocket playground behind the line of lindens
    builder.pose(6.497, builder.ground(6.497, -8.6), -8.5, -PI * 0.5, () => {
        builder.box(builder.matte, concrete, 0, 1.273, 0, 3.504, 3.796, 6.318);
        builder.box(builder.metal, frame, 0, 3.213, 0, 3.722, 0.186, 6.445);

        for (const y of [0.975, 2.204]) {
            buildCondenser(builder, 0.911, y, 3.231, 1, 1.493);
        }
    });

    for (const x of [18.357, 16.474]) {
        for (const v of [-10.243, -12.369]) {
            builder.box(builder.metal, 0x3e_77_3c, x, 0.864, v, 0.099, 2.197, 0.096);
        }
    }

    for (const u of [16.474, 18.357]) {
        builder.rod(builder.metal, 0xed_c0_4b, [u, 1.908, -10.286], [u, 1.908, -12.346], 0.079);
    }

    builder.box(builder.matte, 0x60_a1_57, 17.402, 0.901, -11.247, 2.217, 0.172, 2.281);
    builder.box(builder.matte, 0x9b_26_25, 17.407, 2.251, -11.245, 2.627, 0.198, 2.646);

    builder.box(
        builder.metal,
        0x7f_9c_b6,
        14.965,
        0.398,
        -11.341,
        0.673,
        0.125,
        3.32,
        PI * 0.5,
        0.317,
    );
};
