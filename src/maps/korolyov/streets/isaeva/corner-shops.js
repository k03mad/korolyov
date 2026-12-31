import {
    buildCondenser,
    addNotices,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildCladdingSheets} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';

import {isaevaShopDrive, isaevaMarketStalls} from './houses-2-10-plan.js';

const {PI} = Math;
const lead = 0x32_38_37;
const stone = 0xaf_af_a9;
const iron = 0x6a_74_78;
const white = 0xe7_e6_df;

const signs = [
    ['ЛОМБАРД', '842e2c', 'ffbf2c', 'СКУПКА / ПРОДАЖА'],
    ['Здравсити', '23484a', '53f2da', 'АПТЕКА'],
    ['ЗОЛОТОЙ ПРАЙД', '712532', 'fad94b', 'СКУПКА • ПРОДАЖА', 'bold 86px Georgia'],
    ['ОРБИТА', '544244', 'fff8db', 'ЭКСПРЕСС  ЦЕНТР'],
    ['ЗОЛОТАЯ РЫБКА', '0d586f', 'f0d484', 'ТУРИСТИЧЕСКОЕ АГЕНТСТВО'],
    ['OZON', '155ec0', 'fbffff', 'ПОСТАМАТ'],
    ['МТС', 'db2427', 'ffffff'],
    ['СОЮЗ', '44484b', 'efc656'],
    ['КАФЕ', '353b42', 'ffeac1'],
    ['ВЫПЕЧКА', '353b42', 'fffbed'],
];

