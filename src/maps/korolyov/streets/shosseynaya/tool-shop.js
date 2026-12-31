import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildAirConditioner,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const graphite = 0x54_5d_67;
const white = 0xe6_e6_de;
const iron = 0x3a_3e_43;
const bronze = 0x75_61_50;
const orange = 0xea_65_24;
const zinc = 0x98_a1_a1;

const workshopFront = (builder, x, z, w, room, door, n = 4) => {
    buildShopBay(builder, x, z, w, 0.109, 3.346, {
        id: room,
        door,
        n,
        frame: white,
        doorFrame: white,
        sill: 0.127,
        transom: 2.273,
        depth: 3.231,
    });
};

const toolDisplay = builder => {
    const {box, metal, matte, rod} = builder;
    box(metal, zinc, 0, 0.623, 0, 3.849, 0.089, 0.739);

    for (const s of [-1, 1]) {
        for (const z of [-0.28, 0.28]) {
            box(metal, iron, s * 1.704, 0.277, z, 0.061, 0.711, 0.063);
        }
    }

    builder.level(126);

    for (let i = 0; i < 5; i++) {
        const x = -1.52 + 0.739 * i;
        const tint = [orange, 0xc7_37_21, 0x33_67_85, orange, 0x85_91_29][i];
        box(matte, tint, x, 0.793, -0.015, 0.336, 0.251, 0.426);
        box(metal, iron, x, 0.871, -0.132, 0.294, 0.223, 0.18);
        rod(metal, zinc, [x, 0.76, 0.14], [x + 0.177, 0.357, 0.913], 0.035);
        box(matte, tint, x + 0.181, 0.378, 0.941, 0.239, 0.086, 0.199);
        rod(metal, iron, [x - 0.139, 0.938, 0.069], [x + 0.139, 0.938, 0.069], 0.033);
    }

    for (const x of [-1.636, -0.814, 0.982]) {
        box(metal, iron, x, 0.167, 1.05, 0.564, 0.117, 0.713);
        box(matte, x < 0 ? orange : 0xc2_32_25, x, 0.307, 1.016, 0.389, 0.263, 0.492);
        box(metal, iron, x, 0.463, 1.047, 0.282, 0.055, 0.271);

        for (const s of [-1, 1]) {
            rod(metal, zinc, [x + s * 0.199, 0.283, 0.733], [x + s * 0.199, 0.903, 0.172], 0.029);

            for (const z of [0.801, 1.286]) {
                builder.orb(matte, iron, x + s * 0.312, 0.142, z, 0.073, 0.14, 0.14, 7);
            }
        }

        rod(metal, iron, [x - 0.218, 0.912, 0.171], [x + 0.218, 0.912, 0.171], 0.044);
    }

    builder.level();
};

const instrumentShop = builder => {
    const {box, metal, pose} = builder;

    const sign = buildStoreStrips(builder, 'shosseynaya-tools', [
        ['РЕМОНТ  |  АРЕНДА  |  ПРОДАЖА', 'b52d29', 'ffffff'],
        ['ИНСТРУМЕНТА', 'f0d626', '262727'],
        'ozon',
    ]);

    const shell = [
        [-13.338, 13.994],
        [-18.462, 13.994],
        [-18.462, 0.34],
        [-13.338, 0.34],
    ];

    buildArcadeShell(
        builder,
        shell,
        3.897,
        graphite,
        (i, w) => {
            buildCladding(builder, 0, 0.038, w, -0.239, 3.852, graphite, 0.242, 4.217, 0x4a_51_5b);

            if (i === 0) {
                workshopFront(builder, 0, 0.138, w - 0.288, 28, -1);
            } else if (i === 3) {
                workshopFront(builder, -2.131, 0.144, 8.981, 28, 6, 9);
                workshopFront(builder, 4.575, 0.146, 4.207, 24, 1, 4);
                box(metal, iron, -3.474, 3.483, 0.341, 5.566, 0.727, 0.134);
                sign(0, -3.474, 3.664, 0.425, 5.487, 0.329);
                sign(1, -3.474, 3.308, 0.425, 3.719, 0.31);
                sign(2, 4.538, 3.529, 0.417, 3.821, 0.693);
                buildAirConditioner(builder, 2.411, 2.714, 0.215);
                buildEntryLights(builder, -2.433, 3.042, 0.374, 7.991, 3);
            }
        },
        0x90_94_96,
    );

    pose(-12.259, builder.ground(-12.259, 10.899), 10.899, -Math.PI / 2, () =>
        toolDisplay(builder),
    );
};

const wheelRepair = builder => {
    const loop = [
        [-13.363, 0.464],
        [-19.47, 0.464],
        [-19.47, -14.046],
        [-7.771, -14.046],
        [-7.771, -2.992],
    ];

    const {box, metal} = builder;

    buildArcadeShell(
        builder,
        loop,
        5.043,
        bronze,
        (i, w) => {
            buildCladding(builder, 0, 0.069, w, 3.341, 5.078, bronze, 0.137, 2.037, 0x63_51_45);

            if (i === 0 || i === 4) {
                workshopFront(builder, 0, 0.121, w - 0.33, 28, i === 4 ? 4 : -1, 6);
            }
        },
        0x50_42_3e,
    );

    box(metal, bronze, -5.796, 1.506, -8.522, 3.997, 4.045, 11.115);
    box(metal, 0x63_5c_54, -5.796, 3.692, -8.471, 4.111, 0.239, 11.329);
    workshopFront(builder, -5.776, -2.888, 3.871, 28, 3);

    buildChannelLetters(
        builder,
        'РЕМОНТ ЛИТЫХ ДИСКОВ',
        -5.785,
        3.326,
        -2.733,
        3.861,
        0.275,
        white,
        iron,
        0.091,
    );

    builder.level(160);

    builder.pose(
        -5.029,
        1.537,
        -2.673,
        Math.PI,
        () => {
            builder.drum(metal, 0xf5_94_40, 0, 0, 0, 0.24, 0.044, 0.246, 16);
            builder.drum(metal, iron, 0, -0.03, 0, 0.172, 0.039, 0.177, 16);
        },
        1,
        Math.PI / 2,
    );

    builder.level();
};

export const buildToolShop = builder => {
    wheelRepair(builder);
    instrumentShop(builder);
};
