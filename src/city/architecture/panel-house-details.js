import {buildElevation, wallStyle, wallFinish} from './apartments/walls.js';

const {PI} = Math;
const steel = 0x5c_53_50;
const trim = 0xed_ec_e3;
const red = 0x73_37_38;

// the projecting sills, flower baskets and welded guards stand clear of the glass
export const buildWindowGuard = (builder, x, y, w, h, kind) => {
    const {level, box, metal, panel} = builder;
    level(126);
    box(metal, 0xb6_b8_b8, x, y - 0.027, 0.061, w + 0.091, 0.034, 0.168, 0, 0.074);

    if (kind === 1 || kind === 2) {
        box(builder.plaster, 0xff_ff_ff, x, y + h + 0.063, 0.009, w + 0.411, 0.153, 0.028);

        if (kind === 1) {
            box(builder.plaster, 0xf5_f2_e8, x, y - 0.243, 0.007, w + 0.459, 0.043, 0.027);
        }

        const col = kind === 2 ? 0xed_e6_d7 : 0xd9_d8_cd;

        for (const s of [-1, 1]) {
            box(metal, col, x + s * (w * 0.5 - 0.062), y + h * 0.5, 0.014, 0.028, h, 0.037);
        }

        for (const k of [0.069, h * 0.5, h - 0.068]) {
            box(metal, col, x, y + k, 0.016, w, 0.021, 0.036);
        }

        level(69);
        const n = Math.round(w / 0.116);

        for (let i = 1; i < n; i++) {
            const u = x + w * (i / n - 0.5);
            panel(metal, col, u, y + h * 0.5, 0.038, 0.015, h - 0.065);
        }
    } else if (kind === 3) {
        level(72);
        const n = Math.round(w / 0.29);

        for (const sign of [-1, 1]) {
            const a = sign * 1.193;
            const pitch = w / n;

            for (let j = 0; j <= n + 1; j++) {
                const d = Math.min(j, n + 1 - j);
                let height;

                if (d === 0) {
                    height = h * 0.251;
                } else {
                    height = d === 1 ? h * 0.776 : h - 0.05;
                }

                const u = (j - (n + 1) * 0.5) * pitch;
                const v = Math.max(0, Math.abs(u) - w * 0.5 + height * 0.197);
                const start = x + u - Math.sign(u) * v * 0.5;
                const top = y + h * 0.5 + sign * Math.sign(u) * (h - height) * 0.5;

                builder.pose(
                    start,
                    top,
                    0.061,
                    0,
                    () => {
                        panel(metal, 0xb2_aa_a2, 0, 0, 0, height * 1.077, 0.018);
                    },
                    1,
                    0,
                    a,
                );
            }
        }
    } else if (kind === 4) {
        for (const s of [-1, 1]) {
            box(metal, 0x41_3b_36, x + s * w * 0.463, y + 0.029, 0.218, 0.034, 0.187, 0.412);
            box(metal, 0x41_3b_36, x + s * w * 0.463, y + 0.051, 0.394, 0.033, 0.257, 0.031);
        }

        for (let i = 0; i < 3; i++) {
            box(metal, 0x41_3b_36, x, y - 0.024 + i * 0.077, 0.393, w + 0.074, 0.021, 0.029);
        }

        box(metal, 0x62_54_4b, x, y - 0.023, 0.259, w, 0.035, 0.317);
    }

    level();
};

const timber = 0x78_4c_38;

const covers = [
    [wallFinish.fluted, 0xf4_f3_ec],
    [wallFinish.siding, 0xed_ef_ee],
    [wallFinish.timber, 0x97_64_4c],
    [wallFinish.timber, 0x51_79_68],
    [wallFinish.silicate, 0xe9_d9_c1],
    [wallFinish.metal, 0xb5_76_6c],
];

