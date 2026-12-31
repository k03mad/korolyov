import {
    addAddressPlate,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    wallFinish,
    wallStyle,
    buildElevation,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildStoop,
    buildAirConditioner,
    buildEntryLights,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {casements, tracedWalls} from '../../../buildings/facades/civic-facades.js';

const cream = 0xf5_df_aa,
    plinth = 0x9b_76_63,
    red = 0xb5_47_2f,
    white = 0xf6_f0_de;

const awnings = (builder, w, base, rows) => {
    const {box, metal, matte} = builder;
    const n = Math.max(2, Math.round(w / 2.769));
    const dx = w / n;

    buildElevation(builder, {
        x: 0,
        z: 0.056,
        w,
        base,
        n,
        h: 3.391,
        rows,
        width: 1.291,
        height: 1.559,
        tile: wallFinish.siding,
        kind: wallStyle.flat,
        color: cream,
        seed: 1.711,
    });

    const y = base + 3.391 * rows;
    box(metal, 0x84_2a_23, 0, y, 0.154, w + 0.125, 0.217, 0.462);

    for (let i = 0; i < n; i++) {
        const x = (i + 0.5 - n * 0.5) * dx;

        if (i % 2 === 0) {
            box(
                metal,
                white,
                x - dx * 0.465,
                base + rows * 1.644,
                0.129,
                0.079,
                3.376 * rows,
                0.071,
            );
        }

        box(matte, white, x - 0.779, y - 1.339, 0.584, 0.127, 2.585, 1.179);
        box(matte, white, x + 0.779, y - 1.339, 0.584, 0.127, 2.585, 1.179);
        box(metal, white, x, y - 2.598, 0.617, 1.654, 0.136, 1.359);
        box(metal, red, x, y - 1.306, 0.932, 1.786, 2.847, 0.125, 0, 0.345);
        box(metal, 0x7d_35_2b, x, y - 2.632, 1.367, 1.776, 0.119, 0.095);

        if (i % 4 === 2) {
            buildAirConditioner(builder, x - dx * 0.492, y - 4.401, 0.14);
        }
    }
};

const officeDoor = builder => {
    const {box, metal, matte, panel, letters} = builder;
    box(matte, cream, 0, 1.444, 0.115, 3.269, 4.161, 0.341);

    buildShopBay(builder, -0.422, 0.308, 1.457, 0.161, 2.423, {
        n: 2,
        id: 3,
        door: 0,
        leaves: 2,
        frame: white,
        sill: 0.093,
    });

    buildEntryLights(builder, -0.421, 2.784, 0.415, 1.466, 1);
    buildStoop(builder, -0.422, 0.248, 2.238, 0.17, 1);
    addAddressPlate(builder, 'Советская', '33', 0.525, 2.985, 0.295);
    box(metal, 0xe6_db_ca, 0.946, 1.996, 0.309, 0.594, 0.469, 0.091);
    panel(letters('ИЗОПОЛ+'), 0xa1_30_22, 0.943, 2.086, 0.358, 0.524, 0.123);

    for (let i = 0; i < 3; i++) {
        box(metal, 0x66_58_54, 0.947, 1.981 - i * 0.064, 0.358, 0.414 - i * 0.037, 0.017, 0.011);
    }

    builder.pose(0, 0, -7.889, -Math.PI / 2, () =>
        buildHippedRoof(builder, 16.297, 3.682, 3.311, {
            lift: 1.134,
            hip: 2.357,
            tint: 0x81_3e_34,
            flues: 0,
            guards: false,
        }),
    );
};

const frontage = (builder, i, w) => {
    const {box, metal, glass, matte, drum, rod} = builder;

    if (i === 7) {
        officeDoor(builder);
        return;
    }

    box(matte, plinth, 0, 0.161, 0.011, w + 0.033, 2.174, 0.162);

    if (i === 6 || i === 5) {
        box(matte, cream, 0, 1.977, 0.079, w, 2.831, 0.072);
        const n = Math.round(w / 2.661);

        for (let j = 0; j < n; j++) {
            const x = ((j + 0.5) / n - 0.5) * w;
            box(metal, white, x, 2.021, 0.126, 1.226, 1.643, 0.083);
            box(glass, 0x47_4f_56, x, 2.051, 0.181, 1.087, 1.459, 0.046);
            box(metal, white, x, 2.061, 0.209, 0.049, 1.43, 0.028);
        }

        return;
    }

    const cut = 1.13;
    awnings(builder, w, cut, 3);

    if (i === 4) {
        buildRainPipe(builder, -w * 0.447, 11.315, 0.263);

        for (let j = 0; j < 12; j++) {
            const x = ((j - 5.5) * w) / 12;
            const y = builder.ground(0, 0);

            if (j % 2 === 0) {
                box(matte, white, x, 0.467, 0.133, 1.316, 0.577, 0.087);
                box(glass, 0x54_54_50, x, 0.463, 0.183, 1.162, 0.48, 0.054);
            }

            drum(metal, 0xbf_b3_a1, x, y + 0.247, 0.764, 0.045, 0.895);
            drum(metal, red, x, y + 0.605, 0.764, 0.052, 0.179);

            if (j > 0) {
                const step = w / 12;

                rod(
                    metal,
                    0x58_45_39,
                    [x - step, y + 0.559, 0.764],
                    [x - step / 2, y + 0.316, 0.744],
                    0.017,
                );

                rod(
                    metal,
                    0x58_45_39,
                    [x - step / 2, y + 0.316, 0.744],
                    [x, y + 0.559, 0.764],
                    0.017,
                );
            }
        }
    }
};

export const buildTrainingCentre = (builder, b) => {
    const {box, metal, concrete} = builder;
    const corners = b.loops[0];
    const main = [...corners.slice(0, 12), ...corners.slice(16)];
    const lobby = corners.slice(10, 18);

    tracedWalls(builder, {loops: [lobby]}, 3.28, cream, (i, w) => {
        if (i < 3) {
            frontage(builder, i + 5, w);
        }
    });

    tracedWalls(builder, {loops: [main]}, b.height, cream, (index, w) => {
        const i = index < 5 ? index : Math.max(index + 2, 8);

        if (i >= 4 && i <= 8) {
            frontage(builder, i, w);
        } else if (i === 3) {
            casements(builder, 0, 0.097, w, 3, {
                n: 1,
                width: 3.298,
                height: 2.682,
                base: 0.863,
                h: 3.423,
                tint: 0xe9_e5_d7,
                tile: wallFinish.whiteBrick,
                pipe: true,
            });

            box(concrete, 0xde_db_c8, 0, 1.812, 0.196, w, 4.38, 0.108);

            for (const s of [-1, 1]) {
                box(metal, 0x48_35_34, s * 0.916, 1.708, 0.254, 1.817, 3.898, 0.108);
            }

            buildAirConditioner(builder, 6.186, 4.63, 0.204);
        } else if (w > 3.397) {
            casements(builder, 0, 0.053, w, 3, {
                base: 0.944,
                h: 3.437,
                tile: wallFinish.whiteBrick,
                width: 1.576,
                tint: 0xe8_e2_d2,
                pipe: w > 15,
            });
        }
    });
};

// the upper storeys span the service entrance to the mill yard
export const buildFactoryArch = builder => {
    const {box, matte, metal} = builder;
    box(matte, 0xe3_cd_ab, 0, 7.827, 0, 17.711, 7.009, 6.769);
    box(matte, 0xe6_dd_c9, -1.364, 1.768, 0, 1.217, 5.163, 6.739);
    box(matte, 0xdd_d5_bb, -8.477, 1.767, 0, 1.096, 5.275, 6.764);
    box(matte, 0xe3_d3_b3, 8.314, 1.758, 0, 1.158, 5.291, 6.749);
    box(metal, 0x6f_3c_33, 0, 11.389, 0, 17.826, 0.181, 7.12);

    for (const s of [-1, 1]) {
        builder.pose(0, 0, s * 3.395, s < 0 ? Math.PI : 0, () => {
            if (s > 0) {
                awnings(builder, 17.392, 4.457, 2);
            } else {
                casements(builder, 0, 0.058, 17.595, 2, {
                    base: 4.418,
                    h: 3.411,
                    plinth: false,
                    tile: wallFinish.siding,
                    tint: cream,
                });
            }

            box(metal, white, 0, 4.403, 0.004, 17.71, 0.149, 0.309);
        });
    }
};
