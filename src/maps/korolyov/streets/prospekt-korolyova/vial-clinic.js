import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildEntryLights, buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {getStoreMaterial} from '../../../../city/shops/interior-glass.js';
import {addRetailPhoto} from '../../../../city/shops/retail-photos.js';

import {buildStreetPosterColumn} from './palych.js';
import {vialClinicWalls} from './residential/stepped-blocks-plan.js';

const {PI} = Math;
const red = 0x9a_18_27;
const white = 0xf2_ee_e3;
const tin = 0xbc_bf_c0;
const graphite = 0x48_46_44;
const top = 5.018;
const soffit = 3.171;

// cut mullions and transoms against the rising diagonal of the glazed end
const sail = builder => {
    const {box, metal} = builder;

    const x0 = 4.148,
        x1 = 9.952,
        y0 = 0.862,
        y1 = 7.296;

    const w = x1 - x0;
    const h = y1 - y0;
    const xAt = y => x0 + ((y - y0) * w) / h;
    const yAt = x => y0 + ((x - x0) * h) / w;

    const corners = [
        [
            [x0, y0, 0.183, 0, 0],
            [x1, y0, 0.183, 1, 0],
        ],
        [
            [x1 - 0.002, y1, 0.183, 1, 1],
            [x1, y1, 0.183, 1, 1],
        ],
    ];

    const glass = getStoreMaterial(builder.w);
    builder.part(glass, 'room', [w, h, 6, 3.257], () => builder.skin(glass, 0xab_bf_c5, corners));

    builder.skin(builder.glass, 0x32_48_55, [
        [
            [x0, y0, 0.158],
            [x1, y0, 0.158],
        ],
        [
            [x1 - 0.002, y1, 0.158],
            [x1, y1, 0.158],
        ],
    ]);

    box(metal, white, (x0 + x1) * 0.5, y0, 0.227, w + 0.119, 0.108, 0.15);

    for (let i = 1; i <= 7; i++) {
        const x = x0 + (w * i) / 7;
        const sailHeight = yAt(x) - y0;

        box(
            metal,
            white,
            x,
            y0 + sailHeight * 0.5,
            0.221,
            i === 7 ? 0.129 : 0.059,
            sailHeight,
            0.102,
        );
    }

    for (const y of [2.019, 3.129, 4.234, 5.386, 6.51]) {
        const x = xAt(y);
        box(metal, white, (x + x1) * 0.5, y, 0.234, x1 - x + 0.074, 0.076, 0.114);
    }

    builder.rod(
        metal,
        white,
        [x0 - 0.072, y0 - 0.051, 0.241],
        [x1 + 0.061, y1 + 0.076, 0.241],
        0.147,
        0.167,
    );

    builder.skin(metal, 0x93_9f_a1, [
        [
            [xAt(top), top, 0.155],
            [xAt(top), top, -0.216],
        ],
        [
            [x1, y1, 0.155],
            [x1, y1, -0.216],
        ],
    ]);

    box(metal, tin, x1, y1 - 0.014, -0.076, 0.121, 0.121, 0.465);
};

// the peak is shared by the panes facing the avenue and the panes facing the access lane
const sideSail = builder => {
    const {box, metal} = builder;
    const w = 6.216;
    const h = 6.434;
    const base = 0.862;
    const glass = getStoreMaterial(builder.w);

    builder.pose(-9.967, base, -5.838, PI * 0.521, () => {
        builder.part(glass, 'room', [w, h, 6, 2.422], () =>
            builder.skin(glass, 0xad_c2_c8, [
                [
                    [0, 0, 0.176, 0, 0],
                    [w, 0, 0.176, 1, 0],
                ],
                [
                    [0, h, 0.176, 0, 1],
                    [0.003, h, 0.176, 1, 1],
                ],
            ]),
        );

        box(metal, white, w * 0.5, 0, 0.225, w + 0.09, 0.121, 0.113);

        for (let i = 0; i < 7; i++) {
            const high = (h * (7 - i)) / 7;
            box(metal, white, (w * i) / 7, high * 0.5, 0.221, i ? 0.074 : 0.137, high, 0.101);
        }

        for (const y of [2.019, 3.129, 4.234, 5.386, 6.51]) {
            const d = w * (1 - (y - base) / h);
            box(metal, white, d * 0.5, y - base, 0.213, d + 0.067, 0.078, 0.115);
        }

        builder.rod(
            metal,
            white,
            [-0.04, h + 0.067, 0.225],
            [w + 0.08, -0.077, 0.225],
            0.144,
            0.179,
        );

        const cut = w * (1 - (top - base) / h);

        builder.skin(metal, tin, [
            [
                [0, h, 0.182],
                [0, h, -0.259],
            ],
            [
                [cut, top - base, 0.182],
                [cut, top - base, -0.259],
            ],
        ]);

        builder.rod(metal, tin, [0, h, 0.207], [0, h, -0.324], 0.106);
        box(metal, white, -0.056, h * 0.5, 0.099, 0.206, h + 0.127, 0.253);
    });
};

