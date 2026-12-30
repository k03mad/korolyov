import {
    buildBalconies,
    buildCondenser,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {roundLight} from '../../../../city/architecture/vaulted-porch.js';
import {tracedWalls, casements} from '../../buildings/facades/civic-facades.js';
import {buildStairwellEntryDoor} from '../kominterna/shops.js';

import {buildOktyabrskayaArcade} from './twin-house-arcade.js';
import {buildOktyabrskayaStorefronts} from './twin-house-storefronts.js';

const {PI} = Math,
    sides = [-1, 1];

const honey = 0xc9_ac_83;
const wheat = 0xd7_b9_94;
const brown = 0x9a_59_45;
const sand = 0xdf_bd_8b;
const ecru = 0xe6_e1_d7;
const iron = 0x46_3c_38;
const grey = 0x96_94_8a;
const cream = 0xe4_d8_c6;
const step = 2.903;
const base = 4.263;
const top = 16.615;

const openRail = (builder, x, y, z, w, c) => {
    const {box, metal} = builder;
    box(builder.concrete, brown, x, y, z + 0.562, w + 0.131, 0.162, 1.142);

    for (const s of sides) {
        box(metal, c, x + s * w * 0.5, y + 0.578, z + 0.584, 0.079, 0.844, 1.096);
        box(metal, iron, x + s * w * 0.5, y + 1.251, z + 0.553, 0.039, 0.037, 1.115);
        box(metal, iron, x + s * w * 0.5, y + 0.74, z + 1.079, 0.054, 1.067, 0.056);
        box(metal, ecru, x + s * (w * 0.5 - 0.416), y + 1.197, z + 0.114, 0.82, 2.104, 0.112);

        box(
            builder.glass,
            0x59_62_64,
            x + s * (w * 0.5 - 0.416),
            y + 1.607,
            z + 0.197,
            0.676,
            1.183,
            0.087,
        );
    }

    box(metal, c, x, y + 0.578, z + 1.111, w, 0.846, 0.09);

    for (const h of [0.142, 0.981, 1.281]) {
        box(metal, iron, x, y + h, z + 1.174, w + 0.052, 0.036, 0.051);
    }

    builder.level(164);

    for (let i = 0; i < 17; i++) {
        box(metal, c, x + w * (i / 16 - 0.5), y + 0.567, z + 1.171, 0.029, 0.857, 0.024);
    }

    for (let i = -2; i <= 2; i++) {
        box(metal, iron, x + w * 0.193 * i, y + 1.116, z + 1.184, 0.028, 0.37, 0.036);
    }

    builder.level();
};

const balconyWindows = (builder, x, i, rows = 3) => {
    for (let j = 0; j < rows; j++) {
        const seed = 0.213 * i + j * 0.314;
        const base0 = base + (4 - rows + j) * step + 0.074;

        if ((i * 3 + j) % 5 === 0 || (j === rows - 1 && i % 3 === 0)) {
            openRail(builder, x, base0, 0.129, 2.563, i % 2 ? sand : 0xb2_8e_5a);
        } else {
            buildBalconies(builder, {
                x,
                z: 0.118,
                base: base0,
                n: 2,
                h: step,
                w: 2.688,
                rows: 1,
                depth: 1.034,
                color: [cream, grey, 0x9d_82_70, ecru, 0xe6_bd_88][(i + j) % 5],
                seed,
                tile: wallFinish.rib,
            });
        }
    }
};

const upper = (builder, i, w, north, front) => {
    const {box, metal} = builder;
    const stone = i % 3 ? honey : wheat;
    const rows = front && north ? 3 : 4;
    const odd = front ? 22 : Math.max(1, Math.round(w / 3.184));
    const y = base + (4 - rows) * step;

    casements(builder, 0, 0.074, w, rows, {
        n: odd,
        width: 1.399,
        height: 1.607,
        base: y,
        h: step,
        tint: stone,
        seed: 0.888 + i * 0.413,
        tile: wallFinish.whiteBrick,
        kind: wallStyle.sash,
        sill: 0xb8_a2_8b,
        cap: 0.536,
        units: 0.061,
        plinth: 0,
    });

    if (front) {
        for (const [k, no] of (north
            ? [1, 5, 7, 10, 14, 16, 19]
            : [1, 3, 7, 10, 12, 16, 18, 20]
        ).entries()) {
            balconyWindows(builder, w * ((no + 0.5) / odd - 0.5), k + 2 + (north ? 1 : 0));
        }

        const pipes = north
            ? [-31.328, -11.345, 1.686, 26.818]
            : [-26.742, -13.988, -2.548, 9.972, 21.737, 34.587];

        for (const u of pipes) {
            buildRainPipe(builder, u, 16.445, 0.263, north ? 7.327 : 0.382);
        }
    } else if ((!north && i === 3) || (north && i === 4)) {
        for (let k = 1; k < odd; k += 3) {
            balconyWindows(builder, w * ((k + 0.5) / odd - 0.5), i + k);
        }
    }

    for (const [q, d, tint] of [
        [16.089, 0.249, 0xc7_99_74],
        [16.271, 0.474, 0xb7_80_5f],
        [16.488, 0.844, brown],
        [16.671, 0.969, iron],
    ]) {
        box(metal, tint, 0, q, d * 0.29, w + 0.104, 0.137, d);
    }

    const n = Math.max(2, Math.floor(w / 2.032));

    for (let j = 0; j <= n; j++) {
        const x = (j / n - 0.5) * w;
        box(metal, iron, x, 16.972, -0.097, 0.029, 0.799, 0.034);
        box(builder.matte, sand, x, 16.331, 0.373, 0.151, 0.363, 0.684, 0, 0.195);
    }

    for (const q of [16.973, 17.316]) {
        box(metal, iron, 0, q, -0.104, w + 0.034, 0.037, 0.036);
    }
};

const slopeRoof = (builder, u, v, w, d, h) => {
    const {box, metal} = builder;

    const color = 0x84_71_6a,
        r = d * 0.5;

    const a = Math.atan2(h, r),
        len = Math.hypot(r, h);

    for (const s of sides) {
        box(metal, color, u, top + 0.543 * h, v + s * r * 0.5, w, 0.135, len + 0.019, 0, s * a);
        builder.level(321);

        for (let j = 0; j < w / 1.82; j++) {
            box(
                metal,
                color,
                u + j * 1.82 - w * 0.494,
                top + 0.543 * h + 0.058,
                v + s * r * 0.5,
                0.052,
                0.044,
                len,
                0,
                s * a,
            );
        }

        builder.level();
    }

    const count = Math.floor(w / 5.325);

    for (let i = 0; i < count; i++) {
        const x = u + ((i + 0.504 - count * 0.5) * w) / count,
            z = v + Math.sin(i * 42) * r * 0.493;

        const y = top + h * (1 - Math.abs(z - v) / r);
        box(builder.matte, i % 4 ? cream : wheat, x, y + 0.427, z, 1.044, 1.276, 0.761);
        box(metal, iron, x, y + 1.126, z, 1.239, 0.158, 0.937);
    }

    for (const s of sides) {
        const x = u + w * s * 0.499;

        builder.skin(
            builder.matte,
            honey,
            [
                [
                    [x, top, v - r],
                    [x, top, v],
                    [x, top, v + r],
                ],
                [
                    [x, top, v - r],
                    [x, top + h, v],
                    [x, top, v + r],
                ],
            ],
            s > 0,
        );
    }
};

const rear = (builder, i, w, north) => {
    const {box, metal} = builder;
    const arc = north && i === 1;
    const n = Math.max(2, Math.round(w / 3.16));
    const door = north ? i === 0 || i === 2 || i === 6 : i === 4 || i === 6 || i === 0 || i === 7;

    casements(builder, 0, 0.112, w, 1, {
        n,
        base: 0.991,
        h: 3.383,
        cap: 0,
        width: arc ? 0 : 1.376,
        height: 1.774,
        tint: i === 4 ? honey : wheat,
        tile: wallFinish.whiteBrick,
        plinth: north ? 0x8e_75_6a : 0x8c_4c_48,
        kind: wallStyle.sash,
        sill: grey,
    });

    box(metal, 0x92_4e_39, 0, 4.198, 0.099, w + 0.087, 0.136, 0.237);

    if (door) {
        const pos = w > 28 ? [-0.278 * w, 0.278 * w] : [w < 9 ? 0.074 : 0];

        for (const u of pos) {
            box(builder.matte, honey, u, 1.966, 0.168, 2.419, 4.293, 0.198);
            buildStairwellEntryDoor(builder, u, 0.327, 0.297, brown);
            box(builder.metal, 0x83_50_44, u, 3.567, 0.332, 0.163, 1.511, 0.082);
        }
    }

    if (arc) {
        roundLight(builder, 0, 0.249, 1.069, 4.231, 3.788, {
            frame: ecru,
            lintel: brown,
            bays: 3,
            rails: 1,
            jamb: 0.139,
        });

        box(builder.concrete, grey, 0, 1.419, 0.565, 3.535, 2.963, 0.295);

        for (const j of [1, 2, 3, 4]) {
            box(builder.matte, 0xc5_c2_b9, 0, j * 0.611, 0.727, 3.568, 0.023, 0.061);
        }

        for (const s of sides) {
            buildStairwellEntryDoor(builder, s * 5.094, 0.302, 0.154, brown);
            buildCondenser(builder, s * 9.408, 3.411, 0.211, s);

            for (let j = 0; j < 3; j++) {
                const x = s * (9.025 + 4.021 * j);
                box(metal, cream, x, 2.471, 0.277, 1.623, 1.796, 0.118);
                box(builder.glass, 0x43_50_5b, x, 2.469, 0.367, 1.45, 1.638, 0.069);
                box(metal, cream, x, 2.476, 0.422, 0.074, 1.645, 0.062);
            }
        }
    }

    for (const s of sides) {
        buildRainPipe(builder, s * (w * 0.5 - 0.421), 16.39, 0.272, 0.211);
    }
};

export const buildOktyabrskayaTwinHouse = (builder, building) => {
    const north = building.id === 2236;

    tracedWalls(builder, building, top, north ? 0xc0_ad_8e : 0xbe_9a_78, (i, w) => {
        const main = i === (north ? 5 : 2);

        if (main) {
            if (north) {
                buildOktyabrskayaArcade(builder, w);
            } else {
                buildOktyabrskayaStorefronts(builder, w);
            }

            addAddressPlate(
                builder,
                'ОКТЯБРЬСКАЯ',
                north ? '9' : '12/2',
                -w * 0.5 + 1.727,
                north ? 6.518 : 3.541,
                0.526,
            );
        } else {
            rear(builder, i, w, north);
        }

        upper(builder, i, w, north, main);
    });

    if (north) {
        slopeRoof(builder, 0.03, 12.941, 68.224, 14.365, 1.691);

        builder.pose(27.636, 0, -7.069, PI * 0.5, () =>
            slopeRoof(builder, 0, 0, 26.471, 12.719, 1.491),
        );
    } else {
        slopeRoof(builder, 0, 13.722, 70.524, 15.244, 1.769);

        builder.pose(-26.562, 0, -7.575, PI * 0.5, () =>
            slopeRoof(builder, 0, 0, 27.525, 17.316, 1.717),
        );
    }
};
