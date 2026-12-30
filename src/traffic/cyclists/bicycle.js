import * as T from 'three';

const {PI} = Math;
const tyre = new T.TorusGeometry(0.322, 0.0234, 7, 36);
const rim = new T.TorusGeometry(0.293, 0.009, 5, 36);
const ring = new T.TorusGeometry(0.075, 0.0076, 5, 20);
const chainring = new T.TorusGeometry(0.09, 0.0093, 4, 22);
const tread = new T.TorusGeometry(0.315, 0.031, 5, 15);

const black = 0x24_25_27;
const alu = 0xb9_c2_c2;
const coal = 0x38_3c_3e;
const graphite = 0x63_66_61;
export const PEDAL_RADIUS = 0.172;
export const crank = [0, 0.289, 0.106];

// centre of the bottom bracket is also the origin of the rider's leg animation
export const buildBicycle = (builder, m, paint = 0x35_a6_a4, animate = false, simple = false) => {
    const round = (col, a, b, width, n = 7) =>
        builder.rod(m, col, a, b, width, width, simple ? 4 : n);

    const wheel = (geo, col, x, y, z) => builder.geometry(m, col, geo, x, y, z, 1, 1, 1, PI * 0.5);
    const spin = (index, body) => (animate ? builder.part(m, 'joint', index, body) : body());

    const front = -0.517,
        rear = 0.517;

    for (const z of [rear, front]) {
        spin(z > 0 ? 1 : 2, () => {
            wheel(simple ? tread : tyre, black, 0, 0.346, z);
            round(coal, [-0.069, 0.346, z], [0.069, 0.346, z], 0.05);

            if (simple) {
                return;
            }

            wheel(rim, graphite, 0, 0.346, z);
            wheel(ring, alu, -0.041, 0.346, z);

            for (let i = 0; i < 18; i++) {
                const a = (i * PI) / 9,
                    k = i % 2 ? 1 : -1;

                const end = [0, 0.346 + 0.298 * Math.cos(a), z + 0.298 * Math.sin(a)];

                round(
                    i % 3 ? graphite : alu,
                    [
                        k * 0.027,
                        0.346 + 0.016 * Math.cos(a + 0.827),
                        z + 0.016 * Math.sin(a + 0.827),
                    ],
                    end,
                    0.00257,
                    4,
                );

                if (i % 9 === 1) {
                    builder.box(
                        m,
                        0xff_98_36,
                        0.004,
                        0.346 + 0.247 * Math.cos(a),
                        z + 0.247 * Math.sin(a),
                        0.018,
                        0.027,
                        0.071,
                        0,
                        a,
                    );
                }
            }
        });
    }

    const neck = [0, 0.591, -0.427];
    const crown = [0, 0.843, -0.376];
    const clamp = [0, 0.739, 0.224];
    const pivot = [0, 0.346, rear];
    round(paint, crank, neck, 0.063);
    round(paint, clamp, [0, 0.799, -0.387], 0.048);
    round(paint, crank, clamp, 0.048);
    round(black, clamp, [0, 1.012, 0.292], 0.032);
    round(paint, neck, crown, 0.062);

    for (const s of [-1, 1]) {
        const hub = [s * 0.058, pivot[1], pivot[2]];
        round(paint, hub, [s * 0.034, 0.289, 0.106], 0.026);
        round(paint, hub, [s * 0.016, 0.649, 0.201], 0.021);

        spin(4, () => {
            round(black, [s * 0.061, 0.324, front - 0.009], [s * 0.061, 0.576, -0.429], 0.039);
            round(black, [s * 0.061, 0.576, -0.429], neck, 0.039);

            if (!simple) {
                round(alu, [s * 0.061, 0.411, -0.491], [s * 0.061, 0.558, -0.436], 0.04);
            }
        });
    }

    const bar = [0, 0.966, -0.462];

    spin(4, () => {
        round(black, crown, [0, 0.943, -0.356], 0.038);
        round(coal, [0, 0.935, -0.361], bar, 0.046);
        round(coal, [-0.294, 0.967, -0.461], [0.294, 0.967, -0.461], 0.029);
    });

    builder.orb(m, black, 0, 1.022, 0.278, 0.081, 0.029, 0.127, 8);
    builder.orb(m, black, 0, 1.018, 0.176, 0.025, 0.02, 0.08, 6);
    builder.box(m, 0xe2_24_12, 0, 0.955, 0.315, 0.048, 0.045, 0.02);

    if (!simple) {
        spin(4, () => {
            builder.box(m, 0xd3_c4_6a, 0, 0.957, -0.504, 0.061, 0.033, 0.044);
            builder.box(m, black, 0, 0.97, -0.485, 0.072, 0.054, 0.072);
            builder.box(m, 0xb6_cb_cf, 0, 0.989, -0.448, 0.064, 0.017, 0.066, 0, -0.343);
        });

        round(alu, [0, 0.351, 0.048], [0, 0.538, 0.126], 0.072, 9);
        round(coal, [0, 0.531, 0.119], [0, 0.564, 0.132], 0.039);
        round(0xde_5e_28, [0, 0.396, 0.067], [0, 0.481, 0.103], 0.074, 9);

        spin(4, () => {
            for (const s of [-1, 1]) {
                round(black, [s * 0.329, 0.967, -0.461], [s * 0.193, 0.967, -0.461], 0.04);

                builder.line(
                    m,
                    alu,
                    [
                        [s * 0.147, 0.964, -0.461],
                        [s * 0.188, 0.924, -0.496],
                        [s * 0.251, 0.917, -0.495],
                    ],
                    0.012,
                    0.012,
                    6,
                );

                const cable = Array.from({length: 10}, (_, i) => {
                    const t = i / 9;

                    return [
                        s * (0.169 - 0.218 * t),
                        0.953 - 0.253 * t - 0.054 * Math.sin(t * PI),
                        -0.478 + 0.068 * t - 0.1 * Math.sin(t * PI),
                    ];
                });

                builder.line(m, black, cable, 0.006, 0.006, 4);
            }
        });

        round(black, [0.074, 0.379, rear], [0.074, 0.376, crank[2]], 0.009);
        round(black, [0.074, 0.203, 0.106], [0.074, 0.282, rear + 0.044], 0.009);
        wheel(ring, coal, 0.041, 0.346, rear);
        wheel(chainring, coal, 0.063, 0.289, 0.106);
    }

    spin(3, () => {
        round(coal, [-0.092, 0.289, 0.106], [0.092, 0.289, 0.106], 0.05);

        for (const s of [-1, 1]) {
            round(
                black,
                [s * 0.089, 0.289, 0.106],
                [s * 0.089, 0.289 - PEDAL_RADIUS * s, 0.106],
                0.027,
            );

            if (!animate) {
                builder.box(
                    m,
                    black,
                    0.128 * s,
                    0.289 - PEDAL_RADIUS * s,
                    0.106,
                    0.1,
                    0.027,
                    0.084,
                );
            }
        }
    });
};
