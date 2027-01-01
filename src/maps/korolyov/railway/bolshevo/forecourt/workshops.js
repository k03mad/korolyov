import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildServiceBay} from '../../../../../city/architecture/service-bay.js';
import {buildShutter} from '../../../../../city/architecture/shopfronts/fittings.js';

import {buildSquareLetters} from './shop-fittings.js';
import {getBayHalfWidth, visitGarageWalls, workshops} from './workshops-plan.js';

const {PI} = Math;
const steel = 0x98_a2_a8;
const chalk = 0xdb_dd_da;
const blue = 0x26_57_99;
const dark = 0x28_2c_35;
const black = 0x1d_20_25;
const white = 0xf3_f1_ed;

const buildPersonnelDoor = (builder, x, height) => {
    const {box, metal, matte} = builder;
    box(metal, blue, x, height * 0.5, 0.021, 1.197, height, 0.113);
    box(metal, chalk, x, height * 0.5, 0.078, 1.057, height - 0.059, 0.112);
    box(matte, 0x3f_47_4b, x, (height + 0.524) * 0.5, 0.154, 0.856, height - 0.718, 0.051);
    box(metal, white, x, 2.179, 0.181, 0.965, 0.083, 0.046);
    box(metal, chalk, x, 0.373, 0.135, 0.858, 0.415, 0.035);
    box(metal, steel, x - 0.397, 1.046, 0.204, 0.058, 0.326, 0.093);
};

const buildToolRoom = (builder, x) => {
    const {box, metal, corrugated, matte} = builder;
    box(corrugated, steel, x, 1.321, -1.976, 1.836, 3.376, 0.296);
    box(metal, 0x73_79_7a, x, 0.504, -0.839, 1.578, 1.081, 1.472);
    box(matte, dark, x, 0.718, -0.043, 1.252, 0.493, 0.113);

    for (let i = 0; i < 5; i++) {
        box(
            metal,
            0x91_76_51,
            x - 0.561 + i * 0.232,
            0.847,
            0.129,
            0.135,
            1.746,
            0.133,
            0,
            0,
            i * 0.08,
        );
    }
};

const buildGarageBay = (builder, x, kind) => {
    const {box, pose, metal, matte, light, lamp} = builder;
    const half = getBayHalfWidth(kind);
    const top = kind === 'open' ? 2.815 : 3.037;

    for (const side of [-1, 1]) {
        box(metal, blue, x + side * half, top * 0.5, 0.016, 0.128, top + 0.241, 0.225);
    }

    box(metal, blue, x, top, 0.026, half * 2 + 0.141, 0.11, 0.188);

    if (kind === 'tools') {
        buildToolRoom(builder, x);
    } else {
        pose(x, 0, 0, 0, () => buildServiceBay(builder, kind));

        if (kind === 'wash') {
            buildShutter(builder, x, 0.061, half * 2 - 0.047, 2.447, 0.521, 0xad_b1_ac, true);
            box(matte, dark, x, 2.588, 0.211, 0.108, 0.066, 0.048);

            for (const side of [-1, 1]) {
                box(metal, blue, x + side * 1.352, 1.256, -4.967, 0.082, 2.353, 0.215);
            }
        }
    }

    if (kind !== 'open') {
        box(metal, black, x, 3.382, 0.097, 0.086, 0.21, 0.241);
        box(metal, dark, x, 3.338, 0.226, 0.354, 0.226, 0.136, 0, -0.336);
        box(lamp, light(0xee_f5_f7), x, 3.325, 0.288, 0.298, 0.179, 0.042, 0, -0.336);
    }
};

const buildWorkshop = (builder, shop) => {
    const {width, depth, h, rise, bays, door} = shop;
    const {box, metal, corrugated, pose} = builder;
    const top = h - 0.064;

    visitGarageWalls(shop, (left, right) => {
        box(
            corrugated,
            chalk,
            (left + right) * 0.5,
            top * 0.5 - 0.254,
            -depth * 0.5,
            right - left,
            top + 0.508,
            depth,
        );
    });

    box(corrugated, chalk, 0, top * 0.5 - 0.211, -depth + 0.082, width, top + 0.422, 0.154);

    for (const [x, kind] of bays) {
        const bottom = kind === 'open' ? 2.815 : 3.037;

        box(
            corrugated,
            chalk,
            x,
            (bottom + top) * 0.5,
            -depth * 0.5,
            getBayHalfWidth(kind) * 2,
            top - bottom,
            depth,
        );

        buildGarageBay(builder, x, kind);
    }

    buildPersonnelDoor(builder, door, rise ? 2.654 : 3.046);

    for (const side of [-1, 1]) {
        for (const z of [-depth, 0]) {
            box(metal, blue, side * width * 0.5, top * 0.494, z, 0.109, h + 0.179, 0.124);
        }
    }

    if (rise) {
        pose(0, 0, -depth * 0.5, PI * 0.5, () =>
            buildGabledRoof(
                builder,
                depth + 0.179,
                width + 0.171,
                h,
                h + rise,
                0x80_90_a1,
                blue,
                false,
            ),
        );

        for (const z of [0, -depth]) {
            const row = (y, half) => [
                [-half, y, z],
                [half, y, z],
            ];

            builder.skin(
                corrugated,
                chalk,
                [row(top - 0.01, width * 0.5), row(h + rise, 0.011)],
                true,
            );
        }
    } else {
        box(metal, steel, 0, top, -depth * 0.5, width + 0.165, 0.184, depth + 0.176);
        box(metal, blue, 0, h - 0.043, -depth * 0.5, width + 0.213, 0.146, depth + 0.22);
        box(metal, steel, 0, h + 0.041, -depth * 0.5, width + 0.152, 0.038, depth + 0.153);
    }
};

