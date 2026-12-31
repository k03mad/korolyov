import {ramp} from '../../../../../city/architecture/bank-facade.js';
import {buildGlassRibbon} from '../../../../../city/architecture/curtain-wall.js';
import {buildShopRails} from '../../../../../city/architecture/shopfronts/fittings.js';
import {buildStoop} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildRecessedEntry} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildBicycle} from '../../../../../traffic/cyclists/bicycle.js';
import {buildCampusFlag} from '../../../buildings/facades/campus.js';

import {sideEntries} from './complex-plan.js';

const cream = 0xee_e3_c1;
const navy = 0x39_5a_71;
const frame = 0xcc_d2_cb;
const steel = 0x65_73_78;
const half = Math.PI * 0.5;

const glass = (builder, x, z, w, lo, hi, n, rows) => {
    const {box, metal, level} = builder;

    buildGlassRibbon(
        builder,
        [
            [x - w * 0.5, z],
            [x + w * 0.5, z],
        ],
        lo,
        hi,
        {n, rows, silver: true, split: false, tint: 0x9b_a8_a7},
    );

    for (const y of [lo, hi]) {
        box(metal, frame, x, y, z + 0.055, w + 0.168, 0.122, 0.11);
    }

    level(318);

    for (let i = 0; i <= n; i++) {
        box(metal, frame, x + w * (i / n - 0.5), (hi + lo) / 2, z + 0.041, 0.055, hi - lo, 0.102);
    }

    for (let i = 1; i < rows; i++) {
        box(metal, frame, x, lo + (i * (hi - lo)) / rows, z + 0.064, w, 0.047, 0.086);
    }

    level();
};

// three separate porches share a line of tall sports hall windows
const sideEntrance = (builder, x, w, s) => {
    const {box, metal, matte} = builder;
    const u = x + s * (w * 0.5 - 1.621);
    const y = 0.435;
    const n = Math.ceil(w / 2.485);
    box(metal, steel, x, 3.319, 1.58, w + 0.384, 0.098, 3.211, 0, 0.043);
    box(matte, 0x93_8a_80, x, 0.073, 1.216, w, 0.682, 2.528);
    box(metal, 0x3e_50_55, u, y + 1.122, 0.182, 1.743, 2.25, 0.126);
    buildRecessedEntry(builder, u, y, 0.286, 1.75, 2.284, frame);
    buildStoop(builder, u, 2.445, 2.483, y, 3, 0.146, 0.271);

    for (let i = 0; i <= n; i++) {
        const a = x + (w - 0.185) * (i / n - 0.5);

        if (Math.abs(a - u) < 1.041) {
            continue;
        }

        box(metal, steel, a, 1.792, 2.743, 0.089, 2.913, 0.093);
        box(matte, 0x73_66_60, a, 0.293, 2.743, 0.413, 0.657, 0.413);
    }

    const end = u - s * 1.382;
    const start = x - s * (w * 0.5 - 0.17);
    buildShopRails(builder, Math.min(start, end), Math.max(start, end), y, y, 2.536, steel, n - 1);
};

const wall = (builder, west) => {
    const {box, metal, level} = builder;
    box(metal, navy, 0, 11.947, 0.017, 63.281, 0.331, 0.495);

    for (const x of [-30.966, 30.966]) {
        box(metal, navy, x, 5.896, 0.074, 0.334, 12.074, 0.243);
    }

    level(283);

    for (let i = -25; i <= 25; i++) {
        box(metal, 0xd4_c8_ac, i * 1.193, 6.111, 0.036, 0.088, 11.152, 0.134);
    }

    level();

    for (const x of [-17.762, -5.612, 6.545]) {
        glass(builder, x, 0.208, 11.618, 3.754, 8.48, 9, 4);
    }

    for (const x of [-27.911, 18.097]) {
        glass(builder, x, 0.201, 1.837, 3.547, 8.48, 2, 4);
    }

    if (west) {
        for (const item of sideEntries) {
            sideEntrance(builder, ...item);
        }

        for (const [x, v, angle] of [
            [26.638, 0.932, 1.34],
            [28.284, 0.863, 1.69],
        ]) {
            level(147);

            builder.pose(x, 0.024, v, angle, () =>
                buildBicycle(builder, metal, 0x43_49_4b, false, true),
            );

            level();
        }
    }

    for (const x of [-30.324, -11.573, 12.431, 30.354]) {
        box(metal, steel, x, 6.03, 0.169, 0.116, 11.622, 0.124);
    }
};

