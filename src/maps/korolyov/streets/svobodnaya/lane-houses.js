import {wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {
    buildCountryHouse,
    buildCountryWindow,
    getCountryFront,
} from '../../../../city/architecture/country-house.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';
import {tracedWalls, casements} from '../../buildings/facades/civic-facades.js';

import {countryHouses} from './houses.js';
import {registerLaneFences} from './lane-fences.js';

const {PI} = Math;

const dormer = (builder, x, y, z, w, depth, tone, roof) => {
    const {box, matte} = builder;
    box(matte, tone, x, y + 0.764, z - depth / 2, w, 1.874, depth);
    gabled(builder, x, y + 1.686, z, w, depth, 1.219, tone, roof, 0xf2_e7_ce);
    buildCountryWindow(builder, x, y + 0.845, z, 1.485, 1.125);
};

const buildGardenHouse = (builder, b, style) => {
    const {w, d} = getCountryFront(b, style.turn);
    const {box, matte, pose} = builder;
    buildCountryHouse(builder, b, style);

    if (b.id === 15_126) {
        const roof = [
            [2.153, 5.384],
            [7.54, 2.786],
        ];

        for (const z of [1.667, 3.737]) {
            builder.skin(
                matte,
                0xca_83_39,
                [
                    [
                        [2.153, 2.493, z],
                        [7.54, 2.493, z],
                    ],
                    roof.map(([x, y]) => [x, y, z]),
                ],
                false,
            );
        }

        box(builder.metal, style.roof, 4.846, 4.102, 2.749, 6.314, 0.154, 2.592, 0, 0, -0.449);

        for (let i = 0; i < 5; i++) {
            box(matte, 0x71_62_4c, -1.471, 5.941 + i * 0.061, d / 2 + 0.123, 0.552, 0.023, 0.078);
        }

        dormer(builder, -1.471, 4.071, d / 2 + 0.077, 4.231, 3.588, 0xc0_7b_38, style.roof);
        box(builder.metal, 0xb7_b8_b4, 0, 3.497, d / 2 + 0.396, w + 0.739, 0.106, 1.127, 0, 0.254);
        box(matte, 0xc5_80_3a, 0, 3.193, d / 2 + 0.071, w, 0.631, 0.221);
    } else if (b.id === 8458) {
        for (const x of [-2.827, 2.827]) {
            dormer(builder, x, 5.551, d / 2 + 0.26, 3.726, 3.633, 0xb6_7a_5f, style.roof);
        }

        gabled(builder, 0, 2.754, d / 2 + 1.518, 2.943, 1.649, 1.221, 0xab_70_58, style.roof);

        for (const x of [-1.251, 1.251]) {
            box(matte, 0xf0_de_cb, x, 1.388, d / 2 + 1.227, 0.289, 2.753, 0.29);
        }
    } else if (b.id === 8459) {
        box(builder.metal, 0xc0_bc_ad, 0, 3.024, d / 2 + 0.363, w + 1.418, 0.102, 1.428, 0, 0.306);
        box(matte, style.color, 0, 2.847, d / 2 + 0.112, w + 0.831, 0.419, 0.211);
    } else if (b.id === 8465) {
        pose(-w / 2, 0, 0, PI / 2, () => {
            builder.pose(
                0,
                4.793,
                0.061,
                0,
                () => {
                    builder.drum(matte, 0xf5_ee_e0, 0, 0, 0, 0.574, 0.113, 0.574, 8);
                    builder.drum(builder.glass, 0x3e_4d_51, 0, 0.074, 0, 0.425, 0.086, 0.425, 8);
                },
                1,
                PI / 2,
            );

            box(matte, 0xf5_ee_e0, 0, 4.793, 0.212, 0.058, 0.941, 0.087);
            box(matte, 0xf5_ee_e0, 0, 4.793, 0.212, 0.941, 0.058, 0.087);
            builder.orb(matte, 0xe4_e0_d7, 1.441, 4.336, 0.288, 0.311, 0.337, 0.079, 12);

            builder.rod(
                builder.metal,
                0x79_76_66,
                [1.441, 4.151, 0.29],
                [1.458, 3.886, 0.054],
                0.048,
            );
        });
    } else if (b.id === 15_131) {
        box(matte, 0x79_4a_37, 1.061, 5.434, d / 2 + 0.059, 2.238, 0.548, 0.113);
        box(builder.glass, 0xb3_c7_cd, 1.061, 5.434, d / 2 + 0.133, 2.044, 0.369, 0.062);
    } else if (b.id === 8649) {
        gabled(
            builder,
            0,
            4.697,
            d / 2 + 0.272,
            3.517,
            2.811,
            1.873,
            0xc3_a9_79,
            style.roof,
            style.trim,
        );

        buildCountryWindow(builder, 0, 4.699, d / 2 + 0.314, 1.327, 1.493);
    }
};

const countryWings = (builder, b) => {
    const east = b.id === 8647;
    const wall = east ? 0xab_a5_94 : 0xe5_d8_b7;
    const tint = east ? 0x75_73_6c : 0x8c_94_93;

    tracedWalls(builder, b, b.height, wall, (i, w) => {
        casements(builder, 0, 0.053, w, 2, {
            n: Math.max(1, Math.floor(w / 3.711)),
            h: 2.813,
            height: 1.425,
            width: 1.387,
            base: 0.512,
            tint: wall,
            pipe: i % 2 === 0,
            tile: wallFinish.whiteBrick,
        });
    });

    const roofs = east
        ? [
              [-0.02, -8.247, 23.54, 10.451, 2.416],
              [0.733, 4.746, 12.113, 17.432, 2.657],
              [9, -0.133, 5.743, 9.376, 1.537],
          ]
        : [
              [0, -2.754, 21.616, 10.124, 2.082],
              [-5.754, 4.823, 10.057, 6.061, 1.424],
          ];

    for (const [x, z, w, d, lift] of roofs) {
        builder.pose(x, 0, z, 0, () =>
            buildHippedRoof(builder, w, d, b.height + 0.313, {
                hip: Math.min(w * 0.49, 4.454),
                tint,
                lift,
                flues: 1,
                guards: false,
            }),
        );
    }
};

const buildGardenShed = (builder, b) => {
    const {height} = b;
    const door = b.id === 8512;
    const w = door ? b.l : b.w;
    const l = door ? b.w : b.l;
    const paint = door ? 0xb7_94_5f : 0x8f_78_58;
    const {box, matte} = builder;
    box(matte, paint, 0, height * 0.5 - 0.321, 0, w, height + 0.631, l);

    if (door) {
        box(matte, 0xba_a6_81, 0, 3.974, -0.303, w - 0.231, 2.14, l - 0.812);
        box(builder.metal, 0x8e_8d_83, 0, 2.97, l / 2 + 0.134, w + 0.377, 0.102, 1.671, 0, 0.263);

        for (let i = 0; i < 11; i++) {
            box(matte, 0xcb_b4_8a, 0, 3.068 + i * 0.181, l / 2 - 0.386, w - 0.23, 0.166, 0.117);
        }

        gabled(builder, 0, 4.978, l / 2 - 0.316, w, l - 0.781, 0.967, 0xc0_ac_88, 0x79_82_86);
    } else {
        gabled(builder, 0, height, l / 2, w, l, 1.07, paint, 0x87_86_7c);
    }

    box(matte, 0x55_41_34, 0, 1.162, l / 2 + 0.047, w * 0.636, 2.371, 0.091);
    box(matte, 0x37_38_35, 0, 1.188, l / 2 + 0.167, w * 0.61, 2.238, 0.107);
};

export const registerGardenHouses = (block, site, frame, plan) => {
    for (const [id, style] of countryHouses) {
        block(id, (builder, b) => buildGardenHouse(builder, b, style), (style.turn * PI) / 2, 581);
    }

    block(8455, countryWings, 0, 573);
    block(8647, countryWings, 0, 573);

    for (const id of [8463, 8504, 8512]) {
        const turn = {8463: PI, 8504: PI, 8512: PI / 2}[id];
        block(id, buildGardenShed, turn, 417);
    }

    registerLaneFences(site, frame, plan);
};
