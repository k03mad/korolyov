import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {lattice} from '../../../../city/architecture/post-office-entrance.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const lemon = 0xe6_cf_67;
const cream = 0xe6_e3_d9;
const zinc = 0x86_90_99;
const iron = 0x48_4d_4c;
const avocado = 0xb0_c3_24;
const base = 0xc4_6f_6b;

// corrugated roofs of the low shop and the transverse clerestory over the entrance
const buildGable = (builder, w, d, lo, rise) => {
    const {box, metal, matte, skin, level} = builder;
    const span = d * 0.5 + 0.436;
    const slope = Math.atan2(rise, span);
    const length = Math.hypot(span, rise);
    const high = lo + rise;

    for (const s of [-1, 1]) {
        const x = s * w * 0.5;
        const z = s * span * 0.5;

        skin(
            matte,
            lemon,
            [
                [
                    [x, lo - 0.121, -span + 0.328],
                    [x, lo - 0.121, span - 0.328],
                ],
                [
                    [x, high - 0.037, -0.006],
                    [x, high - 0.037, 0.006],
                ],
            ],
            s > 0,
        );

        box(metal, zinc, 0, lo + rise * 0.5, z, w + 0.817, 0.132, length + 0.11, 0, s * slope);
        box(metal, cream, 0, lo - 0.045, s * span, w + 0.811, 0.157, 0.102);

        for (const end of [-1, 1]) {
            box(
                metal,
                cream,
                end * (w * 0.5 + 0.386),
                lo + rise * 0.5 - 0.056,
                z,
                0.127,
                0.201,
                length + 0.153,
                0,
                s * slope,
            );
        }

        level(161);

        for (let u = -w * 0.5 - 0.288; u < w * 0.5 + 0.342; u += 0.219) {
            box(
                metal,
                0xa0_aa_ad,
                u,
                lo + rise * 0.5 + 0.073,
                z,
                0.037,
                0.047,
                length + 0.051,
                0,
                s * slope,
            );
        }

        level();
    }

    box(metal, 0x68_75_82, 0, high + 0.075, 0, w + 0.957, 0.112, 0.171);
};

const buildRoofSign = builder => {
    const {box, metal} = builder;

    // empty supports continue to the left of the surviving lettering
    for (const x of [-9.014, -6.852, -4.695, -2.588, -0.518, 1.552]) {
        box(metal, iron, x, 3.713, 3.494, 0.052, 1.153, 0.049);
        builder.rod(metal, zinc, [x, 4.057, 3.493], [x, 3.717, 2.351], 0.045);
    }

    for (const y of [3.839, 4.243]) {
        box(metal, y > 4 ? zinc : iron, -3.768, y, 3.528, 10.869, 0.062, 0.047);
    }

    buildChannelLetters(
        builder,
        'АВОКАДО',
        -1.154,
        4.014,
        3.607,
        4.246,
        0.662,
        avocado,
        0x6a_83_27,
    );

    builder.orb(metal, 0xa9_ce_4b, 1.479, 4.04, 3.631, 0.409, 0.424, 0.085, 14);
    builder.panel(builder.letters('24'), 0x25_65_36, 1.478, 4.053, 3.738, 0.508, 0.464);
};

const buildShutteredWindow = builder => {
    const {box, metal, matte} = builder;

    buildShopBay(builder, -6.545, 0.108, 6.019, 0.238, 2.534, {
        id: 17,
        n: 6,
        frame: iron,
        sill: 0.078,
    });

    for (let i = 0; i < 4; i++) {
        const x = -8.799 + 1.505 * i;

        box(
            matte,
            [0xab_7b_43, 0xac_7c_48, 0xb0_82_48, 0xa8_79_44][i],
            x,
            1.354,
            0.277,
            1.497,
            2.08,
            0.078,
        );

        builder.level(85);

        for (let j = 0; j < 20; j++) {
            box(
                matte,
                j % 2 ? 0xa2_71_40 : 0xbc_8b_52,
                x + 0.655 * Math.sin(13 * j + 7 * i),
                0.411 + ((j * 7 + i) % 20) * 0.097,
                0.319,
                0.121,
                0.026,
                0.008,
                0,
                0,
                Math.sin(j * 23 + 3 * i),
            );
        }

        builder.level();
    }

    box(metal, iron, -6.523, 2.802, 0.252, 6.158, 0.085, 0.133);
    box(metal, 0x79_58_3f, -6.583, 0.289, 0.332, 6.071, 0.177, 0.274);
};

