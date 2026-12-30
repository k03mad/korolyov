import {
    buildRainPipe,
    addAddressPlate,
    buildTowerRoof,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {lattice} from '../../../../city/architecture/post-office-entrance.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildOfficeLights,
    buildShowcaseBay,
    buildCondensers,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildStoop,
    buildEntryLights,
    buildCladding,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildBicycle} from '../../../../traffic/cyclists/bicycle.js';

const {PI} = Math,
    half = PI * 0.5;

const iron = 0x2a_34_38;
const red = 0x83_25_2a;
const cream = 0xe6_e1_d4;

const stone = 0xb4_a6_9b,
    wall = 0xc9_ac_8e;

const evergreen = 0x2c_50_4c;
const burgundy = 0x8c_29_35;

const home = [
    [-7.981, 7.089],
    [28.846, 6.014],
    [29.036, 20.134],
    [-15.204, 20.134],
    [-33.219, -6.639],
    [-21.952, -14.206],
];

const service = [
    [16.11, -19.829],
    [33.144, -20.061],
    [33.176, -13.619],
    [16.257, -13.128],
];

const shops = [
    [16.257, -15.474],
    [30.894, -15.437],
    [30.991, 19.991],
    [16.529, 19.732],
];

const quarter = [
    [-11.46, 18.652],
    [15.903, 18.738],
    [15.878, 20.115],
    [15.889, 21.794],
    [15.91, 27.744],
    [-8.23, 27.743],
    [-11.446, 26.247],
];

const arcade = [
    [30.555, -13.679],
    [33.106, -13.666],
    [33.068, 30.819],
    [15.604, 30.767],
    [15.598, 20.355],
    [30.529, 20.318],
];

const slab = (builder, x, y, w, d, s) => {
    const {box, metal} = builder;
    const color = s > 1 ? 0x59_4a_44 : 0x68_4d_40;
    box(builder.concrete, stone, x, y, d * 0.5, w + 0.108, 0.183, d + 0.135);

    for (const height of [0.193, 0.391, 0.597, 0.786, 0.953]) {
        box(metal, color, x, y + height, d, w, 0.079, 0.077);
    }

    builder.level(221);
    const n = Math.max(2, Math.round(w / 0.92));

    for (let i = 0; i <= n; i++) {
        box(metal, color, x + w * (i / n - 0.5), y + 0.512, d, 0.048, 1.016, 0.052);
    }

    for (const side of [-1, 1]) {
        for (let i = 0; i < 5; i++) {
            box(metal, color, x + side * w * 0.5, y + 0.193 + 0.19 * i, d * 0.5, 0.053, 0.065, d);
        }
    }

    builder.level();
};

const lodge = (builder, x, width, base, h, seed, series, metal = 0xa7_9d_89) => {
    const {box} = builder;
    const n = width > 5.003 ? 4 : 2;

    for (let i = 0; i < 7; i++) {
        const y = base + i * h;
        const code = series.codePointAt(6 - i) - 48;

        if (code) {
            let tone;

            if (code === 1) {
                tone = 0xc1_ba_ad;
            } else if (code === 2) {
                tone = metal;
            } else {
                tone = code === 3 ? 0x62_4f_49 : 0x99_8e_7c;
            }

            const win = {
                base: y,
                h,
                width: width / n - 0.094,
                color: tone,
                tile: wallFinish.metal,
                kind: wallStyle.retrofit,
                height: h - 1.11,
                seed: seed + 0.412 * i,
            };

            buildElevation(builder, {...win, n, w: width, x, z: 1.161});
            box(builder.matte, stone, x, y, 0.551, width + 0.126, 0.159, 1.243);
            box(builder.metal, 0x53_50_4d, x, y + h - 0.056, 0.565, width + 0.172, 0.133, 1.337);

            for (const s of [-1, 1]) {
                builder.pose(x + s * width * 0.5, 0, 0.625, -s * half, () => {
                    buildElevation(builder, {
                        ...win,
                        w: 1.082,
                        width: 0.938,
                        kind: wallStyle.return,
                    });
                });
            }
        } else {
            slab(builder, x, y, width, 1.116, i % 4);

            if (i === 6) {
                box(builder.matte, stone, x, y + h, 0.554, width + 0.172, 0.14, 1.269);
            }
        }
    }
};