// balcony variants are read from the slab upwards
export const buildPanelBayWindow = (builder, h, kind, seed, side, roof = false) => {
    const {box, level, metal, matte} = builder;
    const w = 2.651;
    const d = 0.941;
    const open = kind === 3 || kind >= 5;
    const wood = kind === 2 || kind === 3;
    const tint = wood ? timber : 0xc2_bf_ba;
    const [tile, color] = covers[Math.min(kind, 5)];
    box(builder.concrete, 0xa9_9a_8a, 0, 0.048, d * 0.5, w + 0.019, 0.157, d + 0.089);

    if (!open) {
        const sash = {base: 0.112, h: h - 0.106, rows: 1, height: h - 1.153, color, tile, seed};
        buildElevation(builder, {...sash, w, z: d, width: w - 0.089, kind: wallStyle.veranda});

        for (const s of [-1, 1]) {
            builder.pose(w * 0.5 * s, 0, d * 0.5, -s * PI * 0.5, () => {
                if (wood && s < 0) {
                    buildElevation(builder, {...sash, w: d, width: 0});
                } else {
                    buildElevation(builder, {
                        ...sash,
                        w: d,
                        width: d - 0.094,
                        kind: wallStyle.verandaSide,
                    });
                }
            });
        }

        box(metal, tint, 0, h - 0.006, d * 0.5, w + 0.17, 0.102, d + 0.183);
        level(173);

        for (const s of [-1, 1]) {
            box(metal, tint, s * w * 0.5, h * 0.5, d, 0.059, h, 0.069);
            box(metal, tint, s * w * 0.5, 1.076, d * 0.5, 0.056, 0.073, d + 0.143);
        }

        box(metal, tint, 0, 1.062, d + 0.036, w + 0.157, 0.08, 0.107, 0, 0.107);
        box(metal, wood ? 0x53_35_27 : 0x88_86_84, 0, 0.056, d + 0.056, w + 0.03, 0.114, 0.057);

        if (wood) {
            for (let i = -1; i <= 1; i++) {
                box(metal, 0x49_33_2a, i * 0.647, 1.89, d + 0.023, 0.043, 1.605, 0.039);
            }
        }

        if (roof) {
            const cover = metal;
            box(cover, steel, 0, h + 0.053, d * 0.53, w + 0.217, 0.099, d + 0.327, 0, 0.143);
        }

        level();
        return;
    }

    let rail;

    if (kind === 3) {
        rail = 0x43_56_4c;
    } else {
        rail = kind === 5 ? 0x73_46_41 : 0x56_54_50;
    }

    const bars = kind === 6;
    const amt = 1.131;

    for (const s of [-1, 1]) {
        box(metal, rail, s * w * 0.493, amt * 0.5, d, 0.048, amt, 0.047);

        if (!bars) {
            box(
                wood ? builder.plaster : metal,
                rail,
                s * w * 0.49,
                0.576,
                d * 0.49,
                0.049,
                0.815,
                d * 0.958,
            );
        }
    }

    if (!bars) {
        buildElevation(builder, {
            w: w - 0.067,
            base: 0.118,
            h: 0.908,
            z: d,
            width: 0,
            tile,
            seed,
            kind: wallStyle.flat,
            color,
        });

        box(matte, rail, 0, 0.538, d - 0.093, w, 0.849, 0.023);
    }

    box(metal, steel, 0, amt, d, w + 0.088, 0.062, 0.058);
    level(194);
    box(metal, steel, 0, 0.167, d + 0.039, w + 0.012, 0.052, 0.045);

    for (const s of [-1, 1]) {
        box(metal, steel, s * w * 0.493, amt, d * 0.5, 0.064, 0.043, d);
        box(metal, steel, s * w * 0.268, amt * 0.5, d + 0.042, 0.041, amt, 0.038);
    }

    if (bars) {
        level(123);

        for (let i = 1; i < 19; i++) {
            box(metal, 0x5e_59_54, ((i - 9.5) * w) / 19, 0.673, d, 0.021, 0.937, 0.032);
        }

        for (const s of [-1, 1]) {
            for (let i = 1; i < 7; i++) {
                box(metal, steel, s * w * 0.492, 0.654, (d * i) / 7, 0.024, 0.944, 0.025);
            }
        }
    }

    box(metal, trim, side * 0.579, 0.682, 0.062, 0.596, 0.856, 0.053);
    box(matte, 0xc0_ba_ac, side * 0.58, 0.67, 0.092, 0.464, 0.614, 0.026);

    if (seed > 0.66) {
        box(builder.matte, 0x85_54_46, -side * 0.589, 0.931, d + 0.131, 0.898, 0.32, 0.227);

        for (let i = 0; i < 6; i++) {
            const x = -side * 0.584 + (i - 2.5) * 0.136;

            builder.orb(
                matte,
                0x4c_62_2e,
                x,
                1.116 + 0.069 * Math.sin(i),
                d + 0.147,
                0.144,
                0.146,
                0.119,
                5,
            );

            builder.orb(
                matte,
                i % 2 ? 0xc8_56_46 : 0xf2_97_76,
                x,
                1.201,
                d + 0.189,
                0.073,
                0.079,
                0.077,
                5,
            );
        }
    }

    level();
};

