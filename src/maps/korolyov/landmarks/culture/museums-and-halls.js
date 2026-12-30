import {buildFountain} from '../../../../city/furniture/fountain.js';
import {buildKostinoCommuneRuins} from '../../districts/kostino/commune.js';
import {buildKostinoMemorialStone} from '../../districts/kostino/nativity-churchyard.js';
import {buildKostinoPalaceOfCulture} from '../../districts/kostino/palace-of-culture.js';
import {kostinoCommunePosition} from '../../districts/kostino/pond-east-plan.js';
import {kraftEstateOrigin, kraftMemorialStone} from '../../parks/kraft/estate-plan.js';
import {buildKraftGuestHouseMuseum} from '../../parks/kraft/guest-house-museum.js';
import {
    kostinoPalaceFrame,
    officersClubFrame,
    bolshevoPorchFrame,
    kostinoManorFrame,
    poolSiteFrames,
    createSiteFrame,
} from '../site-frames.js';

const {PI} = Math;
const ivory = 0xff_f6_e1;
const navy = 0x20_39_49;
const iron = 0x38_45_51;
const granite = 0x99_95_90;

const windowAt = builder => {
    const {box, orb, matte, metal} = builder;

    return (x, y, z, width, height, a = 0, arched = false, n = 2, m = 2) => {
        const place = (u, v, d) => [
            x + u * Math.cos(a) - d * Math.sin(a),
            y + v,
            z + u * Math.sin(a) + d * Math.cos(a),
        ];

        const material = builder.glass;
        const glow = 0x29_3d_4d;
        box(matte, 0x39_2c_21, x, y, z, width + 0.271, height + 0.233, 0.179, a);
        box(material, glow, ...place(0, 0, 0.114), width, height, 0.088, a);

        if (arched) {
            orb(
                matte,
                ivory,
                ...place(0, height * 0.5, 0),
                width * 0.617,
                width * 0.654,
                0.118,
                12,
                a,
            );

            orb(
                material,
                glow,
                ...place(0, height * 0.5, 0.087),
                width * 0.49,
                width * 0.524,
                0.093,
                12,
                a,
            );
        }

        for (let i = 0; i <= n; i++) {
            box(
                metal,
                ivory,
                ...place((i / n - 0.5) * width, 0, 0.18),
                0.062,
                height + 0.075,
                0.065,
                a,
            );
        }

        for (let i = 0; i <= m; i++) {
            box(
                metal,
                ivory,
                ...place(0, (i / m - 0.5) * height, 0.18),
                width + 0.102,
                0.079,
                0.087,
                a,
            );
        }

        box(
            matte,
            0xe9_e0_ca,
            ...place(0, -height * 0.5 - 0.087, 0.103),
            width + 0.449,
            0.142,
            0.365,
            a,
        );
    };
};

// the back and the long sides are visible from the service lanes round both theatres
const wings = (builder, depth, height, paint) => {
    const {box, cream, granite: stone, level} = builder;
    const window = windowAt(builder);

    for (const s of [-1, 1]) {
        box(cream, paint, 18.752 * s, height * 0.469, 0, 0.483, height * 1.092, 2 * depth + 0.181);
        box(stone, granite, 18.801 * s, 0.297, 0, 0.522, 1.121, depth * 2 + 0.312);
        box(cream, ivory, 18.846 * s, height + 0.154, 0, 0.617, 0.422, depth * 2 + 1.291);
    }

    box(cream, paint, 0, height * 0.47, -depth - 0.039, 37.68, height * 1.081, 0.376);
    box(cream, ivory, 0, height + 0.143, -depth - 0.172, 38.163, 0.438, 0.672);
    level(409);

    for (let i = 0; i < 9; i++) {
        const x = (i - 4) * 4.018;
        window(x, 4.737, -depth - 0.212, 1.692, 2.528, PI);
        window(x, 9.023, -depth - 0.212, 1.692, 2.529, PI);
    }

    const n = Math.floor(depth * 0.432);

    for (const s of [-1, 1]) {
        for (let i = 0; i < n; i++) {
            const z = (i + 0.5 - n * 0.5) * 4.22;
            box(cream, ivory, s * 19.057, 6.699, z - 2.116, 0.267, 12.727, 0.45);
            window(s * 19.091, 9.694, z, 1.996, 3.951, -s * PI * 0.5);

            if (i % 4 !== 1) {
                window(s * 19.057, 3.447, z, 1.737, 2.264, -s * PI * 0.5);
            }
        }
    }

    level();
};