const buildSouthEntrance = builder => {
    const {box, matte, metal, pose, level} = builder;
    box(metal, 0x3e_5b_6d, 0, 4.388, 0.068, 20.878, 9.038, 0.169);

    for (const x of [-10.47, 10.47]) {
        box(metal, cream, x, 4.372, 0.387, 0.301, 8.934, 0.819);
    }

    box(metal, cream, 0, 9.058, 0.362, 21.254, 0.306, 0.748);
    glass(builder, 0, 0.248, 20.351, 4.668, 6.953, 18, 2);
    glass(builder, 0, 0.236, 20.371, 0.543, 3.422, 16, 2);
    box(metal, frame, 0, 4.047, 0.424, 20.211, 1.149, 0.436);

    for (const x of [-3.067, 0.014, 3.082]) {
        buildRecessedEntry(builder, x, 0.568, 0.446, 2.713, 2.568, frame);
    }

    box(metal, navy, 0, 3.541, 1.977, 21.633, 0.13, 3.95, 0.003, 0.026);
    box(matte, 0x96_98_92, 0, 0.043, 1.331, 20.839, 1.003, 2.778);

    for (const x of [-10.238, -6.862, -3.466, 3.466, 6.862, 10.238]) {
        box(metal, steel, x, 1.873, 3.569, 0.111, 3.214, 0.111);
    }

    buildStoop(builder, 1.926, 2.681, 12.167, 0.543, 4, 0.138, 0.222, false);
    ramp(builder, -4.339, 2.886, 0.545, 8.912, -1, steel);
    buildShopRails(builder, 8.258, 10.406, 0.541, 0.541, 2.63, steel, 2);

    for (const x of [-10.852, -5.484, -0.252, 5.155, 10.127]) {
        box(metal, steel, x, 10.721, 0.126, 1.227, 0.547, 0.284);
        level(287);

        for (let i = 0; i < 5; i++) {
            box(metal, 0x9a_9f_9d, x, 10.527 + i * 0.093, 0.292, 1.176, 0.039, 0.098, 0, 0.29);
        }

        level();
    }

    level(164);

    const plaque = builder.graphic('komitetskaya-sports-school', 496, 338, ctx => {
        ctx.fillStyle = '#153e70';
        ctx.fillRect(0, 0, 496, 338);
        ctx.fillStyle = '#efefe7';
        ctx.textAlign = 'center';
        ctx.font = 'bold 34px Arial';
        ctx.fillText('СПОРТИВНАЯ ШКОЛА', 248, 91);
        ctx.fillText('ОЛИМПИЙСКОГО РЕЗЕРВА', 248, 152, 463);
        ctx.font = 'bold 59px Arial';
        ctx.fillText('«КОРОЛЁВ»', 248, 248);
    });

    box(metal, navy, -11.592, 2.264, 0.173, 1.346, 0.94, 0.166);
    builder.panel(plaque, 0xff_ff_ff, -11.592, 2.264, 0.265, 1.297, 0.913);
    level();

    for (const s of [-1, 1]) {
        const bands = s < 0 ? [0xbf_34_31, 0xb7_29_27, 0xb1_26_23] : undefined;

        pose(
            12.12 * s,
            4.441,
            0.126,
            s > 0 ? 0.364 : Math.PI - 0.364,
            () => buildCampusFlag(builder, 0, 0, 0, 2.573, bands),
            0.738,
            s * 0.537,
            -0.244,
        );
    }
};

export const buildKomitetskayaArena = (builder, b) => {
    const {box, matte, metal, pose, level} = builder;

    const x = b.w * 0.5,
        z = b.l * 0.5;

    box(matte, cream, 0, 5.657, 0, b.w, 12.488, b.l);
    box(matte, 0x81_7d_70, 0, -0.108, 0, b.w + 0.157, 1.147, b.l + 0.139);

    for (const s of [-1, 1]) {
        pose(0, 0, s * z, s === 1 ? 0 : Math.PI, () => wall(builder, s > 0));

        pose(s * x, 0, 0, -s * half, () => {
            for (const e of [-1, 1]) {
                box(metal, navy, e * (z - 0.165), 5.921, 0.067, 0.331, 12.052, 0.343);
            }

            if (s > 0) {
                buildSouthEntrance(builder);
            } else {
                box(metal, steel, 0, 11.919, 0.102, b.l, 0.262, 0.376);
                box(metal, 0x73_7e_7e, 7.236, 1.616, 0.106, 2.711, 3.036, 0.189);
                buildRecessedEntry(builder, 7.236, 0.11, 0.214, 2.739, 3.011, steel);
            }
        });

        box(
            metal,
            0xaa_ae_ae,
            0,
            12.228,
            z * 0.514 * s,
            b.w + 0.385,
            0.24,
            z + 0.613,
            0,
            s * 0.044,
        );
    }

    box(metal, frame, 0, 12.612, 0, b.w + 0.541, 0.138, 0.433);
    level(375);

    for (let i = -25; i <= 25; i++) {
        for (const s of [-1, 1]) {
            box(
                metal,
                0x98_a2_a8,
                1.229 * i,
                12.37,
                z * 0.511 * s,
                0.057,
                0.058,
                z + 0.564,
                0,
                s * 0.044,
            );
        }
    }

    for (let i = 0; i < 39; i++) {
        box(metal, steel, x + 0.406, i * 0.327, -z + 0.528, 0.341, 0.036, 0.838);
    }

    for (const v of [-z + 0.119, -z + 0.944]) {
        box(metal, steel, x + 0.543, 6.315, v, 0.067, 12.922, 0.054);
    }

    level();
};
