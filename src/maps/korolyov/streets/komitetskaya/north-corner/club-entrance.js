import {aroundDoor, clubBend, clubRadius, entrancePosts} from './corner-plots.js';

export const buildClubNumber = (builder, x) => {
    const face = builder.graphic('malaya-komitetskaya/13', 616, 171, (ctx, w, h) => {
        ctx.fillStyle = '#135578';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#f6f3eb';
        ctx.fillRect(5, 5, 442, h - 10);
        ctx.font = 'bold 112px Georgia';
        ctx.textAlign = 'center';
        ctx.fillText('13', 534, 123);
        ctx.fillStyle = '#24516c';
        ctx.font = 'bold 39px Georgia';
        ctx.fillText('улица', 221, 62);
        ctx.fillText('Малая Комитетская', 225, 123, 427);
    });

    builder.box(builder.metal, 0x88_8d_83, x, 2.733, 0.057, 1.417, 0.411, 0.077);
    builder.panel(face, 0xff_ff_ff, x, 2.733, 0.102, 1.396, 0.389);
};

const drawBrand = (builder, plate, rise) => {
    const {pose, panel, graphic} = builder;
    const [x, z, a] = aroundDoor(Math.PI / 4, clubRadius + 0.112);

    pose(x, rise, z, a, () => {
        const badge = graphic(
            'impuls/badge',
            168,
            168,
            (ctx, w) => {
                ctx.fillStyle = '#fffef9';
                ctx.beginPath();
                ctx.arc(w / 2, w / 2, w * 0.5, 0, Math.PI * 2);
                ctx.fill();
                ctx.textAlign = 'center';
                ctx.fillStyle = '#644c92';
                ctx.font = '100px Arial';
                ctx.fillText('m', 84, 83);
                ctx.beginPath();
                ctx.arc(50, 22, 4, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#6eb12d';
                ctx.fillText('ш', 84, 140, 83);
            },
            true,
        );

        panel(badge, 0xff_ff_ff, 0, 3.713, 0.036, 0.707, 0.707);
    });

    // два названия лежат на соседних гранях скруглённого козырька
    for (const [text, angle, w, color] of [
        ['Импульс', 0.7854 + 0.295, 1.472, '#9b69e6'],
        ['развития', 0.7854 + 0.127, 1.549, '#9b69e6'],
        ['моя школа', 0.7854 - 0.152, 1.869, '#6ada26'],
    ]) {
        const [u, v, t] = aroundDoor(angle, plate);

        const word = graphic(
            `impuls/${text}`,
            662,
            136,
            (ctx, width) => {
                ctx.shadowColor = '#49261e';
                ctx.shadowOffsetY = 9;
                ctx.shadowOffsetX = 4;
                ctx.fillStyle = color;
                ctx.font = 'bold 112px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(text, width * 0.5, 105, width - 14);
            },
            true,
        );

        pose(u, rise, v, t, () => panel(word, 0xff_ff_ff, 0, 3.719, 0.053, w, 0.338));
    }
};

const buildFlowers = (builder, s) => {
    const {matte, drum, rod} = builder;

    for (let i = 0; i < 9; i++) {
        const y = 1.28 + 0.132 * i;
        const x = 0.12 * Math.sin(i * 1.987) + s * 0.053;
        const u = 0.223 + 0.106 * Math.cos(i * 1.259);
        rod(matte, 0x56_74_3e, [0, y - 0.304, 0.167], [x, y, u], 0.023);

        for (let j = 0; j < 4; j++) {
            const t = (i + j) * 1.57;

            drum(
                matte,
                [0xd6_3b_69, 0xeb_7c_9f, 0xf9_ba_c1, 0xd7_55_76][(i + j) % 4],
                x + 0.105 * Math.cos(t),
                y + 0.061 * Math.sin(t),
                u + 0.096 * Math.sin(t),
                0.082,
                0.139,
                0.104,
                6,
            );
        }
    }
};

export const buildClubEntrance = (builder, y) => {
    const {matte, metal, box, pose, level, concrete} = builder;
    const r = clubBend[2];

    const at = (a, d, fn) => {
        const [x, z] = aroundDoor(a, d);
        pose(x, y, z, a, fn);
    };

    const floor = clubRadius - 0.263;
    const count = 21;
    const step = (Math.PI * 0.5) / count;

    for (let i = 0; i < count; i++) {
        const a = (i + 0.5) * step;
        const depth = clubRadius - r + 0.318;

        at(a, clubRadius - depth * 0.5, () => {
            const w = 2 * clubRadius * Math.tan(step * 0.5);
            box(matte, 0x9a_48_2d, 0, 3.685, 0, w + 0.022, 0.718, depth);
            box(metal, 0x66_3b_33, 0, 4.041, 0, w + 0.047, 0.077, depth + 0.087);
            box(matte, 0x81_37_23, 0, 3.363, depth * 0.5, w + 0.029, 0.071, 0.061);
            box(concrete, 0xa9_98_81, 0, -0.013, -0.118, w + 0.019, 0.376, depth - 0.188);
        });
    }

    for (const a of entrancePosts) {
        at(a, floor - 0.128, () => {
            box(matte, 0xa9_4f_35, 0, 1.773, 0, 0.371, 3.299, 0.401);
            level(131);

            for (let j = 0; j < 32; j++) {
                box(matte, 0xb6_6b_54, 0, 0.225 + j * 0.099, 0, 0.377, 0.009, 0.407);
            }

            if (Math.abs(a - Math.PI / 4) < 0.24) {
                buildFlowers(builder, Math.sign(a - Math.PI / 4));
            }

            level();
        });
    }

    at(Math.PI / 4, r + 0.057, () => {
        box(metal, 0x58_33_29, 0, 1.327, 0, 1.439, 2.341, 0.155);
        box(metal, 0x3c_34_31, 0, 1.336, 0.088, 1.246, 2.251, 0.051);
        box(metal, 0x9e_8d_68, 0.536, 1.313, 0.156, 0.051, 0.723, 0.062);
        box(metal, 0xc0_c1_b1, 0.865, 1.557, 0.07, 0.131, 0.36, 0.076);
        box(matte, 0xe6_de_b5, -0.076, 1.806, 0.123, 0.769, 0.861, 0.035);
        box(matte, 0xe3_af_39, -0.076, 2.193, 0.153, 0.771, 0.121, 0.046);
        level(97);

        for (let i = 0; i < 5; i++) {
            box(
                matte,
                0xa1_9b_84,
                -0.094,
                1.524 + i * 0.106,
                0.147,
                i % 2 ? 0.419 : 0.557,
                0.024,
                0.021,
            );
        }

        level();
        box(matte, 0x29_25_25, 0, 0.179, 1.845, 1.501, 0.032, 0.919);
    });

    drawBrand(builder, clubRadius + 0.06, y);
};
