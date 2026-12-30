import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildStoop,
    buildAirConditioner,
} from '../../../../city/architecture/shopfronts/fixtures.js';

const sides = [-1, 1],
    zinc = 0x98_9d_9e;

const chalk = 0xec_eb_e3;
const dark = 0x32_3d_42;
const light = 0xd5_d3_c7;
const blue = 0x26_62_9c;
const berry = 0xb5_34_23;
const iron = 0x64_66_65;

const banners = builder => {
    for (const s of [-1, 0, 1]) {
        const x = -8.971 + 1.695 * s;
        builder.rod(builder.metal, iron, [x, 6.993, 0.171], [x, 8.805, 1.421], 0.044, 0.044, 6);

        let shades;

        if (s === -1) {
            shades = [chalk, 0x18_48_a7, berry];
        } else {
            shades = s ? [blue, 0x42_75_bf, blue] : [berry, 0xaf_26_28, berry];
        }

        for (const [k, col] of shades.entries()) {
            const row = t =>
                Array.from({length: 6}, (_, i) => [
                    x - 0.185 * i,
                    8.73 - t * 0.208 - 0.052 * i + 0.017 * Math.sin(2 * i + s),
                    1.393 + 0.086 * Math.sin(i + s + t * 0.19),
                ]);

            builder.skin(builder.matte, col, [row(k), row(k + 1)], true);
        }
    }
};

const schoolDoor = (builder, base) => {
    const {box, metal, matte} = builder;
    const y = base + 0.752;
    box(builder.concrete, 0xb6_b8_b2, 0, y + 1.477, 0.261, 9.183, 3.257, 0.583);
    box(matte, chalk, 0, y + 2.983, 1.697, 9.73, 0.362, 3.615);
    box(metal, 0x64_70_72, 0, y + 3.183, 1.717, 9.804, 0.089, 3.653);

    for (const s of sides) {
        box(builder.concrete, 0xd7_d8_d1, s * 3.821, y + 1.329, 2.994, 0.283, 2.966, 0.264);

        buildShopBay(builder, s * 1.735, 0.613, 3.201, y, 2.672, {
            frame: chalk,
            n: 4,
            id: 8,
            door: 1,
            leaves: 2,
        });

        box(metal, berry, 4.116 * s, y + 1.775, 0.622, 1.054, 0.689, 0.041);
        box(metal, iron, 4.116 * s, y + 1.248, 0.627, 0.161, 0.257, 0.056);

        box(
            builder.lamp,
            builder.light(0xff_ed_c5),
            s * 2.166,
            y + 2.777,
            2.391,
            1.251,
            0.08,
            0.28,
        );
    }

    buildStoop(builder, 0, 0.187, 8.337, y, 6, 0.138, 3.259);
    box(matte, 0xec_e9_df, 0, 5.251, 0.198, 9.089, 3.318, 0.452);

    for (const s of sides) {
        box(builder.glass, 0x20_5d_be, s * 1.701, 5.304, 0.429, 3.208, 2.378, 0.112);

        for (let i = 0; i < 4; i++) {
            box(metal, chalk, s * (0.092 + 1.063 * i), 5.304, 0.52, 0.082, 2.489, 0.117);
        }

        box(metal, chalk, s * 1.701, 5.926, 0.515, 3.228, 0.089, 0.113);
    }

    box(matte, 0xe9_e9_df, 0, 7.1, 0.225, 14.379, 1.022, 0.475);

    const text = builder.graphic('tenisty-school', 1024, 84, (ctx, w, h) => {
        ctx.fillStyle = '#eeeedd';
        ctx.fillRect(0, 0, w, h);
        ctx.font = '900 72px Arial';
        const line = 'Добро пожаловать!';
        const step = w / (line.length + 1);
        ctx.textAlign = 'center';

        for (let i = 0; i < line.length; i++) {
            ctx.fillStyle = i % 3 === 0 ? '#d5841c' : '#bc3027';
            ctx.fillText(line[i], step * (1 + i), 67, step + 0.1);
        }
    });

    builder.panel(text, 0xff_ff_ff, 0, 7.093, 0.486, 14.096, 0.955);
    addAddressPlate(builder, 'Комитетский Лес', '14', 9.012, 3.486, 0.169);
    banners(builder);
};

