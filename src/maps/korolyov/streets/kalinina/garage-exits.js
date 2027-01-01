import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';

import {doorSwing, railBarrier} from './garage-plan.js';
import {
    deckHeight,
    deckHalfWidth,
    gateDepth,
    gateRail,
    portalCentre,
    portalHalf,
    portalWidth,
    wings,
} from './garage-ramp.js';

const sides = [-1, 1];
const iron = 0x65_48_41;
const ochre = 0xe0_b3_67;
const rust = 0x96_42_36;
const oxide = 0x73_32_2b;
const zinc = 0x61_5c_51;
const cement = 0x90_8c_83;
const base = 0x4c_42_3f;
const deck = 0x83_7f_79;

const brick = (builder, w, h, y, z = 0, color = ochre) => {
    buildElevation(builder, {w, base: y, h, width: 0, z, tile: wallFinish.whiteBrick, color});
};

const buildDoorLeaf = (builder, w) => {
    const {box, metal} = builder;
    box(metal, rust, 0, 1.158, 0, w, 2.351, 0.071);

    for (const s of [-1, 0, 1]) {
        box(metal, oxide, s * (w * 0.5 - 0.029), 1.179, 0.037, 0.058, 2.396, 0.063);
    }

    for (const h of [0.026, 2.322]) {
        box(metal, oxide, 0, h, 0.038, w, 0.061, 0.065);
    }
};

const buildPortal = (builder, sign) => {
    const {box, metal, matte, concrete, pose, panel, level} = builder;
    const c = portalCentre * sign;
    const w = portalWidth;
    const inner = c - w * 0.5 * sign;
    const outer = c + w * 0.5 * sign;
    const leaf = w * 0.5;
    const angle = Math.PI * 0.5 - doorSwing;

    for (const u of [inner, outer]) {
        box(matte, 0x52_8a_73, u, 1.134, gateDepth * 0.5, 0.056, 2.433, gateDepth);
        box(metal, iron, u, 1.147, 0.033, 0.074, 2.432, 0.091);
    }

    const paving = [0, gateDepth].map(z =>
        [outer, inner].map(x => [
            x,
            builder.data.land(...builder.f.at(x, z)) - builder.y + 0.013,
            z,
        ]),
    );

    builder.skin(concrete, cement, paving, sign < 0);
    box(metal, 0x33_30_2d, c, 1.143, gateDepth, w, 2.508, 0.113);
    box(concrete, 0x71_69_60, c, 2.357, gateDepth * 0.5, w, 0.116, gateDepth);

    for (let i = 0; i < 15; i++) {
        box(metal, 0x49_45_43, c, 0.086 + i * 0.148, gateDepth - 0.063, w - 0.208, 0.141, 0.084);
    }

    box(metal, 0x31_2f_2c, c, 1.067, gateDepth - 0.118, 0.062, 2.22, 0.047);

    pose(inner - sign * leaf * 0.5, 0, -0.064, Math.PI, () => buildDoorLeaf(builder, leaf));

    pose(
        outer + sign * Math.sin(doorSwing) * leaf * 0.5,
        0,
        -Math.cos(doorSwing) * leaf * 0.5,
        -sign * angle,
        () => buildDoorLeaf(builder, leaf),
    );

    const label = sign > 0 ? 'ВЫЕЗД-2' : 'ВЫЕЗД-1';
    box(metal, 0xc0_c1_bf, c, 2.818, -0.078, 1.613, 0.616, 0.101);
    box(metal, 0x1d_36_70, c, 2.818, -0.142, 1.566, 0.576, 0.043);
    panel(builder.letters(label), 0xf5_f5_ea, c, 2.818, -0.169, 1.224, 0.314, Math.PI);

    level(124);

    for (const s of sides) {
        box(
            metal,
            0x59_57_4c,
            outer + 0.067 * sign,
            1.232 + s * 0.792,
            -0.049,
            0.117,
            0.178,
            0.117,
        );
    }

    const z = -2.168;
    const y = builder.ground(c, z);
    box(metal, 0x44_46_43, c, y + 0.005, z, 0.651, 0.025, 0.257);

    for (let i = 0; i < 10; i++) {
        box(metal, 0x85_86_83, c + (i - 4.5) * 0.064, y + 0.022, z, 0.023, 0.025, 0.245);
    }

    level();
};

