import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {TAU, random} from '../../../../core/planar.js';

const {PI} = Math,
    sides = [-1, 1];

const silver = 0xd6_d9_d4;
const steel = 0x9c_9b_96;
const navy = 0x19_29_56;
const blue = 0x22_68_a0;
const grey = 0x60_5e_58;
const sand = 0xc6_b1_84;
const ivory = 0xff_fa_ec;
const oak = 0x6a_48_30;

const inner = ([x, y, z]) => [x * 0.948, 0.956 * y, z * 0.948];

const span = pt => pt[2] < 3.633 || Math.abs(pt[0]) > 5.479 || pt[1] > 5.038;

// staggered rings distribute the trusses of the cutaway dome
const canopy = builder => {
    const {rod, metal} = builder;
    const degrees = PI / 180;

    const pole = (j, i) => {
        const a = degrees * (i + (j % 2 ? 0.5 : 0)) * 20;
        const radius = [8.671, 8.398, 7.568, 6.182, 4.582, 2.527, 0.037][j];

        return [
            Math.sin(a) * radius,
            [0.089, 1.953, 3.713, 5.231, 6.409, 7.179, 7.606][j],
            Math.cos(a) * radius,
        ];
    };

    const beam = (a, b, t, col) => {
        if (span(a) && span(b)) {
            rod(metal, col, a, b, t, t, 6);
        }
    };

    for (let i = 0; i < 18; i++) {
        const a = (i / 18) * TAU;

        if (Math.cos(a) < 0.601) {
            builder.drum(
                metal,
                0x6a_73_6b,
                8.671 * Math.sin(a),
                0.011,
                8.671 * Math.cos(a),
                0.182,
                0.341,
                0.143,
                7,
            );
        }

        for (let j = 0; j < 6; j++) {
            const u = pole(j, i);
            beam(u, pole(j, i + 1), 0.072, silver);

            for (const k of [0, j % 2 ? 1 : -1]) {
                beam(u, pole(j + 1, i + k), j < 3 ? 0.087 : 0.077, i % 3 ? steel : silver);
            }

            if (!span(u)) {
                continue;
            }

            builder.level(175);
            builder.orb(metal, 0xca_cd_d0, ...u, 0.074, 0.071, 0.074, 5);

            const v = inner(u);
            beam(v, inner(pole(j, i + 1)), 0.039, steel);
            beam(v, inner(pole(j + 1, i)), 0.046, silver);
            beam(u, v, 0.037, steel);
            beam(v, pole(j + 1, i), 0.026, steel);
            builder.level();
        }
    }

    for (const s of sides) {
        const rib = [
            [5.658 * s, 0.018, 6.498],
            [6.434 * s, 1.955, 5.343],
            [6.557 * s, 3.718, 3.786],
            [4.735 * s, 5.23, 3.954],
            [2.943 * s, 6.409, 3.514],
            [1.267 * s, 7.18, 2.188],
            [0, 7.606, 0],
        ];

        builder.line(metal, silver, rib, 0.114, 0.114, 7);

        builder.line(
            metal,
            steel,
            rib.map(([x, y, z]) => [x, y - 0.068, z - 0.276]),
            0.061,
            0.061,
            6,
        );

        for (let i = 0; i < rib.length - 1; i++) {
            const [x, y, z] = rib[i + 1];
            rod(metal, silver, rib[i], [x, y - 0.047, z - 0.279], 0.041);
        }
    }
};

const summer = (ctx, w, h) => {
    const r = random(67_281);

    for (const [j, color] of ['#96b736', '#18543c', '#edecd1'].entries()) {
        ctx.fillStyle = color;
        ctx.fillRect((j * w) / 3, 0, w / 3 + 1, h);
    }

    const oval = (x, y, ovalRadius, d, a = 0) => {
        ctx.beginPath();
        ctx.ellipse(x, y, ovalRadius, d, a, 0, TAU);
        ctx.fill();
    };

    for (let i = 0; i < 106; i++) {
        const x = r() * w;
        const y = r() * h;
        const size = 1.27 + r() * 4.373;
        ctx.fillStyle = i % 4 ? '#fffbdc' : '#fee777';
        oval(x, y, size, size);
    }

    ctx.save();
    ctx.translate(w * 0.154, h * 0.476);
    ctx.rotate(0.415);
    ctx.fillStyle = '#fe812d';
    oval(0, 82, 16, 42);
    ctx.fillStyle = '#bf2538';
    oval(-33, 38, 21, 39, 0.613);
    oval(33, 38, 21, 39, -0.613);
    ctx.fillStyle = '#fef4ef';
    oval(0, 0, 34, 72);
    ctx.fillStyle = '#2e7294';
    oval(0, -14, 22, 22);
    ctx.fillStyle = '#9ecae5';
    oval(-8, -21, 6, 6);
    ctx.restore();
    ctx.fillStyle = '#fbecb2';
    ctx.font = 'bold italic 115px Georgia';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.save();
    ctx.translate(w * 0.5, h * 0.456);
    ctx.rotate(-0.16);
    ctx.fillText('Лето', 0, 0, w * 0.305);
    ctx.restore();
    ctx.fillStyle = '#f8efd3';
    ctx.font = 'bold 22px Arial';
    ctx.fillText('В ПОДМОСКОВЬЕ', w * 0.502, h * 0.737);

    for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.translate(w * (i % 2 ? 0.918 : 0.748), h * (i > 1 ? 0.764 : 0.267));
        ctx.rotate(r() - 0.5);
        ctx.fillStyle = i % 2 ? '#ee4660' : '#ba2245';
        oval(0, 0, 42, 54);
        ctx.fillStyle = '#fcba6b';

        for (let j = 0; j < 15; j++) {
            const a = TAU * r(),
                b = r();

            oval(b * 36 * Math.sin(a), b * 45 * Math.cos(a), 2.3, 4);
        }

        ctx.fillStyle = '#406143';

        for (let j = -1; j <= 1; j++) {
            oval(j * 16, -47, 8, 21, j * 0.946);
        }

        ctx.restore();
    }
};

