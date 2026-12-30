import * as T from 'three';

import {createGeometryBuilder} from '../../engine/geometry/assembly.js';

const ink = 0x21_1c_1c;
const eye = 0x39_21_1b;
const coal = 0x18_15_19;
const white = 0xf5_eb_d6;

const coats = [
    {
        fur: 0xd1_92_4e,
        neck: 0xe9_b3_70,
        brow: 0xed_ba_75,
        bib: 0xf1_cd_92,
        ear: 0xa9_63_2e,
        paws: 0xe4_ac_67,
        strap: 0x19_58_61,
        base: 0.438,
    },
    {
        fur: 0xd0_73_2d,
        neck: white,
        brow: white,
        bib: white,
        ear: 0xb6_60_28,
        paws: white,
        strap: 0xac_30_30,
        base: 0.293,
    },
    {
        fur: 0x34_33_36,
        neck: 0x5f_4a_3e,
        brow: 0xc5_88_4e,
        bib: 0xbb_7d_43,
        ear: 0x36_2a_27,
        paws: 0xad_71_3f,
        strap: 0xb5_28_1a,
        base: 0.454,
    },
];

export const getDogHeight = kind => coats[kind - 1].base;

export const getDogScale = (kind, k) => {
    let offset;

    if (kind === 2) {
        offset = 0.774;
    } else {
        offset = kind === 3 ? 1.077 : 0.944;
    }

    return offset + 0.114 * ((k * 17.163) % 1);
};

// continuous sections from the chest to the haunches, with room for the elbows
const profile = (g, m, col, rows) => {
    g.skin(
        m,
        col,
        rows.map(([z, h, w, r]) =>
            Array.from({length: 15}, (_, j) => {
                const a = (2 * Math.PI * j) / 14;
                return [Math.sin(a) * w, h + Math.cos(a) * r, z];
            }),
        ),
        true,
    );
};