const address = (builder, n) => {
    const plate = builder.graphic(`porcelain house ${n}`, 482, 168, (ctx, w, h) => {
        ctx.fillStyle = '#eeeef1';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#22477b';
        ctx.fillStyle = '#22477b';
        ctx.lineWidth = 5;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.textAlign = 'center';
        ctx.font = '44px Georgia';
        ctx.fillText('улица', 173, 62);
        ctx.font = 'bold 54px Georgia';
        ctx.fillText('ПАВЛОВА', 173, 128, 321);
        ctx.font = 'bold 107px Georgia';
        ctx.fillText(n, 407, 125, 124);
    });

    builder.box(builder.metal, 0x32_47_66, 0, 0, -0.021, 1.251, 0.441, 0.043);
    builder.panel(plate, 0xff_ff_ff, 0, 0, 0.012, 1.237, 0.428);
};

export const buildPavlova8Plaque = (builder, y) => {
    builder.level(157);

    const plaque = builder.graphic('памятная доска 8', 471, 372, (ctx, w, h) => {
        ctx.fillStyle = '#e7e5d7';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#192e4e';
        ctx.strokeStyle = '#192e4e';
        ctx.lineWidth = 9;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.textAlign = 'center';
        ctx.font = 'bold 69px Georgia';
        ctx.fillText('ул. Павлова', 235, 80, 412);
        ctx.fillText('дом 8', 235, 147);
        ctx.font = 'bold 54px Arial';
        ctx.fillText('★', 235, 202);
        ctx.font = 'bold italic 64px Georgia';
        ctx.fillText('1964-2014', 235, 265);
        ctx.font = 'bold italic 49px Georgia';
        ctx.fillText('Лучший дом в районе', 235, 332, 415);
    });

    const number = builder.graphic('номер на углу', 168, 145, (ctx, w, h) => {
        ctx.fillStyle = '#e2e4e6';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1f335c';
        ctx.fillStyle = '#1f335c';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.textAlign = 'center';
        ctx.font = '900 131px Arial';
        ctx.fillText('8', 85, 119);
    });

    builder.box(builder.metal, steel, 0, y, 0.031, 0.638, 0.518, 0.039);
    builder.panel(plaque, 0xff_ff_ff, 0, y, 0.058, 0.631, 0.5);
    builder.box(builder.metal, steel, 0, y - 0.479, 0.03, 0.365, 0.317, 0.044);
    builder.panel(number, 0xff_ff_ff, 0, y - 0.479, 0.058, 0.354, 0.301);
    builder.level();
};