const tiling = builder => {
    const {drum, metal} = builder;

    for (const [y, h, r, tint] of [
        [-0.092, 0.474, 5.192, blue],
        [0.174, 0.065, 5.164, sand],
        [0.232, 0.119, 4.918, blue],
        [0.324, 0.08, 4.896, 0xa0_8c_6b],
    ]) {
        drum(y < 0 ? metal : builder.concrete, tint, 0, y, 0, r, h, r, 48);
    }

    builder.level(141);

    for (let i = -9; i <= 9; i++) {
        const x = i * 0.497;

        builder.box(
            metal,
            0x7d_68_56,
            x,
            0.366,
            0,
            0.012,
            0.008,
            Math.sqrt(4.857 ** 2 - x * x) * 2,
        );

        builder.box(
            metal,
            0x88_75_63,
            0,
            0.367,
            x,
            Math.sqrt(4.874 ** 2 - x * x) * 2,
            0.009,
            0.011,
        );
    }

    builder.level();
};

const at = (i, r, y) => [Math.sin(i) * r, y, Math.cos(i) * r];

export const buildCentralParkConcertStage = builder => {
    const {metal, box, rod, drum, level, light, lamp} = builder;
    const tint = 0x87_88_88;
    canopy(builder);
    tiling(builder);

    for (const [y, h, r, shade] of [
        [3.983, 0.178, 4.587, ivory],
        [4.144, 0.103, 4.889, sand],
        [4.39, 0.437, 4.771, silver],
        [4.714, 0.198, 4.879, tint],
    ]) {
        drum(metal, shade, 0, y, 0, r, h, r, 48);
    }

    for (let i = 0; i < 18; i++) {
        const a = (i * TAU) / 18;
        box(metal, steel, ...at(a, 2.169, 3.885), 0.086, 0.087, 4.511, -a);

        if (i % 2 === 0) {
            drum(metal, grey, ...at(a, 3.318, 3.832), 0.243, 0.121, 0.233, 9);
            drum(lamp, light(0xff_f0_ce, 1.018), ...at(a, 3.317, 3.762), 0.189, 0.068, 0.186, 9);
        }
    }

    for (let i = 3; i <= 15; i++) {
        const a = (i * TAU) / 18;
        drum(metal, sand, ...at(a, 4.518, 2.185), 0.077, 3.711, 0.07, 8);
        drum(metal, steel, ...at(a, 4.526, 0.677), 0.109, 0.777, 0.109, 7);

        if (i === 15) {
            continue;
        }

        for (const [y, r, d, e] of [
            [0.897, 4.585, 0.067, grey],
            [1.286, 4.386, 0.079, oak],
            [0.749, 4.256, 0.239, oak],
        ]) {
            const b = a + TAU / 18;
            rod(metal, e, at(a, r, y), at(b, r, y), d, d);
        }
    }

    const screen = builder.graphic('Территория космоса · сцена', 972, 291, (c, w, h) =>
        summer(c, w, h),
    );

    box(metal, 0x65_59_4e, 0, 2.414, -3.395, 6.781, 2.628, 0.094);
    builder.panel(screen, 0xff_ff_ff, 0, 2.429, -3.319, 6.681, 2.496);

    for (const s of sides) {
        box(metal, steel, s * 3.351, 2.083, -3.331, 0.112, 3.521, 0.173);
    }

    const text = 'ТЕРРИТОРИЯ КОСМОСА';
    const w = 0.103;

    for (let i = 0; i < text.length; i++) {
        const a = w * (i - text.length * 0.5 + 0.5);

        builder.pose(...at(a, 4.927, 4.516), -a, () => {
            box(metal, navy, 0, 0, 0, 0.524, 0.935, 0.229);

            for (const s of sides) {
                box(metal, silver, 0, s * 0.468, 0.073, 0.53, 0.059, 0.178);
            }

            if (text[i] !== ' ') {
                buildChannelLetters(
                    builder,
                    text[i],
                    0,
                    0,
                    0.139,
                    0.362,
                    0.49,
                    0xff_fc_f6,
                    0x06_18_31,
                    0.081,
                );
            }
        });
    }

    for (const s of sides) {
        const a = s * w * text.length * 0.5;
        box(metal, ivory, ...at(a, 4.911, 4.525), 0.048, 1.198, 0.452, -a);
        const b = s * 1.323;

        for (const j of [0, 1]) {
            const x = s * 2.347;
            box(metal, 0x25_23_26, x, 1.033 + j * 0.492, -2.681, 0.69, 0.492, 0.462);
            level(158);

            builder.pose(x, 1.044 + j * 0.49, -2.437, 0, () => {
                builder.pose(
                    0,
                    0,
                    0,
                    0,
                    () => {
                        drum(metal, 0x0e_10_16, 0, 0, 0, 0.175, 0.038, 0.171, 13);
                        drum(metal, grey, 0, 0.021, 0, 0.078, 0.016, 0.076, 11);
                    },
                    1,
                    PI * 0.5,
                );
            });

            level();
        }

        rod(metal, steel, at(b, 4.718, 4.686), at(b, 7.07, 4.487), 0.068);
    }
};
