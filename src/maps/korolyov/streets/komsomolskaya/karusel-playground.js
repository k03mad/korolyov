import {createFieldLines, mat} from '../../../../city/furniture/sports-ground.js';
import {buildWoodenSwings} from '../../../../city/furniture/wooden-playground.js';

import {
    karuselGate,
    karuselLamps,
    karuselLoop,
    karuselSquare,
    karuselPlay,
} from './karusel-plan.js';

const blue = 0x29_5a_7e;
const bright = 0x35_7e_c5;
const red = 0xc4_35_30;
const yellow = 0xf2_bc_36;
const wood = 0xb1_7b_51;
const jade = 0x32_84_51;
const white = 0xee_e9_d9;
const iron = 0x67_76_86;
const sides = [-1, 1];

export const buildKaruselShelter = (builder, b) => {
    const {box, metal, matte} = builder;
    const {w, l, height} = b;
    const paint = b.id % 2 === 0 ? red : jade;

    const x = w * 0.5 - 0.089,
        z = l * 0.5 - 0.096;

    box(metal, 0x82_93_96, 0, height, 0, w + 0.463, 0.128, l + 0.514, 0, -0.055);
    box(metal, iron, 0, height + 0.026, z + 0.18, w + 0.522, 0.182, 0.128);
    box(matte, paint, 0, 0.922, -z, w, 1.718, 0.104);

    for (const s of sides) {
        box(matte, paint, x * s, 0.908, 0, 0.127, 1.686, l);

        for (const v of [-z, 0, z]) {
            box(metal, blue, s * x, height * 0.5 - 0.108, v, 0.094, height + 0.254, 0.098);
        }

        box(metal, blue, x * s, height - 0.124, 0, 0.092, 0.128, l + 0.275, 0, -0.055);
        box(metal, blue, 0, height - 0.094 + s * 0.118, z * s, w + 0.252, 0.143, 0.106);
        box(matte, wood, s * (x - 0.663), 0.217, -z + 0.385, 0.128, 0.537, 0.323);
    }

    box(matte, wood, 0, 0.469, -z + 0.385, w - 0.641, 0.101, 0.48);
    builder.level(157);

    for (let i = 0; i < 5; i++) {
        const u = (i - 2) * 0.94;
        builder.drum(matte, white, u, 1.011, -z + 0.127, 0.024, 0.782, 0.022, 6);

        for (let j = 0; j < 6; j++) {
            const angle = (j * Math.PI) / 3;

            builder.orb(
                matte,
                white,
                u + 0.149 * Math.cos(angle),
                1.277 + 0.149 * Math.sin(angle),
                -z + 0.117,
                0.104,
                0.104,
                0.045,
                6,
            );
        }

        builder.orb(matte, yellow, u, 1.277, -z + 0.16, 0.094, 0.093, 0.069, 6);
    }

    builder.level();
};

const playTrain = builder => {
    const {box, matte, metal} = builder;
    box(matte, red, 0, 0.354, 0, 2.658, 0.179, 1.092);
    box(matte, jade, 0.665, 0.728, 0, 1.128, 0.63, 0.994);
    box(matte, blue, 1.025, 1.216, 0, 0.336, 0.533, 0.327);
    box(matte, yellow, 1.025, 1.473, 0, 0.449, 0.134, 0.436);

    for (const s of sides) {
        box(matte, bright, -0.691, 0.658, s * 0.509, 1.208, 0.721, 0.086);
        box(metal, wood, -0.649, 0.572, 0, 0.307, 0.106, 1.097);

        for (const x of [-1.184, -0.138]) {
            box(matte, red, x, 1.107, s * 0.51, 0.097, 1.644, 0.101);
        }

        for (const x of [-1.011, -0.313, 0.64]) {
            builder.orb(matte, yellow, x, 0.298, s * 0.628, 0.306, 0.306, 0.067, 10);
            builder.orb(metal, bright, x, 0.298, s * 0.691, 0.084, 0.085, 0.043, 7);
        }
    }

    box(matte, yellow, -0.662, 1.894, 0, 1.423, 0.141, 1.342);
};

