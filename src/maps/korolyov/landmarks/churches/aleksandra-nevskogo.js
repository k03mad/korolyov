import * as T from 'three';

import {standard} from '../../../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../../../engine/lighting/materials.js';

// the chapel near the memorial alley has a helmet dome on a four-way barrel vault
const {PI} = Math;

const ivory = 0xef_e9_dc,
    limestone = 0xff_f9_eb,
    shade = 0xaf_a9_9a;

const zinc = 0x46_43_44;
const ridge = 0x38_2f_2f;
const door = 0x29_1e_1a;
const frame = 0x29_2c_30;
const brown = 0x70_4e_3b;

const eaves = 11.286,
    r = 2.754;

const arc = (x, y, depth, a, b = a, n = 18, limit = PI) =>
    Array.from({length: n + 1}, (_, i) => {
        const t = 0.5 * (PI - limit) + (limit * i) / n;
        return [x - a * Math.cos(t), y + b * Math.sin(t), depth];
    });

const arch = (builder, mat, col, x, y, z, w, h, b = w * 0.5, steps = 12) => {
    builder.box(mat, col, x, y + h * 0.5, z, w, h, 0.027);
    const upper = arc(x, y + h, z + 0.0135, w * 0.5, b, steps);
    builder.skin(mat, col, [upper.map(([pointX, , pointZ]) => [pointX, y + h, pointZ]), upper]);
};

// front, intrados, standing seams and drip edge of an arch
const canopy = (builder, x, y, z, length, a, h, col) => {
    const front = arc(x, y, z, a, h);
    const rear = arc(x, y, z - length, a, h);
    const lower = arc(x, y, z, a - 0.127, h - 0.141);
    builder.skin(builder.metal, col, [front, rear]);
    builder.skin(builder.metal, ridge, [lower, front]);
    builder.skin(builder.porcelain, ivory, [arc(x, y, z - length, a - 0.127, h - 0.141), lower]);
    builder.level(204);

    for (let i = 1; i < 18; i += 2) {
        builder.rod(builder.metal, ridge, front[i], rear[i], 0.023);
    }

    builder.level();
};