const headline = builder => {
    const {box, metal} = builder;

    const logo = builder.graphic(
        'vial-lettering',
        512,
        145,
        (ctx, w) => {
            ctx.font = 'italic 900 138px Georgia';
            ctx.textAlign = 'center';
            ctx.fillStyle = '#fffcf0';
            ctx.fillText('Виал', w / 2, 115, 498);
        },
        true,
    );

    builder.panel(logo, 0x40_25_2b, -0.871, 4.017, 0.521, 1.844, 0.512);
    builder.panel(logo, builder.light(0xff_ff_ff, 1.072), -0.91, 4.049, 0.61, 1.844, 0.51);

    for (const y of [3.922, 4.182]) {
        box(metal, 0xbc_a9_9d, 0.155, y, 0.506, 0.748, 0.026, 0.067);
    }

    buildChannelLetters(
        builder,
        'СТОМАТОЛОГИЯ',
        2.677,
        4.044,
        0.52,
        4.711,
        0.413,
        white,
        0x46_26_2b,
        0.11,
        1.168,
    );

    box(metal, tin, -0.622, 1.927, 0.206, 2.185, 1.625, 0.084);
    addRetailPhoto(builder, 0, -0.619, 1.927, 0.255, 2.119, 1.544, 0.033, 0.914, 0xbc_db_ed);
    const poster = builder.letters('СТОМАТОЛОГИЯ  ВИАЛ');
    builder.panel(poster, white, -0.621, 2.524, 0.272, 1.918, 0.202);
};

const doorway = builder => {
    const {box, metal} = builder;
    const x = 2.478;
    const y = 0.408;
    const w = 2.872;
    box(metal, graphite, x, 1.689, 0.122, w + 0.144, 2.582, 0.144);

    buildShopBay(builder, x, 0.208, w, y, 2.555, {
        n: 4,
        frame: white,
        sill: 0.07,
        transom: 2.077,
        id: 11,
        door: 1,
        leaves: 2,
        depth: 3.74,
    });

    for (const s of [-1, 1]) {
        box(metal, 0xd4_d4_c8, x + s * 0.732, 0.769, 0.369, 1.397, 0.644, 0.081);

        for (const dy of [1.029, 2.476]) {
            box(metal, white, x + s * 0.698, dy, 0.411, 1.469, 0.076, 0.048);
        }

        const u = x + s * 1.562;

        builder.line(
            metal,
            tin,
            [
                [u, 1.224, 0.267],
                [u, 1.224, 0.768],
                [u, 0.903, 1.518],
                [u, 0.081, 1.518],
            ],
            0.048,
            0.053,
            7,
        );

        box(metal, tin, u, 0.772, 0.794, 0.074, 0.881, 0.075);
    }

    box(metal, tin, x, 3.018, 0.423, w + 0.427, 0.104, 0.736);
    buildStoop(builder, x, 0.226, 3.31, y, 3, 0.143, 0.608, false);
    buildEntryLights(builder, x, 2.951, 0.607, w, 2);
    box(metal, 0xe5_e1_d4, 0.822, 1.617, 0.157, 0.102, 0.136, 0.096);
};

