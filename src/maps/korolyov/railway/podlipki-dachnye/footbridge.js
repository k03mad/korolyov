import {
    buildSiteCabin,
    buildConstructionFence,
    buildPalletStack,
    buildStripedBarrier,
} from '../../../../city/infrastructure/construction/yard-equipment.js';
import {
    footbridgeBlueColor,
    footbridgeTinColor,
    footbridgeIronColor,
    buildFootbridgeGlassScreen,
    buildFootbridgeStairFlight,
    buildFootbridgeElevatorShaft,
    buildFootbridgeBalustrade,
    buildFootbridgeLight,
} from '../footbridges/stairs.js';

import {
    podlipkiCladding,
    PODLIPKI_CONCOURSE_HEIGHT as h,
    PODLIPKI_PLATFORM_END,
    podlipkiVestibules,
} from './concourse-plan.js';

const {PI} = Math;
const floor = 0xb6_b8_b2;
const web = 0x28_48_64;
const roof = 0x92_9e_aa;
const half = 2.288;
const under = 3.603;
const top = h + under;

const link = (builder, start, end, panels, opening) => {
    const {box, rod, metal, matte, level} = builder;

    const length = end - start,
        mid = (start + end) * 0.5;

    const ceiling = roof;
    const step = length / panels;
    box(matte, floor, 0, h - 0.161, mid, 4.466, 0.322, length);
    box(metal, 0x78_78_74, 0, h - 0.34, mid, 4.462, 0.063, length);
    box(metal, roof, 0, top + 0.128, mid, 4.964, 0.237, length + 0.059);
    box(matte, ceiling, 0, top + 0.271, mid, 5.073, 0.115, length + 0.101);

    for (const s of [-1, 1]) {
        const x = s * 2.081;
        box(metal, footbridgeBlueColor, x, h - 0.187, mid, 0.316, 0.597, length);
        box(metal, footbridgeBlueColor, x, top - 0.084, mid, 0.326, 0.258, length);
        const cut = s > 0 && opening;
        const a = cut ? start + 4.342 : start;

        buildFootbridgeGlassScreen(
            builder,
            [s * half, a],
            [s * half, end],
            h - 0.32,
            top,
            Math.round((end - a) / 1.319),
            0,
            1,
        );

        for (let i = 0; i < panels; i++) {
            const lo = start + i * step;
            const hi = lo + step;

            if (cut && i === 0) {
                continue;
            }

            const k = i % 2 === 0;

            rod(
                metal,
                footbridgeBlueColor,
                [x, k ? h : top - 0.22, lo],
                [x, k ? top - 0.22 : h, hi],
                0.274,
                0.263,
            );

            box(metal, web, x, h + 1.754, lo, 0.206, 3.586, 0.173);
            level(208);

            for (const y of [h + 0.219, top - 0.294]) {
                box(metal, 0x3c_61_7f, x - s * 0.124, y, lo, 0.041, 0.448, 0.537);

                for (const v of [-1, 1]) {
                    box(metal, 0x46_52_5c, x - s * 0.148, y, lo + v * 0.176, 0.052, 0.054, 0.053);
                }
            }

            level();
        }

        // service catwalks and small brackets outside the glass
        level(391);

        const n = length - (cut ? 4.395 : 0),
            z = end - n * 0.5;

        box(metal, 0x92_a5_ac, s * 2.59, h - 0.064, z, 0.574, 0.091, n);

        for (const dy of [0.319, 1.035]) {
            box(metal, footbridgeBlueColor, s * 2.841, h + dy, z, 0.066, 0.071, n);
        }

        for (let i = 0; i < panels * 2; i++) {
            const d = start + step * (i + 0.28) * 0.5;

            if (d < a) {
                continue;
            }

            box(metal, footbridgeBlueColor, s * 2.841, h + 0.468, d, 0.047, 1.165, 0.062);

            rod(
                metal,
                footbridgeBlueColor,
                [x, h - 0.517, d],
                [s * 2.841, h - 0.093, d],
                0.084,
                0.093,
            );
        }

        buildFootbridgeBalustrade(builder, [s * 1.823, h, a], [s * 1.823, h, end]);
        level();
    }

    for (let i = 0; i <= panels * 2; i++) {
        const z = start + i * step * 0.5;
        box(metal, footbridgeBlueColor, 0, h - 0.505, z, 4.573, 0.491, 0.169);
        box(metal, footbridgeBlueColor, 0, h - 0.753, z, 4.623, 0.062, 0.374);
        box(metal, footbridgeBlueColor, 0, top - 0.136, z, 4.426, 0.182, 0.193);

        if (i === panels * 2) {
            break;
        }

        level(263);

        for (const sign of [-1, 1]) {
            rod(
                metal,
                web,
                [-sign * 2, top - 0.177, z],
                [sign * 2, top - 0.177, z + step * 0.5],
                0.081,
                0.138,
            );
        }

        level();
        buildFootbridgeLight(builder, 0, top - 0.421, z + 0.586, 2.273);
    }

    level(171);

    for (let i = -9; i <= 9; i++) {
        box(metal, 0x55_5d_5d, i * 0.194, h - 0.399, mid, 0.048, 0.077, length);
    }

    for (const x of [-0.472, 0.472]) {
        box(metal, footbridgeTinColor, x, top - 0.313, mid, 0.109, 0.092, length);
    }

    level();
};

