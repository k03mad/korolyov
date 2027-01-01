import {buildWallMountedAcUnit} from '../../../../../city/architecture/gabled-facades.js';
import {
    buildArchedAwning,
    buildShutter,
} from '../../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';

import {rollShop} from './workshops-plan.js';

const {PI} = Math;
const red = 0xce_62_4a;
const chalk = 0xe9_e6_db;
const strip = 0x7d_78_6f;
const graphite = 0x4e_48_42;
const umber = 0x6a_4a_3a;
const orange = 0xec_9e_2b;
const notice = 0x99_34_30;

const buildBasementWindow = (builder, x, i) => {
    const {box, matte, metal, level, line, letters, panel} = builder;
    box(metal, strip, x, 1.087, 0.038, 0.879, 0.702, 0.053);
    box(matte, 0x36_35_33, x, 1.087, 0.069, 0.822, 0.658, 0.039);
    box(metal, strip, x, 0.726, 0.077, 0.938, 0.066, 0.173);
    level(86);

    if (i === 2 || i === 8) {
        box(matte, chalk, x, 1.084, 0.113, 0.787, 0.585, 0.057);

        for (const [j, t] of (i === 2
            ? ['СТОЯНКА', 'ЗАПРЕЩЕНА']
            : ['ПАРКОВКА', 'ЗАПРЕЩЕНА']
        ).entries()) {
            panel(letters(t), notice, x, 1.219 - j * 0.252, 0.155, 0.639, 0.122);
        }
    } else {
        for (let k = -2; k <= 2; k++) {
            box(metal, graphite, x + k * 0.141, 1.081, 0.102, 0.019, 0.637, 0.029);
        }

        box(metal, strip, x, 1.294, 0.115, 0.82, 0.026, 0.032);

        line(
            metal,
            strip,
            Array.from({length: 11}, (_, k) => {
                const a = (PI * k) / 10;
                return [x + 0.407 * Math.cos(a), 1.287 - 0.387 * Math.sin(a), 0.122];
            }),
            0.022,
            0.023,
            4,
        );
    }

    level();
};

const flagEdge = k =>
    Array.from({length: 9}, (_, j) => {
        const t = j / 8;

        return [
            2.414 + t * 0.327 + 0.069 * Math.sin(t * 7.85),
            4.123 - 0.167 * k - t * 0.915,
            1.206 - 0.196 * k + t * 0.296 + 0.039 * Math.sin(10 * t),
        ];
    });

const buildFlag = builder => {
    const {rod, box, metal, matte, skin} = builder;
    box(metal, umber, 2.411, 3.187, 0.078, 0.178, 0.327, 0.109);
    rod(metal, 0xb6_ac_92, [2.411, 3.206, 0.121], [2.414, 4.228, 1.327], 0.033, 0.035, 7);

    for (const [i, tint] of [0xe8_e9_e6, 0x28_4d_98, 0xb4_39_31].entries()) {
        skin(matte, tint, [flagEdge(i), flagEdge(i + 1)], true);
    }
};

const buildBanner = builder => {
    const {matte, box, orb, level, panel, letters} = builder;
    box(matte, orange, -0.177, 2.017, 0.069, 3.784, 0.986, 0.067);
    level(118);
    const ivory = 0xf5_e2_bb;
    box(matte, ivory, -1.253, 2.268, 0.107, 1.432, 0.231, 0.027);
    panel(letters('Мы открылись'), graphite, -1.251, 2.274, 0.134, 1.306, 0.171);
    box(matte, ivory, 0.223, 1.941, 0.111, 1.509, 0.212, 0.035);
    panel(letters('Скорей заказывай!'), graphite, 0.218, 1.943, 0.142, 1.425, 0.153);
    orb(matte, 0xd4_67_27, 0.079, 2.336, 0.127, 0.489, 0.17, 0.027, 12);

    for (let i = 0; i < 6; i++) {
        const a = (i * PI) / 3;

        orb(
            matte,
            notice,
            0.079 + 0.326 * Math.cos(a),
            2.329 + 0.087 * Math.sin(a),
            0.148,
            0.081,
            0.057,
            0.013,
            7,
        );
    }

    for (let i = 0; i < 3; i++) {
        const x = 0.691 + i * 0.337,
            y = 1.673 + i * 0.128;

        orb(matte, 0xf2_dc_be, x, y, 0.139, 0.164, 0.145, 0.019, 9);
        orb(matte, 0x98_42_2c, x, y, 0.151, 0.092, 0.08, 0.017, 7);
    }

    level();
};

