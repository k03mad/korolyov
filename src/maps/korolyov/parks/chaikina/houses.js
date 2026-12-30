import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';

const {PI} = Math,
    sides = [-1, 1];

const slate = 0x46_50_59;
const bark = 0x54_42_38;
const cream = 0xe7_d9_bb;
const zinc = 0xa9_ae_ad;

const gable = (builder, w, d, y, h, colour, tile = 0x5c_67_64) => {
    const {box, metal} = builder;

    for (const s of sides) {
        builder.pose(0, y, 0, s === 1 ? 0 : PI, () => {
            builder.skin(builder.matte, colour, [
                [
                    [-w * 0.5, 0, d * 0.5],
                    [w * 0.5, 0, d * 0.5],
                ],
                [
                    [0, h, d * 0.5],
                    [0, h, d * 0.5],
                ],
            ]);

            for (const side of sides) {
                builder.rod(
                    metal,
                    slate,
                    [0, h + 0.04, d * 0.5 + 0.321],
                    [side * (w * 0.5 + 0.415), -0.151, d * 0.5 + 0.321],
                    0.143,
                    0.216,
                );
            }
        });

        const angle = Math.atan2(h, w * 0.5);

        box(
            metal,
            tile,
            s * (w * 0.25 + 0.148),
            y + h * 0.5 - 0.062,
            0,
            Math.hypot(w * 0.5, h) + 0.587,
            0.136,
            d + 0.787,
            0,
            0,
            -angle * s,
        );

        box(metal, slate, s * (w * 0.5 + 0.368), y - 0.195, 0, 0.191, 0.157, d + 0.851);
    }

    box(metal, slate, 0, y + h, 0, 0.173, 0.172, d + 0.756);
};

export const buildChaikinaChalet = (builder, building) => {
    const {box, metal} = builder;

    const {w} = building,
        d = building.l;

    box(builder.matte, 0xbf_60_3f, 0, 2.973, -0.19, w, 6.807, d);

    buildHippedRoof(builder, w, d, 6.291, {
        hip: 1.75,
        lift: 2.556,
        tint: 0x61_77_70,
        flues: 1,
        guards: false,
    });

    for (const s of sides) {
        builder.pose(0, 0, -0.191 + s * d * 0.5, s === 1 ? 0 : PI, () => {
            buildElevation(builder, {
                w,
                n: 6,
                rows: 2,
                z: 0.064,
                h: 3.021,
                base: 0.231,
                width: 1.438,
                height: 1.829,
                color: 0xca_71_3f,
                kind: wallStyle.sash,
                tile: wallFinish.clinker,
                seed: s + 5.733,
            });
        });
    }

    // light gable, the smaller blue shed and the orange brick extension make up one gate frontage
    builder.pose(-3.917, 0, 7.416, 0, () => {
        box(builder.matte, cream, 0, 2.967, 0, 8.993, 6.55, 9.061);
        gable(builder, 8.986, 9.063, 6.233, 3.012, cream, 0x53_54_56);

        for (const s of sides) {
            builder.pose(0, 0, s * 4.548, s === 1 ? 0 : PI, () => {
                buildElevation(builder, {
                    w: 8.983,
                    h: 2.941,
                    base: 0.311,
                    n: 2,
                    rows: 2,
                    z: 0.011,
                    width: 1.729,
                    height: 1.461,
                    color: cream,
                    tile: wallFinish.siding,
                    kind: wallStyle.retrofit,
                    seed: 0.319,
                });

                box(metal, bark, 0, 7.037, 0.046, 2.538, 1.22, 0.117);

                for (let i = -1; i <= 1; i++) {
                    box(builder.glass, 0x36_44_57, i * 0.798, 7.052, 0.137, 0.713, 1.017, 0.12);
                }

                box(metal, bark, 0, 7.338, 0.181, 2.552, 0.08, 0.063);

                if (s === 1) {
                    addAddressPlate(builder, 'Лизы Чайкиной', '38', 3.298, 3.048, 0.163);
                }
            });

            builder.pose(s * 4.501, 0, 0, -s * PI * 0.5, () => {
                buildElevation(builder, {
                    w: 9.066,
                    n: 2,
                    rows: 2,
                    h: 2.953,
                    z: 0.043,
                    base: 0.313,
                    width: 1.676,
                    height: 1.628,
                    color: cream,
                    tile: wallFinish.siding,
                    kind: wallStyle.sash,
                    seed: 4.162,
                });

                buildRainPipe(builder, 4.323, 6.319, 0.148);
            });
        }
    });

    builder.pose(6.139, 0, 8.629, 0.061, () => {
        box(builder.matte, 0x46_7c_93, 0, 1.788, 0, 5.992, 4.283, 7.184);
        gable(builder, 5.992, 7.184, 3.928, 1.385, 0x44_7f_98);

        const mural = builder.graphic('lilies-38', 446, 246, ctx => {
            ctx.fillStyle = '#538ca2';
            ctx.fillRect(0, 0, 446, 246);

            for (let j = 0; j < 12; j++) {
                const x = 39 + j * 33,
                    y = 42 + 65 * Math.sin(j * 3.638) * 0.44;

                ctx.beginPath();
                ctx.strokeStyle = '#7d9149';
                ctx.lineWidth = 7;
                ctx.moveTo(x, 246);
                ctx.quadraticCurveTo(x - 25, 148, x, y);
                ctx.stroke();
                ctx.fillStyle = j % 3 === 0 ? '#ab7156' : '#b58959';

                for (let i = 0; i < 5; i++) {
                    const a = (i * 2 * PI) / 5;
                    ctx.beginPath();
                    ctx.ellipse(x + Math.cos(a) * 11, y + Math.sin(a) * 11, 13, 5, a, 0, PI * 2);
                    ctx.fill();
                }
            }
        });

        builder.panel(mural, 0xff_ff_ff, 0, 2.247, 3.607, 5.967, 3.277);

        for (const s of sides) {
            builder.pose(s * 2.995, 0, 0, -s * PI * 0.5, () => {
                buildElevation(builder, {
                    w: 7.171,
                    z: 0.025,
                    n: 2,
                    base: 0.328,
                    h: 3.567,
                    width: 1.024,
                    height: 1.447,
                    color: 0x51_89_9b,
                    tile: wallFinish.painted,
                    kind: wallStyle.sash,
                });
            });
        }
    });
};

