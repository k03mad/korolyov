import * as T from 'three';

import {forEachFootprintEdge} from '../../buildings/footprints.js';
import {buildKostinoNativityChurch} from '../../districts/kostino/nativity-church.js';
import {createSiteFrame, nevskyChapelFrame} from '../site-frames.js';

import {buildNevskyChapel} from './aleksandra-nevskogo.js';
import {buildVladimirChurch} from './vladimir.js';

const {PI} = Math;
const offWhite = 0xff_fa_ed;
const cream = 0xee_d4_b7;
const earth = 0x9f_4d_36;
const copper = 0x27_61_46;
const slate = 0x32_43_50;
const stone = 0xaf_af_a9;

const crown = new T.LatheGeometry(
    [
        [0.985, 0],
        [1, 0.104],
        [0.932, 0.352],
        [0.772, 0.582],
        [0.518, 0.752],
        [0.224, 0.851],
        [0.122, 0.909],
        [0.067, 1.043],
        [0.016, 1.107],
    ].map(([r, h]) => new T.Vector2(r, h)),
    21,
);

const bulb = new T.LatheGeometry(
    [
        [0.65, 0],
        [0.892, 0.237],
        [0.99, 0.494],
        [0.987, 0.702],
        [0.926, 0.905],
        [0.723, 1.104],
        [0.385, 1.312],
        [0.149, 1.508],
        [0.041, 1.735],
        [0, 1.868],
    ].map(([r, h]) => new T.Vector2(r, h)),
    18,
);

const cross = (builder, x, y, z, size, a = 0) => {
    const {rod, box, gold, orb} = builder;
    const tone = 0xf5_c2_42;
    orb(gold, tone, x, y + 0.138 * size, z, size * 0.154, size * 0.19, size * 0.154, 8);
    box(gold, tone, x, y + size * 0.773, z, size * 0.057, size * 1.411, size * 0.06, a);
    box(gold, tone, x, y + size * 0.996, z, size * 0.866, size * 0.076, size * 0.065, a);
    box(gold, tone, x, y + size * 1.268, z, size * 0.342, size * 0.056, size * 0.055, a);

    rod(
        gold,
        tone,
        [x - 0.244 * size * Math.cos(a), y + 0.699 * size, z - 0.244 * size * Math.sin(a)],
        [x + 0.244 * size * Math.cos(a), y + size * 0.542, z + 0.244 * size * Math.sin(a)],
        0.074 * size,
    );
};

const dome = (builder, x, y, z, r, h, colour, cap, gilded = false, round = false) => {
    const {drum, metal, gold, porcelain, geometry, box, glass, level} = builder;
    const chapel = round ? builder.brick : porcelain;

    const p1 = y + h,
        span = r * 0.884;

    drum(chapel, colour, x, y + h * 0.5, z, span, h, span, 16);

    drum(
        porcelain,
        round ? 0xce_84_62 : cream,
        x,
        y + r * 0.091,
        z,
        r * 0.928,
        r * 0.216,
        r * 0.928,
        16,
    );

    drum(chapel, colour, x, p1 - r * 0.123, z, r * 0.943, r * 0.24, r * 0.967, 16);
    drum(metal, 0x94_84_69, x, p1, z, r * 0.988, r * 0.056, r, 20);

    geometry(
        gilded ? gold : metal,
        gilded ? 0xff_d0_70 : cap,
        round ? crown : bulb,
        x,
        p1,
        z,
        r,
        r,
        r,
    );

    cross(builder, x, p1 + r * (round ? 0.94 : 1.55), z, Math.max(0.617, 0.403 * r));
    level(492);

    for (let i = 0; i < 8; i++) {
        const a = PI * 0.25 * i + PI / 16;
        const s = -Math.sin(a);
        const c = Math.cos(a);
        const high = round ? h * 0.62 : h * 0.555;
        const d = r * 0.887;
        const w = r * 0.244;

        box(
            porcelain,
            offWhite,
            x + s * d,
            y + h * 0.49,
            z + c * d,
            w * 1.22,
            high + 0.169,
            0.16,
            a,
        );

        box(
            glass,
            0x29_41_58,
            x + s * (d + 0.074),
            y + h * 0.49,
            z + c * (d + 0.074),
            w,
            high,
            0.104,
            a,
        );

        if (r > 2.1) {
            box(
                porcelain,
                cream,
                x + s * (d + 0.118),
                y + h * 0.618,
                z + c * (d + 0.118),
                w,
                0.083,
                0.086,
                a,
            );
        }
    }

    level();
};