const vestibule = (builder, building) => {
    const {x, z, turn: a, width, depth} = building;
    const {box, metal, matte, pose, level} = builder;

    const base = builder.ground(x, z) + 0.1,
        dx = width * 0.5,
        dz = depth * 0.5;

    const dh = (h - base) * 0.25;
    const head = top + 0.315;
    const pitch = (head - base) * 0.5;

    pose(x, 0, z, a, () => {
        box(builder.concrete, 0xa6_a6_a4, 0, base - 0.294, 0, width + 0.087, 0.601, depth + 0.143);
        box(metal, roof, 0, head + 0.095, 0, width + 0.511, 0.234, depth + 0.473);
        box(matte, 0x9c_a5_a6, 0, head + 0.247, 0, width + 0.638, 0.08, depth + 0.627);
        const start = -2.165;
        const end = 2.247;
        const aisle = 2.443;
        const ledge = dz - 1.955;

        for (const side of [-1, 1]) {
            const zz = side * dz;
            const xx = side * dx;

            buildFootbridgeGlassScreen(
                builder,
                [xx, -dz],
                [xx, dz],
                base,
                head,
                Math.round(depth / 1.49),
                1.182,
                4,
            );

            if (side === 1) {
                buildFootbridgeGlassScreen(builder, [-dx, zz], [dx, zz], base, head, 7, 1.182, 4);
            } else {
                buildFootbridgeGlassScreen(builder, [-dx, zz], [dx, zz], base, h, 7, 1.182, 3);

                for (const s of [-1, 1]) {
                    buildFootbridgeGlassScreen(
                        builder,
                        [s * half, zz],
                        [s * dx, zz],
                        h,
                        head,
                        2,
                        0,
                        1,
                    );
                }
            }

            for (const u of [-dx + 0.207, 0, dx - 0.207]) {
                box(
                    metal,
                    footbridgeBlueColor,
                    u,
                    base + pitch,
                    zz - side * 0.157,
                    0.239,
                    pitch * 2,
                    0.233,
                );

                box(
                    metal,
                    footbridgeIronColor,
                    u,
                    base + 0.193,
                    zz - side * 0.157,
                    0.357,
                    0.439,
                    0.352,
                );
            }

            for (const v of [-ledge, 0.095, ledge]) {
                box(
                    metal,
                    footbridgeBlueColor,
                    xx - side * 0.236,
                    base + pitch,
                    v,
                    0.234,
                    pitch * 2,
                    0.253,
                );
            }

            box(metal, footbridgeBlueColor, 0, head - 0.063, zz - side * 0.159, width, 0.26, 0.238);

            box(
                metal,
                footbridgeTinColor,
                xx + side * 0.127,
                head + 0.043,
                0,
                0.189,
                0.392,
                depth + 0.512,
            );
        }

        // lower platform, two turns and the upper waiting area
        const span = 1.992;
        const total = aisle * 2 + 0.394;

        for (let k = 0; k < 4; k++) {
            const dir = k % 2 ? -1 : 1;
            const xx = dir > 0 ? start : end;
            const last = dir > 0 ? end : start;
            const y = base + k * dh;
            const v = -dir * 1.344;
            const edge = xx - dir * (span * 0.5 - 0.025);
            box(builder.concrete, floor, edge, y - 0.132, 0, span + 0.052, 0.266, total + 0.28);
            box(metal, footbridgeBlueColor, edge, y - 0.334, 0, span + 0.119, 0.157, total + 0.346);

            for (const r of [-1, 1]) {
                box(
                    metal,
                    footbridgeBlueColor,
                    xx,
                    y - 0.342,
                    r * (total * 0.5),
                    0.136,
                    0.222,
                    span + 0.731,
                );
            }

            buildFootbridgeStairFlight(builder, xx, y, v, last, y + dh, aisle, 15);
            level(305);

            for (const r of [-1, 1]) {
                buildFootbridgeBalustrade(
                    builder,
                    [edge - dir * 0.859, y, r * total * 0.5],
                    [xx, y, r * total * 0.5],
                );
            }

            if (k) {
                buildFootbridgeBalustrade(
                    builder,
                    [edge - dir * 0.869, y, -total * 0.5],
                    [edge - dir * 0.869, y, total * 0.5],
                );
            }

            level();

            if (k < 2) {
                buildFootbridgeLight(builder, edge, y + 2 * dh - 0.596, 0, 2.04, PI * 0.5);
            }
        }

        // the bridge throat continues across the outer third of the landing
        box(matte, floor, start - 0.982, h - 0.149, 0, 2.086, 0.306, total + 0.271);

        box(
            matte,
            floor,
            0,
            h - 0.144,
            -(dz + total * 0.5) * 0.5,
            width - 0.433,
            0.298,
            dz - total * 0.5 + 0.188,
        );

        box(metal, footbridgeBlueColor, 0, h - 0.45, -total * 0.5, width - 0.297, 0.394, 0.337);

        for (const u of [-dx + 0.583, -1.59, 1.59, dx - 0.583]) {
            box(metal, footbridgeBlueColor, u, top + 0.133, 0, 0.167, 0.224, depth - 0.089);
        }

        for (const u of [-3.02, 0, 3.02]) {
            for (const v of [-3.16, 2.784]) {
                buildFootbridgeLight(builder, u, top - 0.063, v, 2.025, PI * 0.5);
            }
        }

        level(413);

        for (const y of [base + 2 * dh, h]) {
            box(metal, footbridgeBlueColor, 0, y - 0.123, dz - 0.137, width, 0.214, 0.219);

            for (const s of [-1, 1]) {
                box(
                    metal,
                    footbridgeBlueColor,
                    s * (dx - 0.137),
                    y - 0.123,
                    0,
                    0.173,
                    0.214,
                    depth - 0.056,
                );
            }
        }

        for (const s of [-1, 1]) {
            const innerX = s * (dx - 0.091);
            box(metal, 0x68_7b_86, innerX, base + pitch, dz + 0.097, 0.118, head - base, 0.115);

            box(
                builder.lamp,
                builder.light(0x9a_de_e8, 0.281),
                innerX + s * 0.067,
                base + pitch,
                dz + 0.164,
                0.037,
                head - base,
                0.057,
            );
        }

        level();
        buildFootbridgeElevatorShaft(builder, dx + 0.823, 0, base, h);
        // doors behind temporary barriers
        const q = dx - 1.178;
        box(metal, footbridgeIronColor, q, base + 1.412, dz + 0.066, 2.21, 2.876, 0.105);

        for (const s of [-1, 1]) {
            box(
                builder.glass,
                0x31_45_51,
                q + s * 0.516,
                base + 1.396,
                dz + 0.127,
                0.968,
                2.605,
                0.039,
            );

            box(
                metal,
                footbridgeTinColor,
                q + s * 0.101,
                base + 1.106,
                dz + 0.188,
                0.048,
                0.523,
                0.076,
            );
        }
    });
};