export const buildPanelHousePorch = (builder, n, section, floor, ground) => {
    const {box, metal, matte, level} = builder;
    const gable = n === 10 || (n === 4 && section % 2 === 0);
    const cover = n === 8;
    const zinc = n === 10 && section === 2;

    let door;

    if (zinc) {
        door = 0xb5_b4_ab;
    } else if (n === 4) {
        door = 0x49_53_48;
    } else if (n === 8) {
        door = 0x59_3e_32;
    } else {
        door = n === 2 ? 0x99_39_2a : red;
    }

    let trimColor;

    if (gable) {
        trimColor = zinc ? 0x49_4b_51 : red;
    } else {
        trimColor = n === 8 ? 0x69_46_34 : 0x5c_58_51;
    }

    const top = floor + 2.533;
    let z;

    if (cover) {
        z = 2.36;
    } else {
        z = n === 2 ? 1.126 : 1.481;
    }

    let pad;

    if (cover) {
        pad = 2.716;
    } else {
        pad = n === 2 ? 1.086 : 1.715;
    }

    const rise = Math.max(0.041, Math.min(0.185, (floor - ground) * 0.52));
    box(builder.concrete, 0xa2_98_89, 0, floor - 0.373, pad * 0.494, 1.833, 0.749, pad);
    box(builder.concrete, 0x89_85_7e, 0, floor - rise - 0.289, pad + 0.136, 1.953, 0.576, 0.322);
    box(builder.plaster, 0xef_e9_d9, 0, floor + 1.175, 0.083, 1.755, 2.573, 0.148);
    box(metal, 0x43_31_2b, 0, floor + 1.146, 0.182, 1.278, 2.296, 0.096);
    box(metal, door, 0, floor + 1.11, 0.243, 1.136, 2.215, 0.041);
    const cap = metal;
    const tint = trimColor;

    if (gable || cover) {
        const lift = cover ? 0.324 : 0.568;

        for (const s of [-1, 1]) {
            const a = Math.atan2(lift, 1.08);

            box(
                cap,
                tint,
                0.54 * s,
                top + lift * 0.5,
                z * 0.464,
                1.174 / Math.cos(a),
                0.058,
                z + 0.38,
                0,
                0,
                -s * a,
            );

            box(
                metal,
                trimColor,
                0.54 * s,
                top + lift * 0.5,
                z + 0.119,
                1.094 / Math.cos(a),
                0.098,
                0.088,
                0,
                0,
                -s * a,
            );
        }

        box(metal, trimColor, 0, top - 0.041, z + 0.12, 2.113, 0.083, 0.073);

        for (const s of [-1, 1]) {
            box(metal, trimColor, s * 0.997, (floor + top) * 0.5, z, 0.059, top - floor, 0.064);
        }
    } else {
        box(cap, tint, 0, top - 0.139, z * 0.441, 2.024, 0.059, z + 0.325, 0, 0.277);
        box(metal, 0xab_9d_8b, 0, top - 0.365, z + 0.142, 2.038, 0.052, 0.084);

        for (const s of [-1, 1]) {
            box(metal, red, s * 0.934, top - 0.364, z * 0.526, 0.05, 0.058, z + 0.146);

            builder.rod(
                metal,
                red,
                [s * 0.934, top - 0.718, 0.091],
                [s * 0.934, top - 0.361, z * 0.834],
                0.042,
                0.044,
            );
        }
    }

    level(119);
    const lock = 0x5d_5c_59;
    box(metal, lock, 0.449, floor + 1.021, 0.285, 0.138, 0.336, 0.097);
    box(matte, 0x29_23_21, 0.454, floor + 1.113, 0.338, 0.095, 0.07, 0.017);

    for (let i = 0; i < 3; i++) {
        box(metal, 0xc0_b4_8d, 0.457, floor + 0.942 + i * 0.037, 0.339, 0.069, 0.014, 0.018);
    }

    for (const k of [-1, 1]) {
        box(metal, steel, -0.54, floor + 1.14 + k * 0.763, 0.268, 0.044, 0.184, 0.076);
    }

    builder.rod(
        metal,
        0xaf_a5_9b,
        [0.313, floor + 0.965, 0.324],
        [0.313, floor + 1.293, 0.334],
        0.036,
    );

    for (const k of [0.971, 1.297]) {
        box(metal, 0xbe_b3_a4, 0.313, floor + k, 0.291, 0.045, 0.033, 0.081);
    }

    const lx = cover ? 0.677 : -0.714;
    box(metal, steel, lx, floor + 2.171, 0.217, 0.217, 0.141, 0.15);

    builder.orb(
        builder.lamp,
        builder.light(0xff_de_86),
        lx,
        floor + 2.104,
        0.279,
        0.091,
        0.092,
        0.085,
        6,
    );

    if (n !== 6 || section) {
        box(metal, 0x57_53_4a, 0.905, floor + 1.466, 0.062, 0.438, 0.657, 0.083);
        box(matte, 0xef_e5_d2, 0.883, floor + 1.443, 0.111, 0.313, 0.43, 0.031);
        box(matte, 0xbf_c6_bf, 0.946, floor + 1.642, 0.139, 0.321, 0.162, 0.024);

        for (let i = 0; i < 3; i++) {
            box(matte, 0x71_65_58, 0.854, floor + 1.476 - 0.058 * i, 0.144, 0.178, 0.018, 0.021);
        }
    }

    if (cover || gable) {
        for (const s of [-1, 1]) {
            const u = s * 0.953;
            box(metal, trimColor, u, floor + 0.616, pad * 0.5, 0.041, 0.046, pad + 0.041);
            box(metal, trimColor, u, floor + 0.275, pad, 0.043, 0.701, 0.047);
        }
    } else {
        for (let i = 0; i < 9; i++) {
            box(
                metal,
                i % 4 ? 0x62_66_64 : 0x99_76_60,
                (i - 4) * 0.223,
                top - 0.103,
                z * 0.449,
                0.021,
                0.027,
                z + 0.246,
                0,
                0.277,
            );
        }
    }

    if (n !== 8 && !section) {
        builder.pose(-1.735, 3.253, 0.063, 0, () => address(builder, n));
    }

    level();
};