const homeDoor = (builder, x, z, y, i) => {
    const {box, metal} = builder;
    buildShutter(builder, x, z, 1.389, y, 2.222, i === 2 ? 0x1b_2d_42 : 0x66_22_2b);
    const w = i === 2 ? 2.387 : 3.913;
    buildStoop(builder, x, z + 0.128, w * 0.786, y, 4, 0.163, 0.738, true);
    box(metal, red, x, y + 2.617, z + 0.926, w, 0.156, 1.844, 0, 0.161);
    box(metal, 0x9a_2c_2e, x, y + 2.537, z + 1.846, w + 0.056, 0.195, 0.076);

    for (const s of [-1, 1]) {
        box(
            metal,
            0x7d_2c_2e,
            x + s * (w * 0.5 - 0.064),
            y + 0.984,
            z + 1.646,
            0.092,
            2.983,
            0.092,
        );
    }

    builder.panel(builder.letters(`ПОДЪЕЗД ${i}`), cream, x, y + 2.393, z + 0.458, 1.232, 0.177);
    buildEntryLights(builder, x, y + 2.383, z + 0.715, 1.067, 1);
};

const flats = (builder, building, sign) => {
    const {metal, box} = builder;
    const h = 2.892;
    const base = 4.186;
    const top = base + 8 * h + 0.933;

    buildArcadeShell(builder, home, top, wall, (k, w) => {
        const main = k === 2;
        const end = k === 4 || k === 1;
        const n = end ? 2 : Math.round(w / 3.368);
        const seed = building.seed + 0.12137 * k;

        const options = {
            w,
            n,
            h,
            rows: 8,
            base,
            color: wall,
            z: 0.078,
            seed,
            tile: wallFinish.silicate,
            width: end ? 1.816 : 1.528,
        };

        buildElevation(builder, options);
        buildElevation(builder, {...options, h: 0.926, base: top - 0.932, width: 0, rows: 1});

        if (!end) {
            for (let j = 0; j < n; j++) {
                const x = w * ((j + 0.5) / n - 0.5);

                if (j % 2 === 0) {
                    box(metal, 0x76_50_40, x, top - 0.641, 0.091, 0.206, 0.151, 0.093);
                }

                if (j % 2 === 1 && k !== 0) {
                    buildAirConditioner(builder, x, base + ((j * 13) % 8) * h + 0.278, 0.092);
                }
            }
        }

        const start = base + h;

        if (main) {
            // группы балконов стоят парами, открытые пролёты сохранены поэтажно
            for (const [x, sequence] of [
                [-18.554, '1100000'],
                [-12.435, '0031210'],
                [-0.384, '0310030'],
                [3.196, '0101101'],
                [14.977, '0123401'],
            ]) {
                lodge(
                    builder,
                    x,
                    Math.abs(x) < 4 ? 3.493 : 6.095,
                    start,
                    h,
                    seed + x * 0.377,
                    sequence,
                );
            }

            buildRainPipe(builder, -7.765, top, 0.129);
        } else if (k === 3) {
            lodge(builder, -11.871, 7.602, start, h, seed + 0.314, '0000030');
            lodge(builder, 4.717, 5.044, start, h, seed + 0.616, '2310011');
            addAddressPlate(builder, 'Калинина', '2', 14.435, 4.911, 0.172);
        } else if (!end) {
            lodge(builder, w * 0.141, 5.849, start, h, seed + 0.733, '0001030');

            if (k === 0) {
                lodge(builder, -w * 0.272, 5.728, start, h, seed + 0.52, '2102010');
            }

            buildRainPipe(builder, w * 0.5 - 0.503, top, 0.126);
        }

        if (k === 3) {
            buildCladding(builder, 0, 0.167, w, 0.736, 4.089, 0x98_30_44, 0.892, 0.912, 0x6a_2a_3a);

            for (const x of [-11.873, -7.213, -2.548, 2.115, 6.785, 11.459]) {
                buildShopBay(builder, x, 0.236, 2.148, 0.826, 2.565, {
                    n: 2,
                    id: 6,
                    frame: cream,
                    sill: 0.784,
                    transom: 2.178,
                });
            }

            const x = 8.91;
            buildShutter(builder, x, 0.25, 1.288, 0.811, 2.452, 0x70_2d_32);
            buildStoop(builder, x, 0.339, 2.764, 0.806, 4, 0.153, 0.919, true);
            sign(5, x, 3.669, 1.49, 4.04, 0.691, 1.347);

            for (const arcadeShellX of [-7.246, 7.691]) {
                buildAirConditioner(builder, arcadeShellX, 5.058, 0.114);
            }
        } else if (k === 0 || k === 5) {
            const offset = k === 0 ? -0.086 : 0.216;

            buildElevation(builder, {
                ...options,
                base: offset + 0.633,
                rows: 1,
                h: base - offset - 0.63,
            });

            box(metal, red, 0, offset + 0.216, 0.091, w, 1.386, 0.185);
            box(metal, 0xb1_8a_3d, 0, base - 0.12, 0.216, w, 0.085, 0.131);
            const x = k === 0 ? 4.387 : -1.271;
            homeDoor(builder, x, 0.162, k === 0 ? 0.621 : 0.842, k === 0 ? 1 : 3);

            if (k === 0) {
                homeDoor(builder, 0.5 * w - 1.876, 0.165, 0.594, 2);
            }

            const u = x + (k === 0 ? -3.533 : 3.917);
            box(builder.matte, red, u, offset + 0.404, 1.033, 4.171, 1.569, 1.958);
            box(metal, 0x74_66_63, u, offset + 1.219, 1.106, 4.346, 0.137, 2.217, 0, 0.176);
        }
    });

    for (const [j, [x, z, w, d, a]] of [
        [4.076, 12.987, 28.585, 12.687, 0],
        [-13.942, -0.146, 22.857, 11.76, 0.986],
    ].entries()) {
        builder.pose(x, 0, z, a, () =>
            buildTowerRoof(builder, w, d, top + 0.015, building.seed + j * 0.641, false),
        );

        box(metal, 0x91_87_77, x, top + 0.854, z, 3.486, 1.858, 4.023, a);
        box(metal, 0x63_5d_56, x, top + 1.883, z, 3.973, 0.141, 4.49, a);
    }
};

