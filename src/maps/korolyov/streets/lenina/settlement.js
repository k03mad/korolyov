import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildOfficeLights,
    buildShowcaseBay,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildCargoDoor, buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';

const white = 0xef_e9_dc;
const gray = 0x97_92_8a;
const roof = 0x63_5d_5f;
const brown = 0x3e_33_32;

const {PI} = Math,
    saffron = 0xe6_bf_5f;

const porch = (builder, x, y) => {
    const {box, metal, matte} = builder;
    box(matte, 0xca_c1_ab, x, 1.687, 0.693, 4.212, 3.546, 1.598);
    buildShowcaseBay(builder, x, 1.532, 3.472, y, 6, 4, 1, white, 2.733, 2);
    buildStoop(builder, x, 1.593, 4.137, y, 3, 0.16, 1.041, true);

    for (const s of [-1, 1]) {
        box(metal, white, x + s * 1.98, 1.694, 1.547, 0.252, 3.379, 0.269);

        box(
            builder.lamp,
            builder.light(0xff_e6_c6),
            x + s * 1.579,
            2.72,
            1.707,
            0.171,
            0.312,
            0.158,
        );
    }

    box(metal, gray, x, 3.386, 0.981, 4.821, 0.229, 2.193, 0, 0.112);
    box(metal, white, x, 3.323, 2.133, 4.865, 0.274, 0.236);
};

// жёлтые простенки между рустами и четыре слуховых окна на мансарде
export const buildDreamHotel = (builder, building) => {
    const {box, matte, metal} = builder;
    const top = 8.743;

    buildArcadeShell(builder, corners(building, builder.f), top, saffron, (k, w) => {
        const long = k % 2 === 0;
        const n = long ? 11 : 3;

        buildElevation(builder, {
            w,
            n,
            base: 0.472,
            h: 3.629,
            rows: 2,
            z: 0.037,
            tile: wallFinish.render,
            kind: wallStyle.sash,
            color: 0xeb_ca_6d,
            width: 1.415,
            height: 1.923,
            seed: 0.536 + k * 0.231,
        });

        box(builder.concrete, 0x80_6d_5d, 0, 0.111, 0.042, w, 0.761, 0.212);
        box(matte, white, 0, 8.088, 0.095, w + 0.318, 0.923, 0.265);
        box(matte, white, 0, 7.596, 0.102, w + 0.361, 0.189, 0.381);

        for (let i = 0; i < n; i++) {
            const x = w * ((i + 0.5) / n - 0.5);

            for (let j = 0; j < 2; j++) {
                const y = 0.459 + (j + 0.5) * 3.63;
                box(matte, white, x, y - 1.001, 0.168, 1.691, 0.117, 0.323);
                box(matte, white, x, y + 1.013, 0.111, 1.534, 0.142, 0.156);
                box(matte, white, x, y + 1.114, 0.161, 0.297, 0.328, 0.255);
            }
        }

        for (const s of [-1, 1]) {
            const x = (w * 0.5 - 0.416) * s;
            box(builder.concrete, 0x9f_90_7c, x, 4.097, 0.103, 1.054, 8.136, 0.186);
            builder.level(444);

            for (let j = 0; j < 15; j++) {
                box(matte, white, x, 0.721 + j * 0.483, 0.196, 1.033, 0.442, 0.316);
            }

            builder.level();

            if (long) {
                const door = s * 10.177;
                box(matte, white, door, 4.268, 0.091, 4.574, 8.66, 0.643);
                box(matte, 0xea_ce_7b, door, 4.054, 0.191, 3.027, 7.24, 0.511);
                buildOfficeLights(builder, door, 0.498, 3, 3.542, 0.704, 3.537, white);
                box(metal, white, door, 5.118, 0.644, 2.103, 0.079, 0.102);
                porch(builder, door, 0.455);
            }

            buildRainPipe(builder, s * (w * 0.5 - 1.021), 8.733, 0.352);
        }

        if (!long) {
            buildOfficeLights(builder, 0.031, 0.226, 3, 3.117, 0.681, 3.9, white);
            box(metal, white, 0.034, 4.815, 0.336, 2.098, 0.089, 0.079);
        }
    });

    buildHippedRoof(builder, 36.73, 10.321, top, {
        hip: 3.168,
        lift: 3.837,
        guards: false,
        tint: roof,
        flues: 2,
        flue: brown,
    });

    for (const s of [-1, 1]) {
        builder.pose(0, 0, s * 4.251, s === 1 ? 0 : PI, () => {
            for (const x of [-12.746, -6.926, -0.119, 6.928, 12.746]) {
                box(metal, roof, x, 9.495, -0.857, 3.013, 2.284, 2.026);
                box(matte, saffron, x, 9.799, 0.093, 2.588, 1.885, 0.156);
                buildOfficeLights(builder, x, 0.187, 2, 9.111, 0.822, 1.538);
                box(metal, roof, x, 10.936, -1.297, 3.245, 0.213, 3.558, 0, 0.147);
            }
        });
    }
};

