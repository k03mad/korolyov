import {buildConstructionFence} from '../../../../../city/infrastructure/construction/yard-equipment.js';
import {buildGardenStore} from '../../../streets/1-y-grazhdansky/garden-houses.js';
import {buildMetalGate} from '../../../streets/1-y-grazhdansky/shkolny-gates.js';
import {buildOverheadLightWire} from '../../../streets/kaliningradskaya/courtyard-lighting.js';
import {buildGreenhouse} from '../shkolnaya-east/bend-yard.js';

import {buildClimbingVine} from './grazhdanskaya-corner.js';
import {turnEdges, turnPosts, turnSheds} from './second-turn-plan.js';

const {PI} = Math;

const coal = 0x30_2d_2d,
    iron = 0x49_3d_39,
    ivory = 0xe9_e9_df,
    rust = 0xba_5b_38,
    slate = 0x54_45_47,
    tile = 0x87_34_3d,
    wine = 0x69_28_2b;

const buildPost = (builder, x, h) => {
    const {box, brick, metal, skin} = builder;
    box(brick, rust, x, h * 0.45, 0, 0.391, h * 1.1, 0.42);
    box(metal, slate, x, h + 0.035, 0, 0.493, 0.085, 0.517);

    const cap = [
        [-0.248, -0.259],
        [0.248, -0.259],
        [0.248, 0.259],
        [-0.248, 0.259],
        [-0.248, -0.259],
    ];

    skin(
        metal,
        tile,
        cap.map(([u, z]) => [
            [x + u, h + 0.063, z],
            [x, h + 0.227, 0],
        ]),
    );
};

const buildArch = (builder, x) => {
    const {box, pose, metal, matte, level} = builder;

    pose(x, 0, 0, 0, () => {
        const base = 1.568,
            radius = 0.609;

        box(metal, wine, 0, 0.709, -0.165, 1.301, 1.746, 0.131);
        box(metal, 0x55_2d_2b, 0, 1.9, -0.242, 1.668, 0.727, 0.092);
        buildPost(builder, -0.789, 2.214);
        buildPost(builder, 0.789, 2.263);

        for (let i = 0; i < 19; i++) {
            const t = (PI * (i + 0.5)) / 19;

            box(
                matte,
                i % 3 === 0 ? 0xab_54_33 : rust,
                0.697 * Math.cos(t),
                base + 0.697 * Math.sin(t),
                0.039,
                0.209,
                0.118,
                0.392,
                0,
                0,
                t,
            );
        }

        level(152);

        for (let i = -6; i <= 6; i++) {
            const u = i * 0.09,
                y = base + Math.sqrt(radius ** 2 - u ** 2);

            box(metal, wine, u, y * 0.469, -0.101, 0.083, y * 1.056, 0.087);
        }

        box(metal, coal, -0.801, 1.389, 0.217, 0.078, 0.176, 0.039);
        box(metal, 0x80_81_79, -0.801, 1.407, 0.245, 0.049, 0.097, 0.022);
        box(metal, 0x69_55_58, 0.686, 1.302, 0.269, 0.362, 0.445, 0.152);
        box(metal, 0x91_77_75, 0.686, 1.547, 0.292, 0.377, 0.047, 0.223, 0, 0.279);
        box(metal, coal, 0.686, 1.457, 0.351, 0.303, 0.039, 0.037);
        box(metal, ivory, 0.686, 1.379, 0.349, 0.146, 0.039, 0.019);
        box(metal, iron, 0.417, 1.122, 0.027, 0.063, 0.17, 0.086);
        level();
    });
};