const buildPortalFront = builder => {
    const {box, matte, pose} = builder;
    const outer = portalCentre + portalWidth * 0.5;
    const inner = portalCentre - portalWidth * 0.5;
    const h = deckHeight(0);
    box(matte, base, 0, 1.188, gateDepth + 0.563, portalHalf * 2, 2.89, 1.216);
    box(matte, ochre, 0, 1.046, gateDepth * 0.5, inner * 2, 2.658, gateDepth);
    box(matte, ochre, 0, 2.691, gateDepth * 0.5, portalHalf * 2, 0.772, gateDepth);

    pose(
        0,
        2.441,
        -0.031,
        0,
        () => {
            box(builder.metal, oxide, 0, 0, 0, 0.173, 0.173, 0.067);
        },
        1,
        0,
        Math.PI * 0.25,
    );

    pose(0, 0, -0.017, Math.PI, () => brick(builder, portalHalf * 2, h - 2.31, 2.31));

    for (const dir of sides) {
        const x = dir * (outer + portalHalf) * 0.5;
        box(matte, ochre, x, 1.046, gateDepth * 0.5, portalHalf - outer, 2.658, gateDepth);
        pose(x, 0, -0.017, Math.PI, () => brick(builder, portalHalf - outer, 2.526, -0.216));
        buildPortal(builder, dir);
    }
};

export const buildGaragePost = (builder, x, y, z, drop = 0) => {
    const {box, metal, matte} = builder;
    box(matte, ochre, x, y + 0.536 - drop * 0.5, z, 0.417, 1.291 + drop, 0.417);
    box(metal, oxide, x, y + 1.231, z, 0.489, 0.081, 0.488);
    builder.level(168);
    builder.drum(metal, rust, x, y + 1.329, z, 0.345, 0.188, 0.018, 4, Math.PI * 0.25);

    for (let i = 0; i < 4; i++) {
        builder.pose(x, y, z, i * Math.PI * 0.5, () =>
            brick(builder, 0.417, 1.227 + drop, -0.032 - drop, 0.217),
        );
    }

    builder.level();
};

export const buildGarageSpan = (builder, start, end, rise = 0) => {
    const {rod, metal, level} = builder;
    const [x, y, z] = start;
    const [u, h, v] = end;
    const count = Math.ceil(Math.hypot(u - x, v - z) / 0.204);
    const at = (t, l) => [x + (u - x) * t, y + (h - y) * t + l, z + (v - z) * t];
    rod(metal, oxide, at(0, 0.046), at(1, 0.046), 0.364, 0.132);

    const top = t => at(t, 1.083 + 4 * rise * t * (1 - t));
    rod(metal, iron, at(0, 0.226), at(1, 0.226), 0.044, 0.044);

    if (rise) {
        builder.line(
            metal,
            iron,
            Array.from({length: 9}, (_, i) => top(i / 8)),
            0.044,
        );
    } else {
        rod(metal, iron, top(0), top(1), 0.044, 0.044);
    }

    level(204);

    for (let i = 1; i < count; i++) {
        rod(metal, iron, at(i / count, 0.223), top(i / count), 0.02);

        if (i > 1) {
            for (const k of [1, -1]) {
                const mid = 0.646 + 0.34 * k;

                builder.line(
                    metal,
                    iron,
                    [
                        at((i - 1) / count, mid - k * 0.1),
                        at((i - 0.855) / count, mid - k * 0.029),
                        at((i - 0.5) / count, mid),
                        at((i - 0.145) / count, mid - k * 0.029),
                        at(i / count, mid - k * 0.1),
                    ],
                    0.014,
                );
            }
        }
    }

    level();
};

