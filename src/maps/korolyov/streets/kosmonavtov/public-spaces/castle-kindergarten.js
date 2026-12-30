import {corners} from '../../../../../city/architecture/apartments/brick-sections.js';
import {
    addAddressPlate,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildArcadeShell,
    fanlight,
    buildShopBay,
} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {siteLamp} from '../../../../../city/furniture/fixture-parts.js';
import {createSiteFrame} from '../../../landmarks/site-frames.js';
import {chaikinaOrigin} from '../../../parks/chaikina/layout.js';
import {buildChaikinaSlides} from '../../../parks/chaikina/park.js';
import {
    castleKindergartenMainGate,
    castleKindergartenSouthGate,
    castleKindergartenSlide,
    castleKindergartenLights,
    castleKindergartenSheds,
} from '../residential/house-11-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const pale = 0xff_e6_bc;
const white = 0xff_fb_ec;
const base = 0xbd_8e_6e;
const oak = 0x6f_45_31;
const coal = 0x4e_47_40;
const steel = 0x57_53_4f;
const orange = 0xc6_6d_2e;
const turquoise = 0x1b_98_a4;
const roof = 0x37_42_51;

const turret = (builder, i) => {
    const {drum, matte, metal} = builder;
    const shade = i % 3 === 0 ? 0x9a_49_33 : roof;

    for (const [y, r, d, r2] of [
        [6.419, 0.533, 0.195, 0.738],
        [6.609, 0.736, 0.184, 0.753],
        [6.764, 0.766, 0.139, 0.884],
        [6.921, 0.884, 0.192, 0.884],
        [7.088, 0.891, 0.162, 1.022],
        [7.264, 1.025, 0.198, 1.027],
    ]) {
        drum(matte, pale, 0, y, 0, r, d, r2, 14);
    }

    drum(matte, pale, 0, 9.055, 0, 1.047, 3.717, 1.047, 18);

    for (const [y, col, r] of [
        [7.315, white, 1.097],
        [8.892, white, 1.077],
        [10.592, white, 1.13],
        [10.875, white, 1.234],
        [11.051, steel, 1.305],
    ]) {
        drum(matte, col, 0, y, 0, r, 0.176, r + 0.063, 18);
    }

    for (const [r1, r2, y, h] of [
        [1.383, 1.069, 11.347, 0.567],
        [1.069, 0.093, 12.695, 2.139],
    ]) {
        drum(metal, shade, 0, y, 0, r1, h, r2, 18);
    }

    drum(metal, 0xa0_8c_60, 0, 13.967, 0, 0.063, 0.622, 0.029, 8);
    builder.orb(metal, 0xc0_a2_5e, 0, 13.834, 0, 0.104, 0.104, 0.104, 8);

    for (let k = 0; k < 4; k++) {
        builder.pose(0, 0, 0, k * PI * 0.5 + 0.082, () => {
            builder.box(matte, white, 0, 9.841, 1.056, 0.545, 0.881, 0.089);
            builder.box(builder.glass, 0x29_33_45, 0, 9.845, 1.112, 0.384, 0.732, 0.041);

            for (const s of sides) {
                builder.rod(
                    matte,
                    white,
                    [0, 10.43, 1.079],
                    [s * 0.227, 10.24, 1.079],
                    0.118,
                    0.077,
                );
            }
        });
    }
};