const buildGrilles = (builder, x, w, sill) => {
    buildShopBay(builder, x, 0.113, w, 0.221, 2.555, {
        id: 17,
        n: Math.round(w / 0.834),
        frame: cream,
        sill,
    });

    lattice(builder, x, 1.508 + sill * 0.5, 0.249, w - 0.042, 2.46 - sill, cream, true);
};

export const buildAvocadoShop = (builder, building) => {
    const {box, metal, matte} = builder;

    buildArcadeShell(builder, corners(building, builder.f), 3.213, lemon, (k, w) => {
        box(matte, base, 0, -0.013, 0.071, w + 0.042, 0.654, 0.119);

        if (k === 0) {
            box(metal, 0x1e_80_88, -0.627, 1.263, 0.113, 2.204, 2.547, 0.174);
            box(metal, 0x25_57_62, -0.498, 1.218, 0.203, 0.044, 2.382, 0.052);
            box(metal, 0x69_73_6d, -0.627, 2.646, 0.419, 2.551, 0.108, 0.947, 0, 0.319);

            buildShopBay(builder, 2.972, 0.101, 1.636, 0.159, 2.523, {
                id: 17,
                n: 2,
                frame: cream,
                sill: 0.035,
            });
        } else if (k === 2) {
            buildGrilles(builder, -2.54, 3.523, 0.026);
        } else if (k === 3) {
            buildShutteredWindow(builder);
            buildGrilles(builder, -2.725, 1.491, 1.987);
            buildGrilles(builder, -1.265, 1.253, 0.034);
            buildGrilles(builder, 0.152, 1.529, 0.535);
            buildGrilles(builder, 1.648, 1.318, 0.038);
            buildGrilles(builder, 3.674, 2.667, 0.517);
            buildAirConditioner(builder, 4.363, 3.225, 0.283);
            box(matte, 0xca_ae_41, 7.089, 1.417, 0.109, 3.236, 2.772, 0.182);

            buildShopBay(builder, 7.09, 0.255, 2.638, 0.12, 2.51, {
                id: 17,
                n: 3,
                door: 1,
                leaves: 1,
                frame: 0xe6_c9_46,
                sill: 0.086,
            });

            box(metal, zinc, 7.07, 2.924, 0.59, 3.746, 0.143, 1.306, 0, 0.293);
            box(matte, 0x83_76_65, 7.022, 0.025, 0.386, 3.373, 0.217, 1.562);

            for (const x of [-8.463, -3.697, 0.297, 7.232]) {
                buildEntryLights(builder, x, 2.972, 0.244, 0.63, 1);
            }
        }
    });

    builder.pose(-3.002, 0, 0.002, 0, () => buildGable(builder, 14.921, 9.685, 3.092, 1.352));
    box(matte, lemon, 6.816, 3.552, -0.102, 7.21, 1.236, 9.154);

    for (const s of [-1, 1]) {
        builder.pose(6.816, 0, -0.102 + s * 4.576, s === 1 ? 0 : Math.PI, () => {
            buildShopBay(builder, -0.873, 0.056, 4.563, 3.588, 0.537, {
                id: 17,
                n: 4,
                sill: 0.033,
                frame: cream,
                transom: 0,
            });
        });
    }

    builder.pose(6.816, 0, -0.102, Math.PI * 0.5, () =>
        buildGable(builder, 9.204, 7.217, 4.135, 1.205),
    );

    buildRoofSign(builder);
};