const buildWashBoards = builder => {
    const {box, metal, panel, letters, level} = builder;
    const ink = 0x21_22_28;
    const x = -0.955;

    for (const [i, label] of ['ШИНОМОНТАЖ', 'АВТОМОЙКА', 'СЛЕСАРНЫЙ ЦЕХ'].entries()) {
        const y = 2.634 + i * 0.856;
        box(metal, ink, x, y, 0.084, 5.977, 0.731, 0.124);

        buildSquareLetters(
            builder,
            label,
            white,
            x,
            i === 2 ? y + 0.12 : y,
            0.173,
            i === 2 ? 3.991 : 5.687,
            i === 2 ? 0.392 : 0.639,
        );
    }

    box(metal, ink, 2.527, 3.49, 0.083, 0.889, 0.69, 0.128);
    buildSquareLetters(builder, '24ч', white, 2.527, 3.491, 0.178, 0.754, 0.479);
    level(122);

    panel(
        letters('ЭКСПРЕСС ЗАМЕНА МАСЛА • ДИАГНОСТИКА • РЕМОНТ'),
        chalk,
        x,
        4.117,
        0.176,
        5.611,
        0.182,
    );

    builder.pose(
        3.572,
        3.733,
        0.293,
        0,
        () => {
            builder.drum(metal, steel, 0, 0, 0, 0.235, 0.465, 0.232, 12);
            builder.drum(metal, black, 0, 0.233, 0, 0.209, 0.025, 0.21, 12);
        },
        1,
        1.977,
    );

    for (const side of [-1, 1]) {
        box(metal, dark, x + side * 2.821, 3.961, 0.326, 0.067, 0.051, 0.517);
        box(metal, steel, x + side * 2.821, 3.918, 0.558, 0.216, 0.094, 0.115);
    }

    level();
};

const buildWashEquipment = builder => {
    const {box, matte, metal, level} = builder;
    level(124);

    for (const [u, v, n] of [
        [-4.693, -0.423, 4],
        [-5.372, -0.423, 2],
    ]) {
        for (let i = 0; i < n; i++) {
            builder.drum(matte, 0x25_24_25, u, 0.128 + i * 0.237, v, 0.338, 0.23, 0.331, 12);
            builder.drum(matte, 0x11_11_11, u, 0.245 + i * 0.237, v, 0.21, 0.017, 0.208, 12);
        }
    }

    for (let i = 0; i < 5; i++) {
        const u = -3.594 + i * 0.4;

        box(
            metal,
            i % 2 ? blue : dark,
            u,
            0.789,
            0.294,
            0.039,
            1.542,
            0.043,
            0,
            0,
            (i - 2) * 0.089,
        );

        box(
            matte,
            i % 2 ? 0xf9_73_1b : 0x50_57_57,
            u,
            0.146,
            0.366,
            0.273,
            0.321,
            0.083,
            0,
            0,
            (i - 2) * 0.089,
        );
    }

    level();
};

export const buildBolshevoWorkshops = builder => {
    const {pose, metal, box, brick, level, line} = builder;

    for (const shop of workshops) {
        pose(shop.x, 0, shop.z, shop.a, () => buildWorkshop(builder, shop));
    }

    box(brick, 0xa1_5f_49, -4.582, 1.38, 14.407, 4.222, 3.606, 6.22);
    box(metal, steel, -4.58, 3.171, 14.407, 4.403, 0.176, 6.351);

    builder.skin(
        metal,
        steel,
        [
            [
                [-2.479, 3.248, 11.283],
                [3.283, 3.248, 11.283],
            ],
            [
                [-2.479, 3.248, 17.521],
                [-2.477, 3.248, 17.521],
            ],
        ],
        true,
    );

    const [wash, body] = workshops;

    pose(wash.x, 0, wash.z, wash.a, () => {
        pose(wash.width * 0.5, 0, -wash.depth * 0.5, -PI * 0.5, () => {
            buildWashBoards(builder);
            buildWashEquipment(builder);
        });
    });

    pose(body.x, 0, body.z, body.a, () => {
        box(metal, dark, 0.278, 4.281, 0.094, 5.392, 0.911, 0.153);
        buildSquareLetters(builder, 'КУЗОВНИК', white, 0.281, 4.431, 0.191, 2.516, 0.48);
        level(154);

        buildSquareLetters(
            builder,
            'ЦЕНТР ОБСЛУЖИВАНИЯ АВТОМОБИЛЕЙ',
            chalk,
            0.278,
            4.058,
            0.193,
            4.038,
            0.197,
        );

        line(
            metal,
            black,
            [
                [-4.241, 2.771, 0.14],
                [-3.47, 3.69, 0.238],
                [-3.311, 3.794, 0.222],
                [3.433, 3.794, 0.221],
                [3.626, 3.72, 0.217],
                [4.214, 3.143, 0.267],
            ],
            0.034,
            0.034,
            5,
        );

        level();
    });

    pose(10.188, 0, -6.771, 0.289, () => {
        for (const y of [0.128, 1.391, 1.655]) {
            box(metal, 0x47_64_62, 0, y, 0, 5.973, 0.057, 0.073);
        }

        level(154);

        for (let i = 0; i < 34; i++) {
            const x = -2.943 + i * 0.178;
            box(metal, 0x52_72_70, x, 0.763, 0, 0.035, 1.807, 0.041);
        }

        level();
    });
};