const platformStairs = builder => {
    const {box, metal, matte, pose, level, ground} = builder;
    const delta = -0.028;
    const base = ground(24, -1.3) + 1.285;

    pose(0, 0, -0.196, delta, () => {
        const L = PODLIPKI_PLATFORM_END,
            end = base + 3.37;

        // pair of piers at the seam in the two spans, outside the passenger gauge
        for (const side of [-1, 1]) {
            const z = side * 1.997;

            for (const sign of [-1, 1]) {
                const x = sign * 1.811;
                box(builder.concrete, 0x81_84_78, x, h * 0.45, z, 0.872, h - 0.827, 0.864);
                box(builder.concrete, 0xb4_b5_ad, x, 0.126, z, 1.446, 0.91, 1.414);
            }

            box(metal, web, 0, h - 0.844, z, 5.289, 0.516, 0.521);
        }

        buildFootbridgeElevatorShaft(builder, -3.69, 0, 0.136, h, -1);
        box(matte, floor, 3.613, h - 0.187, 0, 3.315, 0.338, 3.924);
        box(metal, footbridgeBlueColor, 3.813, h - 0.468, 0, 3.116, 0.363, 3.911);
        const R = 4.869;
        const G = 5.273;
        const D = 1.471;
        const drop = (h - base) / 3;

        for (let i = 0; i < 3; i++) {
            const x = R + i * (D + G);
            const u = x + G;

            const a = h - i * drop,
                b = a - drop;

            buildFootbridgeStairFlight(builder, x, a, 0, u, b, 3.363, 17);
            const length = i === 2 ? L - u : D + 0.072;
            box(matte, floor, u + length * 0.5, b - 0.139, 0, length, 0.28, 3.727);
            box(metal, footbridgeBlueColor, u + length * 0.5, b - 0.324, 0, length, 0.17, 3.796);

            for (const sign of [-1, 1]) {
                const z = sign * 1.789;
                box(metal, footbridgeBlueColor, u, b * 0.5 - 0.127, z, 0.238, b - 0.221, 0.237);
                box(builder.concrete, 0x86_86_81, u, 0.178, z, 0.552, 0.691, 0.535);

                if (i !== 2 || sign > 0) {
                    buildFootbridgeBalustrade(builder, [u, b, z], [u + length, b, z]);
                }
            }
        }

        // the last turn opens onto the adjoining high platform
        box(matte, 0x94_8f_88, L + 0.602, base - 0.139, 0, 1.221, 0.282, 3.771);
        box(matte, floor, L - 0.945, base - 0.148, -2.613, 4.348, 0.297, 1.559);

        box(
            builder.concrete,
            0x8c_81_73,
            L - 0.929,
            base * 0.5 - 0.233,
            -0.754,
            4.357,
            base + 0.103,
            4.999,
        );

        buildFootbridgeBalustrade(builder, [L + 1.114, base, 1.836], [L + 1.114, base, -2.908]);
        buildFootbridgeBalustrade(builder, [L + 1.114, base, 1.836], [L, base, 1.836]);
        const upper = h + 3.623;
        const pitch = Math.atan2(upper - end, L - R);
        const length = Math.hypot(L - R, upper - end);

        for (const side of [-1, 1]) {
            const z = side * 2.004;
            buildFootbridgeGlassScreen(builder, [half, z], [R, z], h - 0.475, upper, 2, 0.646, 1);

            buildFootbridgeGlassScreen(
                builder,
                [R, z],
                [L, z],
                [h - 0.488, base - 0.473],
                [upper, end],
                15,
                1.238,
                1,
            );

            box(
                metal,
                footbridgeBlueColor,
                (R + L) * 0.5,
                (upper + end) * 0.5,
                z,
                length + 0.173,
                0.264,
                0.217,
                0,
                0,
                -pitch,
            );

            box(
                metal,
                footbridgeBlueColor,
                (R + L) * 0.5,
                (h + base) * 0.5 - 0.434,
                z,
                length + 0.186,
                0.336,
                0.204,
                0,
                0,
                -pitch,
            );

            for (let j = 0; j <= 5; j++) {
                const d = j / 5;

                box(
                    metal,
                    footbridgeBlueColor,
                    R + (L - R) * d,
                    h - (h - base) * d + 1.556,
                    side * 1.834,
                    0.154,
                    4.016,
                    0.158,
                );
            }
        }

        const cap = roof;

        box(
            matte,
            cap,
            (R + L) * 0.5,
            (upper + end) * 0.5 + 0.13,
            0,
            length + 0.409,
            0.199,
            4.413,
            0,
            0,
            -pitch,
        );

        box(matte, cap, (half + R) * 0.5, upper + 0.095, 0, R - half + 0.088, 0.164, 4.414);

        for (let j = 0; j < 7; j++) {
            const f = (j + 0.5) / 7,
                x = R + (L - R) * f,
                y = upper + (end - upper) * f;

            box(metal, footbridgeBlueColor, x, y - 0.154, 0, 0.146, 0.227, 4.066);
            buildFootbridgeLight(builder, x, y - 0.324, 0, 2.213, PI * 0.5);
        }

        level(252);

        for (const s of [-1, 1]) {
            for (let i = 0; i < 2; i++) {
                box(
                    metal,
                    web,
                    L - 0.129,
                    base + 1.424,
                    s * (1.185 + i * 0.571),
                    0.121,
                    2.982,
                    0.123,
                );
            }
        }

        level();
    });
};