const goldenHall = builder => {
    const {box, metal, matte, cream, panel, level, letters} = builder;
    const window = windowAt(builder);
    wings(builder, 30.479, 13.4, 0xe6_bb_83);
    box(cream, 0xf5_c5_8a, 0, 6.463, 30.527, 37.761, 14.137, 0.32);
    box(cream, ivory, 0, 13.37, 30.783, 38.083, 0.663, 0.562);
    box(builder.granite, granite, 0, 0.342, 30.758, 37.4, 0.781, 0.398);

    for (let i = 0; i < 3; i++) {
        const x = (i - 1) * 5.966;
        box(metal, 0x51_61_6a, x, 8, 30.711, 4.842, 9.487, 0.228);
        window(x, 10.404, 30.928, 4.847, 3.175, 0, false, 3, 1);
        window(x, 6.018, 30.928, 4.846, 2.849, 0, false, 4, 1);
        window(x, 2.265, 30.949, 4.547, 2.922, 0, false, 4, 1);
    }

    box(cream, ivory, 0, 4.118, 31.623, 22.728, 0.589, 2.463);
    box(matte, iron, 0, 4.415, 31.623, 22.988, 0.163, 2.474);
    panel(letters('ДК  «ЮБИЛЕЙНЫЙ»'), navy, 0, 4.106, 32.87, 8.35, 0.598);

    for (const x of [-10.49, -4.65, 4.65, 10.49]) {
        builder.drum(metal, ivory, x, 1.941, 31.965, 0.167, 4.23, 0.154, 9);
    }

    for (const x of [-15.281, -13.056, 13.056, 15.281]) {
        for (let j = 0; j < 3; j++) {
            window(x, 2.214 + j * 3.509, 30.772, 1.169, 1.893);
        }
    }

    level(371);

    for (const s of [-1, 1]) {
        box(cream, 0xf5_d5_a9, 9.396 * s, 13.97, 30.796, 19.12, 0.813, 0.61, 0, 0, -s * 0.0582);
        box(metal, iron, 9.412 * s, 14.39, 30.767, 19.359, 0.138, 0.791, 0, 0, -s * 0.0582);
    }
};

