import {
    addAddressPlate,
    buildRainPipe,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';

const {PI} = Math,
    sides = [-1, 1];

const alloy = 0x9d_9c_95;
const rust = 0x90_58_48;
const oxide = 0x75_36_24;
const dull = 0x4f_4c_47;
const smoke = 0x77_7a_78;
const ink = 0x27_28_29;
const mint = 0x2d_59_4f;
const clay = 0xb6_5a_41;
const sand = 0xcf_99_4c;

const plinth = (builder, w, d, h, tone) => {
    builder.box(builder.matte, tone, 0, h * 0.5 - 0.53, 0, w, h + 1.026, d);
    builder.box(builder.concrete, 0x8e_87_81, 0, -0.415, 0, w + 0.123, 1.724, d + 0.143);
};

const row = (x, y) => [x, y, 0.117, x * 0.5 + 0.5, y * 0.5 + 0.5];

// a circular hanging sign seen almost edge-on from the traffic light
const washSign = builder => {
    const spot = builder.graphic(
        'Нестеренко • мойка',
        384,
        384,
        ctx => {
            ctx.fillStyle = '#edb027';
            ctx.fillRect(0, 0, 384, 384);
            ctx.fillStyle = '#522814';
            ctx.strokeStyle = '#522814';

            for (const r of [116, 123, 180]) {
                ctx.lineWidth = r === 116 ? 5 : 3;
                ctx.beginPath();
                ctx.arc(192, 192, r, 0, PI * 2);
                ctx.stroke();
            }

            ctx.font = '900 41px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            for (const s of sides) {
                const str = s > 0 ? 'АВТОМОЙКА' : 'ДЕТЕЙЛИНГ';

                for (const [i, t] of [...str].entries()) {
                    ctx.save();
                    ctx.translate(192, 192);
                    ctx.rotate(s * (i - 4) * 0.281);
                    ctx.fillText(t, 0, -s * 151);
                    ctx.restore();
                }
            }

            ctx.beginPath();
            ctx.moveTo(194, 104);
            ctx.bezierCurveTo(173, 146, 133, 173, 133, 208);
            ctx.bezierCurveTo(132, 288, 252, 291, 252, 208);
            ctx.bezierCurveTo(252, 177, 218, 141, 194, 104);
            ctx.stroke();
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.arc(192, 204, 39, 0.33, 1.42);
            ctx.stroke();

            for (const s of sides) {
                ctx.beginPath();
                ctx.arc(192 + 151 * s, 192, 9, 0, 2 * PI);
                ctx.fill();
            }
        },
        true,
    );

    builder.pose(
        5.739,
        4.858,
        4.716,
        -0.916,
        () => {
            builder.drum(builder.metal, oxide, 0, 0, 0, 1.034, 0.198, 1.034, 32, 0, 1);
        },
        1,
        PI * 0.5,
    );

    for (const s of sides) {
        builder.pose(5.739, 4.858, 4.716, -0.916 + (s < 0 ? PI : 0), () => {
            const ring = Array.from({length: 37}, (_, j) =>
                row(Math.cos((j * PI) / 18), Math.sin((j * PI) / 18)),
            );

            builder.skin(spot, 0xff_ff_ff, [ring.map(() => row(0, 0)), ring], true);
        });
    }
};