// the low wing beside the flats is open below the second storey
export const buildIsaevaCornerShops = (builder, building) => {
    const {box, metal, matte, level, concrete, pose} = builder;
    const tag = buildStoreStrips(builder, 'corner-on-isaeva', signs);
    const {left, right, cap} = isaevaShopDrive;
    const half = building.w * 0.5;
    const d = building.l * 0.5;
    const mid = (right + left) * 0.5;
    const h = building.height - cap;
    box(concrete, stone, 0, cap + h * 0.5, 0, building.w, h, building.l);

    box(
        metal,
        0x67_69_6a,
        0,
        building.height + 0.05,
        0,
        building.w + 0.353,
        0.13,
        building.l + 0.29,
    );

    box(
        concrete,
        0xa9_a8_9f,
        0,
        building.height - 0.152,
        0,
        building.w + 0.156,
        0.278,
        building.l + 0.154,
    );

    for (const s of [-1, 1]) {
        pose(0, 0, s * d, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w: building.w - 0.233,
                z: 0.021,
                base: cap + 0.062,
                h: h - 0.371,
                n: 7,
                width: s > 0 ? 2.471 : 1.689,
                height: 1.427,
                tile: wallFinish.stucco,
                kind: wallStyle.flat,
                color: 0xbb_ba_b4,
            });

            box(concrete, 0xca_c9_c5, 0, cap + 0.266, 0.027, building.w, 0.491, 0.093);
            box(metal, iron, 0, cap + 0.511, 0.046, building.w + 0.052, 0.067, 0.201);

            for (const x of [-10.47, -4.18, 7.982]) {
                buildCondenser(builder, x, cap + 0.532, 0.228);
            }
        });

        pose(s * half, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: building.l,
                z: 0.044,
                base: cap,
                h: h - 0.323,
                n: 6,
                width: 1.853,
                height: 1.47,
                tile: wallFinish.stucco,
                color: 0xba_b9_b2,
            });

            if (s > 0) {
                tag(4, 4.181, cap + 0.282, 0.246, 4.676, 0.722);
            }
        });
    }

    // dark tile fascia, a small pharmacy in the corner and pawn-shop window at the joint
    const rock = 0x72_76_74;

    const a = -10.454,
        z = 5.463;

    box(concrete, 0xcb_c8_c0, (left - half) * 0.5, 1.738, (z - d) * 0.5, left + half, 4.986, z + d);
    box(matte, 0xbe_c5_ce, (a - half) * 0.5, 1.682, z - 0.022, a + half, 5.08, 0.14);

    box(
        concrete,
        rock,
        (left + a) * 0.5,
        1.931,
        (z + d - 0.21) * 0.5,
        left - a,
        4.62,
        d - z - 0.21,
    );

    pose((a + left) * 0.5, 0, d - 0.19, 0, () => {
        const w = left - a;

        buildCladdingSheets(
            builder,
            rock,
            0,
            0.033,
            w,
            -0.374,
            cap + 0.367,
            0.585,
            0.368,
            0x71_70_6e,
        );

        buildShopBay(builder, 0, 0.089, w - 0.449, 0.024, 3.349, {
            id: 2,
            n: 5,
            frame: white,
            sill: 0.924,
            transom: 2.732,
        });

        tag(1, -0.118, 3.766, 0.316, 4.961, 0.626);

        for (const k of [true, false]) {
            box(
                builder.lamp,
                builder.light(0x27_ed_b7),
                w * 0.5 - 0.478,
                3.728,
                0.514,
                k ? 0.719 : 0.291,
                k ? 0.291 : 0.719,
                0.177,
            );
        }

        level(157);

        for (const y of [0.978, 2.669, 3.369]) {
            box(metal, white, 0, y, 0.225, w - 0.406, 0.066, 0.136);
        }

        level(0);
    });

    pose(left, 0, (z + d - 0.23) * 0.5, -PI * 0.5, () => {
        const w = d - z - 0.23;

        buildShopBay(builder, 0, 0.036, w - 0.132, 0.283, 3.109, {
            n: 5,
            id: 2,
            sill: 0.438,
            door: 1,
            frame: white,
        });

        box(concrete, 0xa1_9c_94, -1.152, 0.018, 0.411, 1.865, 0.518, 0.855);
        box(concrete, 0x84_7d_73, -1.152, 0.044, 0.968, 1.843, 0.159, 0.341);

        for (const s of [-1, 1]) {
            builder.line(
                metal,
                iron,
                [
                    [-1.152 + s * 0.879, 0.162, 0.868],
                    [-1.152 + s * 0.879, 1.079, 0.868],
                    [-1.152 + s * 0.879, 1.137, 0.079],
                ],
                0.042,
            );
        }

        tag(5, 1.524, 1.459, 0.205, 0.937, 0.644);
    });

    pose(a, 0, (z + d - 0.21) * 0.5, PI * 0.5, () => {
        const w = d - z - 0.23;

        buildCladdingSheets(
            builder,
            rock,
            0,
            0.112,
            w,
            -0.479,
            cap + 0.466,
            0.632,
            0.439,
            0x98_98_91,
        );

        buildCondenser(builder, -1.869, 3.659, 0.47);
        box(metal, white, -1.459, 1.53, 0.174, 0.716, 1.439, 0.169);

        for (const side of [-1, 1]) {
            box(
                builder.lamp,
                builder.light(0xe4_f1_d3),
                side * 1.823,
                3.527,
                0.213,
                0.092,
                0.936,
                0.078,
            );
        }
    });

    pose((a - half) * 0.5, 0, z + 0.076, 0, () => {
        const w = a + half;

        buildShopBay(builder, 0.556, 0.049, 0.854, 0.214, 2.212, {
            n: 1,
            id: 10,
            door: 0,
            frame: white,
            transom: 2.159,
        });

        buildShopBay(builder, -0.659, 0.058, 0.543, -0.029, 2.21, {
            n: 1,
            id: 10,
            sill: 1.067,
            frame: white,
        });

        box(concrete, stone, 0.551, 0.038, 0.461, 1.154, 0.311, 0.812);
        box(metal, 0x93_28_20, 0, 2.781, 0.319, w, 0.648, 0.719);
        tag(0, 0, 2.776, 0.689, w - 0.049, 0.58);
        addAddressPlate(builder, 'улица Исаева', '2', -2.598, 2.794, 0.127);
    });

    // the other shops have separate doors facing the parking aisle
    const w = half - right;
    box(concrete, 0xaf_99_6e, (half + right) * 0.5, 1.812, 0, w, 4.854, building.l - 0.523);

    pose(right, 0, 0, PI * 0.5, () => {
        for (let i = 0; i < 3; i++) {
            const u = (i - 1) * 6.784;

            buildShopBay(builder, u, 0.088, 6.072, 0.013, 2.974, {
                n: 5,
                door: i === 1 ? 1 : 3,
                id: [0, 12, 10][i],
                sill: 0.619,
                frame: white,
            });

            tag(2 + i, u, 3.339, 0.27, 5.82, 0.782);
        }
    });

    for (const s of [-1, 1]) {
        const x = (right + half) * 0.5;

        pose(x, 0, s * (d - 0.246), s > 0 ? 0 : PI, () => {
            buildShopBay(builder, 0, 0.131, w - 0.446, 0, 2.903, {
                door: 2,
                n: 4,
                id: 10,
                sill: 0.534,
                frame: white,
            });

            tag(s < 0 ? 2 : 4, 0, 3.319, 0.219, w - 0.32, 0.654);
        });
    }

    for (const x of [left + 0.385, right - 0.421]) {
        for (const v of [-10.982, -3.721, 3.771, 10.934]) {
            box(concrete, stone, x, 1.61, v, 0.776, 5.173, 0.844);
            box(concrete, iron, x, 1.124, v, 0.807, 2.793, 0.88);
        }
    }

    level(171);
    // recessed lights and patches in the suspended ceiling
    box(matte, 0xd1_cd_c0, mid, cap - 0.032, 0, right - left, 0.06, building.l);

    for (let i = -5; i <= 5; i++) {
        box(metal, 0x96_94_8d, mid + i, cap - 0.078, 0, 0.024, 0.038, building.l);
    }

    for (let i = -11; i <= 11; i++) {
        box(metal, 0x96_94_8d, mid, cap - 0.078, i, right - left, 0.038, 0.024);
        const x = mid + ((i * 3 + 33) % 10) - 4.5;

        if (i % 3 === 0) {
            box(
                matte,
                i % 6 === 0 ? 0x50_51_50 : 0xa8_a3_93,
                x,
                cap - 0.073,
                i + 0.5,
                0.964,
                0.033,
                0.946,
            );
        }

        if (i % 4 === 0) {
            for (const u of [mid - 3.5, mid + 2.5]) {
                box(metal, iron, u, cap - 0.081, i + 0.5, 0.961, 0.06, 0.613);

                box(
                    builder.lamp,
                    builder.light(0xff_ed_cc),
                    u,
                    cap - 0.127,
                    i + 0.5,
                    0.857,
                    0.053,
                    0.492,
                );
            }
        }
    }

    level(0);
    addAddressPlate(builder, 'улица Исаева', '2/30', 9.924, 4.633, d + 0.211);
};