const doorArch = (builder, z) => {
    const {box, metal, gold, matte, porcelain, line, rod, orb, level} = builder;
    const y = 0.633;
    const top = 3.246;
    arch(builder, porcelain, limestone, 0, y, z + 0.079, 3.713, top - y, 1.864);

    const trim = [
        [1.739, 0.103, shade],
        [1.617, 0.128, limestone],
        [1.533, 0.139, ivory],
        [1.12, 0.148, shade],
        [1.053, 0.168, limestone],
        [0.939, 0.188, shade],
        [0.883, 0.211, limestone],
    ];

    arch(builder, metal, ridge, 0, y, z + 0.207, 1.763, top - y, 0.883);
    arch(builder, matte, door, 0, y, z + 0.231, 1.595, top - y, 0.807);
    canopy(builder, 0, top, z + 0.581, 0.781, 1.983, 2.067, zinc);
    level(351);

    for (const [a, d, col] of trim) {
        const points = [[-a, y, z + d], ...arc(0, top, z + d, a), [a, y, z + d]];
        line(porcelain, col, points, 0.094, 0.084, 6);
    }

    for (const k of [-1, 1]) {
        for (let i = 0; i < 5; i++) {
            const h = y + 0.27 + i * 0.511;
            box(metal, 0x38_2c_27, k * 0.393, h, z + 0.258, 0.704, 0.476, 0.037);
            box(matte, door, k * 0.393, h, z + 0.283, 0.628, 0.415, 0.012);
            orb(gold, 0xb7_a2_76, k * 0.494, h, z + 0.298, 0.035, 0.035, 0.021, 7);
        }

        rod(
            metal,
            0xce_b0_6b,
            [k * 0.115, 1.622, z + 0.337],
            [k * 0.114, 1.898, z + 0.337],
            0.034,
            0.034,
            6,
        );

        box(porcelain, ivory, k * 1.643, y + 1.314, z + 0.079, 0.466, 2.65, 0.226);
    }

    box(metal, frame, 0, 2.147, z + 0.276, 0.042, 3.064, 0.044);
    box(gold, 0xd4_ad_5e, 0, 3.582, z + 0.324, 0.038, 0.549, 0.049);
    box(gold, 0xd4_ad_5e, 0, 3.674, z + 0.324, 0.365, 0.039, 0.049);
    rod(gold, 0xda_aa_62, [-0.101, 3.483, z + 0.324], [0.102, 3.416, z + 0.324], 0.032);

    for (const s of [-1, 1]) {
        orb(gold, 0xe6_ca_8d, s * 0.437, top + 0.139, z + 0.298, 0.067, 0.067, 0.029, 9);
    }

    level(161);

    // raised lettering on the archivolt
    for (let i = 0; i < 47; i++) {
        const t = (i * PI) / 46;

        const a = 1.309,
            u = a * Math.cos(t),
            v = a * Math.sin(t);

        box(
            porcelain,
            i % 4 === 0 ? limestone : 0xd9_cb_b6,
            u,
            top + v,
            z + 0.154,
            0.238,
            0.052,
            0.086,
            0,
            0,
            t,
        );

        if (i % 3) {
            box(porcelain, limestone, u, top + v, z + 0.165, 0.081, 0.099, 0.085, 0, 0, t);
        }
    }

    level();

    for (let i = 0; i < 5; i++) {
        const width = 3.831 - i * 0.191;
        const d = 2.163 - i * 0.327;
        box(builder.granite, brown, 0, 0.052 + i * 0.128, z + d * 0.5 - 0.171, width, 0.173, d);
        level(244);
        box(matte, 0xca_ad_85, 0, 0.119 + i * 0.128, z + d - 0.158, width, 0.041, 0.067);
        level();
    }

    const side = -1;

    for (const d of [0.63, 1.38]) {
        box(metal, frame, side * 1.385, 0.752 + 0.387 * (1.611 - d), z + d, 0.031, 0.78, 0.031);
    }

    rod(metal, frame, [side * 1.385, 1.581, z + 0.427], [side * 1.385, 1.055, z + 1.838], 0.048);
};

// round cross-shaped lights in the eastern bay
const tracery = (builder, z) => {
    const {porcelain, metal, matte, level, line, box, orb} = builder;
    const yc = 3.861;
    arch(builder, porcelain, limestone, 0, 0.61, z + 0.066, 3.924, 3.499, 1.849);
    const glazing = builder.glass;
    const dark = 0x29_3d_48;
    orb(glazing, dark, 0, yc, z + 0.092, 1.698, 1.728, 0.123, 22);
    box(glazing, dark, 0, yc - 0.886, z + 0.129, 0.838, 2.292, 0.087);

    for (const dir of [-1, 1]) {
        const shape = [
            [0.469, 1.755],
            [0.276, 1.117],
            [0.144, 0.673],
            [0.184, 0.321],
            [0.328, 0.149],
            [0.682, 0.137],
            [1.686, 0.423],
        ];

        for (const sy of [-1, 1]) {
            const points = shape.map(([x, y]) => [
                dir * x,
                yc + sy * y * (sy < 0 ? 1.189 : 1),
                z + 0.237,
            ]);

            const corner = [dir * 1.44, yc + sy * 1.253, z + 0.228];
            builder.skin(porcelain, ivory, [points, points.map(() => corner)]);
            line(porcelain, limestone, points, 0.126, 0.133, 6);
        }
    }

    const loop = Array.from({length: 37}, (_, i) => [
        1.764 * Math.cos((i * PI) / 18),
        yc + 1.767 * Math.sin((i * PI) / 18),
        z + 0.191,
    ]);

    line(porcelain, limestone, loop, 0.171, 0.171, 6);
    box(metal, frame, 0, yc - 0.166, z + 0.261, 0.075, 3.697, 0.047);
    box(metal, frame, 0, yc, z + 0.262, 3.386, 0.078, 0.049);
    box(matte, 0x63_58_45, 0, 1.315, z + 0.128, 0.912, 1.044, 0.045);
    level(152);

    for (let i = 0; i < 7; i++) {
        box(metal, 0x94_82_67, 0, 1.483 - i * 0.074, z + 0.158, i ? 0.754 : 0.4, 0.021, 0.022);
    }

    level();
};