const silverColor = 0xb8_b3_a5;

const office = builder => {
    const {metal, box} = builder;

    buildArcadeShell(builder, service, 10.971, wall, (k, w) => {
        buildElevation(builder, {
            w,
            h: 9.125,
            base: 1.764,
            width: 0,
            z: 0.059,
            tile: wallFinish.silicate,
            color: wall,
        });

        box(metal, 0x75_4f_53, 0, 0.677, 0.092, w, 2.144, 0.188);

        if (k !== 0) {
            return;
        }

        for (const [x, i] of [
            [-5.719, 0],
            [-2.441, 1],
            [1.118, 2],
            [5.861, 3],
        ]) {
            const v = i === 3 ? 3.704 : 2.25;

            buildElevation(builder, {
                w: v,
                x,
                h: 2.864,
                n: 1,
                base: 2.931,
                rows: 2,
                z: 0.115,
                width: i === 3 ? 2.164 : 1.318,
                color: wall,
                tile: wallFinish.silicate,
                seed: 0.418 * i,
            });

            lattice(builder, x, 4.401, 0.179, i === 3 ? 2.184 : 1.368, 1.553, silverColor, true);

            if (!i || i === 2) {
                buildAirConditioner(builder, x + 1.44, 4.591, 0.139);
            }
        }

        for (const x of [-6.839, 0.481, 5.928]) {
            buildShutter(builder, x, 0.172, 1.647, 0.242, 2.34, 0x91_94_97);
            box(metal, 0xa3_a5_a2, x, 2.945, 0.832, 3.947, 0.154, 1.648, 0, 0.131);
            buildStoop(builder, x, 0.192, 2.473, 0.278, 3, 0.143, 0.638);
            buildEntryLights(builder, x, 2.778, 0.798, 1.267, 1);
        }
    });

    buildArcadeShell(builder, shops, 9.061, wall, (k, w) => {
        if (k % 2 === 0) {
            return;
        }

        const l = w * 0.5;

        buildElevation(builder, {
            w,
            z: 0.077,
            h: 4.832,
            base: 4.078,
            width: 0,
            tile: wallFinish.silicate,
            color: wall,
        });

        if (k === 1) {
            for (let i = 0; i < 3; i++) {
                buildOfficeLights(
                    builder,
                    w * ((i + 0.5) / 3 - 0.5),
                    0.122,
                    7,
                    5.485,
                    1.426,
                    1.598,
                    cream,
                );
            }

            for (const x of [-l + 0.681, -5.867, 6.368, l - 0.422]) {
                buildAirConditioner(builder, x, 6.508, 0.197);
            }
        } else {
            box(metal, 0x82_78_6d, 0, 0.383, 0.054, w, 1.426, 0.177);

            buildElevation(builder, {
                w,
                z: 0.119,
                h: 3.683,
                base: 0.936,
                rows: 2,
                n: 11,
                width: 1.805,
                tile: wallFinish.silicate,
                color: wall,
            });

            for (const x of [-l + 0.842, 4.485, 7.551]) {
                buildAirConditioner(builder, x, 3.951, 0.226);
            }

            buildShutter(builder, -6.553, 0.213, 2.317, 0.389, 2.948, iron);
        }
    });

    buildCondensers(builder, 20.581, -5.384, 9.207, 5);
};

