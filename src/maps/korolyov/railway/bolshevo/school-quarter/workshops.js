import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';

const {PI} = Math;
const cold = 0xa7_ad_b3;
const joint = 0x5f_60_62;
const graphite = 0x49_49_50;
const ivory = 0xe6_e1_d6;
const iron = 0x5b_4e_47;
const brick = 0xab_5e_3d;

const buildPanels = (builder, w, d, h, side) => {
    const {box, metal, matte, level, pose} = builder;
    box(matte, cold, 0, h * 0.5 - 0.218, 0, w, h + 0.436, d);
    box(metal, 0x59_61_70, 0, h - 0.508, 0, w + 0.071, 1.044, d + 0.081);
    box(metal, graphite, 0, h + 0.043, 0, w + 0.146, 0.076, d + 0.163);
    box(metal, 0x77_7c_81, 0, h + 0.137, 0, w - 0.208, 0.077, d - 0.195);

    for (let i = 0; i < 4; i++) {
        const span = i % 2 ? d : w;

        pose(0, 0, 0, i * PI * 0.5, () => {
            const z = (i % 2 ? w : d) * 0.5;

            const face = (x, y, width, height) =>
                buildCountryWindow(
                    builder,
                    x,
                    y,
                    z + 0.105,
                    width,
                    height,
                    ivory,
                    width > 2 ? 4 : 2,
                );

            level(166);

            for (let j = 0; j < 13; j++) {
                box(metal, joint, 0, h - (j + 1) * 0.508, z + 0.042, span, 0.016, 0.03);
            }

            const n = Math.max(2, Math.round(span / 1.53));

            for (let j = 1; j < n; j++) {
                box(metal, joint, (j / n - 0.5) * span, h * 0.5, z + 0.044, 0.015, h, 0.033);
            }

            for (const dir of [-1, 1]) {
                const x = dir * (span * 0.5 - 0.511);
                box(metal, iron, x, h + 0.099, z - 0.092, 0.038, 0.481, 0.042);
            }

            level();

            if (i === 0) {
                face(side ? 1.012 : -0.301, h - 2.188, side ? 1.296 : 2.884, 1.198);
                const x = side ? 2.319 : -2.388;
                const y = side ? 4.324 : 0.427;
                box(metal, ivory, x, (y + h) * 0.5, z + 0.157, 0.118, h - y, 0.123);

                builder.rod(
                    metal,
                    ivory,
                    [x, h + 0.011, z - 0.103],
                    [x, h - 0.187, z + 0.127],
                    0.112,
                );
            } else if ((i === 1 && !side) || (i === 3 && side) || i === 2) {
                for (let j = 0; j < n - 1; j++) {
                    const x = ((j - (n - 2) * 0.5) * span) / n;
                    face(x, h - 2.21, 1.024, 1.256);
                    face(x, 1.977, 1.019, 1.312);
                }
            }
        });
    }
};

// справа от выступа панели пока не доходят до двери
export const buildPanelWorkshop = builder => {
    const {pose, box, matte, metal, level} = builder;
    pose(-2.609, 0, 1.19, 0, () => buildPanels(builder, 6.432, 9.563, 7.416, false));
    pose(3.559, 0, 0.54, 0, () => buildPanels(builder, 5.908, 8.266, 6.972, true));

    pose(3.914, 0, -7.03, 0, () => {
        box(matte, cold, 0, 3.319, 0, 5.193, 6.922, 6.911);
        box(metal, graphite, 0, 6.679, 0, 5.427, 0.334, 7.051);

        pose(2.611, 0, 0, -PI * 0.5, () =>
            buildCountryWindow(builder, -1.562, 4.611, 0.01, 1.273, 1.193),
        );
    });

    const z = 4.736;
    box(builder.concrete, 0x92_8e_85, 2.284, 1.779, z, 3.266, 3.771, 0.101);
    box(matte, 0x91_ab_a4, 3.194, 3.502, z + 0.073, 1.664, 0.333, 0.117);
    box(metal, 0x51_43_39, 3.197, 1.729, z + 0.131, 1.261, 3.152, 0.094);
    box(metal, 0x5f_49_45, 3.112, 1.677, z + 0.182, 1.047, 2.971, 0.078);
    level(155);
    box(metal, 0xb5_b0_a1, 3.486, 1.438, z + 0.263, 0.044, 0.311, 0.095);
    box(matte, 0x88_7f_7a, 2.939, 2.812, z + 0.239, 0.303, 0.129, 0.047);

    for (let j = 0; j < 4; j++) {
        box(metal, joint, 2.621 + j * 0.362, 3.537, z + 0.139, 0.012, 0.331, 0.014);
    }

    level();
};

