import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {ellipse, buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {
    buildGabledRoof,
    buildFramedGlazing,
    buildWallMountedAcUnit,
} from '../../../../city/architecture/gabled-facades.js';
import {buildShopRails} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';

const {PI} = Math,
    sides = [-1, 1];

const milk = 0xe6_e1_d2;
const stone = 0xc4_bd_a9;
const sand = 0xdf_ce_9c;
const ivory = 0xe8_d7_b6;
const cream = 0xf0_e3_c9;
const iron = 0x42_42_40;
const shadow = 0x22_25_28;
const bark = 0x66_50_45;
const tint = 0xb6_b8_ae;
const gold = 0xc4_8b_53;
const dark = 0x5c_36_26;

const vertical = (builder, text, x, y, z, w, h, body, ink) => {
    const m = builder.graphic(
        `column-${text}`,
        94,
        880,
        ctx => {
            ctx.font = '900 86px Georgia';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#fffae8';

            for (let i = 0; i < text.length; i++) {
                ctx.fillText(text[i], 47, (880 * (i + 0.524)) / text.length, 91);
            }
        },
        true,
    );

    if (body) {
        builder.box(builder.metal, body, x, y, z, w + 0.041, h + 0.057, 0.136);
    }

    builder.panel(m, ink, x, y, body ? z + 0.078 : z, w, h);
};

const cornice = (builder, width, base, z) => {
    const {box, level, matte, lamp, light} = builder;

    for (const [w, h, y, d] of [
        [0.06, 0.091, -0.228, 0.134],
        [0.245, 0.121, -0.102, 0.186],
        [0.481, 0.166, 0.022, 0.261],
    ]) {
        box(matte, cream, 0, base + y, z + d * 0.33, width + w, h, d);
    }

    box(lamp, light(0xff_c4_78, 0.738), 0, base - 0.077, z + 0.177, width + 0.151, 0.042, 0.053);
    level(181);
    const n = Math.floor(width / 0.267);

    for (let i = 0; i < n; i++) {
        box(
            matte,
            stone,
            width * ((i + 0.5) / n - 0.5),
            base - 0.315,
            z + 0.067,
            0.112,
            0.129,
            0.117,
        );
    }

    level();
};

const roundWindow = (builder, x, y, z, r, h, trim = cream) => {
    const {pose, metal, matte, level, line, box} = builder;

    pose(x, y, z, 0, () => {
        box(matte, 0x35_36_39, 0, h * 0.5, 0.014, r * 2, h, 0.076);
        builder.orb(matte, 0x35_36_39, 0, h, 0.02, r, r, 0.031, 14);
        buildFramedGlazing(builder, 0, 0.068, r * 2, 0, h, 3, 1, tint);
        const r2 = r + 0.051;

        const cap = Array.from({length: 15}, (_, j) => [
            Math.cos((j * PI) / 14) * r2,
            h + Math.sin((j * PI) / 14) * r2,
            0.101,
        ]);

        line(matte, trim, [[r2, 0, 0.101], ...cap, [-r2, 0, 0.101]], 0.122, 0.166);
        level(155);

        for (const k of [-0.333, 0.333]) {
            box(metal, tint, k * r, h + r * 0.433, 0.086, 0.041, r * 0.882, 0.066);
        }

        box(matte, stone, 0, -0.055, 0.087, r * 2 + 0.371, 0.147, 0.378);

        line(
            matte,
            cream,
            cap.map(([u, v]) => [u * 1.097, h + (v - h) * 1.097, 0.182]),
            0.066,
            0.062,
        );

        level();
    });
};

// two arched lights in the tall bay, flanking the glazed cylindrical stair
const tallBay = (builder, x, z) => {
    const {box, matte, metal, pose, level} = builder;

    pose(x, 0, z, 0, () => {
        box(matte, ivory, 0, 5.772, 0.034, 3.911, 12.187, 0.289);

        for (const s of sides) {
            roundWindow(builder, s * 0.761, 1.204, 0.197, 0.656, 1.469);
            roundWindow(builder, s * 0.766, 4.676, 0.191, 0.617, 5.673, milk);
            box(matte, cream, s * 1.616, 6.627, 0.174, 0.307, 10.718, 0.24);
        }

        const arc = Array.from({length: 21}, (_, j) => [
            1.537 * Math.cos((j * PI) / 20),
            2.921 + 1.516 * Math.sin((j * PI) / 20),
            0.343,
        ]);

        builder.line(matte, milk, arc, 0.209, 0.266);
        level(155);

        builder.line(
            matte,
            stone,
            arc.map(([pointX, y, pointZ]) => [pointX * 0.913, 2.921 + (y - 2.921) * 0.92, pointZ]),
            0.067,
            0.233,
        );

        level();

        pose(0, 0, -0.766, PI * 0.5, () =>
            buildGabledRoof(builder, 2.643, 4.597, 11.883, 14.078, bark, cream, true),
        );

        for (const s of sides) {
            builder.rod(metal, milk, [0, 14.105, 0.614], [s * 2.293, 11.891, 0.614], 0.189, 0.192);
        }
    });
};

const atrium = builder => {
    const {drum, pose, box, matte, metal, level, rod} = builder;
    drum(matte, sand, 0, 5.734, 0, 2.319, 12.41, 2.319, 24);

    for (const a of [-1, 1]) {
        box(matte, milk, a * 2.271, 6.241, 0.224, 0.287, 11.779, 0.653);
    }

    const arc = ellipse(0, 0, 2.433, 2.433, PI, 0, 24);

    buildGlassRibbon(builder, arc, 6.275, 11.69, {
        n: 8,
        rows: 4,
        tint: 0xd9_d3_bb,
        silver: true,
        step: 1.027,
    });

    for (const [y, r, h, col] of [
        [6.13, 2.469, 0.191, cream],
        [11.718, 2.457, 0.162, stone],
        [11.872, 2.594, 0.149, cream],
        [12.058, 2.687, 0.225, cream],
    ]) {
        drum(matte, col, 0, y, 0, r, h, r, 26);
    }

    drum(metal, iron, 0, 12.633, 0, 2.646, 1.129, 0.197, 26);
    const honey = builder.light(0xff_c0_7d, 1.19);
    drum(builder.lamp, honey, 0, 11.962, 0, 2.619, 0.041, 2.636, 26);
    drum(metal, shadow, 0, 3.848, 0, 2.569, 0.588, 2.579, 26);

    for (const s of sides) {
        pose(s * 1.485, 0, 1.939, -s * 0.631, () => {
            box(matte, shadow, 0, 2.151, 0.196, 1.668, 1.996, 0.069, 0, -0.159);
            buildFramedGlazing(builder, 0, 0.337, 1.678, 1.27, 3.531, 2, 0, milk);

            for (const k of [-1, 1]) {
                rod(
                    metal,
                    milk,
                    [k * 0.973, 1.191, 0.654],
                    [k * 0.573, 3.596, 0.073],
                    0.146,
                    0.163,
                );
            }
        });
    }

    buildRecessedEntry(builder, 0, 0.964, 2.421, 1.527, 2.354, milk, 2);

    for (let i = 0; i < 6; i++) {
        box(
            builder.granite,
            0xb6_a1_91,
            0,
            0.855 - i * 0.164,
            2.885 + i * 0.309,
            3.461 + i * 0.093,
            0.183,
            0.793,
        );
    }

    for (const s of sides) {
        pose(s * 1.697, 0, 3.571, -PI * 0.5, () =>
            buildShopRails(builder, -1.105, 1.069, 0.96, 0.019, 0, iron, 4),
        );

        box(matte, 0x8e_81_6e, s * 1.894, 0.141, 4.463, 0.342, 0.564, 0.488);
    }

    vertical(builder, 'РЕСТОРАН', -2.599, 5.814, 1.634, 0.711, 6.963, 0x3e_35_33, milk);
    level(202);

    for (let i = 0; i <= 12; i++) {
        const a = (PI * i) / 12;

        box(
            matte,
            cream,
            2.433 * Math.cos(a),
            11.582,
            2.433 * Math.sin(a),
            0.145,
            0.135,
            0.156,
            -a,
        );
    }

    level();
};

export const buildDvoryanskoeGnezdo = builder => {
    const {box, matte, metal, pose, level} = builder;
    box(matte, ivory, 0.951, 5.521, 1.463, 17.831, 12.554, 11.857);
    box(matte, sand, 0.452, 3.007, -5.731, 16.186, 7.764, 3.344);
    box(builder.granite, bark, 1.043, 0.063, 0.071, 17.731, 1.586, 14.932);

    for (const s of sides) {
        pose(s > 0 ? 9.866 : -7.979, 0, 1.458, -s * PI * 0.5, () => {
            buildElevation(builder, {
                x: 0,
                z: 0.089,
                w: 11.864,
                base: 0.739,
                rows: 3,
                h: 3.568,
                kind: wallStyle.flat,
                color: ivory,
                tile: wallFinish.lime,
                n: 4,
                width: 1.422,
                height: 1.988,
                seed: 0.451,
            });

            cornice(builder, 11.971, 11.944, 0.127);
            level(203);

            for (const x of [-4.6, 4.6]) {
                box(metal, bark, x, 6.011, 0.233, 0.083, 12.153, 0.103);
            }

            level();
        });

        pose(0.941, 0, s === 1 ? 7.413 : -4.533, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                x: 0,
                z: 0.065,
                w: 17.795,
                base: 0.817,
                rows: 3,
                h: 3.573,
                kind: wallStyle.flat,
                color: ivory,
                tile: wallFinish.lime,
                n: 7,
                width: 1.513,
                height: 1.96,
                seed: 0.085,
            });

            cornice(builder, 17.964, 11.928, 0.109);

            if (s > 0) {
                for (const u of [-7.879, -0.824, 6.486]) {
                    buildWallMountedAcUnit(builder, u, 4.21, 0.204);
                }
            }
        });
    }

    pose(0.965, 0, 0, 0, () =>
        buildSlateRoof(builder, 18.609, 12.826, 11.997, 3.463, 0x43_38_32, 1),
    );

    pose(0.448, 0, -5.189, 0, () => buildSlateRoof(builder, 16.971, 5.273, 6.744, 1.027, bark, 0));

    pose(0.448, 0, -7.416, PI, () => {
        buildElevation(builder, {
            w: 16.213,
            x: 0,
            z: 0.066,
            base: 0.707,
            rows: 2,
            h: 2.913,
            kind: wallStyle.flat,
            color: ivory,
            tile: wallFinish.lime,
            n: 8,
            width: 1.318,
            height: 1.423,
            seed: 0.752,
        });

        cornice(builder, 16.261, 6.727, 0.072);
    });

    // a higher wing joins the low roadside rooms at right angles
    box(matte, ivory, -14.141, 5.868, 5.211, 10.513, 12.178, 7.194);
    box(builder.granite, bark, -14.189, 0.071, 5.223, 10.612, 1.595, 7.273);

    pose(-13.748, 0, 5.194, 0, () =>
        buildSlateRoof(builder, 12.089, 7.906, 11.971, 2.994, 0x43_38_32, 0),
    );

    pose(-13.137, 0, 1.662, PI, () => {
        tallBay(builder, -4.067, 0.073);
        tallBay(builder, 4.082, 0.141);
        atrium(builder);
    });

    pose(-19.436, 0, 5.274, PI * 0.5, () => {
        buildElevation(builder, {
            w: 7.075,
            x: 0,
            z: 0.048,
            base: 0.759,
            rows: 3,
            h: 3.631,
            kind: wallStyle.flat,
            color: ivory,
            tile: wallFinish.lime,
            n: 3,
            width: 1.524,
            height: 1.813,
            seed: 0.203,
        });

        cornice(builder, 7.448, 11.898, 0.123);
    });

    pose(-14.601, 0, 8.882, 0, () => {
        buildElevation(builder, {
            w: 9.461,
            x: 0,
            z: 0.014,
            base: 0.79,
            rows: 3,
            h: 3.611,
            kind: wallStyle.flat,
            color: ivory,
            tile: wallFinish.lime,
            n: 3,
            width: 1.57,
            height: 1.938,
            seed: 0.359,
        });

        cornice(builder, 9.731, 11.896, 0.091);
    });

    for (const [x, z] of [
        [-21.346, 8.669],
        [-11.814, 13.512],
        [-18.711, -2.015],
    ]) {
        const y = builder.ground(x, z);
        builder.drum(metal, iron, x, y + 1.026, z, 0.061, 2.205, 0.044, 8);

        for (const s of [-1, 0, 1]) {
            const u = x + s * 0.302;
            const h = y + 2.199 - Math.abs(s) * 0.18;
            builder.rod(metal, iron, [x, y + 1.641, z], [u, h, z], 0.05, 0.05, 6);

            builder.orb(
                builder.lamp,
                builder.light(0xff_dd_a3, 0.889),
                u,
                h,
                z,
                0.129,
                0.135,
                0.129,
                8,
            );
        }
    }
};