const ribbonSign = (builder, x, w, z = 0) => {
    const {box, metal} = builder;
    box(metal, evergreen, x, 3.821, z + 0.266, w, 1.411, 0.581);

    for (const y of [3.15, 4.447]) {
        box(metal, cream, x, y, z + 0.414, w + 0.201, 0.099, 0.465);
    }

    box(metal, 0x96_94_8d, x, 4.559, z + 0.158, w + 0.187, 0.141, 0.948);
    buildEntryLights(builder, x, 3.047, z + 0.377, w, Math.ceil(w / 4.29));
};

const zincTint = 0x8a_88_86;

const zarya = (builder, sign) => {
    const {metal, box} = builder;

    const title = builder.graphic(
        'zarya-brass',
        1120,
        147,
        ctx => {
            ctx.fillStyle = '#edce79';
            ctx.font = '900 33px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Т О Р Г О В Ы Й   Ц Е Н Т Р', 677, 39, 467);
            ctx.font = 'bold 113px Georgia';
            ctx.fillText('ВАЯ ЗАРЯ', 708, 135, 754);
            ctx.font = 'italic 139px Times New Roman';
            ctx.fillText('Н', 107, 129, 161);
            ctx.beginPath();
            ctx.arc(249, 84, 38, 0, 2 * PI);
            ctx.fill();

            for (let i = 0; i < 24; i++) {
                ctx.save();
                ctx.translate(249, 84);
                ctx.rotate((i * PI) / 12);
                ctx.beginPath();
                ctx.moveTo(43, -3.48);
                ctx.lineTo(76, 0);
                ctx.lineTo(43, 3.48);
                ctx.fill();
                ctx.restore();
            }
        },
        true,
    );

    buildArcadeShell(builder, arcade, 4.564, evergreen, (k, w) => {
        if (k === 0 || k === 4 || k === 5) {
            return;
        }

        const y = k === 2 ? -0.554 : -0.383;
        ribbonSign(builder, 0, w + 0.164);
        box(metal, stone, 0, -0.483, 0.055, w, 0.944, 0.176);

        if (k === 1) {
            const n = 6;

            for (let j = 0; j < n; j++) {
                const dx = w / n,
                    x = (j + 0.5 - n * 0.5) * dx;

                buildShopBay(builder, x, 0.108, dx - 0.056, y, 3.556, {
                    n: 5,
                    id: [17, 17, 5, 16, 6, 7][j],
                    frame: evergreen,
                    sill: 0.23,
                    transom: 2.661,
                });

                box(metal, evergreen, x, 1.245, 0.203, dx, 0.078, 0.072);
            }
        } else if (k === 2) {
            const s = 6.911;
            box(metal, evergreen, -s, 1.057, 0.115, 3.388, 4.124, 0.186);

            for (const [x, arcadeShellY] of [
                [-6.121, 1.371],
                [-7.686, -0.028],
            ]) {
                box(metal, 0xb5_b6_b6, x, arcadeShellY, 0.245, 1.431, 1.422, 0.063);
                box(metal, 0xca_cd_d1, x, arcadeShellY, 0.284, 1.394, 1.389, 0.031);
            }

            buildShopBay(builder, 0.543, 0.124, 11.734, y, 3.692, {
                n: 9,
                id: 17,
                frame: iron,
                sill: 0.261,
                transom: 2.687,
            });

            buildShowcaseBay(builder, 7.451, 0.16, 2.357, y, 16, 2, 0, iron, 3.641, 2);
            buildCladding(builder, 5.864, 0.261, 1.727, -0.325, 2.884, 0x96_2d_26, 1, 0.659);
            sign(8, -5.23, 3.817, 0.579, 5.62, 1.001);
            box(metal, evergreen, -2.628, 1.118, 0.232, 0.077, 3.537, 0.092);
            sign(9, -0.406, 3.823, 0.581, 3.829, 0.78);
            builder.panel(title, 0x58_46_29, 4.962, 3.789, 0.615, 6.761, 1.066);

            builder.panel(
                title,
                builder.light(0xff_ec_c8, 0.96),
                4.936,
                3.833,
                0.712,
                6.761,
                1.066,
            );

            buildStoop(builder, 7.364, 0.247, 2.503, y, 2, 0.157, 0.785);
        } else {
            buildCladding(builder, 0, 0.136, w, -0.03, 4.086, evergreen, 1, 0.98, 0x40_5e_56);
            sign(7, 3.589, 3.864, 0.598, 2.858, 0.841);
        }
    });

    buildArcadeShell(builder, quarter, 4.468, iron, (k, w) => {
        if (k < 4) {
            return;
        }

        const y = k === 4 ? -0.154 : 0.057;
        ribbonSign(builder, 0, w + 0.164);
        box(metal, stone, 0, -0.314, 0.069, w, 0.815, 0.236);

        if (k === 4) {
            const n = 5;

            for (let i = 0; i < n; i++) {
                const x = w * ((i + 0.5) / n - 0.5);
                const id = [6, 29, 29, 15, 3][i];
                const door = i === 0 || i === 2 || i === 4 ? 1 : -1;

                buildShowcaseBay(
                    builder,
                    x,
                    0.168,
                    w / n - 0.051,
                    y,
                    id,
                    4,
                    door,
                    evergreen,
                    3.194,
                    2,
                );
            }

            for (const [x, idx, span] of [
                [-1.823, 1, 6.018],
                [3.177, 2, 3.78],
                [6.416, 3, 2.471],
                [9.682, 4, 4.049],
            ]) {
                sign(idx, x, 3.864, 0.581, span, 0.742);
            }

            sign(6, -8.565, 2.489, 0.278, 3.676, 1.091);

            for (const x of [-5.814, 3.831, 13.497]) {
                buildStoop(builder, x, 0.213, 3.051, y, 3, 0.146, 1.013);
            }
        } else {
            buildShowcaseBay(
                builder,
                0,
                0.136,
                w - 0.082,
                y,
                24,
                Math.round(w / 0.996),
                -1,
                zincTint,
                2.987,
            );

            sign(k === 5 ? 10 : 11, 0, 3.824, 0.611, w - 0.18, 0.812);
        }
    });

    const edge = [
        [-19.818, 12.97],
        [-11.036, 17.549],
        [-11.091, 26.232],
        [-16.634, 26.119],
        [-19.254, 23.49],
    ];

    buildArcadeShell(builder, edge, 4.247, cream, (k, w) => {
        if (k < 2) {
            return;
        }

        const shade = 0x30_29_2f;
        box(metal, shade, 0, 3.671, 0.193, w + 0.175, 1.125, 0.53);
        let signIndex;

        if (k === 4) {
            signIndex = 0;
        } else {
            signIndex = k === 3 ? 10 : 11;
        }

        sign(signIndex, 0, 3.701, 0.53, w - 0.054, 0.746);

        buildShopBay(builder, 0, 0.13, w - 0.063, 0.119, 2.993, {
            n: Math.round(w / 1.26),
            id: 7,
            door: k === 2 ? 1 : -1,
            frame: cream,
            sill: 0.196,
        });

        if (k === 2) {
            for (let i = 0; i < 4; i++) {
                sign(10, -1.942 + i * 1.271, 1.8, 0.283, 1.165, 0.241);
            }

            buildStoop(builder, 0, 0.201, 4.961, 0.129, 2, 0.124, 1.114);
        }
    });

    builder.level(132);

    for (let i = 0; i < 3; i++) {
        builder.pose(
            -17.593 - i * 0.669,
            0.015,
            25.19 + i * 0.255,
            -0.492,
            () => {
                buildBicycle(builder, builder.matte, i ? 0x3e_3a_37 : burgundy, false, true);
            },
            1,
            0,
            0.098,
        );
    }

    builder.level();
};