const stair = (builder, w) => {
    const {box, metal, matte} = builder;
    box(matte, white, 0, 2.386, 0.293, w - 0.388, 4.963, 0.713);

    buildShopBay(builder, 0, 0.664, w - 1.397, 0.417, 3.167, {
        n: 5,
        id: 4,
        door: 1,
        leaves: 2,
        frame: steel,
    });

    buildStoop(builder, 0, 0.288, w - 1.324, 0.451, 3, 0.146, 2.141);
    box(matte, pale, 0, 3.733, 1.227, w + 0.323, 0.384, 2.69);

    for (const s of sides) {
        box(metal, steel, s * (w * 0.5 - 0.226), 1.635, 2.231, 0.131, 3.919, 0.136);
        box(matte, white, s * (w * 0.5 - 0.226), 0.254, 2.231, 0.372, 0.851, 0.377);
    }

    for (let i = 0; i < 11; i++) {
        box(matte, pale, ((i - 5) * w) / 10, 4.096, 2.48, w * 0.054, 0.49, 0.263);
    }

    const logo = builder.graphic('sun-castle', 614, 134, (ctx, canvasWidth, h) => {
        ctx.fillStyle = '#f6f5eb';
        ctx.fillRect(0, 0, canvasWidth, h);
        ctx.font = '900 67px Arial';
        const shades = ['#36a2ac', '#df7048', '#93429c', '#86b23c'];

        for (const [i, t] of [...'SUN SCHOOL'].entries()) {
            ctx.fillStyle = shades[i % 4];
            ctx.fillText(t, 44 + i * 54, 78, 53);
        }

        ctx.fillStyle = '#285276';
        ctx.font = '700 23px Arial';
        ctx.fillText('АНГЛИЙСКИЙ ДЕТСКИЙ САД', 146, 115);
    });

    builder.panel(logo, 0xff_ff_ff, 0, 4.025, 2.629, 3.217, 0.711);
    box(builder.lamp, builder.light(0xff_e6_be, 1.111), 0, 3.498, 1.611, 1.267, 0.067, 0.196);
};

export const buildCastleKindergarten = (builder, building) => {
    const pts = corners(building, builder.f);
    const {box, metal, matte} = builder;

    buildArcadeShell(builder, pts, 9.127, white, (i, w, y) => {
        const main = i === 1 || i === 2;
        const accent = main || i === 5 || i === 8;
        const col = accent ? 0xff_fc_f6 : pale;
        const n = Math.max(1, Math.floor(w / 3.044));
        const dx = w / n;

        buildElevation(builder, {
            w,
            h: 8.487,
            base: 0.489,
            z: 0.047,
            width: 0,
            color: col,
            tile: wallFinish.silicate,
            seed: 3.721 + i,
        });

        box(matte, base, 0, 0.205, 0.048, w + 0.078, 0.756, 0.261);
        box(matte, white, 0, 0.597, 0.087, w + 0.103, 0.196, 0.326);

        for (const j of [4.464, 8.35, 8.521]) {
            box(matte, white, 0, j, 0.119, w + 0.138, 0.114, 0.279);
        }

        box(metal, coal, 0, 8.829, 0.065, w + 0.173, 0.073, 0.293);

        for (let j = 0; j < n; j++) {
            const x = dx * (j + 0.5 - n * 0.5);
            const width = i === 4 ? 1.52 : 1.319;

            fanlight(builder, x, 0.116, width, 5.194, 2.414, {
                n: 2,
                id: 4,
                base: 1.816,
                edge: oak,
                rail: 0.658,
            });

            if ((i === 1 && j === 0) || (i === 2 && j === n - 1) || !main) {
                buildShopBay(builder, x, 0.118, width, 1.236, 2.143, {
                    n: 2,
                    id: 9,
                    frame: oak,
                    transom: 1.723,
                    sill: 0.071,
                });

                box(matte, white, x, 1.218, 0.17, width + 0.343, 0.092, 0.297);
            }
        }

        if (!accent || main) {
            const m = Math.ceil(w / 1.065);

            for (let j = 0; j < m; j++) {
                box(
                    matte,
                    pale,
                    ((j + 0.5 - m * 0.5) * w) / m,
                    9.38,
                    0.021,
                    (w / m) * 0.677,
                    0.691,
                    0.34,
                );
            }
        }

        if (i === 4 || i === 8) {
            if (i === 4) {
                addAddressPlate(builder, 'Космонавтов', '11А', w * 0.5 - 2.214, 4.029, 0.272);
            }

            for (const s of sides) {
                buildRainPipe(builder, s * (w * 0.5 - 0.696), 8.839, 0.184);
            }
        }

        if (main) {
            builder.pose(i === 1 ? -0.7 : 0.7, y, 0, 0, () => stair(builder, w * 0.639));
        }

        if (i === 8) {
            box(metal, steel, -1.23, 1.608, 0.22, 1.598, 2.608, 0.193);
            box(metal, turquoise, -1.23, 3.163, 0.608, 2.446, 0.215, 1.426, 0, 0.153);
            buildStoop(builder, -1.23, 0.127, 2.137, y + 0.534, 4);
        }

        builder.level(223);

        for (const s of sides) {
            for (let k = 0; k < 16; k++) {
                const width = k % 2 ? 0.487 : 0.729;

                box(
                    matte,
                    white,
                    (w - width) * s * 0.5,
                    1.005 + k * 0.461,
                    0.097,
                    width,
                    0.416,
                    0.2,
                );
            }
        }

        builder.level();
    });

    for (const [j, k] of [0, 4, 5, 7].entries()) {
        builder.pose(pts[k][0], 0, pts[k][1], 0, () => turret(builder, j + 1));
    }

    builder.pose(pts[2][0] - 0.198, 0, pts[2][1], 0, () => turret(builder, 3), 0.964);

    for (const [x, z, r] of [
        [-5.786, 9.935, 2.558],
        [11.66, -10.141, 1.874],
        [6.372, 8.571, 1.596],
    ]) {
        box(metal, 0x94_99_97, x, 9.515, z, r, 0.879, r);
        box(metal, steel, x, 9.964, z, r + 0.282, 0.111, r + 0.282);
    }
};