// the two portions of the stone carving have different scales on the front elevation
const carving = builder => {
    const height = new T.Texture(builder.w.reliefCarving);
    height.anisotropy = 4;
    height.needsUpdate = true;

    const material = applyCityLighting(
        builder.w,
        standard(0xff_ff_ff, 0.049, 0.794, {
            map: height,
            alphaMap: height,
            alphaTest: 0.117,
            vertexColors: true,
            displacementMap: height,
            displacementScale: 0.29,
            bumpMap: height,
            bumpScale: 0.131,
            emissive: 0xff_e6_c6,
            emissiveIntensity: 0.018,
        }),
        'chapel',
    );

    const stock = material.onBeforeCompile;

    material.onBeforeCompile = (shader, onBeforeCompileRadius) => {
        stock(shader, onBeforeCompileRadius);

        shader.fragmentShader = shader.fragmentShader.replace(
            '#include <map_fragment>',
            `
      float recess=texture2D(map,vMapUv).g;
      diffuseColor.rgb*=mix(.315,1.123,smoothstep(.011,.941,recess));
    `,
        );
    };

    const section = (y, w, h, left, top, right, bottom) => {
        const detail = builder.w.quality === 0 ? 8 : 17;
        const face = new T.PlaneGeometry(w, h, Math.ceil(detail * w), Math.ceil(detail * h));
        const {uv} = face.attributes;

        for (let i = 0; i < uv.count; i++) {
            const u = left + (right - left) * uv.getX(i);
            const v = bottom + (top - bottom) * uv.getY(i);
            uv.setXY(i, u, 1 - v);
        }

        builder.geometry(material, ivory, face, 0, y, 2.935);
    };

    builder.level(412);
    section(11.614, 2.339, 2.276, 0.276, 0, 0.723, 0.219);
    section(7.857, 2.124, 5.067, 0.187, 0.219, 0.818, 0.999);
    builder.level();
};

const belfry = builder => {
    const {box, porcelain, drum, rod, metal, matte, line, level} = builder;
    arch(builder, porcelain, limestone, 0, 7.547, 2.913, 2.588, 3.713, 1.31);
    arch(builder, porcelain, 0xd7_d1_c5, 0, 7.729, 2.937, 2.129, 3.512, 1.128);
    const metalwork = 0x5d_51_41;
    arch(builder, matte, 0x44_3f_3b, 0, 10.384, 2.96, 1.34, 0.961, 0.689);

    for (const s of [-1, 1]) {
        box(porcelain, limestone, s * 1.03, 9.444, 3.01, 0.227, 3.644, 0.238);

        rod(
            porcelain,
            limestone,
            [s * 1.032, 7.764, 3.01],
            [s * 1.033, 7.441, 2.859],
            0.225,
            0.183,
        );
    }

    line(porcelain, limestone, arc(0, 11.27, 3.027, 1.03, 1.071), 0.226, 0.218, 8);

    for (const x of [-0.547, 0, 0.547]) {
        arch(builder, metal, ridge, x, 7.994, 2.977, 0.327, 0.868, 0.178, 6);
    }

    level(351);

    for (const x of [-0.547, 0, 0.547]) {
        box(porcelain, limestone, x, 7.958, 3.012, 0.362, 0.069, 0.189);

        for (const s of [-1, 1]) {
            box(porcelain, ivory, x + s * 0.16, 8.448, 3.009, 0.041, 0.961, 0.114);
        }
    }

    box(metal, metalwork, 0, 11.406, 2.996, 1.31, 0.102, 0.136);
    box(metal, metalwork, 0, 10.887, 3.011, 0.052, 0.695, 0.051);
    drum(metal, metalwork, 0, 10.836, 3.024, 0.409, 0.183, 0.273, 12);
    drum(metal, metalwork, 0, 11.069, 3.024, 0.273, 0.324, 0.19, 12);
    drum(metal, metalwork, 0, 10.741, 3.024, 0.442, 0.064, 0.441, 14);
    level();
};