// три дома посёлка с разной обшивкой, пристройками и двускатными крышами
export const buildLeninaSettlementHouse = (builder, building) => {
    const {box, metal, matte} = builder;
    const restored = building.id === 1699;
    const ash = building.id === 1682;

    let color;

    if (restored) {
        color = 0xd8_bc_8e;
    } else {
        color = ash ? 0x89_66_50 : 0xa5_9a_7d;
    }

    const edge = restored ? 0xe0_a1_2a : 0xdf_d7_bd;

    let cap;

    if (restored) {
        cap = 0x50_3b_3d;
    } else {
        cap = ash ? 0x71_64_63 : 0x66_59_54;
    }

    const top = 3.696;
    const peak = 6.112;

    buildArcadeShell(builder, corners(building, builder.f), top, color, (k, w) => {
        const narrow = w < 14;
        const n = narrow ? 3 : 8;

        buildElevation(builder, {
            w,
            n,
            h: 3.388,
            width: 1.388,
            height: 1.806,
            base: 0.349,
            z: 0.076,
            color,
            kind: wallStyle.sash,
            tile: restored ? wallFinish.siding : wallFinish.timber,
            seed: 0.391 + k * 0.541,
        });

        for (let j = 0; j < n; j++) {
            const x = ((j + 0.5 - n * 0.5) * w) / n;
            box(matte, edge, x, 3.016, 0.156, 1.761, 0.167, 0.279);
            box(matte, edge, x, 1.071, 0.143, 1.641, 0.126, 0.136);

            for (const s of [-1, 1]) {
                box(matte, edge, x + s * 0.756, 2.037, 0.122, 0.139, 1.976, 0.146);
            }
        }

        for (const s of [-1, 1]) {
            box(matte, cap, (w * 0.5 - 0.038) * s, 1.717, 0.097, 0.171, 3.864, 0.214);

            if (!narrow) {
                buildRainPipe(builder, s * (w * 0.5 - 0.637), top, 0.23);
            }
        }

        if (narrow) {
            builder.skin(matte, brown, [
                [
                    [-w * 0.53, top - 0.193, 0.091],
                    [w * 0.53, top - 0.193, 0.091],
                ],
                [
                    [-0.001, peak, 0.091],
                    [0.001, peak, 0.091],
                ],
            ]);

            box(matte, 0x34_2c_28, 0, 4.416, 0.171, 1.159, 0.855, 0.172);

            for (let j = 0; j < 4; j++) {
                box(matte, cap, 0, 4.108 + 0.174 * j, 0.244, 1.143, 0.136, 0.092);
            }
        } else {
            const door = restored ? 4.372 : -6.328;
            box(matte, color, door, 1.286, 0.854, 4.233, 3.438, 2.104);
            buildShowcaseBay(builder, door, 1.958, 1.57, 0.428, 6, 1, 0, brown, 2.406);
            buildStoop(builder, door, 1.979, 2.324, 0.428, 3);
            box(metal, cap, door, 3.388, 0.974, 4.85, 0.191, 2.743, 0, 0.243);
        }
    });

    buildGabledRoof(builder, 26.396, 13.027, top, peak, cap, cap, false);

    for (const s of [-1, 1]) {
        box(matte, 0x93_57_46, s * 6.828, 5.63, s * 0.619, 0.674, 2.446, 0.671);
        box(matte, gray, s * 6.828, 6.818, s * 0.619, 0.788, 0.206, 0.792);
    }
};

export const buildLeninaBrickSubstation = (builder, building) => {
    const {box, metal} = builder;
    const cap = 3.439;

    buildArcadeShell(builder, corners(building, builder.f), cap, 0xb6_8b_68, (k, w) => {
        buildElevation(builder, {
            w,
            h: cap,
            n: 1,
            z: 0.035,
            width: 0,
            tile: wallFinish.whiteBrick,
            color: 0xb9_93_77,
        });

        box(metal, gray, 0, cap, 0.015, w + 0.206, 0.216, 0.329);

        if (w > 6.04 && k < 3) {
            buildCargoDoor(builder, 0, 0.136, 3.028, 0.137, 2.717, 0x61_6d_75, false);
            builder.panel(builder.letters('⚠'), 0xff_cf_3c, 0.652, 1.825, 0.348, 0.377, 0.317);
        } else {
            box(metal, brown, 0, 2.464, 0.096, 2.278, 0.723, 0.158);

            for (let i = 0; i < 6; i++) {
                box(metal, gray, 0, 2.192 + i * 0.11, 0.169, 2.231, 0.055, 0.163, 0, 0.221);
            }
        }
    });
};