export const buildNesterenkoCarWash = (builder, building) => {
    const {box, metal, matte, light, lamp, pose} = builder;

    const {w} = building,
        d = building.l,
        h = 4.926;

    plinth(builder, w, d, h, sand);
    buildGabledRoof(builder, w + 0.49, d + 0.45, h, 5.483, alloy, alloy);

    const sign = buildStoreStrips(builder, 'болшево-мойка', [
        ['БЕСКОНТАКТНАЯ МОЙКА', 'ede8dc', '502817', 'ЛЕГКОВЫЕ АВТОМОБИЛИ  •  ДЖИПЫ'],
        ['АВТОМОЙКА', '28201a', 'ffca23'],
        ['ДЕТЕЙЛИНГ', 'e4e3d6', '46372c', 'ПОЛИРОВКА    ХИМЧИСТКА'],
        ['ПОЛИРОВКА', '9b2e2f', 'fff4d8'],
        ['ХИМЧИСТКА', 'd9b036', '352b21'],
        ['ШИНЫ', '305b37', 'f0eadc'],
    ]);

    pose(0, 0, -d * 0.5, PI, () => {
        for (const [i, x] of [-3.451, 0, 3.451].entries()) {
            if (i === 2) {
                buildShutter(builder, x - 0.703, 0.122, 1.325, 0.069, 2.416, dull);

                buildShopBay(builder, x + 0.824, 0.11, 1.419, 0.942, 1.675, {
                    id: 5,
                    n: 2,
                    frame: alloy,
                });
            } else {
                buildShutter(
                    builder,
                    x,
                    0.085,
                    3.16,
                    0.005,
                    3.373,
                    i ? 0x4b_49_45 : 0x95_87_77,
                    true,
                );

                box(matte, 0x26_26_25, x, 2.025, 0.209, 2.859, 0.509, 0.019);

                for (let j = 0; j < 4; j++) {
                    box(
                        builder.glass,
                        0x78_89_8c,
                        x + (j - 1.5) * 0.696,
                        2.031,
                        0.235,
                        0.63,
                        0.412,
                        0.027,
                    );
                }
            }

            sign(i, x, 4.145, 0.241, 3.403, 0.781);
            box(lamp, light(0xff_ec_c9), x, 3.679, 0.429, 1.269, 0.069, 0.112);
        }
    });

    for (const s of sides) {
        pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            if (s > 0) {
                buildElevation(builder, {
                    w,
                    z: 0.042,
                    base: 0.412,
                    h: h - 0.426,
                    width: 0,
                    tile: wallFinish.rib,
                    color: sand,
                });
            }

            buildRainPipe(builder, w * 0.5 - 0.179, 4.86, 0.107);
        });

        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: d,
                z: 0.023,
                base: 0.421,
                h: h - 0.411,
                width: 0,
                tile: wallFinish.rib,
                color: sand,
            });

            box(metal, 0xb6_87_46, 0, 0.388, 0.092, d + 0.083, 0.21, 0.062);

            for (const u of [-2.661, 0, 2.661]) {
                box(metal, 0xe2_ad_64, u, 2.63, 0.081, 0.072, 4.351, 0.057);
            }
        });
    }

    washSign(builder);

    for (const [i, x] of [-1.122, -4.241, -7.288].entries()) {
        const z = -24.681 + x * 0.094;
        box(metal, smoke, x, 1.219, z, 3.14, 2.912, 0.053, 0.094);
        pose(x, 0, z, 0.094, () => sign(3 + i, 0, 1.676, 0.092, 2.976, 1.057, 0.042));
    }

    const lampBase = builder.ground(4.874, -10.467);
    box(metal, dull, 4.874, lampBase + 1.934, -10.467, 0.101, 4.047, 0.113);
    box(metal, ink, 4.676, lampBase + 3.872, -10.48, 0.703, 0.181, 0.364, 0, 0, 0.196);
    box(lamp, light(0xff_f1_de), 4.635, lampBase + 3.773, -10.48, 0.544, 0.081, 0.316, 0, 0, 0.196);
};

const mansard = (builder, x, w, d) => {
    const {box, metal, skin, matte} = builder;
    const ridge = 7.322;
    const eave = 3.328;
    const knee = 6.639;

    const profile = [
        [0, ridge],
        [3.126, knee],
        [d * 0.5 + 0.512, eave],
    ];

    for (const s of sides) {
        for (let i = 1; i < profile.length; i++) {
            const [z, y] = profile[i - 1],
                [v, t] = profile[i];

            const tilt = s * Math.atan2(y - t, v - z);
            const len = Math.hypot(v - z, t - y);
            const u = (y + t) * 0.5;
            const j = s * (z + v) * 0.5;
            const color = mint;
            box(metal, color, x, u, j, w + 0.716, 0.173, len + 0.132, 0, tilt);
            box(metal, 0x43_69_5b, x, t, s * v, w + 0.816, 0.077, 0.135);

            for (const k of sides) {
                box(
                    metal,
                    0x55_45_39,
                    x + k * (w * 0.5 + 0.32),
                    u,
                    j,
                    0.113,
                    0.238,
                    len + 0.226,
                    0,
                    tilt,
                );
            }

            builder.level(172);

            for (let j0 = -21; j0 <= 21; j0++) {
                const a = x + (j0 * (w + 0.584)) / 43;

                box(
                    metal,
                    color,
                    a,
                    u + 0.082 * Math.cos(tilt),
                    j + 0.08 * Math.sin(tilt),
                    0.024,
                    0.027,
                    len,
                    0,
                    tilt,
                );
            }

            builder.level();
        }

        const u = x + s * w * 0.5;

        skin(matte, clay, [
            [
                [u, eave - 0.192, -d * 0.5],
                [u, eave - 0.192, d * 0.5],
            ],
            [
                [u, knee, -3.123],
                [u, knee, 3.123],
            ],
            [
                [u, ridge, -0.01],
                [u, ridge, 0.01],
            ],
        ]);

        builder.pose(u, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: 6.087,
                z: 0.013,
                base: 3.328,
                h: 3.222,
                n: 2,
                width: 1.168,
                height: 1.201,
                color: clay,
                tile: wallFinish.brick,
            });

            box(metal, oxide, 0, 4.171, 0.214, 3.71, 0.135, 0.402);
        });
    }
};