// a segment of the actual footprint and its outward normal
const facade = (builder, x, z, c, s) => {
    const here = (u, h, d) => [x + u * c + s * d, h, z + u * s - c * d];

    const a = Math.atan2(-s, -c);
    const wall = (mat, t, u, h, d, w, b, l) => builder.box(mat, t, ...here(u, h, d), w, b, l, a);

    const arch = (mat, t, u, h, d, width, height, rim) => {
        const path = [];

        for (let i = 0; i <= 12; i++) {
            const archAngle = (i * PI) / 12;
            path.push(here(u + Math.cos(archAngle) * width, h + Math.sin(archAngle) * height, d));
        }

        builder.line(mat, t, path, rim);
    };

    const window = (u, m, ht, w, d = 0.304, arched = true, detail = true) => {
        const dark = builder.glass;
        const light = 0x25_33_40;
        wall(builder.porcelain, offWhite, u, m, d, w + 0.265, ht + 0.18, 0.187);
        wall(dark, light, u, m, d + 0.098, w, ht, 0.088);

        if (arched) {
            const centre = m + ht * 0.5;
            const end = here(u, centre, d + 0.001);
            builder.orb(builder.porcelain, offWhite, ...end, w * 0.609, w * 0.665, 0.111, 10, a);

            builder.orb(
                dark,
                light,
                ...here(u, centre, d + 0.082),
                w * 0.501,
                w * 0.544,
                0.102,
                10,
                a,
            );
        }

        if (!detail) {
            return;
        }

        wall(builder.porcelain, cream, u, m + ht * 0.381, d + 0.162, w + 0.061, 0.082, 0.08);
        wall(builder.porcelain, cream, u, m - ht * 0.5, d + 0.117, w + 0.474, 0.144, 0.257);
    };

    return {here, a, wall, arch, window};
};