// the approaches are still fenced while the lifts and paving are being finished
const stationYard = builder => {
    const {ground, box, pose, level, matte, metal, light, rod} = builder;

    for (const [i, row] of podlipkiCladding.entries()) {
        buildConstructionFence(builder, row, {
            tint: i > 1 ? 0x56_65_71 : 0x62_65_68,
            high: i > 1 ? 2.54 : 2.023,
        });
    }

    buildSiteCabin(builder, 36.614, 35.448, PI, 0x89_9c_a1);

    for (const [x, z, r, n] of [
        [11.7, 36.6, 0.083, 2],
        [13.2, 36.9, 0.073, 3],
        [15.1, 37.1, 0.084, 2],
        [16.4, 32.4, 1.1, 1],
        [40.6, 31.3, -0.129, 2],
        [-4.37, -45.41, 0.006, 2],
        [-5.976, -45.38, 0.009, 3],
        [5.81, -43.1, 0.012, 1],
    ]) {
        buildPalletStack(builder, x, z, r, n);
    }

    // tower scaffold on retractable outriggers
    pose(19.427, ground(19.427, 34.822), 34.822, 0.15, () => {
        for (const s of [-1, 1]) {
            const z = s * 0.706;

            for (const d of [-1, 1]) {
                box(metal, footbridgeTinColor, d * 1.261, 2.116, z, 0.067, 4.114, 0.061);
                box(metal, footbridgeIronColor, d * 1.261, 0.107, z, 0.093, 0.193, 0.193);
                rod(metal, 0x99_52_33, [-d * 1.261, 0.48, z], [d * 1.261, 2.989, z], 0.05);
            }

            for (const y of [0.473, 3.012, 3.976]) {
                box(metal, footbridgeTinColor, 0, y, z, 2.58, 0.064, 0.067);
            }

            for (let k = 0; k < 11; k++) {
                box(metal, footbridgeTinColor, s * 1.261, 0.393 + k * 0.354, 0, 0.053, 0.048, 1.41);
            }
        }

        box(matte, 0x86_74_61, 0, 2.919, 0, 2.464, 0.109, 1.396);
        box(metal, 0xa5_5c_32, 0, 3.025, 0.661, 2.491, 0.161, 0.044);
    });

    for (const [x, z, a] of [
        [3.83, 40.571, -0.01],
        [-3.4, -43.66, PI],
        [28.927, 39.455, -0.036],
        [31.242, 39.578, 0.143],
    ]) {
        buildStripedBarrier(builder, x, z, a);
    }

    const info = builder.graphic('Переход Подлипки', 768, 343, (ctx, w, canvasHeight) => {
        ctx.fillStyle = '#153858';
        ctx.fillRect(0, 0, w, canvasHeight);
        ctx.fillStyle = '#f9f8f2';
        ctx.fillRect(9, 9, w - 18, canvasHeight - 18);
        ctx.fillStyle = '#1b496f';
        ctx.fillRect(9, 9, w - 18, 62);
        ctx.textAlign = 'left';
        ctx.font = '700 36px Arial';
        ctx.fillStyle = '#fff';
        ctx.fillText('СТРОИТЕЛЬНАЯ ПЛОЩАДКА', 32, 56);
        ctx.fillStyle = '#1d3d5a';
        ctx.font = '900 41px Arial';
        ctx.fillText('НАДЗЕМНЫЙ ПЕШЕХОДНЫЙ', 35, 136, 675);
        ctx.fillText('ПЕРЕХОД ЧЕРЕЗ ЖЕЛЕЗНУЮ ДОРОГУ', 35, 190, 688);
        ctx.font = '700 38px Arial';
        ctx.fillText('ст. Подлипки-Дачные', 36, 246);
        ctx.fillStyle = '#ca3c27';
        ctx.fillRect(9, canvasHeight - 69, w - 18, 60);
        ctx.fillStyle = '#fff';
        ctx.font = '700 32px Arial';
        ctx.fillText('ПОСТОРОННИМ ВХОД ЗАПРЕЩЁН', 37, 315, 671);
    });

    const permit = builder.graphic('Предупреждение на ограде', 462, 168, (ctx, w, canvasHeight) => {
        ctx.fillStyle = '#fbfcf1';
        ctx.fillRect(0, 0, w, canvasHeight);
        ctx.strokeStyle = '#c12d1a';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, canvasHeight - 8);
        ctx.beginPath();
        ctx.arc(85, 84, 63, 0, PI * 2);
        ctx.fillStyle = ctx.strokeStyle;
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.fillRect(33, 71, 104, 27);
        ctx.fillStyle = '#211f20';
        ctx.font = '900 53px Arial';
        ctx.fillText('ПРОХОД', 174, 73);
        ctx.fillText('ЗАКРЫТ', 174, 133);
    });

    for (const [x, z, a] of [
        [10.21, 41.283, -0.013],
        [2.65, -47.288, PI - 0.013],
    ]) {
        const y = ground(x, z) + 1.194;
        box(metal, footbridgeTinColor, x, y, z, 3.201, 1.46, 0.091, a);

        builder.panel(
            info,
            0xff_ff_ff,
            x - Math.sin(a) * 0.06,
            y,
            z + Math.cos(a) * 0.06,
            3.145,
            1.408,
            a,
        );
    }

    level(213);

    for (const [x, z, a] of [
        [30.166, 39.076, 0],
        [42.812, 31.934, -PI * 0.5],
        [-7.358, -39.355, PI * 0.5],
        [25.591, -3.927, PI],
    ]) {
        builder.panel(
            permit,
            0xff_ff_ff,
            x,
            ground(x, z) + (z < 0 && x > 10 ? 2.054 : 1.415),
            z,
            1.317,
            0.484,
            a,
        );
    }

    level();

    const x = 30.523,
        z = 36.362;

    pose(x, ground(x, z), z, -0.473, () => {
        box(metal, footbridgeIronColor, 0, 2.804, 0, 0.131, 5.631, 0.127);
        box(metal, footbridgeTinColor, 0, 5.377, 0, 1.374, 0.093, 0.089);

        for (const d of [-1, 1]) {
            box(
                metal,
                footbridgeIronColor,
                d * 0.485,
                5.558,
                0.071,
                0.532,
                0.341,
                0.202,
                0,
                -0.498,
            );

            box(
                builder.lamp,
                light(0xff_f0_d7, 0.583),
                d * 0.485,
                5.507,
                0.165,
                0.437,
                0.24,
                0.046,
                0,
                -0.498,
            );

            for (const s of [-1, 1]) {
                rod(metal, footbridgeTinColor, [0, 1.258, 0], [d * 0.722, 0.036, s * 0.673], 0.071);
            }
        }
    });
};

export const buildPodlipkiFootbridge = builder => {
    for (const b of podlipkiVestibules) {
        vestibule(builder, b);
    }

    link(builder, -30.7, -2.323, 7, false);
    link(builder, -2.323, 30.3, 8, true);
    platformStairs(builder);
    stationYard(builder);
};