const fascia = (builder, x, w, z = 0.409) => {
    const {box, metal} = builder;

    const h = top - soffit,
        y = top - h * 0.5;

    box(metal, red, x, y, z * 0.5, w, h, z);

    for (const t of [soffit, top]) {
        box(metal, t === top ? graphite : white, x, t, z * 0.46, w + 0.043, 0.055, z + 0.143);
    }

    builder.level(135);
    const n = Math.ceil(w / 0.117);

    for (let j = 0; j < n; j++) {
        box(
            metal,
            0x84_17_25,
            x + w * ((j + 0.5) / n - 0.5),
            y,
            z + 0.005,
            0.012,
            h - 0.071,
            0.014,
        );
    }

    builder.level();
};

export const buildVialDentalClinic = builder => {
    const {box, metal} = builder;

    buildArcadeShell(builder, vialClinicWalls, top, red, (i, w) => {
        buildElevation(builder, {
            w,
            h: 1.494,
            base: -0.63,
            z: 0.063,
            width: 0,
            color: 0x85_84_82,
            tile: wallFinish.whiteBrick,
        });

        box(metal, tin, 0, 0.849, 0.092, w + 0.043, 0.081, 0.224);

        if (i === 0 || i === 14) {
            return;
        }

        if (i <= 11) {
            buildShopBay(builder, 0, 0.079, w - 0.038, 0.866, 2.312, {
                n: 1,
                frame: white,
                id: 11,
                transom: 0,
                sill: 0.018,
                depth: 2.788,
                tint: 0xd6_e0_e5,
            });

            builder.level(120);

            if (i % 3 !== 0) {
                for (let k = 0; k < 6; k++) {
                    box(
                        builder.matte,
                        k === 0 ? 0xc4_bf_b1 : 0xdd_db_cd,
                        ((k - 2.5) * w) / 6,
                        1.998,
                        0.128,
                        w * 0.16,
                        2.113,
                        0.016,
                        0.195,
                    );
                }
            }

            builder.level();
            fascia(builder, 0, w + 0.124);
            return;
        }

        const back = i === 13;

        buildElevation(builder, {
            w,
            h: top - 0.848,
            base: 0.853,
            z: 0.041,
            width: 0,
            color: back ? 0xb7_af_a4 : 0x92_20_2d,
            tile: back ? wallFinish.tile : wallFinish.siding,
        });

        if (back) {
            for (const s of [-1, 1]) {
                for (const x of [4.283, 6.062]) {
                    buildCondenser(builder, x * s, 3.274, 0.176, s, 0.967);
                }

                box(metal, 0xd4_cf_c6, 1.435 * s, 2.633, 0.079, 1.847, 0.751, 0.094);
                box(builder.glass, 0x28_32_37, 1.436 * s, 2.637, 0.143, 1.738, 0.614, 0.031);
            }

            box(metal, graphite, -2.083, 1.068, 0.059, 1.241, 2.239, 0.126);
        } else {
            fascia(builder, 0, w);
        }
    });

    builder.pose(0, 0, -5.651, PI, () => {
        const left = -5.638,
            right = 6.218;

        fascia(builder, (right + left) * 0.5, right - left);
        box(metal, white, right, 4.1, 0.22, 0.07, 1.874, 0.466);

        buildShopBay(builder, -3.958, 0.082, 3.286, 0.853, 2.317, {
            n: 4,
            frame: white,
            id: 11,
            sill: 0.014,
            transom: 0,
            tint: 0xbc_c4_bd,
        });

        box(metal, red, 0.858, 1.987, 0.039, 6.387, 2.334, 0.108);
        sail(builder);
        headline(builder);
        doorway(builder);
    });

    sideSail(builder);
    box(metal, graphite, -9.821, 0.397, -5.515, 0.53, 1.005, 0.54);
    buildStreetPosterColumn(builder, -16.338, -7.428, 1.944);

    for (const s of [-1, 1]) {
        box(builder.concrete, 0xa8_99_84, s * 4.642, top + 0.221, 0.053, 1.268, 0.521, 1.164);
        box(metal, graphite, s * 4.642, top + 0.495, 0.052, 1.532, 0.129, 1.381);
    }
};