export const buildIsaevaNewsstands = builder => {
    const tag = buildStoreStrips(builder, 'corner-on-isaeva', signs);

    builder.pose(61.577, builder.ground(61.577, 11.073), 11.073, -0.139, () => {
        const {box, metal} = builder;
        const ochre = 0xc5_8a_31;

        for (const x of [-0.927, 0.927]) {
            box(metal, ochre, x, 0.984, 0, 0.057, 2.564, 0.062);
        }

        box(metal, ochre, 0, 1.567, 0, 2.138, 1.371, 0.143);

        for (const s of [-1, 1]) {
            builder.panel(
                addNotices(builder, s < 0 ? 2 : 0),
                white,
                s * 0.519,
                1.528,
                0.093,
                0.963,
                1.086,
            );
        }

        box(metal, white, 0, 2.141, 0.089, 2.051, 0.169, 0.065);
        builder.panel(builder.letters('ИНФОРМАЦИЯ'), lead, 0, 2.143, 0.133, 1.541, 0.169);
        box(metal, iron, 0, 2.284, 0.049, 2.264, 0.058, 0.461, 0, 0.114);
    });

    for (const [x, z, w] of isaevaMarketStalls) {
        const y = builder.ground(x, z);

        builder.pose(x, y, z, 0, () => {
            const {box, metal} = builder;
            box(metal, lead, 0, 1.238, 0, w, 3.604, 3.582);
            box(metal, 0x48_49_4c, 0, 2.849, 0, w + 0.118, 0.416, 3.794);

            for (const side of [-1, 1]) {
                const mid = side * w * 0.25;

                let selectedId;

                if (x < 8) {
                    selectedId = side < 0 ? 11 : 24;
                } else {
                    selectedId = side < 0 ? 17 : 4;
                }

                buildShopBay(builder, mid, 1.851, w * 0.5 - 0.349, 0, 2.609, {
                    n: 3,
                    id: selectedId,
                    door: 2,
                    sill: 0.294,
                    frame: lead,
                });

                let signId;

                if (x < 8) {
                    signId = side < 0 ? 8 : 6;
                } else {
                    signId = side < 0 ? 7 : 9;
                }

                tag(signId, mid, 2.831, 1.915, w * 0.415, 0.442);
            }

            for (const u of [-0.5, 0, 0.5]) {
                box(
                    metal,
                    u ? 0xa9_a7_a3 : 0x9a_6b_45,
                    u * (w - 0.314),
                    1.324,
                    1.89,
                    0.327,
                    3.342,
                    0.199,
                );
            }

            if (x < 8) {
                builder.panel(
                    addNotices(builder, 1),
                    white,
                    -w * 0.5 + 0.879,
                    1.412,
                    1.967,
                    1.137,
                    1.469,
                );

                box(metal, 0xb5_17_21, 2.698, 1.731, 1.946, 1.013, 1.271, 0.077);
                tag(6, 2.698, 1.938, 2.016, 0.932, 0.354);
            }
        });
    }
};