const gate = (builder, wide) => {
    const {box, metal} = builder;
    const w = wide ? 8.807 : 6.189;
    const bar = (x, y, h, r = 0.044) => box(metal, orange, x, y, 0, r, h, r);

    for (const s of sides) {
        const sw = w * 0.497;
        const cx = sw * s * 0.5;

        for (const x of [cx - sw * 0.5, cx + sw * 0.5]) {
            bar(x, 1.021, 2.406, 0.094);
        }

        for (const t of [0.162, 1.586, 1.924]) {
            if (t < 1) {
                box(metal, orange, cx, t, 0, sw, 0.066, 0.059);
            } else {
                builder.line(
                    metal,
                    orange,
                    Array.from({length: 15}, (_, j) => [
                        cx + sw * (j / 14 - 0.5),
                        t + 0.406 * Math.sin((j * PI) / 14),
                        0,
                    ]),
                    0.054,
                    0.056,
                );
            }
        }

        for (let i = 1; i < 20; i++) {
            const h = 1.778 + 0.389 * Math.sin((i * PI) / 20);
            bar(cx + sw * (i / 20 - 0.5), h * 0.5 + 0.089, h);
        }

        builder.orb(builder.matte, orange, cx, 0.955, 0, 0.778, 0.407, 0.071, 12);
    }

    box(metal, white, 0.624, 1.633, 0.072, 1.059, 0.752, 0.044);
    builder.panel(builder.letters('ПОЖАРНЫЙ ВЪЕЗД'), 0x65_25_1d, 0.624, 1.731, 0.102, 0.873, 0.115);
    builder.panel(builder.letters('МАШИНЫ У ВОРОТ'), 0x37_34_32, 0.624, 1.494, 0.102, 0.884, 0.083);
    builder.panel(builder.letters('НЕ СТАВИТЬ'), 0x37_34_32, 0.624, 1.347, 0.102, 0.647, 0.103);

    if (wide) {
        box(metal, 0x28_7a_96, -2.131, 1.01, 0.077, 3.315, 0.916, 0.037);
        builder.panel(builder.letters('SUN SCHOOL'), white, -2.186, 1.082, 0.114, 2.869, 0.332);
        builder.panel(builder.letters('детский сад'), white, -2.186, 0.749, 0.114, 1.773, 0.164);
    }
};

