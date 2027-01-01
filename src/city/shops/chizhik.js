import {buildChannelLetters} from './channel-letters.js';

const yellow = 0xff_ce_04;
const black = 0x26_27_24;
const gray = 0x77_72_70;

const badge = builder =>
    builder.graphic(
        'bird-on-yellow',
        192,
        192,
        ctx => {
            ctx.fillStyle = '#ffcb00';
            ctx.beginPath();
            ctx.arc(96, 96, 92, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#242627';
            ctx.beginPath();
            ctx.moveTo(15, 86);
            ctx.quadraticCurveTo(47, 103, 63, 88);
            ctx.bezierCurveTo(84, -27, 199, 62, 143, 96);
            ctx.lineTo(157, 111);
            ctx.lineTo(131, 105);
            ctx.bezierCurveTo(123, 181, 31, 168, 15, 86);
            ctx.fill();
            ctx.fillStyle = '#ffda13';
            ctx.beginPath();
            ctx.arc(121, 64, 7.3, 0, Math.PI * 2);
            ctx.fill();
        },
        true,
    );

// separate letters, the round bird and the three short lines on the hanging return
export const buildChizhikSign = (builder, x, y, z, w, h, tag = true, onYellow = false) => {
    const k = tag ? 0.624 : 1;
    const side = Math.min(h, 0.184 * w * k);
    const d = Math.min(0.143, side * 0.238);
    const left = x - w * 0.5;
    const face = left + side * 0.52;

    builder.pose(
        face,
        y,
        z + d * 0.52,
        0,
        () => {
            builder.drum(builder.metal, black, 0, 0, 0, side * 0.481, d, side * 0.481, 24);
        },
        1,
        Math.PI * 0.5,
    );

    builder.panel(badge(builder), builder.light(0xff_ff_ff), face, y, z + d + 0.013, side, side);
    const ww = w * k - side * 1.08;

    buildChannelLetters(
        builder,
        'Чижик',
        left + w * k - ww * 0.5,
        y,
        z,
        ww,
        side * 0.704,
        onYellow ? black : yellow,
        onYellow ? 0xf6_f2_e8 : black,
        d,
        0.823,
    );

    if (tag) {
        const small = builder.graphic(
            onYellow ? 'price-bird-dark' : 'price-bird',
            324,
            178,
            ctx => {
                ctx.font = '900 57px Arial';
                ctx.fillStyle = onYellow ? '#282727' : '#ffcd05';
                ctx.strokeStyle = onYellow ? '#eee8db' : '#222522';
                ctx.lineWidth = 7;
                ctx.lineJoin = 'round';

                ['продукты', 'по улётным', 'ценам'].forEach((t, i) => {
                    ctx.strokeText(t, 7, 48 + 56 * i, 307);
                    ctx.fillText(t, 7, 48 + 56 * i, 307);
                });
            },
            true,
        );

        builder.panel(
            small,
            builder.light(0xff_ff_ff),
            x + w * 0.324,
            y,
            z + d * 0.944,
            w * 0.351,
            h * 1.116,
        );
    }
};

// the entrance to the lower gallery next to the curved corner of Status
export const buildLowerGallery = builder => {
    const {box, metal, matte, granite, light, lamp, pose} = builder;

    pose(-11.463, 0, 7.199, 0.054, () => {
        // the opening in the near ground leaves room for a flight of sixteen treads
        const base = -0.032,
            bottom = base - 16 * 0.166,
            paving = 0xd9_cb_b9;

        for (const s of [-1, 1]) {
            box(granite, paving, s * 3.07, base - 0.197, 0.794, 2.77, 0.394, 11.79);
        }

        box(granite, paving, 0, base - 0.197, 5.827, 3.456, 0.393, 1.719);
        box(granite, paving, 0, base - 0.198, -4.232, 3.465, 0.395, 2.49);
        box(granite, 0x64_5d_55, 0, bottom - 0.173, 0.519, 3.73, 0.346, 8.36);
        box(matte, 0x45_3e_38, 0, 0.148, -3.117, 4.163, 6.26, 0.39);
        box(metal, 0x4c_3a_31, 0, 3.638, 0, 4.442, 0.794, 7.069);
        box(matte, 0x5b_57_50, 0, 3.277, 0, 4.245, 0.143, 7.169);

        for (let i = 0; i < 6; i++) {
            box(
                matte,
                i % 2 ? 0xa6_76_52 : 0x9b_69_46,
                0,
                3.33 + i * 0.123,
                3.579,
                4.416,
                0.114,
                0.079,
            );
        }

        buildChizhikSign(builder, 0.02, 3.656, 3.641, 3.887, 0.582);

        for (const s of [-1, 1]) {
            box(granite, 0x99_93_8c, s * 1.967, -1.036, 0.49, 0.517, 3.84, 8.861);
            box(metal, 0xa6_9e_90, s * 1.966, 0.88, 0.491, 0.555, 0.057, 8.868);

            for (let j = 0; j <= 12; j++) {
                const z = 3.159 - 0.518 * j;
                box(matte, 0xb2_75_4c, s * 2.013, 2.008, z, 0.179, 2.358, 0.18);

                if (j % 4 === 0) {
                    box(metal, 0xd4_ca_bb, s * 2.012, 2.459, z + 0.104, 0.068, 0.313, 0.033);
                }
            }

            for (const z of [-2.526, 0.611, 3.426]) {
                builder.drum(metal, gray, s * 1.028, 3.19, z, 0.155, 0.056, 0.159, 12);

                builder.drum(
                    lamp,
                    light(0xff_df_a7, 1.479),
                    s * 1.028,
                    3.148,
                    z,
                    0.126,
                    0.037,
                    0.119,
                    10,
                );
            }
        }

        box(matte, 0x16_1b_1f, 0, bottom + 1.215, -2.886, 3.473, 2.499, 0.138);

        for (let i = -1; i <= 1; i++) {
            const u = i * 1.091;
            box(builder.glass, 0x7d_96_9c, u, bottom + 1.231, -2.793, 1.046, 2.321, 0.075);
            box(metal, 0xba_b5_a8, u + 0.526, bottom + 1.184, -2.723, 0.054, 2.453, 0.098);
            box(lamp, light(0xff_e6_c6), u, bottom + 2.291, -2.716, 0.967, 0.052, 0.082);
        }

        box(matte, 0xf2_bc_1b, 0, bottom + 2.874, -2.796, 2.269, 0.838, 0.109);

        builder.panel(
            builder.letters('ЧИЖИК'),
            0x29_2c_22,
            0,
            bottom + 3.038,
            -2.729,
            1.846,
            0.399,
        );

        builder.panel(
            builder.letters('ЕЖЕДНЕВНО'),
            0x29_2c_22,
            0,
            bottom + 2.684,
            -2.73,
            1.675,
            0.198,
        );

        box(metal, 0x15_34_a1, 1.119, bottom + 1.101, -2.703, 0.973, 0.461, 0.096);

        builder.panel(
            builder.letters('OZON'),
            light(0xff_ee_fa),
            1.121,
            bottom + 1.101,
            -2.649,
            0.889,
            0.323,
        );

        for (let i = 0; i < 16; i++) {
            const y = base - (i + 1) * 0.166,
                z = 4.848 - i * 0.322;

            box(granite, i % 2 ? 0x94_8e_87 : 0x8c_86_7d, 0, y - 0.123, z, 3.495, 0.246, 0.327);

            box(
                metal,
                i === 15 || !i ? 0xea_ba_34 : 0xb1_a9_9e,
                0,
                y + 0.004,
                z - 0.134,
                3.482,
                0.017,
                0.041,
            );
        }

        for (const s of [-1, 1]) {
            const x = 1.575 * s;

            builder.line(
                metal,
                0xc3_bf_b9,
                [
                    [x, 0.973, 4.978],
                    [x, 0.973, 4.792],
                    [x, -1.541, -0.085],
                    [x, -1.54, -1.227],
                ],
                0.063,
                0.063,
                8,
            );

            for (const i of [0, 5, 10, 15]) {
                box(
                    metal,
                    0xbe_b9_b1,
                    x,
                    0.382 - 0.166 * i,
                    4.812 - 0.322 * i,
                    0.056,
                    1.221,
                    0.056,
                );
            }
        }

        for (const x of [-1.773, 0, 1.773]) {
            box(matte, 0x91_63_45, x, 2.031, 3.367, 0.173, 2.316, 0.193);
        }

        box(granite, 0x86_7f_75, 0, -1.039, 1.747, 0.19, 3.849, 3.626);
        box(metal, 0x9c_9b_95, 0, 0.88, 1.758, 0.224, 0.051, 3.662);
    });
};