const buildUnfinishedGable = (builder, l, h) => {
    const {box, matte, skin, level} = builder;

    for (const [y, height, tint, tile] of [
        [0, 3.963, 0xb5_ab_96, wallFinish.concrete],
        [3.963, 1.162, brick, wallFinish.brick],
        [5.125, 0.864, 0xbf_b5_a4, wallFinish.silicate],
        [5.989, h - 5.988, brick, wallFinish.brick],
    ]) {
        buildElevation(builder, {w: l, z: 0.072, base: y, h: height, width: 0, tile, color: tint});
    }

    skin(matte, brick, [
        [
            [-l * 0.5, h - 0.056, 0.052],
            [l * 0.5, h - 0.056, 0.052],
        ],
        [
            [-0.012, h + 1.273, 0.052],
            [0.012, h + 1.273, 0.052],
        ],
    ]);

    level(148);

    for (let j = 1; j < 6; j++) {
        box(matte, 0x84_75_64, 0, j * 0.661, 0.083, l, 0.029, 0.027);

        for (let x = -2.886 + (j % 2) * 1.01; x < l * 0.5; x += 2.068) {
            box(matte, 0x84_75_64, x, j * 0.661 - 0.331, 0.083, 0.022, 0.663, 0.031);
        }
    }

    level();
};

export const buildBlueWorkshop = (builder, {w, l, height: h}) => {
    const {box, metal, matte, pose, level} = builder;
    box(matte, 0xad_c2_c8, 0, h * 0.5 - 0.138, 0, w, h + 0.276, l);
    box(builder.concrete, 0x69_62_5b, 0, 0.263, 0, w + 0.173, 0.951, l + 0.188);

    for (const dir of [-1, 1]) {
        pose(0, 0, l * 0.5 * dir, dir > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w,
                z: 0.024,
                base: 0.463,
                h: 3.93,
                width: 0,
                tile: wallFinish.weathered,
                color: 0xb0_c3_c4,
            });

            buildElevation(builder, {
                w,
                z: 0.026,
                base: 4.393,
                h: h - 4.39,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: 0xb6_c4_ca,
            });

            for (const x of [-5.713, -1.586, 2.299, 5.589]) {
                buildCountryWindow(builder, x, 5.704, 0.053, 1.089, 1.338);
            }

            box(builder.concrete, 0x93_9b_95, 0, 4.393, 0.052, w + 0.123, 0.088, 0.145);
            level(171);
            const line = [];

            for (let i = 0; i < 13; i++) {
                line.push([(i / 12 - 0.5) * w, 4.572 - 0.293 * Math.sin((i * PI) / 12), 0.156]);
            }

            builder.line(metal, graphite, line, 0.021, 0.021);
            box(metal, iron, w * 0.5 - 0.218, 4.397, 0.122, 0.193, 0.334, 0.279);
            level();
        });

        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            if (dir < 0) {
                buildUnfinishedGable(builder, l, h);
            } else {
                buildElevation(builder, {
                    w: l,
                    z: 0.043,
                    base: 0.444,
                    h: h - 0.443,
                    width: 0,
                    tile: wallFinish.whiteBrick,
                    color: 0xba_c6_c9,
                });

                box(metal, 0xa9_a7_a4, 0, 1.86, 0.108, 4.699, 3.678, 0.119);
                box(metal, iron, 0, 1.885, 0.184, 0.042, 3.517, 0.088);
                box(metal, 0x80_89_8e, 0, 3.695, 1.117, 5.227, 0.075, 2.421, 0, 0.311);

                for (const s of [-1, 1]) {
                    builder.rod(
                        metal,
                        iron,
                        [s * 2.381, 2.484, 0.082],
                        [s * 2.381, 3.288, 2.171],
                        0.064,
                    );
                }
            }
        });
    }

    buildGabledRoof(builder, w + 0.692, l + 0.636, h, h + 1.354, 0x64_54_55, 0x59_49_46);
};