export const buildDog = (m, kind) => {
    const root = new T.Group();
    const g = createGeometryBuilder(root);
    const {fur, neck, brow, bib, ear, paws, strap, base: h} = coats[kind - 1];
    const short = kind === 2;
    const dark = kind === 3;
    const floppy = kind === 1;
    const fore = dark ? 0xa0_65_38 : fur;
    let nose;

    if (short) {
        nose = white;
    } else {
        nose = dark ? 0x30_27_25 : 0xe6_b7_7c;
    }

    const orb = (c, ...args) => g.orb(m, c, ...args);
    const rod = (c, a, b, w, d = w) => g.rod(m, c, a, b, w, d, 7);
    const bone = (i, build) => g.part(m, 'bone', [i, h], build);
    const ell = (c, x, y, z, w, r, d) => orb(c, x, y + h, z, w, r, d, 11);

    profile(g, m, fur, [
        [-0.321, h - 0.006, 0.039, 0.065],
        [-0.275, h, 0.111, 0.148],
        [-0.167, h, 0.148, 0.166],
        [-0.046, h - 0.011, 0.137, 0.157],
        [0.077, h - 0.002, 0.113, 0.121],
        [0.161, h + 0.004, 0.123, 0.123],
        [0.241, h, 0.123, 0.111],
        [0.297, h - 0.011, 0.086, 0.084],
        [0.332, h - 0.032, 0.019, 0.012],
    ]);

    ell(dark ? 0x99_60_39 : bib, 0, -0.061, -0.19, 0.114, 0.117, 0.127);
    bone(7, () => ell(neck, 0, 0.046, -0.258, 0.107, 0.132, 0.125));

    if (short) {
        ell(white, 0, 0.026, -0.217, 0.134, 0.152, 0.102);
        ell(white, 0, -0.013, -0.27, 0.109, 0.126, 0.092);
    }

    if (dark) {
        ell(0x28_27_2a, 0, 0.045, -0.05, 0.136, 0.11, 0.203);

        for (const side of [-1, 1]) {
            ell(0x9c_61_35, side * 0.098, -0.059, -0.119, 0.045, 0.089, 0.129);
        }
    }

    // reflective harness and an attachment loop that stays on the shoulders when sniffing
    const band = (z, w, r, y) => {
        const arc = [];

        for (let i = 0; i <= 16; i++) {
            const a = (i * Math.PI) / 8;
            arc.push([w * Math.sin(a), h + y + r * Math.cos(a), z + 0.025 * Math.cos(a)]);
        }

        g.line(m, strap, arc, 0.032, 0.029, 7);
        return arc;
    };

    const front = band(-0.236, 0.13, 0.166, 0.019);
    const rear = band(-0.085, 0.15, 0.166, -0.008);

    for (const s of [-1, 1]) {
        const i = s < 0 ? 12 : 4;
        rod(strap, front[i], rear[i], 0.037);
        rod(white, [s * 0.136, h + 0.011, -0.2], [s * 0.147, h + 0.011, -0.112], 0.009);
    }

    rod(strap, front[0], rear[0], 0.038);

    for (const arc of [front, rear]) {
        for (const i of [1, 2, 3, 4, 11, 12, 13, 14]) {
            const [x, y, z] = arc[i];
            orb(strap, x, y, z, 0.0163, 0.0163, 0.0163, 7);
        }
    }

    ell(0xb6_b8_b2, 0, 0.186, -0.164, 0.018, 0.023, 0.017);

    bone(5, () => {
        ell(neck, 0, 0.122, -0.322, 0.11, 0.122, 0.128);
        ell(fur, 0, 0.181, -0.384, 0.119, 0.122, 0.134);
        ell(brow, 0, 0.137, -0.419, 0.101, 0.091, 0.106);
        let tip;

        if (short) {
            tip = -0.557;
        } else {
            tip = dark ? -0.609 : -0.588;
        }

        profile(g, m, nose, [
            [tip - 0.016, h + 0.113, 0.032, 0.026],
            [tip + 0.004, h + 0.117, 0.065, 0.044],
            [tip + 0.058, h + 0.124, 0.074, 0.061],
            [-0.479, h + 0.146, 0.084, 0.063],
            [-0.428, h + 0.161, 0.088, 0.085],
        ]);

        ell(ink, 0, 0.094, (tip - 0.45) * 0.5, 0.065, 0.03, (-tip - 0.45) * 0.5 + 0.011);
        ell(nose, 0, 0.072, (tip - 0.45) * 0.5 + 0.006, 0.057, 0.024, (-tip - 0.45) * 0.5 + 0.009);
        ell(coal, 0, 0.146, tip - 0.016, 0.049, 0.035, 0.034);
        ell(0x62_4f_48, 0, 0.163, tip - 0.038, 0.02, 0.008, 0.009);

        if (!dark) {
            ell(0x9f_4f_57, 0, 0.084, tip - 0.006, 0.031, 0.023, 0.022);
        }

        if (short) {
            ell(white, 0, 0.192, -0.479, 0.026, 0.088, 0.036);
        }

        for (const s of [-1, 1]) {
            ell(fur, s * 0.077, 0.191, -0.45, 0.048, 0.057, 0.063);
            ell(ink, s * 0.078, 0.178, -0.495, 0.025, 0.023, 0.018);
            ell(eye, s * 0.081, 0.18, -0.504, 0.018, 0.017, 0.013);
            ell(0xfc_fb_ea, s * 0.085, 0.187, -0.517, 0.0058, 0.0056, 0.0048);
            ell(brow, s * 0.083, 0.216, -0.48, 0.027, 0.014, 0.025);

            if (floppy) {
                ell(ear, s * 0.113, 0.145, -0.352, 0.058, 0.114, 0.084);
                ell(0xba_76_36, s * 0.122, 0.174, -0.37, 0.049, 0.087, 0.072);
                ell(ear, s * 0.134, 0.077, -0.339, 0.042, 0.063, 0.071);
            } else {
                const boneTip = short ? 0.407 : 0.453;

                const base = s * 0.089,
                    t = s * (short ? 0.173 : 0.119);

                const earShape = (side, col, d, shrink) => {
                    const rows = [
                        [0.213, 0.064, base],
                        [0.284, 0.062, base + s * 0.025],
                        [0.355, 0.043, (base + t) * 0.5 + s * 0.016],
                        [boneTip, 0.007, t],
                    ];

                    g.skin(
                        m,
                        col,
                        rows.map(([y, w, x], i) =>
                            Array.from({length: 9}, (_, j) => {
                                const a = (j * Math.PI) / 4;

                                return [
                                    x + shrink * w * Math.sin(a),
                                    h + y * shrink + 0.264 * (1 - shrink),
                                    -0.36 +
                                        d +
                                        (i === 0 ? -0.014 : 0) +
                                        shrink * w * 0.711 * Math.cos(a),
                                ];
                            }),
                        ),
                        side,
                    );
                };

                earShape(false, ear, 0, 1);
                earShape(false, dark ? 0x8e_5e_55 : 0xdb_a5_83, -0.026, 0.755);
            }
        }
    });

    for (const s of [-1, 1]) {
        for (const dogRear of [false, true]) {
            const x = s * (dogRear ? 0.104 : 0.094),
                z = dogRear ? 0.205 : -0.176;

            const knee = [x, h * 0.547, z + (dogRear ? -0.054 : 0.039)];
            const ankle = [x, h * 0.257, z + (dogRear ? 0.063 : -0.007)];
            const foot = [x, 0.049, z + (dogRear ? 0.028 : -0.013)];

            bone((dogRear ? 3 : 1) + (s > 0 ? 1 : 0), () => {
                const upper = dogRear && dark ? 0x72_4b_31 : fore;

                const leg = (c, rows) =>
                    g.skin(
                        m,
                        c,
                        rows.map(([cy, cz, w, d]) =>
                            Array.from({length: 10}, (_, i) => {
                                const a = (i * Math.PI * 2) / 9;
                                return [x + w * Math.sin(a), cy, cz + d * Math.cos(a)];
                            }),
                        ),
                    );

                const w = dogRear ? 0.066 : 0.057;
                const d = dogRear ? 0.098 : 0.072;

                leg(upper, [
                    [knee[1] - 0.028, knee[2], 0.026, 0.038],
                    [knee[1], knee[2], 0.045, 0.054],
                    [h * 0.671, z + (dogRear ? -0.027 : 0.027), w * 0.785, d * 0.86],
                    [h * 0.849, z, w, d],
                    [h * 0.963, z, w * 0.98, d],
                    [h + 0.047, z, w * 0.81, d * 0.739],
                    [h + 0.088, z, 0.009, 0.017],
                ]);

                leg(fore, [
                    [ankle[1] - 0.021, ankle[2], 0.024, 0.028],
                    [ankle[1], ankle[2], 0.031, 0.037],
                    [
                        ankle[1] * 0.531 + knee[1] * 0.469,
                        ankle[2] * 0.527 + knee[2] * 0.473,
                        0.029,
                        0.035,
                    ],
                    [knee[1], knee[2], 0.039, 0.044],
                    [knee[1] + 0.026, knee[2], 0.023, 0.031],
                ]);

                orb(paws, ...ankle, 0.029, 0.035, 0.038, 7);
                rod(paws, ankle, foot, 0.048, 0.052);
                orb(paws, x, 0.037, foot[2] - 0.018, 0.041, 0.035, 0.068, 8);

                for (let j = -1; j <= 1; j++) {
                    orb(paws, x + j * 0.022, 0.025, foot[2] - 0.063, 0.017, 0.019, 0.029, 6);
                }
            });
        }
    }

    bone(6, () => {
        let tail;

        if (short) {
            tail = [
                [0.248, 0.052, 0.043],
                [0.342, 0.091, 0.056],
                [0.412, 0.135, 0.045],
                [0.464, 0.198, 0.032],
                [0.501, 0.251, 0.005],
            ];
        } else {
            tail = dark
                ? [
                      [0.256, 0.048, 0.054],
                      [0.363, 0.022, 0.053],
                      [0.458, -0.06, 0.049],
                      [0.537, -0.132, 0.042],
                      [0.613, -0.172, 0.028],
                      [0.686, -0.161, 0.005],
                  ]
                : [
                      [0.257, 0.036, 0.049],
                      [0.361, 0.07, 0.054],
                      [0.476, 0.127, 0.059],
                      [0.561, 0.173, 0.046],
                      [0.638, 0.229, 0.029],
                      [0.67, 0.266, 0.003],
                  ];
        }

        profile(
            g,
            m,
            fur,
            tail.map(([z, y, r]) => [z, y + h, r, r * 1.1]),
        );

        if (short) {
            ell(white, 0, 0.207, 0.465, 0.025, 0.049, 0.03);
        }
    });

    g.finish();
    const {geometry} = root.children[0].children[0];
    const color = geometry.getAttribute('color');
    const boneIndex = geometry.getAttribute('bone');
    const pos = geometry.getAttribute('position');

    for (let i = 0; i < pos.count; i++) {
        if (!boneIndex.getX(i)) {
            boneIndex.setY(i, h);
        }

        const variation = 1 + 0.079 * Math.cos(pos.getY(i) * 83 + pos.getZ(i) * 41);

        color.setXYZ(
            i,
            color.getX(i) * variation,
            color.getY(i) * variation,
            color.getZ(i) * variation,
        );
    }

    return geometry;
};