const playHouse = (builder, raised) => {
    const {box, matte, metal} = builder;
    const base = raised ? 1.077 : 0.152;
    const roof = base + 1.436;
    box(matte, wood, 0, base - 0.073, 0, 1.534, 0.147, 1.433);

    for (const s of sides) {
        for (const t of sides) {
            box(
                matte,
                raised ? blue : wood,
                s * 0.687,
                roof * 0.5 - 0.078,
                t * 0.64,
                0.112,
                roof + 0.197,
                0.112,
            );
        }

        box(matte, raised ? bright : yellow, 0, base + 0.279, s * 0.642, 1.371, 0.556, 0.112);

        box(
            matte,
            raised ? red : jade,
            s * 0.451,
            roof + 0.282,
            0,
            1.121,
            0.118,
            1.866,
            0,
            0,
            -s * 0.542,
        );

        if (raised) {
            builder.rod(
                metal,
                yellow,
                [-0.692, base + 0.09, s * 0.379],
                [-1.631, 0, s * 0.379],
                0.079,
            );

            builder.rod(
                metal,
                red,
                [0.752, base + 0.152, s * 0.372],
                [2.43, 0.284, s * 0.372],
                0.146,
            );

            builder.rod(
                metal,
                yellow,
                [0.716, base + 0.668, s * 0.379],
                [0.991, base + 0.158, s * 0.379],
                0.069,
            );
        } else {
            for (const t of sides) {
                box(matte, yellow, t * 0.536, base + 0.891, s * 0.642, 0.31, 0.772, 0.112);
                box(matte, yellow, s * 0.694, base + 0.617, t * 0.489, 0.112, 1.244, 0.286);
            }

            box(matte, yellow, 0, roof - 0.079, s * 0.642, 1.417, 0.217, 0.112);
        }
    }

    if (raised) {
        for (let i = 0; i < 4; i++) {
            box(metal, wood, -0.803 - 0.217 * i, base - 0.16 - 0.239 * i, 0, 0.212, 0.118, 0.737);
        }

        box(matte, red, 1.58, 0.624, 0, 1.956, 0.081, 0.78, 0, 0, -0.492);
        box(matte, red, 2.411, 0.191, 0, 0.433, 0.056, 0.78);
    }
};

const sandbox = builder => {
    const {matte, box} = builder;
    box(matte, 0xe3_c8_91, 0, 0.085, 0, 2.94, 0.253, 2.991);

    for (const s of sides) {
        box(matte, yellow, 0, 0.128, s * 1.491, 3.126, 0.429, 0.186);
        box(matte, red, s * 1.494, 0.128, 0, 0.163, 0.427, 2.938);
        box(matte, bright, s * 1.39, 0.328, 0, 0.339, 0.08, 3.092);
    }
};

const buildPaintedKerb = (builder, x, z, u, v) => {
    const length = Math.hypot(u - x, v - z);
    const count = Math.ceil(length / 1.056);
    const a = Math.atan2(x - u, v - z);

    for (let i = 0; i < count; i++) {
        const t = (i + 0.5) / count;
        const px = x + (u - x) * t;
        const pz = z + (v - z) * t;

        builder.box(
            builder.matte,
            i % 4 ? white : 0xb8_d9_dc,
            px,
            builder.ground(px, pz) + 0.036,
            pz,
            0.162,
            0.137,
            length / count - 0.007,
            a,
        );
    }
};