// a panel at each cardinal face runs up to the curved soffit
const wall = (builder, northern) => {
    const {skin, line, metal, porcelain, matte, box, level, rod} = builder;
    const bottom = 2.951;

    skin(porcelain, ivory, [
        [
            [-bottom, 0.33, bottom],
            [bottom, 0.33, bottom],
        ],
        [
            [-r, eaves, r],
            [r, eaves, r],
        ],
    ]);

    const top = arc(0, eaves, r, r, 2.824, 22);
    skin(porcelain, ivory, [top.map(([u]) => [u, eaves, r]), top]);
    const curve = arc(0, eaves, 3.084, 2.854, 2.892, 22);
    const inner = curve.map(([u, h]) => [u, h, Math.abs(u)]);
    skin(metal, zinc, [curve, inner]);
    const soffit = arc(0, eaves, 3.086, 2.649, 2.653, 22);
    skin(metal, ridge, [soffit, curve]);
    skin(porcelain, shade, [soffit.map(([u, h]) => [u, h, 2.746]), soffit]);
    const bead = arc(0, eaves, 2.829, 2.46, 2.438, 22);
    line(porcelain, limestone, bead, 0.232, 0.226, 6);

    for (const s of [-1, 1]) {
        const corner = [
            [3.046, 2.751, 2.993],
            [2.958, 4.104, 3.071],
            [2.803, 9.394, 3.017],
            [2.876, 10.07, 3.084],
            [2.854, eaves, 3.084],
        ];

        const edge = corner.map(([x, h, z]) => [s * x, h, z]);
        const lower = edge.map(([x, h, z], i) => [x - s * (i === 0 ? 0.19 : 0.293), h, z - 0.027]);
        skin(metal, ridge, [edge, lower]);
        skin(metal, zinc, [edge, edge.map(([x, h, z]) => [s * z, h, Math.abs(x)])]);
        skin(metal, ridge, [lower, lower.map(([x, h]) => [x, h, 2.736])]);

        rod(
            porcelain,
            limestone,
            [s * 2.569, 0.536, 2.997],
            [s * 2.455, eaves, 2.828],
            0.188,
            0.192,
        );
    }

    level(353);
    line(metal, 0x59_4e_43, curve, 0.063, 0.078, 6);

    for (let i = 1; i < 22; i++) {
        const [x, y, z] = soffit[i];

        if (i % 2 === 0) {
            rod(metal, 0x5b_55_50, curve[i], inner[i], 0.024);
        }

        box(matte, 0xb3_8b_60, x, y + 0.033, z, 0.087, 0.085, 0.037, 0, 0, (-i * PI) / 22);
    }

    level();

    if (northern) {
        arch(builder, porcelain, ivory, 0, 4.247, 2.916, 3.101, 7.653, 1.496);
        carving(builder);
        doorArch(builder, 2.915);
    } else {
        belfry(builder);
    }
};