export const buildTikhonravovaLawOffice = (builder, building) => {
    const {box, metal, pose, matte} = builder;
    const {w} = building;
    const d = building.l;
    const centre = -6.827;
    const span = 11.691;
    plinth(builder, w, d, 3.356, rust);
    mansard(builder, centre, span, d);

    pose(5.848, 0, 0, 0, () =>
        buildGabledRoof(builder, 14.008, d + 0.558, 3.154, 4.818, mint, dull),
    );

    for (const s of sides) {
        pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w: span,
                x: centre * s,
                z: 0.041,
                base: 0.343,
                h: 2.992,
                n: 3,
                width: 2.461,
                height: 1.539,
                color: clay,
                tile: wallFinish.brick,
            });

            buildElevation(builder, {
                w: w - span,
                x: -span * 0.5 * s,
                z: 0.026,
                base: 0.313,
                h: 2.83,
                n: 4,
                width: 1.584,
                height: 1.412,
                color: 0xb3_9b_85,
                tile: wallFinish.siding,
            });

            if (s < 0) {
                return;
            }

            box(matte, clay, centre, 1.775, 0.067, 3.417, 2.949, 0.105);
            buildShutter(builder, centre, 0.161, 1.373, 0.234, 2.172, oxide);
            box(metal, 0x84_47_2d, centre, 2.549, 0.891, 3.717, 0.177, 1.842);
            box(builder.concrete, 0x92_84_7d, centre, 0.062, 0.824, 2.918, 0.341, 1.703);

            for (const k of sides) {
                box(metal, oxide, centre + k * 1.548, 1.298, 1.474, 0.084, 2.452, 0.092);
            }

            box(matte, 0xab_9d_90, 5.423, 1.781, 0.052, 2.605, 2.844, 0.074);
            buildShutter(builder, 5.431, 0.093, 1.082, 0.139, 2.147, 0x42_29_24);

            const sign = buildStoreStrips(builder, 'Право без проблем', [
                ['ПРАВО БЕЗ ПРОБЛЕМ', '493626', 'efdbc1', 'ЮРИДИЧЕСКИЕ УСЛУГИ'],
            ]);

            sign(0, 5.438, 2.733, 0.212, 2.628, 0.456);
            addAddressPlate(builder, 'М. К. Тихонравова', '48с1', 10.46, 2.817, 0.202);
            buildRainPipe(builder, -0.878, 3.143);
            buildCondenser(builder, 11.132, 2.122, 0.048);
        });

        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: d,
                z: 0.026,
                base: 0.389,
                h: 2.881,
                n: 2,
                width: s > 0 ? 1.536 : 0,
                color: s > 0 ? 0xb7_a6_95 : clay,
                tile: s > 0 ? wallFinish.siding : wallFinish.brick,
            });
        });
    }
};

