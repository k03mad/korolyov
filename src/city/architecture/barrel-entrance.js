import {buildGlassRibbon} from './curtain-wall.js';
import {createLetterAtlas} from './mall-parts.js';
import {buildCladding, buildEntryLights} from './shopfronts/fixtures.js';

const {PI} = Math,
    sides = [-1, 1];

const blue = 0x28_4f_a0;
const sky = 0x40_6c_bb;
const silver = 0x89_9f_be;
const ice = 0xdf_e2_e6;
const oak = 0xb5_72_3b;
const shadow = 0x33_23_1e;
const stain = 0x52_32_2a;
const hoop = 0x53_46_3d;
const linen = 0xf5_eb_d9;

// the projecting entrance and the flat end of the barrel share the same arch
const arch = (builder, y, r, back, front, color, base = 0, rise = r) => {
    const n = 24;

    const rim = z =>
        Array.from({length: n + 1}, (_, i) => {
            const a = PI * (i / n - 1);
            return [Math.cos(a) * r, y - Math.sin(a) * rise, z];
        });

    const edge = rim(front);
    builder.skin(builder.matte, color, [edge.map(([x]) => [x, base, front]), edge]);
    builder.skin(builder.matte, color, [edge, rim(back)]);

    for (const s of sides) {
        builder.box(
            builder.matte,
            color,
            s * (r - 0.033),
            (base + y) * 0.5,
            (front + back) * 0.5,
            0.067,
            y - base,
            front - back,
        );
    }

    return rim;
};

const coopersMark = builder => {
    const emblem = builder.graphic('coop-mark', 256, 256, (ctx, w, h) => {
        ctx.translate(w * 0.5, h * 0.5);
        ctx.fillStyle = '#39251d';
        ctx.beginPath();
        ctx.arc(0, 0, 124, 0, 2 * PI);
        ctx.fill();
        ctx.strokeStyle = '#ac7946';
        ctx.lineWidth = 7;
        ctx.stroke();
        ctx.rotate(-0.166);

        for (let i = -5; i <= 5; i++) {
            const u = i * 13;
            ctx.fillStyle = i % 2 ? '#b57b4e' : '#d99b58';
            ctx.beginPath();
            ctx.moveTo(u * 0.815, -67);
            ctx.quadraticCurveTo(u * 1.249, 0, u * 0.815, 67);
            ctx.lineTo((u + 12) * 0.815, 67);
            ctx.quadraticCurveTo((u + 12) * 1.249, 0, (u + 12) * 0.815, -67);
            ctx.fill();
        }

        for (const s of sides) {
            ctx.fillStyle = '#513528';
            ctx.fillRect(-65, 42 * s - 6, 139, 12);

            for (let j = 0; j < 4; j++) {
                ctx.fillStyle = '#e7c592';
                ctx.fillRect(-39 + 29 * j, 42 * s - 2, 4, 4);
            }

            ctx.beginPath();
            ctx.ellipse(6, s * 66, 59, 8, 0, 0, 2 * PI);
            ctx.fillStyle = s < 0 ? '#dca465' : '#995428';
            ctx.fill();
        }

        ctx.fillStyle = '#fff4d9';
        ctx.font = 'italic 900 68px Georgia';
        ctx.textAlign = 'center';
        ctx.fillText('Б', 4, 24);
    });

    builder.orb(builder.metal, hoop, 0, 4.619, 0.041, 0.687, 0.681, 0.118, 18);
    builder.panel(emblem, linen, 0, 4.626, 0.166, 1.306, 1.306);
};

const entrance = builder => {
    const {box, metal, matte} = builder;
    arch(builder, 3.546, 2.035, -0.173, 0.047, stain, 2.403, 0.979);
    const rim = arch(builder, 0.749, 1.797, 0.005, 0.957, shadow, -0.17);
    box(matte, stain, 0, 2.995, -0.029, 4.341, 1.071, 0.121);
    builder.line(metal, hoop, rim(0.969), 0.107, 0.11);

    for (const s of sides) {
        box(metal, hoop, 1.798 * s, 0.372, 0.97, 0.113, 0.958, 0.116);
    }

    for (let i = 0; i < 17; i++) {
        const u = 0.202 * (i - 8);
        const h = 0.683 + Math.sqrt(1.789 ** 2 - (Math.abs(u) + 0.081) ** 2);
        box(matte, i % 3 ? 0x4e_31_2b : 0x49_30_2a, u, h * 0.5, 0.962, 0.197, h, 0.039);
    }

    box(metal, shadow, 0, 1.157, 1.016, 1.221, 2.306, 0.118);
    box(builder.glass, 0x29_31_33, 0, 1.163, 1.081, 1.05, 2.147, 0.038);
    box(metal, 0xa7_94_75, 0.391, 1.156, 1.138, 0.046, 0.489, 0.071);
    box(metal, 0xde_db_c8, -1.019, 1.648, 1.001, 0.447, 0.232, 0.033);
    builder.panel(builder.letters('МАГАЗИН'), shadow, -1.019, 1.672, 1.022, 0.377, 0.091);

    builder.panel(
        createLetterAtlas(builder, 'barrel-title', 'Бочонок', '900 124px Trebuchet MS, Arial'),
        linen,
        0,
        3.209,
        0.09,
        3.962,
        1.096,
    );

    builder.panel(builder.letters('МАГАЗИН-БАР'), linen, 1.354, 2.692, 0.094, 1.267, 0.183);
    coopersMark(builder);
    buildEntryLights(builder, -0.054, 2.342, 1.047, 0.847, 1);
    builder.level(172);

    for (const d of [0.11, 0.799]) {
        builder.line(metal, hoop, rim(d), 0.049, 0.087);

        for (const [x, y, z] of rim(d).filter((_, i) => i % 2 === 0)) {
            builder.orb(metal, 0x93_80_6d, x, y, z, 0.057, 0.055, 0.041, 5);
        }
    }

    for (const [x, y] of rim(0).slice(1, -1)) {
        builder.rod(matte, 0x70_46_38, [x, y, 0.046], [x, y, 0.957], 0.033, 0.034);
    }

    builder.level();
};

