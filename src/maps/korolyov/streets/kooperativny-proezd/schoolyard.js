import {
    buildBasketballHoop,
    createFieldLines,
    mat,
} from '../../../../city/furniture/sports-ground.js';

import {buildPlayground} from './playground.js';
import {buildColouredMat, buildRunningTrack} from './running-track.js';
import {campusEntries, campusLamps} from './schoolyard-plan.js';

const steel = 0x5d_65_6b;
const paint = 0x8b_91_94;
const dark = 0x32_37_3d;
const {PI} = Math;

export const buildSchoolGate = (builder, width, hinge) => {
    const {box, metal} = builder;
    const half = width * 0.5;

    const span = (x, w) => {
        for (const y of [0.146, 1.763, 1.911]) {
            box(metal, steel, x, y, 0, w, 0.038, 0.05);
        }

        const n = Math.ceil(w / 0.125);

        for (let i = 0; i <= n; i++) {
            box(
                metal,
                steel,
                x + w * (i / n - 0.5),
                1.028,
                0,
                i === 0 || i === n ? 0.051 : 0.021,
                1.788,
                0.031,
            );
        }

        box(metal, dark, x + w * 0.382, 0.979, 0.056, 0.244, 0.042, 0.063);
    };

    for (const s of [-1, 1]) {
        box(metal, steel, half * s, 0.953, 0, 0.112, 2.156, 0.116);
    }

    if (hinge) {
        builder.pose(hinge * half, 0, -half, -PI * 0.5, () => span(0, width));
        return;
    }

    const walk = width > 5 ? 1.614 : 0;

    for (const side of [-1, 1]) {
        span(-walk * 0.5 + side * (width - walk) * 0.25, (width - walk) * 0.5 - 0.064);
    }

    if (walk) {
        box(metal, steel, half - walk, 0.953, 0, 0.112, 2.156, 0.117);
        span(half - walk * 0.5, walk - 0.118);
    }
};

const buildCabin = ({box, metal, matte}) => {
    box(metal, paint, 0, 1.109, 0, 1.524, 2.339, 1.637);
    box(metal, steel, 0, 2.331, 0, 1.621, 0.121, 1.749);

    for (let i = 0; i < 4; i++) {
        const a = i * PI * 0.5;
        const n = Math.cos(a);
        const m = Math.sin(a);
        const depth = i % 2 ? 0.776 : 0.832;
        const fixed = (y, w, h, r, tone, d) => box(matte, tone, -m * d, y, n * d, w, h, r, a);
        fixed(1.598, 1.282, 1.164, 0.052, 0x55_64_6b, depth);

        for (let j = 0; j < 20; j++) {
            fixed(2.093 - j * 0.052, 1.187, 0.035, 0.01, 0xc0_bd_ae, depth + 0.029);
        }

        fixed(1.603, 0.044, 1.118, 0.036, steel, depth + 0.04);

        for (let j = -5; j <= 5; j++) {
            const t = j * 0.131;

            box(
                metal,
                0x7d_85_8c,
                n * t - m * depth,
                0.464,
                m * t + n * depth,
                0.018,
                0.977,
                0.037,
                a,
            );
        }
    }
};

const buildCourts = builder => {
    const red = 0x91_49_3f;
    const {line, arc} = createFieldLines(builder, 0.081);
    mat(builder, -57.426, -76.218, -44.812, -51.361, red);
    mat(builder, 46.24, -82.302, 63.657, -54.63, red);

    buildColouredMat(
        builder,
        46.399,
        -53.136,
        63.501,
        -11.694,
        [0xe1_c6_d7, 0xf3_e5_c8, 0x84_a9_cf],
        2.451,
    );

    const x = 55.019,
        z = -68.369;

    line(x - 7.136, z, x + 7.136, z, 0.059);
    arc(x, z, 1.817);

    for (const s of [-1, 1]) {
        const end = z + 12.204 * s;
        const key = z + 7.423 * s;

        mat(
            builder,
            x - 2.329,
            Math.min(end, key),
            x + 2.329,
            Math.max(end, key),
            0x6a_88_ae,
            0.054,
        );

        line(x - 7.136, end, x + 7.136, end);
        line(x + 7.136 * s, z - 12.204, x + 7.136 * s, z + 12.204);
        line(x - 2.329, key, x + 2.329, key);
        line(x + 2.329 * s, z - 12.204, x + 2.329 * s, z - 7.423);
        line(x + 2.329 * s, z + 12.204, x + 2.329 * s, z + 7.423);
        arc(x, key, 1.809);
        arc(x, z + 11.219 * s, 6.51, -PI * (s + 1) * 0.5, PI * (1 - s) * 0.5);
        buildBasketballHoop(builder, x, z + 11.249 * s, s);
        buildBasketballHoop(builder, -59.271, s === 1 ? -1.318 : -28.942, s);
    }
};

export const buildSchoolyard = builder => {
    buildRunningTrack(builder);
    buildCourts(builder);
    buildPlayground(builder);

    for (const [x, z, width, a, hinge] of campusEntries) {
        builder.pose(x, builder.ground(x, z), z, a, () => buildSchoolGate(builder, width, hinge));
    }

    builder.pose(50.85, builder.ground(50.85, 68.81), 68.81, -0.021, () => buildCabin(builder));
    builder.level(307);

    for (const [x, z] of campusLamps) {
        const y = builder.ground(x, z);
        builder.box(builder.metal, dark, x, y + 2.209, z, 0.106, 4.793, 0.113);
        builder.box(builder.metal, dark, x + 0.435, y + 4.553, z, 0.921, 0.107, 0.116);
        builder.box(builder.matte, 0xff_f2_d8, x + 0.541, y + 4.485, z, 0.671, 0.047, 0.095);
    }

    builder.level();
};