// калитка в кирпичной арке сбоку от гаража ведёт мимо его стены
export const buildArchedGarage = (builder, {w, l, height: h}) => {
    const {pose, box, metal, brick, level, panel, letters} = builder;

    const center = 0.859,
        edge = l * 0.5,
        end = w * 0.5,
        width = l - 1.719;

    box(brick, 0x9a_4f_3d, center, h * 0.452, -0.116, width, h + 0.263, w - 0.224);

    pose(0, 0, end, 0, () => {
        buildArch(builder, -edge + 0.923);
        box(metal, 0x6a_44_49, center, 1.116, 0.01, width - 0.499, 2.332, 0.184);

        for (const s of [-1, 1]) {
            box(
                brick,
                rust,
                center + s * (width * 0.5 - 0.162),
                h * 0.466,
                0.013,
                0.342,
                h + 0.176,
                0.441,
            );

            box(
                metal,
                0x85_7a_77,
                center + s * (width * 0.5 - 0.379),
                1.186,
                0.064,
                0.082,
                2.462,
                0.197,
            );
        }

        box(metal, iron, center, 2.381, 0.099, width - 0.611, 0.175, 0.094);
        level(136);

        for (let i = 0; i < 9; i++) {
            box(metal, 0x58_39_3f, center, i * 0.248 + 0.137, 0.111, width - 0.851, 0.016, 0.026);
        }

        const x = -edge - 0.607;
        box(metal, ivory, x, 1.682, 0.176, 0.852, 0.184, 0.023);

        for (const [u, b] of [
            [x - 0.104, 0.623],
            [x + 0.318, 0.191],
        ]) {
            box(metal, 0x18_3a_68, u, 1.682, 0.194, b, 0.168, 0.02);
        }

        panel(letters('УЛИЦА'), ivory, x - 0.104, 1.722, 0.209, 0.208, 0.052);
        panel(letters('ГРАЖДАНСКАЯ'), ivory, x - 0.104, 1.648, 0.209, 0.583, 0.069);
        panel(letters('27а'), ivory, x + 0.319, 1.681, 0.209, 0.172, 0.137);
        level();
    });

    const lip = width * 0.5 + 0.313;
    const rise = 0.663;
    const top = h + rise;
    const near = end + 0.486;
    const ridge = end - 0.685;
    const inset = lip - 0.541;
    box(metal, tile, center, top - 0.074, 0, inset * 2, 0.124, ridge * 2);

    // торцевые скаты с двумя поперечными рядами металлочерепицы
    for (const angle of [0, PI]) {
        pose(center, 0, 0, angle, () => {
            builder.skin(metal, tile, [
                [
                    [-lip, h, near],
                    [lip, h, near],
                ],
                [
                    [-inset, top, ridge],
                    [inset, top, ridge],
                ],
            ]);

            builder.skin(metal, tile, [
                [
                    [lip, h, near],
                    [lip, h, -near],
                ],
                [
                    [inset, top, ridge],
                    [inset, top, -ridge],
                ],
            ]);

            box(metal, slate, 0, h - 0.049, near, 2 * lip, 0.098, 0.096);
            box(metal, tile, 0, top - 0.027, ridge, 2 * inset, 0.111, 0.141);
            box(metal, tile, lip, h - 0.04, 0, 0.112, 0.104, 2 * near);

            for (const s of [-1, 1]) {
                builder.rod(metal, tile, [s * lip, h, near], [s * inset, top, ridge], 0.096, 0.092);
            }

            level(143);

            box(
                metal,
                0x74_31_35,
                0,
                h + rise * 0.5,
                (near + ridge) * 0.5,
                lip + inset,
                0.047,
                0.046,
            );

            for (let i = 0; i < 34; i++) {
                const rib = lip * (1 - (i + 0.5) / 17);
                const t = Math.min(1, (lip - Math.abs(rib)) / 0.541);

                builder.rod(
                    metal,
                    tile,
                    [rib, h, near],
                    [rib, h + rise * t, near + (ridge - near) * t],
                    0.045,
                    0.042,
                );
            }

            level();
        });
    }

    // короткий вынос над калиткой примыкает к основному скату
    box(metal, tile, -edge + 1.273, 2.567, end - 0.547, 2.644, 0.107, 1.877, 0, 0.252);
    box(metal, tile, -edge + 1.273, 2.577, end - 2.248, 2.644, 0.107, 1.813, 0, -0.256);
    box(metal, slate, -edge + 1.267, 2.343, end + 0.353, 2.656, 0.068, 0.084);
};

const buildCurvedCanopy = (builder, w, h, tint) => {
    const {box, metal, matte, level, pose, rod} = builder;
    const left = -w * 0.5;
    const doors = [0, 1.071, 4.646, 6.937, 9.117, w - 0.273];

    for (let i = 1; i < doors.length; i++) {
        const a = doors[i - 1],
            b = doors[i];

        pose(left + (a + b) * 0.5, 0, 0, 0, () => {
            box(builder.corrugated, tint, 0, h * 0.464, 0, b - a, h + 0.168, 0.107);
            box(metal, coal, -(b - a) * 0.5, h * 0.452, 0.066, 0.094, h + 0.174, 0.124);

            if (i <= 2) {
                box(metal, iron, 0, h - 0.097, 0.083, b - a, 0.109, 0.106);
                box(metal, iron, 0, 0.097, 0.083, b - a, 0.109, 0.106);
            }

            level(133);

            for (let u = 0.121; u < b - a - 0.014; u += 0.136) {
                box(metal, tint, u - (b - a) * 0.5, h * 0.49, 0.067, 0.039, h - 0.067, 0.039);
            }

            level();
        });
    }

    buildPost(builder, w * 0.5 - 0.147, h - 0.196);
    box(metal, coal, w * 0.5 - 0.436, h * 0.466, 0.046, 0.179, h + 0.177, 0.171);

    for (const x of [left + 0.356, 0.094, -left - 0.214]) {
        box(metal, iron, x, 1.121, -6.232, 0.119, 2.597, 0.119);
    }

    const profile = t => [h + 0.063 + 0.652 * (1 - (2 * t - 1) ** 2), 0.347 - 6.863 * t];
    const zinc = 0x8c_85_84;

    for (let i = 0; i < 12; i++) {
        const [y, z] = profile(i / 12),
            [u, v] = profile((i + 1) / 12);

        box(
            matte,
            zinc,
            -0.102,
            (y + u) * 0.5,
            (z + v) * 0.5,
            w - 0.092,
            0.082,
            Math.hypot(u - y, v - z) + 0.025,
            0,
            Math.atan2(u - y, z - v),
        );

        level(173);

        for (let j = 0; j <= 7; j++) {
            const x = left - 0.097 + j * ((w - 0.112) / 7);
            rod(metal, 0x64_5f_5f, [x, y + 0.039, z], [x, u + 0.039, v], 0.052, 0.05);
        }

        level();
    }

    box(metal, iron, -0.098, h + 0.024, 0.314, w - 0.093, 0.088, 0.091);
};