const durylinHouse = (builder, building) => {
    const {box, level, panel, matte, metal, letters} = builder;
    const color = 0x72_45_37;
    const trim = 0x22_72_60;
    const cap = 0x35_62_57;
    const window = windowAt(builder);
    const h = building.height;
    const W = building.w * 0.5;
    const L = building.l * 0.5;

    for (const s of [-1, 1]) {
        box(matte, color, 0, h * 0.433, s * L, 0.242 + building.w, h * 1.153, 0.413);
        box(matte, color, s * W, h * 0.433, 0, 0.409, h * 1.153, 0.239 + building.l);
        box(matte, trim, 0, h - 0.136, s * (L + 0.216), building.w + 0.767, 0.422, 0.343);
        box(matte, trim, 0, 0.488, s * (L + 0.226), building.w + 0.667, 0.784, 0.294);
        box(matte, trim, s * (W + 0.213), h - 0.148, 0, 0.298, 0.363, building.l + 0.714);
        box(matte, trim, s * (W + 0.188), 0.314, 0, 0.341, 0.788, building.l + 0.578);

        for (const k of [-1, 1]) {
            box(matte, trim, k * (W + 0.111), h * 0.5, s * (L + 0.102), 0.424, h + 0.117, 0.438);
        }

        const n = 4;

        for (let i = 0; i < n; i++) {
            const x = (i + 0.5 - 0.5 * n) * (building.w / n);
            window(x, 2.196, s * (L + 0.27), 1.168, 1.933, s < 0 ? PI : 0, true, 2, 3);
        }

        const count = 2;

        for (let i = 0; i < count; i++) {
            if (s < 0) {
                continue;
            }

            window(
                s * (W + 0.298),
                2.235,
                (i + 0.5 - count * 0.5) * (building.l / count),
                1.173,
                1.959,
                -PI * 0.5 * s,
                false,
                2,
                3,
            );
        }
    }

    {
        const x = -W - 0.595;
        box(matte, 0x29_73_63, x, 1.934, 0, 1.618, 4.03, 3.145);
        box(metal, 0x75_47_33, x - 0.937, 1.638, 0, 0.342, 2.964, 1.378);

        for (let i = 0; i < 4; i++) {
            const z = 1.044 * (i < 2 ? -1 : 1);
            window(x - 0.838, 1.616 + 1.111 * (i % 2), z, 0.652, 0.946, PI * 0.5, false, 1, 1);
        }

        box(matte, trim, x - 0.078, 3.768, 0, 2.1, 0.234, 3.792);

        const gable = [
            [-W - 0.237, h - 0.171, -L - 0.143],
            [-W - 0.237, h + 3.031, 0],
            [-W - 0.237, h - 0.171, L + 0.143],
        ];

        builder.skin(matte, trim, [gable.map(([pointX, , z]) => [pointX, h - 0.352, z]), gable]);
        window(-W - 0.339, 5.051, 0, 1.68, 1.119, PI * 0.5, true, 3, 2);

        for (let i = 0; i < 13; i++) {
            box(matte, 0x50_38_25, -W - 1.583, 4.298, (i - 6) * 0.226, 0.074, 0.948, 0.062);
        }

        box(matte, 0x59_3e_32, -W - 1.584, 4.767, 0, 0.126, 0.091, 3.313);
    }

    level(217);

    for (let i = 0; i < 17; i++) {
        const y = 0.779 + i * 0.174;
        box(matte, 0x63_43_39, 0, y, L + 0.215, building.w, 0.018, 0.036);
    }

    const name = 'МУЗЕЙ  С. Н. ДУРЫЛИНА';
    const x = -W * 0.48;
    box(matte, 0x31_56_4b, x, 3.477, L + 0.434, 4.341, 0.54, 0.105);
    panel(letters(name), ivory, x, 3.482, L + 0.495, 4.15, 0.372);

    for (const s of [-1, 1]) {
        const m = 1.58;

        box(
            metal,
            cap,
            0,
            h + m - 0.026,
            s * (L * 0.498 + 0.057),
            building.w + 0.568,
            0.237,
            Math.hypot(L, 2 * m) + 0.634,
            0,
            s * Math.atan((2 * m) / L),
        );
    }

    box(metal, cap, 2.23, h + 0.934, 1.269, 0.484, 2.971, 0.477);
    box(matte, iron, 2.23, h + 2.363, 1.269, 0.689, 0.242, 0.674);
};

const crownCap = (u, v, a) => [u, a, v];

