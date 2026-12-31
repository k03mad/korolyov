import {trackOrigin, playersBenches} from './stadium-plan.js';

const {PI} = Math;
const iron = 0x75_83_83;
const white = 0xe8_ea_e2;

const drawTrack = builder => {
    const point = (x, z, h) => [x, builder.ground(x, z) + h, z];

    const track = (d, h) => {
        const row = [];
        const length = 65.66;
        const radius = 32.87 + d;

        for (const s of [-1, 1]) {
            for (let i = 0; i <= 36; i++) {
                const a = (i / 36 - 0.5) * PI;

                row.push(
                    point(s * (length + (11.13 + d) * Math.cos(a)), s * radius * Math.sin(a), h),
                );
            }

            for (let i = 1; i < 72; i++) {
                row.push(point(s * length * (1 - i / 36), s * radius, h));
            }
        }

        row.push(row[0]);
        return row;
    };

    builder.skin(
        builder.matte,
        0x9c_46_4c,
        [track(0, 0.048), track(1.7, 0.048), track(3.43, 0.048)],
        true,
    );

    for (let i = 0; i < 4; i++) {
        builder.line(builder.matte, white, track(1.118 * i + 0.031, 0.066), 0.066, 0.014);
    }

    for (const s of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            const x = s * 56.748 + i * 0.398;

            builder.line(
                builder.matte,
                white,
                [point(x, s * 32.91, 0.068), point(x, s * 36.261, 0.068)],
                0.064,
                0.026,
            );
        }
    }
};

const dugout = builder => {
    const {box, metal, matte} = builder;
    const blue = 0x44_73_ac;

    for (const x of [-3.367, 0, 3.367]) {
        box(metal, iron, x, 1.077, -0.587, 0.102, 2.426, 0.124);
        box(metal, blue, x, 2.224, 0.112, 0.097, 0.156, 1.614, 0, -0.103);
    }

    box(metal, blue, 0, 2.322, 0.103, 7.035, 0.149, 1.869, 0, -0.108);
    box(matte, 0x73_91_aa, 0, 1.283, -0.687, 6.886, 1.869, 0.083);
    box(metal, iron, 0, 0.368, 0, 6.66, 0.143, 0.411);

    for (let i = -5; i <= 5; i++) {
        const color = i % 3 ? blue : white;
        box(matte, color, i * 0.576, 0.441, 0.095, 0.537, 0.092, 0.488);
        box(matte, color, i * 0.576, 0.645, -0.131, 0.537, 0.494, 0.081, 0, 0.141);
    }
};

const paintWall = builder => {
    const {box, concrete, metal, pose, ground, letters, panel} = builder;
    const a = 0.0331;
    const sky = 0xda_de_d6;

    const athlete = (color, running) => {
        const {rod, matte} = builder;
        builder.orb(matte, color, 0.301, 1.928, 0.188, 0.136, 0.145, 0.038, 10);
        box(matte, color, 0.089, 1.463, 0.19, 0.278, 0.718, 0.063, 0, 0, -0.367);

        for (const s of [-1, 1]) {
            const parts = running
                ? [
                      [
                          0.175,
                          1.674,
                          s * 0.448 + 0.153,
                          1.573 - s * 0.148,
                          s * 0.715 + 0.119,
                          1.742 + s * 0.043,
                      ],
                      [
                          0.002,
                          1.184,
                          s * 0.514,
                          0.951 + s * 0.128,
                          s * 0.412 - 0.425,
                          0.624 - s * 0.281,
                      ],
                  ]
                : [
                      [
                          0.185,
                          1.691,
                          s * 0.376 + 0.217,
                          1.564,
                          s * 0.558 + 0.168,
                          1.482 + s * 0.183,
                      ],
                      [0.016, 1.142, s * 0.406, 0.813, s * 0.825 - 0.124, 0.591 + s * 0.203],
                  ];

            for (const [x, y, u, v, j, k] of parts) {
                rod(matte, color, [x, y, 0.183], [u, v, 0.183], 0.083, 0.075, 7);
                rod(matte, color, [u, v, 0.183], [j, k, 0.183], 0.073, 0.052, 7);
            }
        }

        if (!running) {
            builder.orb(matte, color, 0.865, 0.642, 0.184, 0.15, 0.15, 0.053, 9);
        }
    };

    for (let i = -26; i <= 26; i++) {
        const x = -6.656 + i * 3.264 * Math.cos(a);
        const z = -46.924 + i * 3.264 * Math.sin(a);

        pose(x, ground(x, z), z, a, () => {
            box(concrete, sky, 0, 0.943, 0, 3.285, 3.303, 0.263);
            box(concrete, 0xca_ce_c5, 1.61, 1.028, 0, 0.099, 3.167, 0.31);
            box(metal, 0x97_9c_93, 0, 2.624, 0, 3.318, 0.09, 0.312);

            if (i === 2) {
                panel(letters('#ЖИВУСПОРТОМ'), 0x30_3e_48, 0, 1.297, 0.196, 13.334, 1.222);
            } else if (Math.abs(i - 2) >= 3 && i % 3 !== 0) {
                builder.level(268);

                athlete(
                    [0x36_57_6d, 0x87_b4_c9, 0x3c_47_4b, 0x7d_9f_a7][(i + 32) % 4],
                    i % 2 === 0,
                );

                builder.level();
            }
        });
    }
};

export const buildStadiumTrack = builder => {
    const {box, ground, drum, metal, lamp, light, pose, rod} = builder;
    drawTrack(builder);
    paintWall(builder);

    for (const u of playersBenches) {
        const x = u - trackOrigin[0],
            z = -3657.793 - trackOrigin[1];

        pose(x, ground(x, z), z, PI, () => dugout(builder));
    }

    for (const x of [-111.097, -18.119, 23.153]) {
        const u = x - trackOrigin[0];
        let last;

        for (let i = -3; i <= 3; i++) {
            const z = i * 9.926;
            const y = ground(u, z);
            drum(metal, iron, u, y + 2.997, z, 0.081, 6.395, 0.063, 7);

            if (last !== undefined) {
                for (const h of [0.144, 3.271, 6.123]) {
                    rod(metal, iron, [u, last + h, z - 9.926], [u, y + h, z], 0.024);
                }

                builder.level(118);

                for (let j = 1; j < 24; j++) {
                    const k = j / 24;
                    const v = z - 9.926 * k;
                    const h = y + (last - y) * k;
                    box(metal, 0xd1_d7_cb, u, h + 3.174, v, 0.012, 5.937, 0.012);
                }

                builder.level();
            }

            last = y;
        }
    }

    for (const x of [-112.059, -65.532, -18.557, 28.695]) {
        for (const z of [-3733.862, -3657.899]) {
            const u = x - trackOrigin[0],
                v = z - trackOrigin[1],
                y = ground(u, v);

            drum(metal, iron, u, y + 4.384, v, 0.106, 9.443, 0.068, 9);
            box(metal, iron, u, y + 8.763, v, 1.311, 0.085, 0.131);

            for (const s of [-1, 1]) {
                const a = v > 0 ? 0.359 : -0.359;
                box(metal, 0x45_4c_51, u + s * 0.497, y + 9.103, v, 0.655, 0.55, 0.224, 0, a);

                box(
                    lamp,
                    light(0xe4_ea_f3),
                    u + s * 0.497,
                    y + 9.036,
                    v - Math.sign(v) * 0.109,
                    0.586,
                    0.443,
                    0.119,
                    0,
                    a,
                );
            }
        }
    }
};