const buildBoardGate = (builder, w, h, tint) => {
    const {box, metal, matte, level} = builder;
    box(matte, tint, 0, h * 0.477, 0, w, h + 0.109, 0.151);
    box(metal, iron, 0, h, 0.024, w + 0.041, 0.055, 0.211);
    level(134);
    const count = Math.floor(w / 0.183);

    for (let i = 0; i < count; i++) {
        const u = (i + 0.5) / count - 0.5;

        box(
            matte,
            i % 4 === 0 ? 0x76_43_31 : tint,
            w * u,
            h * 0.473,
            0.079,
            w / count - 0.012,
            h + 0.112,
            0.071,
        );
    }

    for (const x of [-1.635, -0.465, 0]) {
        box(matte, iron, x, 0.988, 0.126, 0.05, 2.057, 0.043);
    }

    box(matte, iron, -1.053, 1.976, 0.143, 1.208, 0.091, 0.052);
    box(metal, coal, -0.577, 1.123, 0.177, 0.054, 0.148, 0.063);
    box(metal, 0x34_2f_2d, 0.731, 1.441, 0.183, 0.309, 0.431, 0.135);
    box(metal, 0x87_88_7f, 0.731, 1.579, 0.262, 0.245, 0.023, 0.024);
    level();
};

const buildFence = (builder, [tint, h, pts, kind]) => {
    const {ground, pose, box} = builder;

    if (!kind || kind === 'base') {
        buildConstructionFence(builder, pts, {tint, high: h});

        if (!kind) {
            return;
        }
    }

    for (let i = 1; i < pts.length; i++) {
        const [x, z] = pts[i - 1],
            [u, v] = pts[i],
            a = (x + u) * 0.5,
            b = (z + v) * 0.5,
            w = Math.hypot(u - x, v - z);

        pose(a, ground(a, b), b, Math.atan2(v - z, u - x), () => {
            if (kind === 'canopy') {
                buildCurvedCanopy(builder, w, h, tint);
            } else if (kind === 'wood') {
                buildBoardGate(builder, w, h, tint);
            } else if (kind === 'base') {
                box(builder.concrete, 0x92_86_7d, 0, 0.092, 0.03, w + 0.049, 0.588, 0.231);
            } else if (kind === 'red') {
                box(builder.corrugated, tint, 0, h * 0.47, 0, w, h + 0.175, 0.138);
                buildMetalGate(builder, w, 1.896, tint, 0x78_3c_39, i === 1);
            } else {
                buildMetalGate(builder, w, h, tint, slate, kind === 'wicket');
            }
        });
    }
};

const buildVerge = builder => {
    const {box, pose, ground} = builder;

    for (const [x, z] of turnPosts) {
        pose(x, ground(x, z), z, PI * 0.5, () => {
            box(builder.concrete, 0x81_79_6c, 0, 3.664, 0, 0.184, 8.358, 0.196);

            for (const y of [6.663, 7.048, 7.421]) {
                box(builder.metal, slate, 0, y, 0, 0.248, 0.067, 0.216);
            }
        });
    }

    for (const [a, b] of [
        [0, 1],
        [1, 2],
    ]) {
        const [x, z] = turnPosts[a],
            [u, v] = turnPosts[b];

        for (const y of [6.663, 7.048, 7.421]) {
            buildOverheadLightWire(
                builder,
                [x, ground(x, z) + y, z],
                [u, ground(u, v) + y, v],
                1,
                a ? 0.344 : 0.472,
            );
        }
    }

    // по дощатой ограде виноград свешивается до тёмно-красного кустарника
    for (const [x, z, h] of [
        [-7.412, 6.17, 2.69],
        [-7.421, 17.844, 2.742],
        [-7.436, 27.979, 2.525],
        [-7.527, 34.294, 2.455],
        [-7.721, 42.612, 2.256],
    ]) {
        pose(x, ground(x, z) + h, z, -PI * 0.5, () => buildClimbingVine(builder, h * 0.847, z));
    }
};

export const buildSecondYard = builder => {
    for (const edge of turnEdges) {
        buildFence(builder, edge);
    }

    for (const [i, [x, z, r, w, l, h]] of turnSheds.entries()) {
        builder.pose(x, builder.ground(x, z), z, r, () => {
            if (i < 2) {
                for (const s of [-1, 1]) {
                    builder.pose(s * w * 0.25, 0, 0, 0, () =>
                        buildGreenhouse(builder, w * 0.49, l, h),
                    );
                }
            } else {
                buildGardenStore(
                    builder,
                    w,
                    l,
                    h,
                    i === 2 ? 0x7b_78_6e : 0xaf_79_5c,
                    i === 2 ? 0x72_6e_61 : tile,
                );
            }
        });
    }

    buildVerge(builder);
};