export const buildMoskovskayaWorkshop = (builder, building) => {
    const {box, metal, matte, pose} = builder;

    const {w} = building,
        d = building.l,
        h = building.height - 0.41;

    const big = building.id === 8644;
    const red = building.id === 8510;
    const brown = building.id === 8483;
    const metalShop = building.id === 8509;
    const wide = building.id === 8451 || big;

    let tint;

    if (red) {
        tint = 0x9f_4e_3e;
    } else if (brown) {
        tint = 0xa3_8b_7e;
    } else if (metalShop) {
        tint = 0x8b_8b_80;
    } else {
        tint = wide ? 0xb3_a6_97 : 0x9e_82_58;
    }

    let surface;

    if (red) {
        surface = wallFinish.brick;
    } else if (brown) {
        surface = wallFinish.siding;
    } else {
        surface = wide ? wallFinish.whiteBrick : wallFinish.rib;
    }

    plinth(builder, w, d, h, tint);

    if (brown) {
        buildGabledRoof(builder, w + 0.644, d + 0.451, 3.274, h + 0.584, 0x69_82_76, dull);
    } else {
        box(metal, 0x77_76_75, 0, h - 0.071, 0, w + 0.397, 0.173, d + 0.416);
        box(matte, 0x91_8b_82, 0, h + 0.075, 0, w - 0.963, 0.325, d - 0.972);
    }

    for (const s of sides) {
        pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            let n;

            if (big) {
                n = 16;
            } else if (w > 30) {
                n = 8;
            } else {
                n = w > 14 ? 4 : 3;
            }

            const openings = wide || red || brown;

            let selectedWidth;

            if (openings) {
                selectedWidth = big ? 3.388 : 1.662;
            } else {
                selectedWidth = 0;
            }

            buildElevation(builder, {
                w,
                z: 0.023,
                base: 0.381,
                h: (h - 0.37) / (big ? 2 : 1),
                rows: big ? 2 : 1,
                n,
                width: selectedWidth,
                height: big ? 2.379 : 1.567,
                tile: surface,
                color: tint,
                seed: building.seed + s * 0.231,
            });

            for (let j = 0; j <= n; j++) {
                const x = w * (j / n - 0.5);

                if (big || red) {
                    box(
                        builder.concrete,
                        red ? oxide : 0x9b_89_73,
                        x,
                        h * 0.5,
                        0.111,
                        0.275,
                        h,
                        0.317,
                    );
                }

                if (j > 0 && metalShop && s === 1) {
                    buildShutter(
                        builder,
                        x - (w * 0.5) / n,
                        0.031,
                        4.318,
                        0.107,
                        h - 1.073,
                        j % 3 ? smoke : 0x67_55_4a,
                        j % 3 === 0,
                    );

                    box(
                        builder.lamp,
                        builder.light(0xff_c6_8c),
                        x - (w * 0.5) / n,
                        h - 0.516,
                        0.146,
                        0.694,
                        0.124,
                        0.331,
                    );
                }
            }

            if (w > 19) {
                for (let i = -1; i <= 1; i++) {
                    buildRainPipe(builder, i * w * 0.437, h);
                }
            }

            if (s > 0 && brown) {
                buildShutter(builder, 1.742, 0.142, 1.142, 0.1, 2.212, dull);
            }

            if (s > 0 && !openings && !metalShop) {
                buildShutter(builder, 0.221, 0.1, 4.017, 0.059, h - 0.548, 0x77_50_44, true);
            }
        });

        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            let n;

            if (big) {
                n = 9;
            } else {
                n = d > 11 ? 3 : 2;
            }

            buildElevation(builder, {
                w: d,
                z: 0.047,
                base: 0.429,
                h: (h - 0.419) / (big ? 2 : 1),
                rows: big ? 2 : 1,
                n,
                width: big || red ? 1.173 : 0,
                height: big ? 3.142 : 1.453,
                tile: surface,
                color: tint,
                seed: building.seed,
            });

            if (big) {
                for (let j = 0; j < n; j++) {
                    const x = d * ((j + 0.5) / n - 0.5);

                    for (const k of sides) {
                        box(
                            matte,
                            0x9a_8b_7b,
                            x + 1.351 * k,
                            h * 0.5,
                            0.106,
                            0.315,
                            h + 0.191,
                            0.222,
                        );
                    }

                    box(matte, 0x8b_60_45, x, h - 0.213, 0.144, d / n, 0.275, 0.211);
                }

                box(matte, 0xa3_69_44, 0, h + 0.061, 0.067, d + 0.594, 0.387, 0.284);
                buildShutter(builder, 0, 0.251, 5.226, 0.074, 3.788, 0x52_76_6d);
            }

            if (red) {
                buildShutter(builder, 0, 0.184, 3.391, 0.026, 3.631, 0x76_52_44);
            }
        });
    }
};