export const buildSchool12 = (builder, building) => {
    const {box, metal, matte} = builder;
    const top = 11.917;

    buildArcadeShell(builder, corners(building, builder.f), top, light, (k, w, base) => {
        const main = k === 7;
        const n = Math.max(1, Math.round(w / 3.697));
        const color = k === 5 ? 0xca_d3_d5 : chalk;

        buildElevation(builder, {
            w,
            z: 0.069,
            base: 0.338,
            h: 3.708,
            n,
            rows: 3,
            width: w < 6 ? 0 : Math.min(w / n - 0.574, 3.286),
            height: 2.036,
            color,
            tile: wallFinish.whitewash,
            kind: wallStyle.transom,
            seed: k + 3.713,
        });

        for (let i = 0; i <= 3; i++) {
            const y = 0.338 + 3.708 * i;
            box(matte, i ? light : 0x9a_8d_7f, 0, y, 0.098, w + 0.063, i ? 0.263 : 0.578, 0.298);
            box(metal, 0x90_92_8d, 0, y + 0.142, 0.14, w + 0.083, 0.059, 0.289);
        }

        box(matte, chalk, 0, top - 0.187, 0.071, w + 0.057, 0.432, 0.206);
        box(metal, iron, 0, top + 0.141, 0.079, w + 0.152, 0.156, 0.319);

        if (main) {
            schoolDoor(builder, builder.ground(0.033, 22.72));
        }

        builder.level(258);

        for (let i = 0; i < n; i++) {
            const x = ((i + 0.5 - n * 0.5) * w) / n;

            if (w > 6) {
                for (let r = 0; r < 3; r++) {
                    if (main && r < 2 && Math.abs(x) < 4.618) {
                        continue;
                    }

                    box(
                        metal,
                        0xbc_be_bd,
                        x,
                        r * 3.708 + 0.996,
                        0.137,
                        w / n - 0.432,
                        0.086,
                        0.236,
                    );

                    for (const s of sides) {
                        box(
                            metal,
                            0xe3_e1_dc,
                            x + s * 0.633,
                            r * 3.708 + 2.145,
                            0.112,
                            0.046,
                            2.117,
                            0.089,
                        );
                    }
                }
            }
        }

        if (w > 14) {
            buildRainPipe(builder, w * 0.5 - 0.216, top, 0.26, 0.45);

            if (!main && k % 2 === 0) {
                buildAirConditioner(builder, -w * 0.238, 4.365, 0.218);
            }
        }

        if (k === 1 || k === 9) {
            box(metal, 0x8e_69_5b, 0, base + 1.194, 0.164, 2.116, 2.682, 0.256);
            box(metal, dark, 0, base + 2.74, 0.578, 2.814, 0.149, 1.217);
        }

        builder.level();
    });

    for (const x of [-30.3, 25.39]) {
        for (const z of [-11.641, 14.882]) {
            box(builder.concrete, light, x, top + 0.438, z, 4.593, 0.953, 2.676);
            box(metal, iron, x, top + 0.972, z, 4.816, 0.138, 2.834);
        }
    }

    for (const x of [-12.321, -0.387, 14.726]) {
        builder.drum(metal, iron, x, top + 0.421, 13.191, 0.296, 1.012, 0.284, 8);
        builder.drum(metal, zinc, x, top + 1.037, 13.191, 0.444, 0.222, 0.073, 8);
    }
};