const shed = builder => {
    const {box, metal} = builder;
    box(builder.matte, 0xa8_8a_6e, 0, 0.073, 0, 7.161, 0.346, 3.489);

    for (const x of [-3.32, 0, 3.32]) {
        for (const s of sides) {
            box(metal, turquoise, x, 1.221, s * 1.548, 0.094, 2.737, 0.094);
        }
    }

    for (const s of sides) {
        box(metal, 0x72_96_86, 0, 2.681, s * 0.953, 7.43, 0.144, 2.046, 0, s * 0.183);
    }

    for (let i = 0; i < 23; i++) {
        box(
            builder.matte,
            [turquoise, 0xd7_8e_58, white][i % 3],
            (i - 11) * 0.298,
            1.167,
            -1.611,
            0.291,
            1.871,
            0.065,
        );
    }

    box(builder.matte, 0xb5_72_41, 0, 0.549, -1.024, 6.871, 0.118, 0.518);
};

const fixtures = builder => {
    const {metal, box} = builder;

    for (const [x, z] of castleKindergartenLights) {
        const u = x + 104,
            v = z - 197;

        siteLamp(builder, u, v, 0, {reach: 0, classic: true}, () =>
            builder.pose(u, builder.ground(u, v), v, 0, () => {
                builder.drum(metal, steel, 0, 1.016, 0, 0.069, 2.316, 0.064, 8);

                builder.orb(
                    builder.lamp,
                    builder.light(0xff_dd_9d, 1.607),
                    0,
                    2.229,
                    0,
                    0.184,
                    0.188,
                    0.181,
                );
            }),
        );
    }

    // enamel ovals set into the turquoise railings
    for (const [x, z, u, v] of [
        [-133.17, 168.38, -101.95, 170.91],
        [-69.6, 166.09, -71.689, 190.318],
        [-72.584, 199.672, -74.99, 231.86],
        [-74.99, 231.86, -108.024, 229.194],
        [-114.291, 228.692, -137.95, 226.73],
    ]) {
        const n = Math.round(Math.hypot(u - x, v - z) / 2.712);
        const a = Math.atan2(v - z, u - x);

        for (let i = 0; i < n; i++) {
            const xx = x + 104 + ((i + 0.5) * (u - x)) / n,
                zz = z - 197 + ((i + 0.5) * (v - z)) / n;

            builder.pose(xx, builder.ground(xx, zz), zz, a, () => {
                builder.orb(metal, turquoise, 0, 0.916, 0, 0.537, 0.346, 0.044, 9);

                const top = Array.from({length: 11}, (_, j) => [
                    (j / 10 - 0.5) * 2.617,
                    1.727 + 0.383 * Math.sin((j * PI) / 10),
                    0,
                ]);

                builder.line(metal, turquoise, top, 0.048, 0.045);
            });
        }
    }

    for (let i = 0; i < 8; i++) {
        const u = 23.854 + i * 0.512,
            v = -1.24;

        box(builder.matte, white, u, builder.ground(u, v) + 0.011, v, 0.23, 0.041, 2.338, 0.093);
    }
};

export const buildCastleKindergartenYard = site => {
    const place = ([u, v, a], fn, range, extent) =>
        site(createSiteFrame(chaikinaOrigin.x + u, chaikinaOrigin.z + v, a), fn, range, extent);

    place([-104, 197], fixtures, 281, 42);
    place(castleKindergartenMainGate, p => gate(p, true), 242, 6);
    place(castleKindergartenSouthGate, p => gate(p, false), 184, 5);
    place(castleKindergartenSlide, p => buildChaikinaSlides(p, 2), 277, 12);

    for (const q of castleKindergartenSheds) {
        place(q, shed, 263, 7);
    }
};