const buildWall = (builder, x, z, u, v, h) => {
    const {box, metal, matte} = builder;
    const span = Math.hypot(u - x, v - z);
    const orientation = Math.atan2(v - z, u - x);
    const w = span + 0.097;

    builder.pose((u + x) * 0.5, 0, (z + v) * 0.5, orientation, () => {
        box(matte, ochre, 0, h * 0.5 - 0.245, 0, w, h + 0.49, 0.421);
        box(metal, zinc, 0, h + 0.023, 0, w + 0.052, 0.082, 0.497);
        brick(builder, w, h + 0.434, -0.434, 0.223);
        builder.pose(0, 0, 0, Math.PI, () => brick(builder, w, h + 0.434, -0.434, 0.223));
    });
};

const buildDeck = builder => {
    const y = (x, z) =>
        builder.data.land(...builder.f.at(x, z)) - builder.y + deckHeight(z) + 0.014;

    const fence = points => {
        points.forEach(([x, z], i) => {
            if (i) {
                const [u, v] = points[i - 1];
                buildGarageSpan(builder, [u, y(u, v), v], [x, y(x, z), z]);
            }

            buildGaragePost(builder, x, y(x, z), z);
        });
    };

    const surface = [];

    for (let i = 0; i <= 91; i++) {
        const z = (26.801 * i) / 91;
        const w = deckHalfWidth(z);
        surface.push([w, w * 0.51, 0, -w * 0.51, -w].map(x => [x, y(x, z), z]));
    }

    builder.skin(builder.matte, deck, surface);

    const north = [
        [-portalHalf, 0],
        [-1.714, 0],
        [1.714, 0],
        [portalHalf, 0],
    ];

    fence(north);

    for (const s of sides) {
        const spans = gateRail.map(([z, x]) => [s * x, z]);

        for (let i = 1; i < spans.length; i++) {
            const [x, z] = spans[i - 1],
                [u, v] = spans[i];

            const h = y(x, z),
                k = y(u, v);

            buildGaragePost(builder, u, k, v);
            buildGarageSpan(builder, [x, h, z], [u, k, v]);
            const w = Math.hypot(u - x, v - z);
            const inner = Math.min(h, k);
            const dir = Math.atan2(v - z, u - x) + (s < 0 ? 0 : Math.PI);

            builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, dir, () => {
                builder.box(
                    builder.matte,
                    base,
                    0,
                    inner * 0.5 - 0.243,
                    0,
                    w + 0.019,
                    inner + 0.479,
                    0.197,
                );

                brick(builder, w + 0.012, Math.max(0.126, inner - 0.217), 0.217, 0.107);
            });

            builder.skin(
                builder.matte,
                ochre,
                [
                    [
                        [x, inner - 0.027, z],
                        [u, inner - 0.027, v],
                    ],
                    [
                        [x, h, z],
                        [u, k, v],
                    ],
                ],
                s > 0,
            );
        }
    }

    const {x, z, w} = railBarrier;
    const count = 4;

    for (let i = 0; i <= count; i++) {
        const u = x + w * (i / count - 0.5);
        const baseY = y(u, z);
        builder.box(builder.metal, 0xca_ae_60, u, baseY + 0.433, z, 0.064, 1.042, 0.061);

        if (i < count) {
            for (const rise of [0.16, 0.914]) {
                const v = u + w / count;

                builder.rod(
                    builder.metal,
                    0xdf_c0_74,
                    [u, baseY + rise, z],
                    [v, y(v, z) + rise, z],
                    0.057,
                );
            }
        }
    }
};

export const buildKalininaGarage = builder => {
    for (const wall of wings) {
        buildWall(builder, ...wall);
    }

    buildPortalFront(builder);
    buildDeck(builder);
};