export const buildDvoryanskoeGnezdoAnnex = builder => {
    const {box, matte, pose, metal, level} = builder;
    const side = 0xe0_d4_a9;
    box(matte, side, 0, 2.446, -3.319, 20.563, 6.253, 13.043);
    box(matte, side, 3.268, 2.445, 6.432, 14.095, 6.259, 6.778);
    box(builder.granite, bark, 0, 0.227, -3.317, 20.691, 1.317, 13.13);
    box(builder.granite, bark, 3.27, 0.227, 6.463, 14.143, 1.317, 6.907);
    pose(0, 0, -3.238, 0, () => buildGabledRoof(builder, 21.242, 14.095, 5.601, 7.676, bark, iron));

    pose(3.277, 0, 5.471, 0, () =>
        buildGabledRoof(builder, 14.941, 9.506, 5.518, 7.586, bark, iron),
    );

    box(metal, bark, 3.38, 4.715, 10.39, 14.624, 0.135, 1.571, 0, 0.417);

    for (const x of [-1.592, 0.117, 2.122, 5.828, 7.513]) {
        box(matte, shadow, x, 2.592, 9.862, 0.958, 0.763, 0.106);
        buildFramedGlazing(builder, x, 9.933, 0.898, 2.249, 2.924, 2, 0, tint);
    }

    for (const s of sides) {
        pose(s * 10.326, 0, -3.348, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: 13.044,
                x: 0,
                z: 0.109,
                base: 3.102,
                rows: 1,
                h: 2.478,
                kind: wallStyle.flat,
                color: side,
                tile: wallFinish.lime,
                n: 4,
                width: 1.392,
                seed: 0.152,
            });
        });
    }

    pose(0, 0, -9.897, PI, () => {
        buildElevation(builder, {
            w: 20.551,
            x: 0,
            z: 0.019,
            base: 0.861,
            rows: 2,
            h: 2.312,
            kind: wallStyle.flat,
            color: side,
            tile: wallFinish.lime,
            n: 7,
            width: 1.421,
            seed: 0.776,
        });
    });

    pose(-3.805, 0, 6.449, PI * 0.5, () => {
        buildGlassRibbon(
            builder,
            [
                [-1.077, 0.123],
                [2.991, 0.123],
            ],
            1.478,
            6.492,
            {n: 3, rows: 4, tint: milk, unit: 2},
        );

        buildRecessedEntry(builder, -1.969, 0.857, 0.107, 1.619, 2.226, dark, 2);
        box(metal, bark, -1.513, 3.221, 0.758, 2.968, 0.133, 1.769, 0, 0.341);
        vertical(builder, 'ДВОРЯНСКОЕ ГНЕЗДО', -1.189, 4.045, 0.382, 0.43, 3.675, null, dark);

        for (let i = 0; i < 6; i++) {
            box(
                matte,
                stone,
                -0.139,
                0.799 - 0.16 * i,
                0.886 + 0.387 * i,
                4.191 + i * 0.136,
                0.217,
                1.299,
            );
        }

        level(156);

        for (const s of sides) {
            pose(s * 2.279, 0, 1.767, -PI * 0.5, () =>
                buildShopRails(builder, -1.313, 1.447, 0.921, 0, 0, dark, 8),
            );
        }

        level();
    });
};