export const buildNovayaZarya = (builder, building) => {
    const sign = buildStoreStrips(builder, 'new-dawn', [
        ['САЛОН КРАСОТЫ', '30272e', 'ff4d92'],
        ['—   t2   —', '343342', 'f9eaf4'],
        ['МЕГАФОН', '224040', '56c770'],
        ['Yota', '244342', '24b9ea'],
        ['БАЗА ЦВЕТОВ', '233e3b', 'ff3730'],
        ['КОМИССИОННЫЙ', '9c3025', 'ffffff', 'МАГАЗИН • 24 ЧАСА'],
        ['АРЕНДА', 'c32625', 'ffffff'],
        ['ЛОМБАРД', '253c30', 'f6e315'],
        [
            'ДИКСИ',
            '294342',
            'f6f7fa',
            '',
            '900 103px Arial',
            ctx => {
                ctx.fillStyle = '#e84021';
                ctx.beginPath();
                ctx.arc(105, 68, 61, 0, PI * 2);
                ctx.fill();
                ctx.fillStyle = '#fff07c';
                ctx.font = '900 91px Arial';
                ctx.fillText('Д', 105, 74, 96);
            },
        ],
        ['МосТАБАК', '203632', 'fffffb', 'СЕТЬ МАГАЗИНОВ'],
        ['СКУПКА', '302830', 'fff2e4'],
        ['КУПИ • ПРОДАЙ', '312b33', 'fcefe9'],
    ]);

    flats(builder, building, sign);
    office(builder);
    zarya(builder, sign);
};
