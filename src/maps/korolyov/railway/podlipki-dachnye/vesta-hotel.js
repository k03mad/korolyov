import {
    addAddressPlate,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {podlipkiHotelFace, podlipkiHotelSteps, podlipkiHotelTrees} from './station-square-plan.js';

const {PI} = Math;
const sky = 0x69_a6_c7;
const trim = 0x40_76_94;
const blue = 0x27_54_6d;
const white = 0xed_ed_e8;
const grey = 0x91_94_95;
const ink = 0x3f_2a_22;
const gold = 0xff_b4_13;
const orange = 0xe9_55_3d;

// the slab narrows to a point below the three inset panes on each side of the corner
const emblem = builder => {
    const {box, metal, rod, skin, level} = builder;

    const field = (base, top, w, u) => {
        skin(metal, orange, [
            [
                [-w, base, 0.027],
                [w, base, 0.027],
            ],
            [
                [-u, top, 0.027],
                [u, top, 0.027],
            ],
        ]);

        for (const s of [-1, 1]) {
            rod(metal, grey, [w * s, base, 0.044], [u * s, top, 0.044], 0.054, 0.049);
        }
    };

    field(1.717, 5.457, 0.028, 0.79);
    field(6.83, 8.906, 1.109, 1.546);
    const glazing = 0x40_51_60;
    box(metal, sky, 0, 6.182, 0.035, 2.214, 1.369, 0.046);
    box(builder.glass, glazing, 0, 6.184, 0.086, 2.054, 0.378, 0.068);

    for (const s of [-1, 1]) {
        const arch = Array.from({length: 15}, (_, i) => {
            const a = (i * PI) / 14;
            return [Math.cos(a) * 0.987, 6.182 + s * (0.393 + 0.505 * Math.sin(a)), 0.11];
        });

        skin(
            builder.glass,
            glazing,
            [arch.map(([x]) => [x, 6.182 + s * 0.363, 0.107]), arch],
            s > 0,
        );

        for (let i = 1; i < arch.length; i++) {
            rod(metal, blue, arch[i - 1], arch[i], 0.091, 0.119);
        }

        for (const h of [0.207, 0.367]) {
            box(metal, blue, 0, 6.182 + s * h, 0.136, 2.062, 0.043, 0.083);
        }
    }

    level(154);

    for (const s of [-1, 1]) {
        box(metal, grey, 1.022 * s, 6.182, 0.125, 0.061, 0.439, 0.043);
    }

    level();
};

const upperRim = points => points.map(([x, , z]) => [x, 9.534, z]);

// the curved sheet over the window projects beyond the rendered wall
const cornice = builder => {
    const {skin, metal} = builder;

    const curve = Array.from({length: 17}, (_, i) => {
        const t = i / 16;

        return [
            -1.583 + 10.679 * t,
            8.324 + 0.264 * Math.sin(PI * t),
            0.241 + 0.57 * Math.sin(t * PI * 0.72),
        ];
    });

    const inside = curve.map(([x, y]) => [x, y, -0.342]);

    for (let i = 1; i <= 9; i++) {
        const t = i / 9;

        const x = 9.096 + 0.346 * Math.sin(t * PI),
            y = 8.324 + 0.286 * Math.sin(PI * t),
            z = curve[16][2] - t * 7.224;

        curve.push([x, y, z]);
        inside.push([8.274, y, z - 0.344 * (1 - t)]);
    }

    skin(metal, sky, [curve, upperRim(curve)]);
    skin(metal, trim, [inside, curve]);
    skin(metal, blue, [upperRim(inside), upperRim(curve)], true);

    for (const i of [0, curve.length - 1]) {
        const end = [inside[i], curve[i]];
        skin(metal, trim, [end, upperRim(end)], i > 0);
    }
};

const canopy = (builder, x, w, base, rise, depth) => {
    const {box, metal, rod, skin} = builder;

    const rim = Array.from({length: 17}, (_, i) => {
        const t = i / 16;
        return [x + w * (t - 0.5), base + 0.103 + rise * 4 * t * (1 - t), depth];
    });

    skin(metal, trim, [rim.map(([u, v]) => [u, v, -0.014]), rim], true);
    skin(metal, sky, [rim.map(([u]) => [u, base, depth]), rim]);
    box(metal, 0xb6_c3_c9, x, base, depth * 0.5, w, 0.092, depth);

    for (let i = 1; i < rim.length; i++) {
        rod(metal, blue, rim[i - 1], rim[i], 0.097, 0.082);
    }

    for (const s of [-1, 1]) {
        box(metal, trim, x + s * (w * 0.5 - 0.013), base + 0.052, depth * 0.5, 0.093, 0.162, depth);
    }
};

const hotelLettering = builder => {
    const {box, metal, level} = builder;
    level(237);

    const letters = (title, x, y, z, w, h) =>
        buildChannelLetters(builder, title, x, y, z, w, h, ink, 0x21_17_18, 0.073, 1.439, false);

    letters('ВЕСТА', -0.658, 3.811, 2.362, 1.956, 0.376);
    letters('Подлипки', 1.893, 3.782, 2.362, 2.868, 0.301);
    box(metal, gold, -1.906, 3.811, 2.409, 0.357, 0.366, 0.071);
    box(metal, ink, -1.906, 3.811, 2.452, 0.423, 0.158, 0.052, 0, 0, 0.81);
    letters('АПАРТ-ОТЕЛЬ', 3.052, 2.338, 0.553, 2.719, 0.237);

    for (let n = 0; n < 4; n++) {
        const points = Array.from({length: 10}, (_, i) => {
            const a = (i * PI) / 5,
                r = i % 2 ? 0.089 : 0.192;

            return [2.351 + n * 0.458 + Math.sin(a) * r, 2.774 + Math.cos(a) * r, 0.641];
        });

        const centre = [2.351 + n * 0.458, 2.774, 0.694];

        for (let j = 0; j < 10; j += 2) {
            builder.skin(metal, gold, [
                [centre, points[j + 1]],
                [points[(j + 9) % 10], points[j]],
            ]);
        }
    }

    level();

    builder.pose(
        7.927,
        3.149,
        0.553,
        0,
        () => addAddressPlate(builder, 'ул. Грабина', '10Б', 0, 0, 0.103),
        0.493,
    );
};

const steps = builder => {
    const {x, width, depth, rise, count} = podlipkiHotelSteps;
    const {box, concrete, drum, level, orb, matte} = builder;

    for (let i = 0; i < count; i++) {
        const d = depth - 0.297 * i,
            w = width - 0.527 * i;

        const h = rise * (i + 1);
        box(concrete, 0xa9_ae_ae, x, h * 0.5 - 0.082, d * 0.5, w, h + 0.16, d);
        box(concrete, 0xb9_bf_be, x, h - 0.019, d * 0.5, w + 0.017, 0.04, d + 0.016);
    }

    level(157);

    for (const [u, z, k] of [
        [-3.614, 1.991, 1],
        [-2.975, 1.991, 1],
        [-2.336, 1.991, 1],
        [2.114, 1.991, 1],
        [2.756, 1.991, 1],
        [3.398, 1.991, 1],
        [4.04, 1.991, 1],
        [4.682, 1.991, 1],
        [5.324, 1.991, 1],
        [-2.338, 1.158, 4],
        [-1.668, 1.158, 4],
        [-0.998, 1.158, 4],
        [1.874, 1.158, 4],
        [2.559, 1.158, 4],
    ]) {
        const y = k * rise;
        drum(matte, 0x65_43_36, u, y + 0.291, z, 0.273, 0.589, 0.379, 4, PI * 0.25);
        drum(matte, 0x47_33_23, u, y + 0.583, z, 0.351, 0.023, 0.351, 4, PI * 0.25);
        orb(matte, 0x4b_69_2a, u, y + 0.693, z, 0.292, 0.301, 0.288, 9);

        for (let j = 0; j < 4; j++) {
            const q = j * 1.571 + u;

            orb(
                matte,
                j % 2 ? 0x50_72_2b : 0x5c_7b_32,
                u + Math.cos(q) * 0.173,
                y + 0.784,
                z + Math.sin(q) * 0.171,
                0.139,
                0.138,
                0.139,
                6,
            );
        }
    }

    level();
};

const windowGrilles = (builder, start, y, w, h, n) => {
    const {rod, metal, level} = builder;
    level(132);

    for (let i = 0; i <= n; i++) {
        const u = start + (w * i) / n;

        const bar = [
            [u, y, 0.329],
            [u, y + 0.414, 0.329],
            [u, y + 0.656, 0.21],
            [u, y + h, 0.21],
        ];

        for (let j = 1; j < bar.length; j++) {
            rod(metal, 0x73_7a_7b, bar[j - 1], bar[j], 0.021, 0.02);
        }
    }

    for (const [v, z] of [
        [0.073, 0.339],
        [0.419, 0.339],
        [h - 0.058, 0.221],
    ]) {
        rod(metal, grey, [start, y + v, z], [start + w, y + v, z], 0.034, 0.029);
    }

    level();
};

const grilleWindow = (builder, x, y, width, h, n) => {
    buildShopBay(builder, x, 0.068, width, y, h, {
        n,
        frame: grey,
        sill: 0.069,
        id: 6,
        transom: h - 0.51,
    });

    windowGrilles(builder, x - width * 0.5, y + 0.053, width, h - 0.083, Math.ceil(width / 0.171));
};

const bracket = (builder, x, top, depth) => {
    const {rod, metal, level} = builder;
    level(153);
    rod(metal, white, [x, 0.815, 0.088], [x, top, depth], 0.058, 0.061);

    for (let i = 0; i < 4; i++) {
        const f = (i + 1) * 0.25;

        const h = 0.815 + (top - 0.815) * f,
            z = 0.088 + (depth - 0.088) * f;

        rod(metal, white, [x, h, 0.089], [x, h, z], 0.05, 0.048);
        rod(metal, white, [x, h - 0.297, 0.088], [x, h, z], 0.042, 0.048);
    }

    level();
};

const tracksSide = builder => {
    const {box} = builder;

    for (const x of [-7.845, -5.121, -1.056, 2.363, 4.418, 7.357]) {
        grilleWindow(builder, x, 1.027, 1.243, 2.127, 1);
    }

    grilleWindow(builder, 2.839, 4.742, 11.629, 2.162, 10);

    for (const y of [2.478, 3.349]) {
        buildCondenser(builder, 5.854, y, 0.06);
    }

    buildCondenser(builder, 0.237, 2.759, 0.089);
    canopy(builder, -0.118, 4.084, 3.444, 0.293, 1.61);
    bracket(builder, -1.924, 3.412, 1.327);
    bracket(builder, 1.69, 3.412, 1.327);
    buildCondenser(builder, 0.237, 2.082, 0.089);
    box(builder.concrete, grey, 6.285, 0.317, 0.057, 5.861, 0.686, 0.16);
};

const fireEscape = builder => {
    const {box, metal, matte, level, rod} = builder;
    const steel = 0x22_49_62;

    const bottom = 2.071,
        height = 4.142,
        run = 3.735;

    box(matte, 0xdb_dd_d9, 0, 4.151, 0, 17.418, 8.953, 0.073);

    for (const [x, w, n] of [
        [-5.39, 2.348, 2],
        [-2.436, 1.149, 1],
        [5.024, 5.204, 5],
    ]) {
        grilleWindow(builder, x, 4.628, w, 2.126, n);
    }

    box(metal, blue, 0.875, 5.447, 0.066, 1.18, 2.662, 0.154);

    for (const x of [2.043, 4.963]) {
        grilleWindow(builder, x, 1.133, 1.132, 1.962, 1);
    }

    box(metal, sky, 4.721, 0.751, 0.049, 7.991, 0.532, 0.093);
    box(matte, white, 3.478, 1.986, 0.627, 1.649, 3.407, 1.265);
    box(builder.concrete, grey, 3.478, 0.31, 0.662, 1.732, 0.694, 1.317);
    box(metal, sky, 3.478, 0.811, 0.624, 1.633, 0.551, 1.278);
    box(metal, blue, 3.478, 2.731, 1.276, 1.199, 1.643, 0.055);

    for (let i = 0; i < 11; i++) {
        box(metal, 0x33_40_4b, 3.478, 1.991 + i * 0.144, 1.364, 1.191, 0.062, 0.141, 0, -0.294);
    }

    for (let i = 0; i < 2; i++) {
        box(
            builder.concrete,
            grey,
            6.947,
            0.041 + i * 0.165,
            0.548 - 0.145 * i,
            3.091,
            0.251,
            1.112 - 0.29 * i,
        );
    }

    box(metal, steel, -0.426, 6.938, 0.127, 0.627, 3.594, 0.419);

    box(matte, 0xc0_c8_c8, -5.669, 1.943, 2.128, 5.289, 4.224, 4.337);
    box(metal, grey, -5.669, 4.095, 2.128, 5.379, 0.143, 4.436);
    box(matte, white, -0.952, 1.389, 1.152, 4.009, 3.206, 2.451);
    box(metal, grey, -0.972, 3.148, 1.174, 4.139, 0.176, 2.854, 0, 0.118);
    box(metal, grey, -5.683, 2.073, 4.369, 0.08, 4.081, 0.117);
    buildCondenser(builder, 6.447, 2.622, 0.133);
    buildCondenser(builder, -0.753, 3.886, 0.142);

    box(metal, steel, 2.015, height - 0.113, 0.715, 5.643, 0.213, 1.39);

    for (let i = 0; i < 13; i++) {
        const x = 4.837 + (run * (i + 0.5)) / 13;
        const y = height - ((height - bottom) * (i + 1)) / 13;
        box(metal, steel, x, y - 0.029, 0.714, run / 13 + 0.009, 0.071, 1.291);
    }

    for (const z of [0.075, 1.343]) {
        rod(
            metal,
            steel,
            [4.837, height - 0.133, z],
            [4.837 + run, bottom - 0.124, z],
            0.158,
            0.147,
        );

        for (const y of [0.515, 0.987]) {
            rod(metal, steel, [4.837, height + y, z], [4.837 + run, bottom + y, z], 0.059, 0.061);
        }

        for (let i = 0; i <= 6; i++) {
            const t = i / 6;

            box(
                metal,
                steel,
                4.837 + run * t,
                height - (height - bottom) * t + 0.461,
                z,
                0.06,
                1.105,
                0.056,
            );
        }
    }

    level(159);

    for (let i = 0; i < 6; i++) {
        box(metal, steel, -0.761 + i * 0.932, height + 0.463, 1.347, 0.055, 1.073, 0.054);
    }

    for (const y of [0.515, 0.987]) {
        box(metal, steel, 2.015, height + y, 1.347, 5.686, 0.057, 0.054);
    }

    for (let i = 0; i < 9; i++) {
        box(metal, steel, -0.612 + i * 0.651, height - 0.21, 0.641, 0.079, 0.157, 1.331);
    }

    box(metal, steel, 4.873 + run, bottom + 0.368, 0.718, 0.099, 1.103, 1.389);

    level();
};

export const buildPodlipkiHotel = builder => {
    const {box, ground, metal, matte} = builder;
    const [x, z, a] = podlipkiHotelFace;

    builder.pose(x, ground(x, z), z, a, () => {
        box(matte, white, 0, 4.173, -9.207, 17.428, 9.112, 18.308);
        box(metal, 0x73_7e_85, 0, 8.756, -9.08, 17.61, 0.148, 18.481);

        builder.pose(0, 0, -18.362, PI, () => fireEscape(builder));

        for (const s of [-1, 1]) {
            builder.pose(8.709 * s, 0, -9.193, -PI * 0.5 * s, () => {
                box(metal, sky, 0, 0.587, 0, 18.376, 1.357, 0.132);

                if (s < 0) {
                    tracksSide(builder);
                    return;
                }

                canopy(builder, -1.152, 9.359, 3.218, 0.453, 1.998);

                for (const u of [4.402, 5.615]) {
                    grilleWindow(builder, u, 2.063, 0.815, 1.538, 1);
                }

                grilleWindow(builder, -0.061, 4.631, 6.767, 2.217, 6);
                grilleWindow(builder, 6.007, 4.631, 2.153, 2.217, 2);
                box(matte, sky, -7.139, 4.588, 0.123, 5.145, 9.37, 0.516);
                builder.pose(-7.015, 0, 0.398, 0, () => emblem(builder));
            });
        }

        box(metal, sky, 0, 0.483, 0.01, 17.449, 1.561, 0.159);
        box(matte, sky, 5.606, 4.61, 0.19, 6.469, 9.577, 0.677);
        box(matte, sky, 1.126, 1.624, 0.19, 3.991, 3.467, 0.69);
        box(metal, sky, 4.311, 1.156, 0.554, 8.878, 0.053, 0.08);
        box(builder.concrete, 0xb4_b9_b9, 0, 0.287, 0.141, 17.457, 0.725, 0.169);
        box(builder.concrete, 0xbd_bf_be, 3.961, 0.29, 0.437, 9.691, 0.754, 0.257);

        buildShopBay(builder, -2.628, 0.076, 10.011, 4.487, 2.22, {
            n: 10,
            id: 6,
            tint: 0x83_88_84,
            sill: 0.062,
            frame: grey,
            transom: 1.813,
        });

        buildShopBay(builder, -3.257, 0.073, 4.754, 0.979, 1.958, {
            n: 5,
            id: 6,
            tint: 0x9f_ad_b9,
            sill: 0.059,
            frame: white,
            transom: 1.52,
        });

        windowGrilles(builder, -7.634, 4.526, 10.011, 2.147, 55);
        windowGrilles(builder, -5.634, 1.036, 4.754, 1.911, 27);

        box(metal, white, 0.619, 1.816, 0.552, 1.457, 2.692, 0.094);

        buildShopBay(builder, 0.619, 0.615, 1.236, 0.522, 2.527, {
            n: 1,
            id: 6,
            sill: 0.027,
            frame: ink,
            door: 0,
            transom: 2.182,
        });

        box(metal, 0xa8_a3_97, -0.336, 1.816, 0.576, 0.081, 0.162, 0.102);
        box(metal, white, -7.521, 1.369, 0.018, 1.218, 2.373, 0.191);
        box(metal, grey, -7.068, 1.227, 0.146, 0.046, 0.314, 0.037);
        box(builder.concrete, grey, -7.521, 0.045, 0.211, 1.559, 0.258, 0.428);

        builder.pose(5.914, 0, 0.541, 0, () => emblem(builder));
        cornice(builder);
        bracket(builder, -8.517, 2.657, 1.164);
        canopy(builder, -7.525, 2.694, 2.687, 0.427, 1.356);
        canopy(builder, 0.672, 9.684, 3.436, 0.786, 2.354);
        builder.drum(metal, sky, -0.451, 1.965, 1.327, 0.057, 2.974, 0.057, 9);

        for (const [u, v, h] of podlipkiHotelTrees) {
            builder.drum(matte, 0x37_4d_26, u, 1.063, v, 0.081, 2.273, 0.055, 7);
            builder.orb(matte, 0x23_4a_31, u, h * 0.48, v, 0.476, h * 0.508, 0.491, 8);
            builder.orb(matte, 0x34_5d_39, u - 0.032, h * 0.77, v, 0.291, h * 0.311, 0.27, 7);
        }

        steps(builder);
        hotelLettering(builder);
    });
};