// an octagonal pavilion at the end of the short pier above the surveyed pond
export const buildDvoryanskoeGnezdoPier = builder => {
    const {pose, matte, box, drum, level} = builder;

    const cap = 0xde_e0_d6,
        top = 0x46_52_5b;

    const y = builder.ground(16.89, 32.667) + 0.22;

    pose(16.98, y, 32.864, -0.624, () => {
        box(builder.concrete, stone, 0, -0.304, 3.934, 2.533, 0.581, 8.311);
        box(matte, cap, 0, -0.002, 3.933, 2.597, 0.076, 8.39);

        for (const s of sides) {
            box(matte, cream, s * 1.189, 0.812, 3.951, 0.177, 0.176, 8.046);
            box(matte, cap, s * 1.189, 0.156, 3.951, 0.163, 0.147, 8.042);

            for (let j = 0; j <= 4; j++) {
                box(matte, cream, s * 1.191, 0.403, 1.924 * j + 0.097, 0.323, 0.998, 0.331);
            }

            level(148);

            for (let i = 0; i < 24; i++) {
                drum(matte, cap, s * 1.187, 0.468, 0.314 * i + 0.248, 0.079, 0.551, 0.054, 6);
            }

            level();
        }

        pose(0, 0, 10.076, 0, () => {
            drum(builder.concrete, stone, 0, -0.408, 0, 3.337, 1.017, 3.337, 24);
            drum(matte, cream, 0, 0.123, 0, 3.443, 0.093, 3.443, 24);
            drum(matte, cap, 0, 3.474, 0, 3.281, 0.352, 3.347, 28);

            for (let i = 0; i < 8; i++) {
                const a = PI * (i + 0.5) * 0.25;

                const x = 2.859 * Math.sin(a),
                    z = 2.859 * Math.cos(a);

                drum(matte, cream, x, 1.895, z, 0.23, 3.413, 0.156, 12);

                for (const [r, h] of [
                    [0.363, 0.995],
                    [0.286, 1.088],
                    [0.226, 3.229],
                    [0.318, 3.344],
                ]) {
                    drum(matte, cap, x, h, z, r, 0.124, r, 12);
                }

                box(matte, stone, x, 0.568, z, 0.659, 0.98, 0.656, -a);
            }

            for (let j = 0; j < 12; j++) {
                const a = (j * PI) / 24;
                const r = Math.cos(a) * 3.177;
                const h = 3.625 + Math.sin(a) * 2.566;
                const b = ((j + 1) * PI) / 24;

                drum(
                    matte,
                    top,
                    0,
                    (h + 3.625 + Math.sin(b) * 2.566) * 0.5,
                    0,
                    r,
                    (Math.sin(b) - Math.sin(a)) * 2.566,
                    Math.cos(b) * 3.177,
                    28,
                );
            }

            drum(builder.gold, gold, 0, 6.294, 0, 0.097, 0.526, 0.063, 10);
            builder.orb(builder.gold, gold, 0, 6.627, 0, 0.149, 0.152, 0.147, 10);
            level(169);

            for (let i = 0; i < 8; i++) {
                const a = i * PI * 0.25;

                if (i === 4) {
                    continue;
                }

                pose(2.643 * Math.sin(a), 0, 2.643 * Math.cos(a), -a, () => {
                    box(matte, milk, 0, 1.001, 0, 2.181, 0.146, 0.232);

                    for (let j = -3; j <= 3; j++) {
                        drum(matte, milk, 0.241 * j, 0.589, 0, 0.054, 0.721, 0.089, 6);
                    }
                });
            }

            level();
        });
    });
};