const troitsa = (builder, building) => {
    const {box, metal, gold, drum, orb, brick, matte, level, granite} = builder;

    forEachFootprintEdge(building.loops[0], (x, z, u, v, len, c, s) => {
        const {wall, window, arch, here, a} = facade(
            builder,
            (x + u) * 0.5 - building.x,
            (z + v) * 0.5 - building.z,
            c,
            s,
        );

        wall(brick, 0xca_75_56, 0, 6.972, 0.014, len + 0.342, 14.871, 0.591);
        wall(granite, stone, 0, 0.316, 0.172, len + 0.438, 1.164, 0.454);
        wall(metal, copper, 0, 14.435, 0.128, len + 0.527, 0.448, 0.769);

        if (len < 3.878) {
            return;
        }

        const count = Math.max(1, Math.round(len / 6.187)),
            step = len / count;

        for (let i = 0; i < count; i++) {
            const d = (i + 0.5 - count * 0.5) * step;

            orb(
                brick,
                0xcd_79_55,
                ...here(d, 13.691, 0.058),
                step * 0.501,
                step * 0.535,
                0.407,
                12,
                a,
            );

            arch(metal, copper, d, 13.738, 0.389, step * 0.512, step * 0.536, 0.285);
            wall(brick, 0xc1_7a_5b, d - step * 0.5, 7.435, 0.327, 0.417, 13.522, 0.424);
            level(497);
            window(d, 10.367, 4.452, 1.303, 0.373);
            window(d, 4.711, 1.962, 1.156, 0.375, false);
            level();
        }
    });

    const dx = 6.129,
        dz = -0.736;

    box(metal, copper, dx, 14.364, dz, 23, 1.284, 19.973, 0.034);
    dome(builder, dx, 14.446, dz, 5.096, 10.019, 0xc4_6b_53, slate, false, true);

    for (const x of [-1, 1]) {
        for (const z of [-1, 1]) {
            dome(
                builder,
                dx + x * 8.071,
                14.634,
                dz + z * 7.172,
                3.012,
                6.998,
                0xcc_76_5a,
                slate,
                false,
                true,
            );
        }
    }

    const x = -19.284,
        z = -0.636;

    box(brick, 0xc8_79_5e, x, 15.731, z, 8.514, 4.716, 8.24, 0.037);

    for (const h of [18.546, 25.44]) {
        box(brick, 0xd7_8a_68, x, h - 0.416, z, 8.941, 0.885, 8.922, 0.037);
        box(metal, copper, x, h - 0.037, z, 9.089, 0.201, 9.087, 0.037);

        for (const i of [-1, 1]) {
            for (const j of [-1, 1]) {
                box(brick, 0xca_79_58, x + i * 3.153, h + 3.38, z + j * 3.143, 1.924, 6.893, 1.92);
            }
        }

        for (let k = 0; k < 4; k++) {
            const a = k * PI * 0.5,
                c = Math.cos(a),
                s = Math.sin(a);

            const belt = facade(builder, x + s * 3.2, z - c * 3.2, c, s);
            belt.arch(brick, 0xd5_76_53, 0, h + 4.074, 0.12, 2.973, 2.067, 1.384);

            if (h < 21) {
                for (const d of [-1, 1]) {
                    belt.window(d * 1.016, h - 5.028, 3.214, 1.171, 1.086);
                }
            }
        }

        drum(gold, 0x96_6d_42, x, h + 3.054, z, 1.071, 1.732, 0.424, 14);
        drum(metal, 0x54_4d_42, x, h + 4.85, z, 0.129, 2.722, 0.143, 8);
    }

    box(metal, copper, x, 31.682, z, 9.076, 1.144, 9.061, 0.037);
    builder.geometry(metal, slate, crown, x, 32.029, z, 3.561, 3.569, 3.561);
    cross(builder, x, 35.592, z, 1.622);
    const entrance = facade(builder, -23.418, -0.856, 0.038, -0.999);
    entrance.wall(matte, 0x46_2e_21, 0, 2.092, 0.418, 3.187, 4.578, 0.21);
    entrance.arch(metal, copper, 0, 3.698, 1.213, 2.287, 1.856, 0.282);

    for (const sign of [-1, 1]) {
        entrance.wall(brick, earth, 2.031 * sign, 1.839, 1.067, 0.652, 3.812, 1.838);
    }

    for (let j = 0; j < 5; j++) {
        entrance.wall(granite, stone, 0, 0.074 + j * 0.148, 3.87 - 0.463 * j, 5.44, 0.152, 0.498);
    }
};