const buildCircuit = builder => {
    const {line, arc} = createFieldLines(builder, 0.038);
    const [x, z] = karuselSquare;
    const paint = 0xe5_e2_ce;

    const dash = (x1, z1, x2, z2, color = paint) => {
        const n = Math.max(2, Math.round(Math.hypot(x1 - x2, z1 - z2) / 2.712));

        const dx = (x2 - x1) / n,
            dz = (z2 - z1) / n;

        for (let i = 0; i < n; i++) {
            line(
                x1 + i * dx,
                z1 + i * dz,
                x1 + (i + 0.529) * dx,
                z1 + (i + 0.529) * dz,
                0.108,
                color,
            );
        }
    };

    for (let i = 1; i <= 2; i++) {
        const [u, v] = karuselLoop[i - 1];
        const [a, b] = karuselLoop[i];
        const cut = i === 2 ? 3.948 : 0;
        const dx = (cut * (a - u)) / (b - v);
        buildPaintedKerb(builder, u + 2.54, v - 0.331, a + 2.54 - dx, b - cut - 0.331);
        buildPaintedKerb(builder, u - 2.583, v + 0.296, a - 2.583, b + 0.296);
        dash(u, v, a - (i === 2 ? 0.529 : 0), b - (i === 2 ? 3.426 : 0));
        dash(u - 1.602, v, a - 1.602, b - (i === 2 ? 4.391 : 0));
    }

    buildPaintedKerb(builder, -20.061, -26.294, 14.151, -26.294);
    dash(x, z + 3.516, -17.486, 14.517);
    dash(-13.764, 19.268, 12.611, 18.994);
    dash(x + 3.222, z, -1.233, z);
    dash(2.269, z, 14.036, z);

    for (let i = -3; i <= 3; i++) {
        line(-0.898, z + i * 0.65, 1.456, z + i * 0.65, 0.319, white);
    }

    for (let i = 0; i < 5; i++) {
        const a = i * 0.823;
        arc(x, z, 0.408 + i * 0.372, a, a + Math.PI * 1.826, 0.096, paint);
    }

    for (const s of sides) {
        line(22.173 + s * 1.154, -1.711, 22.128 + s * 1.163, -5.736, 0.066, white);
    }

    for (let i = 0; i < 8; i++) {
        line(21.072, -5.672 + i * 0.542, 23.255, -5.672 + i * 0.542, 0.057, white);
    }

    for (let i = 0; i < 8; i++) {
        const a = i * Math.PI * 0.25;

        arc(
            26.638 + 1.082 * Math.cos(a),
            13.728 + 1.082 * Math.sin(a),
            0.578,
            0,
            Math.PI * 2,
            0.084,
            i % 2 ? white : yellow,
        );
    }

    mat(builder, -19.019, -53.516, -12.019, -42.379, 0x57_4b_49, 0.021);
};

const buildGate = builder => {
    const {box, metal} = builder;
    const [x, z] = karuselGate;

    builder.pose(x, builder.ground(x, z), z, 0, () => {
        for (const u of [-2.749, 2.749, 4.464]) {
            box(metal, blue, u, 0.923, 0, 0.168, 2.334, 0.181);
        }

        for (const s of sides) {
            for (const h of [0.111, 2.053]) {
                box(metal, blue, s * 1.366, h, 0, 2.713, 0.061, 0.061);
            }

            for (let i = 0; i < 15; i++) {
                box(metal, blue, s * (0.064 + i * 0.181), 1.088, 0, 0.025, 1.941, 0.038);
            }

            builder.rod(metal, blue, [s * 2.741, 0.121, 0], [s * 0.036, 2.041, 0], 0.044);
        }

        box(metal, blue, 0, 1.103, 0.011, 0.077, 1.968, 0.086);
        box(metal, blue, 3.623, 2.064, 0, 1.682, 0.098, 0.114);
    });
};

export const buildKaruselPlayground = builder => {
    const {box, metal} = builder;
    buildGate(builder);

    for (const [x, z] of karuselLamps) {
        const y = builder.ground(x, z);
        builder.drum(metal, iron, x, y + 2.641, z, 0.093, 5.668, 0.054, 8);

        for (const s of sides) {
            builder.rod(metal, iron, [x, y + 5.156, z], [x + s * 0.611, y + 5.634, z], 0.05);
            box(metal, iron, x + 0.718 * s, y + 5.653, z, 0.519, 0.102, 0.164);

            box(
                builder.lamp,
                builder.light(0xff_ee_d9, 1.15),
                x + 0.718 * s,
                y + 5.588,
                z,
                0.51,
                0.039,
                0.159,
            );
        }
    }

    builder.level(301);

    for (const item of karuselPlay) {
        const [kind, x, z] = item;
        const a = item[5];

        builder.pose(x, builder.ground(x, z), z, a, () => {
            if (kind === 'sandbox') {
                sandbox(builder);
            } else if (kind === 'train') {
                playTrain(builder);
            } else if (kind === 'swings') {
                buildWoodenSwings(builder, false);
            } else {
                playHouse(builder, kind === 'slide');
            }
        });
    }

    buildCircuit(builder);
    builder.level();
};