const wing = (builder, which, length) => {
    const {box, porcelain, matte, granite, line, metal, level} = builder;
    const east = which === 1;

    const y = east ? 4.08 : 3.24,
        z = length;

    let width;

    if (east) {
        width = 3.965;
    } else {
        width = which === 0 ? 3.911 : 3.632;
    }

    const a = width * 0.5;
    const start = 2.507;
    const back = arc(0, y, start, a, a);
    const front = arc(0, y, z, a, a);
    box(porcelain, ivory, 0, y * 0.5, (start + z) * 0.5, width, y, z - start);
    box(granite, 0x70_58_55, 0, 0.211, (start + z) * 0.5, width + 0.113, 0.887, z - start + 0.111);
    builder.skin(porcelain, limestone, [front.map(([x, , pointZ]) => [x, y, pointZ]), front]);
    builder.skin(porcelain, ivory, [front, back]);
    canopy(builder, 0, y, z + 0.218, z - start + 0.25, a + 0.139, a + 0.187, zinc);

    if (east) {
        tracery(builder, z);
    } else if (which === 0) {
        doorArch(builder, z);
    } else {
        arch(builder, porcelain, limestone, 0, 0.606, z + 0.081, 3.46, 2.706, 1.721);
        line(porcelain, 0xde_d7_c6, arc(0, 3.339, z + 0.157, 1.438, 1.401), 0.146);
        box(matte, 0x8c_68_56, 0, 2.221, z + 0.117, 1.463, 1.959, 0.12);
        box(metal, 0x57_3f_34, 0, 2.221, z + 0.184, 1.264, 1.766, 0.044);
        box(matte, 0x86_49_39, -1.815, 1.534, 4.744, 0.065, 1.959, 0.954);
        box(metal, 0xce_b0_6b, -1.864, 1.51, 4.981, 0.067, 0.112, 0.036);
        box(porcelain, limestone, -1.825, 2.586, 4.744, 0.082, 0.135, 1.138);
    }

    level(312);

    for (const s of [-1, 1]) {
        box(porcelain, limestone, s * (a - 0.047), 0.56 * y, z + 0.05, 0.167, y * 0.849, 0.177);
        box(metal, ridge, s * a, y + 0.013, (start + z) * 0.5, 0.18, 0.093, z - start + 0.337);

        if (which !== 0) {
            box(metal, 0x94_8a_7b, s * (a + 0.031), y * 0.467, z - 0.361, 0.084, y * 0.874, 0.088);
        }
    }

    level();
};

const crown = builder => {
    const {porcelain, metal, gold, box, drum, orb, line, level} = builder;

    const patina = 0x52_4c_48,
        shine = 0xe0_b3_54;

    drum(porcelain, ivory, 0, 14.043, 0, 1.382, 0.477, 1.249, 20);
    drum(porcelain, ivory, 0, 15.46, 0, 1.224, 2.478, 1.189, 20);
    drum(porcelain, limestone, 0, 16.585, 0, 1.297, 0.213, 1.293, 20);
    drum(metal, ridge, 0, 16.741, 0, 1.427, 0.126, 1.424, 12, PI / 12);

    const stack = [
        [16.75, 1.442],
        [17.09, 1.101],
        [18.297, 0.978],
        [18.933, 0.841],
        [19.281, 0.691],
        [20.032, 0.134],
    ];

    for (let i = 1; i < stack.length; i++) {
        const [y, a] = stack[i - 1],
            [h, b] = stack[i];

        drum(metal, i === 1 ? zinc : patina, 0, (y + h) * 0.5, 0, a, h - y, b, 12, PI / 12);
    }

    drum(gold, shine, 0, 20.388, 0, 0.221, 0.923, 0.103, 10);
    orb(gold, shine, 0, 20.979, 0, 0.222, 0.21, 0.222);
    box(gold, shine, 0, 21.948, 0, 0.068, 1.943, 0.072, PI * 0.5);
    box(gold, shine, 0, 22.386, 0, 1.109, 0.099, 0.063, PI * 0.5);
    box(gold, shine, 0, 22.696, 0, 0.54, 0.066, 0.059, PI * 0.5);
    builder.rod(gold, shine, [0, 21.892, -0.333], [0, 21.651, 0.332], 0.063);
    level(485);

    for (let i = 0; i < 12; i++) {
        const a = (PI * (i + 0.5)) / 6;

        builder.pose(0, 0, 0, a, () => {
            arch(builder, porcelain, 0xbe_b9_ac, 0, 14.258, 1.226, 0.347, 1.941, 0.193, 6);
            const points = stack.map(([y, pointRadius]) => [0, y + 0.004, pointRadius + 0.009]);
            line(metal, ridge, points, 0.027);
        });
    }

    level();
};