// smaller chapels and churches have independent proportions and bell towers
const parish = (builder, building) => {
    const {box, drum, rod, level, metal, porcelain, brick, cream: stonework, granite} = builder;
    const little = building.id === 9464 || building.id === 2894;
    const hyp = building.id === 8516;
    const bolshevo = building.id === 8523;
    const tall = hyp || building.id === 3817;
    const r = Math.min(building.l * 0.212, building.w * 0.216, tall ? 4.128 : 3.71);
    const oxide = bolshevo || building.id === 4388;
    let tint;

    if (bolshevo) {
        tint = 0xf9_d1_a2;
    } else if (hyp) {
        tint = 0xff_ff_ec;
    } else {
        tint = oxide ? 0xee_a3_95 : 0xf6_e8_d0;
    }

    let roof;

    if (hyp) {
        roof = 0x38_52_47;
    } else {
        roof = bolshevo ? 0x34_73_5c : 0x27_47_46;
    }

    const eaves = building.height;
    const gilded = hyp || building.id % 3 === 0;

    if (building.id === 6055) {
        box(
            metal,
            0x1d_60_3f,
            0,
            eaves + 0.32,
            0,
            building.w + 0.237,
            0.618,
            building.l + 0.583,
            building.a,
        );

        dome(builder, 1.8, eaves + 0.589, 0, 1.186, 1.06, cream, roof, false);
        return;
    }

    let shade = 0;

    forEachFootprintEdge(building.loops[0], (x, z, u, v, len, c, s) => {
        const plane = facade(builder, (x + u) * 0.5 - building.x, (z + v) * 0.5 - building.z, c, s);
        const {wall, window, arch} = plane;

        wall(
            oxide ? brick : stonework,
            tint,
            0,
            eaves * 0.469,
            0.092,
            len + 0.163,
            eaves * 1.107,
            0.249,
        );

        wall(granite, stone, 0, 0.29, 0.143, len + 0.244, 1.115, 0.364);
        wall(porcelain, offWhite, 0, eaves - 0.194, 0.199, len + 0.377, 0.434, 0.45);
        wall(metal, roof, 0, eaves + 0.107, 0.185, len + 0.582, 0.236, 0.625);

        if (len < 2.367) {
            return;
        }

        level(408);

        const count = Math.max(1, Math.round(len / 3.888)),
            step = len / count;

        const front = !shade && len > 3.64 && len < 10.36;

        for (let i = 0; i < count; i++) {
            const d = (i + 0.5 - count * 0.5) * step;

            if (front && i === Math.floor(count * 0.5)) {
                wall(metal, 0x45_23_1a, d, 1.761, 0.267, 1.919, 3.717, 0.139);
                arch(porcelain, offWhite, d, 3.628, 0.219, 1.125, 0.871, 0.309);
            }

            window(
                d,
                eaves * 0.599,
                eaves * 0.286,
                Math.min(1.432, 0.321 * step),
                0.243,
                true,
                !little,
            );

            wall(
                porcelain,
                offWhite,
                d - step * 0.5,
                eaves * 0.469,
                0.339,
                0.329,
                eaves * 0.964,
                0.279,
            );
        }

        if (front) {
            shade++;
        }

        level();
    });

    const {a} = building,
        {c} = building,
        {s} = building;

    const height = eaves + Math.min(3.094, r * 0.713);

    if (building.simple) {
        for (const dir of [-1, 1]) {
            const z = dir * building.l * 0.25;

            box(
                metal,
                roof,
                -s * z,
                (height + eaves) * 0.5,
                c * z,
                building.w + 0.465,
                0.273,
                Math.hypot(building.l * 0.5, height - eaves) + 0.368,
                a,
                dir * Math.atan((height - eaves) / (building.l * 0.5)),
            );
        }
    } else {
        drum(
            metal,
            roof,
            0,
            (height + eaves) * 0.5,
            0,
            building.w * 0.532,
            height - eaves + 0.262,
            r * 0.609,
            12,
            building.a,
            building.l / building.w,
        );
    }

    if (little) {
        dome(builder, 0, height - 0.32, 0, r * 0.927, r * 0.68, tint, roof, true);
        return;
    }

    const along = tall && building.w > building.l * 1.22 ? building.w * 0.148 : 0;
    dome(builder, c * along, height - 0.673, s * along, r, r * 1.091, tint, roof, gilded);

    if (!tall || building.w < 21.64 || building.l < 8.06) {
        return;
    }

    const offset = building.w * (hyp ? 0.349 : -0.333),
        x = c * offset,
        z = s * offset;

    const m = Math.min(3.196, building.l * 0.199);
    box(porcelain, tint, x, height, z, m * 1.874, 3.62, m * 1.874, a);

    for (const d of [-1, 1]) {
        for (const v of [-1, 1]) {
            box(
                porcelain,
                tint,
                x + d * m * 0.71,
                height + 3.853,
                z + v * m * 0.71,
                m * 0.518,
                5.451,
                m * 0.518,
            );
        }
    }

    drum(metal, 0x62_57_46, x, height + 3.104, z, m * 0.366, 2.243, 0.485, 12);
    rod(metal, slate, [x, height + 3.11, z], [x, height + 6.552, z], 0.242);
    box(porcelain, tint, x, height + 6.547, z, m * 2.08, 0.563, m * 2.08);
    drum(metal, roof, x, height + 8.77, z, m * 1.195, 4.489, 0.688, 8, 0.388);
    dome(builder, x, height + 10.591, z, 1.199, 0.882, cream, roof, gilded);
};

export const registerKorolyovChurches = (site, cityData) => {
    for (const b of cityData.architecture) {
        if (b.type !== 8) {
            continue;
        }

        if (b.id === 2684) {
            site(cityData.vladimir.f, buildVladimirChurch, 933, 39);
            continue;
        }

        if (b.id === 2859) {
            site(createSiteFrame(b.x, b.z, b.a), buildKostinoNativityChurch, 1393, 41);
            continue;
        }

        if (b.id === 2894) {
            site(nevskyChapelFrame, buildNevskyChapel, 974);
            continue;
        }

        site(
            createSiteFrame(b.x, b.z),
            p => (b.id === 6050 ? troitsa(p, b) : parish(p, b)),
            b.height > 10 ? 1024 : 558,
        );
    }
};