const shutters = (builder, x) => {
    const {box, metal, matte} = builder;
    const z = 4.478;
    box(builder.glass, 0x39_42_44, x, 1.475, z, 1.45, 1.179, 0.122);
    box(matte, stain, x, 1.479, z + 0.091, 0.094, 1.29, 0.073);

    for (const s of sides) {
        box(matte, shadow, x, 1.473 + s * 0.635, z + 0.056, 1.608, 0.134, 0.239);
        box(matte, stain, x + s * 0.712, 1.465, z + 0.052, 0.123, 1.363, 0.144);

        builder.pose(x + s * 1.012, 1.463, z + 0.315, s * 0.642, () => {
            box(matte, 0x69_41_2c, 0, 0, 0, 0.681, 1.337, 0.098);

            for (const d of sides) {
                box(metal, hoop, 0, d * 0.391, 0.059, 0.67, 0.092, 0.032);
            }

            box(matte, stain, 0, 0, 0.053, 0.08, 1.273, 0.043);
        });
    }
};

// the south wall has a blue glazed return at the corner, then two isolated service lights
const endWall = builder => {
    const {box, metal, matte} = builder;
    buildCladding(builder, 0, -0.013, 33.147, -0.565, 9.414, ice, 1.162, 1.045);

    for (const x of [8.377, 14.465]) {
        box(metal, 0x76_6e_67, x, 6.027, 0.073, 0.989, 1.676, 0.152);
        box(builder.glass, 0x34_43_54, x, 6.026, 0.155, 0.827, 1.511, 0.058);
    }

    const left = -16.674,
        right = -9.173;

    for (const [y, top, rows] of [
        [0.364, 3.041, 2],
        [4.086, 9.38, 4],
    ]) {
        buildGlassRibbon(
            builder,
            [
                [left, 0.086],
                [right, 0.086],
            ],
            y,
            top,
            {n: 5, rows, blue: true, seed: 1.858},
        );

        for (let j = 0; j <= rows; j++) {
            box(metal, blue, -12.927, y + ((top - y) * j) / rows, 0.138, 7.503, 0.076, 0.114);
        }
    }

    box(metal, sky, -12.953, 3.581, 0.08, 7.458, 1.08, 0.099);

    for (let i = 0; i <= 5; i++) {
        box(metal, silver, left + i * (right - left) * 0.2, 4.832, 0.159, 0.079, 9.079, 0.057);
    }

    for (const x of [-7.691, 1.84, 11.28]) {
        builder.rod(metal, hoop, [x, 9.276, 0], [x, 9.869, 1.317], 0.046);
        builder.rod(metal, hoop, [x, 9.801, 1.273], [x, 9.712, 0.006], 0.034);
        box(metal, shadow, x, 9.759, 1.271, 0.397, 0.24, 0.082, 0, 0.195);
    }

    box(matte, oak, 0.924, 1.159, 2.167, 19.998, 2.645, 4.34);
    box(matte, stain, 0.925, 3.125, 2.172, 20.187, 1.461, 4.434);
    box(metal, hoop, 0.876, 3.882, 2.204, 20.317, 0.109, 4.515);

    builder.panel(
        createLetterAtlas(
            builder,
            'barrel-wall',
            'Разливные напитки',
            'italic 900 120px Trebuchet MS, Arial',
        ),
        linen,
        0.791,
        3.165,
        4.474,
        18.846,
        1.284,
    );

    builder.level(251);

    for (let j = 1; j < 12; j++) {
        box(matte, 0x92_56_31, 0.954, 0.194 * j, 4.347, 20.009, 0.024, 0.029);
        box(matte, 0x92_56_31, -9.084, 0.194 * j, 2.163, 0.031, 0.023, 4.317);
    }

    builder.level();

    for (let j = 0; j <= 4; j++) {
        const x = -9.033 + 4.969 * j;
        box(matte, shadow, x, 1.285, 4.359, 0.167, 2.533, 0.189);

        if (j === 4) {
            break;
        }

        shutters(builder, x + 2.481);

        builder.line(
            matte,
            stain,
            [
                [x, 1.574, 4.376],
                [x + 2.481, 2.44, 4.376],
                [x + 4.968, 1.574, 4.376],
            ],
            0.14,
            0.152,
        );

        for (const t of sides) {
            builder.rod(
                matte,
                stain,
                [x, 0.351 + 0.258 * t, 4.385],
                [x + 4.951, 0.351 - 0.258 * t, 4.385],
                0.116,
                0.138,
            );
        }

        box(matte, shadow, x + 2.484, 0.686, 4.366, 4.966, 0.111, 0.168);
    }
};

export const buildBarrelEntrance = builder => {
    builder.pose(12.361, 0, 0, -PI * 0.5, () => endWall(builder));
    builder.pose(14.532, 0, 9.111, 0, () => entrance(builder));
};