const garden = builder => {
    const {box, metal, lamp, light, gold, drum, rod, orb, level, ground} = builder;

    const fence = (x, z, u, v) => {
        const l = Math.hypot(u - x, v - z);
        const n = Math.ceil(l / 2.431);
        const a = Math.atan2(v - z, u - x);

        const at = (d, h) => [
            x + (u - x) * d,
            h + ground(x + (u - x) * d, z + (v - z) * d),
            z + (v - z) * d,
        ];

        for (const y of [0.191, 0.697]) {
            rod(metal, frame, at(0, y), at(1, y), 0.056, 0.038);
        }

        level(271);

        for (let i = 0; i <= n; i++) {
            const d = i / n;
            box(metal, frame, ...at(d, 0.403), 0.086, 0.976, 0.086, a);
            orb(metal, frame, ...at(d, 0.934), 0.076, 0.09, 0.076, 6);

            if (i === n) {
                continue;
            }

            const points = [];

            for (let j = 0; j <= 4; j++) {
                const fenceDepth = (i + j * 0.25) / n;
                points.push(at(fenceDepth, j % 2 ? 0.187 : 0.711));

                if (j) {
                    box(metal, frame, ...at(fenceDepth, 0.451), 0.021, 0.651, 0.033, a);
                }
            }

            builder.line(metal, frame, points, 0.026);
        }

        level();
    };

    for (const s of [-1, 1]) {
        const x = s * 11.794 - 0.853;
        fence(x, -12.791, x, 13.274);
        fence(x, -12.791, s * 2.379, -12.791);
        fence(x, 13.274, s * 1.67, 13.274);

        for (const d of [-1, 1]) {
            const u = d > 0 ? 2.36 : 2.927,
                v = d > 0 ? 7.334 : -5.684;

            drum(metal, frame, u, 1.083, v, 0.081, 2.284, 0.041, 8);
            drum(metal, frame, u, 0.33, v, 0.164, 0.731, 0.079, 8);

            for (const j of [-1, 0, 1]) {
                const y = j ? 2.464 : 2.94;
                const gardenX = u + j * 0.423;

                if (j) {
                    rod(metal, frame, [u, 1.818, v], [gardenX, 2.105, v], 0.054);
                }

                drum(metal, frame, gardenX, y - 0.388, v, 0.048, 0.3, 0.042, 6);
                drum(lamp, light(0xff_cb_81, 0.439), gardenX, y, v, 0.119, 0.404, 0.173, 6);
                drum(metal, frame, gardenX, y + 0.276, v, 0.211, 0.157, 0.082, 6);
                level(172);
                orb(gold, 0xce_91_4e, gardenX, y + 0.403, v, 0.044, 0.064, 0.043, 6);

                for (let i = 0; i < 6; i++) {
                    const a = (i * PI) / 3;

                    rod(
                        metal,
                        frame,
                        [gardenX + 0.124 * Math.sin(a), y - 0.239, v + 0.124 * Math.cos(a)],
                        [gardenX + 0.175 * Math.sin(a), y + 0.207, v + 0.175 * Math.cos(a)],
                        0.022,
                    );
                }

                level();
            }
        }
    }

    const tone = 0xbb_b2_a1;
    const path = builder.concrete;

    const strip = (x, z, u, v) => {
        const l = Math.hypot(u - x, v - z),
            n = Math.ceil(l / 3.216);

        for (let i = 0; i < n; i++) {
            const a = x + ((u - x) * (i + 0.5)) / n,
                b = z + ((v - z) * (i + 0.5)) / n;

            box(
                path,
                tone,
                a,
                ground(a, b) - 0.041,
                b,
                l / n + 0.017,
                0.154,
                2.737,
                Math.atan2(v - z, u - x),
            );
        }
    };

    strip(0, -14.441, 0, 12.756);
    strip(-10.641, -10.638, 9.842, -10.638);
    strip(-10.641, 11.641, 9.842, 11.641);

    for (const s of [-1, 1]) {
        const u = s * 10.541 - 0.211;
        strip(u, -10.563, u, 11.578);
    }
};

export const buildNevskyChapel = builder => {
    const {box, pose, granite} = builder;
    garden(builder);
    box(granite, 0x75_58_47, 0, 0.146, 0, 6.084, 0.918, 6.081);

    for (let i = 0; i < 4; i++) {
        pose(0, 0, 0, -i * PI * 0.5, () => {
            wall(builder, i === 2);

            if (i !== 2) {
                let wingWidth;

                if (i === 1) {
                    wingWidth = 6.07;
                } else {
                    wingWidth = i === 3 ? 5.704 : 6.148;
                }

                wing(builder, i, wingWidth);
            }
        });
    }

    crown(builder);
};