const buildStationAddress = builder => {
    const {box, metal, letters, panel} = builder;
    const blue = 0x2a_40_79;
    box(metal, chalk, -6.221, 2.938, 0.079, 1.257, 0.373, 0.059);
    box(metal, blue, -6.221, 2.938, 0.111, 1.222, 0.338, 0.047);
    box(metal, chalk, -5.914, 2.938, 0.137, 0.013, 0.334, 0.027);
    panel(letters('СТАНЦИОННАЯ'), chalk, -6.376, 2.993, 0.147, 0.799, 0.116);
    panel(letters('ПЛОЩАДЬ'), chalk, -6.376, 2.867, 0.147, 0.393, 0.084);
    panel(letters('25'), chalk, -5.748, 2.938, 0.147, 0.239, 0.228);
};

const buildRollEntrance = builder => {
    const {metal, box, matte, letters, panel, line, level} = builder;
    const x = 5.897;
    buildShutter(builder, x, 0.064, 1.104, -0.021, 2.273, 0x72_6a_5d);
    buildArchedAwning(builder, x, 2.547, 1.946, 1.067, 0.571, umber);
    box(matte, orange, x, 1.463, 0.203, 0.436, 0.583, 0.046);
    box(matte, chalk, x, 1.421, 0.237, 0.379, 0.182, 0.039);
    panel(letters('11 – 23'), graphite, x, 1.414, 0.269, 0.335, 0.142);
    level(107);

    for (const side of [-1, 1]) {
        for (let i = 0; i < 2; i++) {
            const start = x + side * (0.296 + 0.422 * i);
            const y = 2.857 - i * 0.197;

            const curve = Array.from({length: 15}, (_, j) => {
                const a = j * 0.421;
                const radius = 0.211 - j * 0.011;
                return [start - side * radius * Math.cos(a), y + radius * Math.sin(a), 1.058];
            });

            line(metal, graphite, curve, 0.027, 0.028, 5);
        }
    }

    level();
};

const buildGates = builder => {
    const {box, metal, level} = builder;

    for (const x of [7.084, 10.072, 13.108]) {
        box(metal, umber, x, 0.923, -0.079, 0.091, 2.247, 0.104);
    }

    for (const y of [0.116, 1.29, 1.716]) {
        box(metal, umber, 10.079, y, -0.079, 6.105, 0.059, 0.053);
    }

    level(126);

    for (let i = 0; i < 24; i++) {
        const x = 7.235 + i * 0.246;
        box(metal, umber, x, 0.923, -0.079, 0.022, 1.58, 0.023);
    }

    for (let i = 0; i < 6; i++) {
        const ring = Array.from({length: 17}, (_, j) => {
            const a = (j * PI) / 8;
            return [7.548 + i * 0.993 + 0.283 * Math.cos(a), 1.502 + 0.197 * Math.sin(a), -0.049];
        });

        builder.line(metal, umber, ring, 0.024, 0.025, 5);
    }

    level();
};

export const buildRollShop = builder => {
    const {x, z, width, depth} = rollShop;
    const {box, matte, metal, pose, brick, concrete} = builder;

    pose(x, 0, z, PI, () => {
        box(brick, red, 0, 1.341, -depth * 0.5, width, 3.777, depth);
        box(concrete, 0x8b_75_68, 0, 0.011, -depth * 0.5, width + 0.054, 0.397, depth + 0.093);
        box(metal, 0x7c_71_67, 0, 3.251, -depth * 0.5 - 0.077, width + 0.181, 0.173, depth + 0.106);

        // ступенчатый парапет уходит вверх от обоих углов к названию над окнами
        for (let i = -5; i <= 5; i++) {
            const step = Math.abs(i);
            const w = step ? 1 : width - 10;
            const u = step ? Math.sign(i) * (width * 0.5 - 5.5 + step) : 0;
            const h = 4.116 - step * 0.144;
            box(brick, red, u, (h + 2.873) * 0.5, -0.062, w, h - 2.873, 0.281);
            box(metal, strip, u, h, -0.063, w + 0.032, 0.053, 0.332);
        }

        for (let i = 0; i < 10; i++) {
            buildBasementWindow(builder, -6.111 + 1.156 * i, i);
        }

        buildStationAddress(builder);
        buildBanner(builder);

        buildChannelLetters(
            builder,
            'НЕМЕСТНЫЕ',
            -0.177,
            3.675,
            0.111,
            3.716,
            0.657,
            0xf4_f4_ef,
            0x94_92_8e,
            0.092,
        );

        buildChannelLetters(
            builder,
            'РОЛЛЫ ПИЦЦА',
            -0.177,
            2.886,
            0.112,
            3.724,
            0.581,
            0xf4_f4_ef,
            0x94_92_8e,
            0.086,
        );

        buildFlag(builder);
        buildRollEntrance(builder);
        buildGates(builder);

        pose(-width * 0.5, 0, -0.496, PI * 0.5, () =>
            buildWallMountedAcUnit(builder, 0, 2.248, 0.06),
        );

        box(matte, 0x83_69_59, 6.928, 1.579, 0.082, 0.116, 3.445, 0.103);
    });
};