// a single continuous design wraps around the transformer building near Pushkinskaya
const waves = (builder, w, k) => {
    const calc = (x, i) =>
        0.456 +
        0.089 * i +
        0.064 * Math.sin(12 * x + i * 1.84) +
        0.078 * Math.sin(18 * x + 0.39 * i + 1.035 * k);

    const wall = builder.graphic(`tenisty-wave${k}`, 768, 224, (ctx, W, H) => {
        ctx.fillStyle = '#c9d0cc';
        ctx.fillRect(0, 0, W, H);

        for (let i = 0; i < 6; i++) {
            ctx.beginPath();

            for (let j = 0; j <= 140; j++) {
                const d = j / 140,
                    y = calc(d, i);

                ctx.lineTo(d * W, H * y);
            }

            ctx.lineTo(W, H);
            ctx.lineTo(0, H);
            ctx.fillStyle = ['#577f84', '#d2c74d', '#78a9ad', '#2f677c', '#87bdc5', '#538a83'][i];
            ctx.fill();
            ctx.strokeStyle = '#273e49';
            ctx.lineWidth = 4;
            ctx.stroke();
        }

        ctx.strokeStyle = '#22293026';
        ctx.lineWidth = 1;

        for (let x = 28; x < W; x += 94) {
            ctx.strokeRect(x, 0, 92, H);
        }
    });

    builder.panel(wall, 0xff_ff_ff, 0, 1.952, 0.127, w - 0.033, 3.837);
};

export const buildTenistyServiceBuilding = (builder, building) => {
    const {box, metal} = builder;
    const cube = building.id === 3045;
    const azure = building.id === 3042;
    const works = building.id === 3002;
    const top = building.height;
    let color;

    if (azure) {
        color = 0xbc_70_47;
    } else {
        color = works ? 0xdf_bc_92 : 0xc9_cd_cb;
    }

    buildArcadeShell(builder, corners(building, builder.f), top, color, (k, w, base) => {
        const trim = azure ? 2.283 : 0;

        buildElevation(builder, {
            w,
            z: 0.047,
            h: top - trim,
            base: trim,
            rows: 1,
            width: works && w > 22 ? 2.055 : 0,
            n: Math.ceil(w / 4.157),
            height: 2.544,
            tile: azure ? wallFinish.brick : wallFinish.whiteBrick,
            kind: wallStyle.transom,
            color,
        });

        if (azure) {
            buildElevation(builder, {
                w,
                z: 0.048,
                h: trim + 0.692,
                base: -0.692,
                rows: 1,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: 0x64_af_e5,
            });

            if (k === 4 || k === 5) {
                box(metal, 0xe6_e1_d4, 0, 2.773, 0.102, 0.902, 0.664, 0.066);

                builder.panel(
                    builder.letters('ВНИМАНИЕ'),
                    0x32_33_42,
                    0,
                    2.898,
                    0.153,
                    0.796,
                    0.134,
                );

                for (let i = -1; i <= 1; i++) {
                    box(
                        metal,
                        0x66_67_62,
                        0,
                        2.666 + i * 0.094,
                        0.153,
                        0.577 + Math.sin(i) * 0.138,
                        0.028,
                        0.017,
                    );
                }
            }
        } else if (cube && k !== 1) {
            waves(builder, w, k);
        }

        if (
            (azure && k === 1) ||
            (cube && k === 1) ||
            (works && k === 0) ||
            (!azure && !works && !cube && k === 1)
        ) {
            box(metal, iron, 0, base + 1.536, 0.142, 3.129, 3.453, 0.213);

            for (const s of sides) {
                box(
                    metal,
                    azure ? 0xc6_d8_d3 : 0x7d_85_8b,
                    s * 0.682,
                    base + 1.548,
                    0.318,
                    1.276,
                    3.054,
                    0.154,
                );
            }

            box(metal, dark, 0, base + 3.442, 0.347, 3.524, 0.147, 0.878);

            box(
                builder.lamp,
                builder.light(0xff_de_9d),
                0,
                base + 3.237,
                0.379,
                0.313,
                0.098,
                0.199,
            );
        }

        box(metal, iron, 0, top + 0.106, 0.107, w + 0.178, 0.167, 0.296);

        if (azure) {
            box(metal, 0xa0_5b_48, 0, top - 0.209, 0.104, w + 0.137, 0.273, 0.197);
        }
    });

    if (azure) {
        for (const x of [-3.881, 5.631]) {
            box(metal, zinc, x, top + 0.269, -3.96, 2.155, 0.768, 2.116);
        }

        box(metal, iron, 1.316, top + 0.543, 0.435, 0.291, 1.253, 0.293);
    }
};