// timber siding, coloured glazing and a deep covered veranda facing the garden
const oldDacha = (builder, building, cottage) => {
    const {
        box,
        rod,
        matte,
        cream,
        granite: stone,
        metal,
        panel,
        skin,
        level,
        letters,
        light,
        lamp,
    } = builder;

    const window = windowAt(builder);

    const cladding = cottage ? 0x52_79_59 : 0xcf_a7_7a,
        trim = cottage ? 0xf9_e6_bf : 0xff_f4_e3;

    const roof = 0x46_59_64;
    const lower = 0x75_60_52;

    const L = building.l * 0.5,
        W = building.w * 0.5,
        top = cottage ? 3.349 : 4.352;

    const crown = (u, y, z, l, d, h) => {
        const w = l + 0.412;
        const v = d + 0.426;
        const cut = Math.max(0, w - 0.721 * v);

        for (const s of [-1, 1]) {
            const corner = x => crownCap(u + x * w, z + s * v, y);
            const ridge = x => crownCap(u + x * cut, z, y + h);

            skin(
                metal,
                roof,
                [
                    [corner(-1), corner(1)],
                    [ridge(-1), ridge(1)],
                ],
                s < 0,
            );

            skin(
                metal,
                roof,
                [
                    [crownCap(u + s * w, z + v, y), crownCap(u + s * w, z - v, y)],
                    [ridge(s), ridge(s)],
                ],
                s < 0,
            );

            box(matte, trim, u, y - 0.072, z + s * v, 2 * w + 0.027, 0.21, 0.18);
            box(matte, trim, u + s * w, y - 0.072, z, 0.18, 0.208, 2 * v);
            rod(metal, 0x75_80_8b, corner(-1), ridge(-1), 0.115);
            rod(metal, 0x75_80_8b, corner(1), ridge(1), 0.115);
        }

        box(metal, roof, u, y + h + 0.036, z, 2 * cut + 0.17, 0.128, 0.145);
    };

    const storey = (u, v, y, x, z, h) => {
        box(matte, cladding, u, y + h * 0.5, v, x * 2, h, z * 2);

        for (const d of [0, 0.284, h - 0.621, h - 0.279, h - 0.072]) {
            box(matte, trim, u, y + d, v, x * 2 + 0.171, 0.103, z * 2 + 0.173);
        }

        for (const s of [-1, 1]) {
            for (const k of [-1, 1]) {
                box(
                    matte,
                    trim,
                    u + s * (x - 0.024),
                    y + h * 0.5,
                    v + k * (z - 0.029),
                    0.293,
                    h + 0.118,
                    0.273,
                );
            }
        }

        level(162);

        for (let i = 0; i < Math.floor(h / 0.185); i++) {
            const a = y + 0.074 + i * 0.185;
            box(matte, lower, u, a, v, x * 2 + 0.032, 0.016, z * 2 + 0.032);
        }

        level();
    };

    box(stone, 0x94_87_7a, 0, 0.137, 0, building.w + 0.178, 1.138, building.l + 0.191);
    storey(0, 0, 0.526, W, L, top - 0.526);
    crown(0, top, 0, W, L, cottage ? 1.086 : 1.961);

    if (cottage) {
        const board = 0x29_54_4b;

        for (const d of [-1, 1]) {
            for (let j = -1; j < 2; j++) {
                window(W * d, 1.903, j * 1.231, 0.988, 1.446, -d * PI * 0.5, 0, 2, 2);
            }

            window(-1.392, 1.81, d * L, 1.016, 1.52, d < 0 ? PI : 0);
            window(0.52, 1.634, d * L, 1.245, 1.925, d < 0 ? PI : 0);
        }

        box(matte, board, W + 0.269, 3.015, 0, 0.163, 0.547, 4.76);
        panel(letters('УСАДЬБА   ЛЮБИМОВКА'), ivory, W + 0.364, 3.023, 0, 4.431, 0.341, -PI * 0.5);
        box(metal, roof, -1.029, 4.025, -0.571, 0.444, 1.621, 0.409);
        return;
    }

    storey(0, 0, top, 9.487, 5.454, 3.551);
    crown(0, 7.898, 0, 9.487, 5.454, 2.218);
    box(metal, roof, -4.731, 9.522, -0.917, 0.815, 2.774, 0.798);
    box(matte, cladding, 0, 6.049, 6.336, 9.422, 3.665, 1.974);

    for (const s of [-1, 1]) {
        box(cream, trim, 4.568 * s, 6.117, 7.311, 0.313, 3.676, 0.234);

        const eave = [s * 5.137, 7.817, 7.736],
            peak = [0, 10.156, 7.736];

        skin(
            matte,
            cladding,
            [
                [
                    [0, 7.744, 7.326],
                    [s * 4.786, 7.744, 7.326],
                ],
                [
                    [0, 10.109, 7.326],
                    [0, 10.109, 7.326],
                ],
            ],
            s < 0,
        );

        skin(
            metal,
            roof,
            [
                [eave, peak],
                [
                    [eave[0], eave[1], 0],
                    [0, peak[1], 0],
                ],
            ],
            s < 0,
        );

        rod(matte, trim, eave, peak, 0.251);
        rod(matte, ivory, [s * 4.283, 7.824, 7.497], [0, 9.734, 7.497], 0.102);
    }

    box(cream, trim, 0, 7.941, 7.432, 9.977, 0.266, 0.241);
    box(metal, navy, 0, 8.825, 7.361, 1.263, 0.756, 0.174);

    for (const x of [-0.65, -0.33, 0, 0.33, 0.65]) {
        box(matte, trim, x, 8.825, 7.485, 0.064, 0.877, 0.052);
    }

    box(matte, ivory, 0, 8.824, 7.51, 1.431, 0.057, 0.046);
    // porch and low glazed projection
    box(stone, 0x84_75_64, 0, 0.278, 7.974, 9.296, 0.95, 3.163);
    box(matte, cladding, -11.75, 2.129, 7.327, 5.96, 4.155, 2.149);
    crown(-11.75, 4.249, 7.419, 3.086, 1.157, 0.686);

    for (let k = 0; k < 5; k++) {
        box(stone, 0xc0_ad_9c, 0, 0.56 - k * 0.126, 9.613 + k * 0.284, 4.889, 0.226, 0.389);
    }

    box(metal, roof, 0, 4.295, 8.157, 10.065, 0.233, 3.221, 0, 0.127);
    box(matte, ivory, 0, 4.014, 9.704, 10.179, 0.341, 0.216);

    for (const s of [-1, 1]) {
        for (const x of [2.335, 4.422]) {
            box(matte, trim, x * s, 2.215, 9.319, 0.268, 3.577, 0.258);
            box(matte, ivory, x * s, 3.619, 9.319, 0.391, 0.321, 0.386);

            for (const d of [-1, 1]) {
                rod(matte, trim, [x * s, 3.026, 9.319], [x * s + 0.773 * d, 3.864, 9.319], 0.106);
            }
        }

        box(matte, trim, s * 3.416, 1.721, 9.355, 2.074, 0.12, 0.142);

        for (let k = 0; k < 10; k++) {
            box(matte, trim, s * (2.522 + 0.187 * k), 1.209, 9.359, 0.08, 1.023, 0.094);
        }
    }

    level(351);

    for (const s of [-1, 1]) {
        const a = s < 0 ? PI : 0;

        for (let j = -3; j <= 3; j++) {
            window(W * s, 2.421, j * 1.742, 1.244, 1.855, -s * PI * 0.5, false, 2, 3);
        }

        for (let j = -2; j <= 2; j++) {
            window(9.49 * s, 6.134, j * 2.087, 1.357, 1.81, -s * PI * 0.5, false, 3, 3);
        }

        for (let j = -8; j <= 8; j++) {
            if (s > 0 && j >= -6 && j <= -4) {
                continue;
            }

            window(
                j * 2.139,
                j || s < 0 ? 2.447 : 2.112,
                L * s,
                1.34,
                j || s < 0 ? 1.899 : 2.746,
                a,
                false,
                3,
                3,
            );
        }

        for (let j = -4; j <= 4; j++) {
            window(
                j * 2.036,
                6.127,
                s > 0 && Math.abs(j) < 3 ? 7.334 : s * 5.46,
                1.369,
                1.93,
                a,
                false,
                2,
                3,
            );
        }
    }

    for (const x of [-13.553, -11.75, -9.947]) {
        window(x, 2.413, 8.431, 1.541, 2.021, 0, false, 3, 4);

        for (const d of [-1, 1]) {
            box(
                builder.glass,
                0x35_75_9c,
                x + d * 0.441,
                2.446,
                8.672,
                0.508,
                0.505,
                0.039,
                0,
                0,
                PI * 0.25,
            );
        }
    }

    for (const x of [-2.335, 2.335]) {
        box(metal, iron, x, 2.697, 9.57, 0.196, 0.49, 0.282);
        box(lamp, light(0xff_cc_79, 0.448), x, 2.687, 9.646, 0.146, 0.325, 0.28);
    }
};