export const buildChaikinaGarage = (builder, building) => {
    const {box, metal, matte} = builder;
    box(matte, 0x76_7a_7b, 0, 1.189, 0, building.w, 3.275, building.l);

    buildHippedRoof(builder, building.w, building.l, 2.771, {
        flues: 0,
        hip: 1.51,
        lift: 1.117,
        tint: 0x42_60_59,
        guards: false,
    });

    for (const s of sides) {
        builder.pose(0, 0, s * building.l * 0.5, s === 1 ? 0 : PI, () => {
            box(metal, 0x60_70_67, 0, 1.379, 0.083, building.w + 0.314, 2.711, 0.176);

            for (let i = -14; i <= 14; i++) {
                box(metal, 0x71_81_74, i * 0.492, 1.377, 0.176, 0.045, 2.599, 0.058);
            }
        });
    }
};

export const buildChaikinaGatehouse = builder => {
    const {box, matte, metal} = builder;
    box(matte, 0x8e_48_2c, 0, 1.391, -3.268, 7.899, 3.367, 6.523);
    gable(builder, 7.899, 6.531, 3.052, 1.059, 0x97_4f_35, 0x50_50_54);

    for (const x of [-1.912, 1.912]) {
        box(metal, bark, x, 1.203, 0.107, 3.452, 2.912, 0.15);

        for (let k = 0; k < 11; k++) {
            box(
                metal,
                k % 2 ? 0x52_43_38 : 0x56_49_3f,
                x,
                0.116 + 0.236 * k,
                0.217,
                3.28,
                0.219,
                0.078,
            );
        }

        box(metal, zinc, x - 1.355, 0.916, 0.262, 0.241, 0.046, 0.054);
    }

    for (const x of [-3.75, 0, 3.75]) {
        for (let i = 0; i < 15; i++) {
            box(matte, 0x9c_5e_36, x, 0.108 + i * 0.196, 0.096, 0.337, 0.186, 0.17);
        }
    }
};