export const buildTenistySteelTank = (builder, building) => {
    const r = building.w * 0.5,
        top = building.height;

    builder.drum(builder.metal, 0x89_93_91, 0, top * 0.5 - 0.186, 0, r, top + 0.28, r, 20);
    builder.drum(builder.metal, 0x76_7a_79, 0, top + 0.304, 0, r + 0.069, 0.772, 0.255, 20);

    for (let i = 0; i < 5; i++) {
        builder.drum(
            builder.metal,
            iron,
            0,
            ((i + 0.391) * top) / 5,
            0,
            r + 0.021,
            0.107,
            r + 0.022,
            20,
        );
    }
};

export const buildTenistyChimney = builder => {
    for (let i = 0; i < 7; i++) {
        const r = 1.493 - 0.112 * i;

        builder.drum(
            builder.metal,
            i % 2 ? 0xa6_4c_3c : 0xe9_e0_ca,
            0,
            1.828 + 4.267 * i,
            0,
            r,
            4.323,
            r - 0.112,
            16,
        );

        if (i === 3 || i === 6) {
            builder.drum(
                builder.metal,
                iron,
                0,
                3.892 + 4.267 * i,
                0,
                r + 0.483,
                0.256,
                r + 0.466,
                16,
            );
        }
    }

    builder.rod(builder.metal, zinc, [1.745, 0, 0], [0.897, 29.514, 0], 0.089);

    for (let i = 0; i < 30; i++) {
        builder.box(
            builder.metal,
            iron,
            1.719 - i * 0.029,
            0.306 + i * 0.992,
            0,
            0.426,
            0.031,
            0.047,
        );
    }
};

export const buildTenistyCottage = (builder, building) => {
    const {box, metal} = builder;

    const n = building.levels,
        top = 0.347 + n * 3.017;

    const shade = [
        0xd3_96_76, 0xe0_d5_ba, 0xb6_75_61, 0xd2_c3_95, 0xe2_e1_d6, 0xb3_5b_41, 0xe1_b6_88,
    ][building.id % 7];

    buildArcadeShell(builder, corners(building, builder.f), top, shade, (i, w, y) => {
        const count = Math.max(1, Math.floor(w / 3.487));

        buildElevation(builder, {
            w,
            z: 0.039,
            base: 0.347,
            h: 3.017,
            rows: n,
            n: count,
            width: 1.415,
            height: 1.619,
            tile: building.id % 3 === 2 ? wallFinish.stucco : wallFinish.whiteBrick,
            color: shade,
            kind: wallStyle.sash,
            seed: building.seed + i,
        });

        box(builder.concrete, 0x81_74_62, 0, 0.142, 0.058, w, 1.024, 0.134);
        box(metal, iron, 0, top, 0.057, w + 0.109, 0.151, 0.323);

        if (i === 0 && w > 6) {
            const x = -w * 0.284;
            box(metal, 0x60_38_34, x, y + 1.222, 0.148, 1.272, 2.624, 0.266);
            box(metal, 0x6a_48_33, x, y + 2.646, 0.721, 2.731, 0.107, 1.799, 0, 0.218);
            buildStoop(builder, x, 0.113, 2.018, y + 0.369, 3);
        }

        if (w > 8 && i !== 1) {
            buildRainPipe(builder, w * 0.5 - 0.27, top, 0.122);
        }
    });

    const roof = [0x67_5a_4b, 0x7e_45_39, 0x60_58_5c, 0x39_59_4c, 0x72_46_3f, 0x62_65_68][
        building.id % 6
    ];

    buildHippedRoof(builder, building.w, building.l, top, {
        hip: Math.min(3.008, building.w * 0.22),
        lift: 1.713 + 0.811 * building.seed,
        tint: roof,
        flues: 1,
        guards: false,
    });
};