export const registerCulturalBuildings = (site, cityData) => {
    site(kostinoPalaceFrame, buildKostinoPalaceOfCulture, 1296, 49);

    site(
        createSiteFrame(
            kraftEstateOrigin.x + kostinoCommunePosition[0],
            kraftEstateOrigin.z + kostinoCommunePosition[1],
            kostinoCommunePosition[2],
        ),
        buildKostinoCommuneRuins,
        523,
        41,
    );

    site(
        createSiteFrame(
            kraftEstateOrigin.x + kraftMemorialStone[0],
            kraftEstateOrigin.z + kraftMemorialStone[1],
            kraftMemorialStone[2],
        ),
        buildKostinoMemorialStone,
        483,
        7,
    );

    site(officersClubFrame, goldenHall);

    for (const id of [4903, 4905]) {
        const b = cityData.architecture[id];
        site(createSiteFrame(b.x, b.z, b.a), p => oldDacha(p, b, id === 4903), 722);
    }

    site(kostinoManorFrame, buildKraftGuestHouseMuseum, 783, 21);
    site(bolshevoPorchFrame, p => durylinHouse(p, cityData.architecture[8446]), 536);

    for (const [i, [x, z, r]] of poolSiteFrames.entries()) {
        site(createSiteFrame(x, z), p => buildFountain(p, i, r), 485);
    }
};
