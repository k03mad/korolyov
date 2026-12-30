import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {
    createCentralParkFrame,
    centralParkSideGates,
    getCentralParkLaneZ,
    getCentralParkSidewalkZ,
    centralParkIceCreamStands,
    centralParkBoulevardSpans,
} from './layout.js';

const both = [-1, 1];
const pale = 0xff_ef_cf;
const inkBlue = 0x30_45_44;
const brown = 0x71_41_2d;
const green = 0x34_70_60;

const parkPanel = builder =>
    builder.graphic('У входа в парк · схема', 512, 650, (ctx, w, h) => {
        ctx.fillStyle = '#efe6d4';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#163a33';
        ctx.fillRect(0, 0, w, 124);
        ctx.fillStyle = '#fcf1da';
        ctx.font = '700 36px Arial';
        ctx.fillText('ЦЕНТРАЛЬНЫЙ', 22, 54);
        ctx.fillText('ГОРОДСКОЙ ПАРК', 22, 96);
        ctx.fillStyle = '#87aa73';
        ctx.beginPath();

        for (const [x, z] of [
            [-258, -6],
            [367, -6],
            [367, -189],
            [-12, -189],
            [-12, -158],
            [-175, -158],
            [-175, -106],
            [-224, -106],
            [-224, -80],
            [-258, -80],
        ]) {
            ctx.lineTo(211 + x * 0.741, 340 + z * 0.897);
        }

        ctx.fill();
        ctx.strokeStyle = '#f8edd6';
        ctx.lineWidth = 7.8;

        for (const [x1, z1, x2, z2] of [
            [0, 0, 0, -192],
            [-163, -46, 209, -46],
            [146, -148, 215, -191],
            [146, -148, 1, -181],
            [146, -148, 1, -110],
            [87, -110, 87, -43],
            [213, -4, 215, -191],
            [221, -117, 371, -119],
            [-166, -109, 80, -109],
            [-188, -7, -167, -108],
        ]) {
            ctx.beginPath();
            ctx.moveTo(211 + x1 * 0.741, 340 + z1 * 0.897);
            ctx.lineTo(211 + x2 * 0.741, 340 + z2 * 0.897);
            ctx.stroke();
        }

        const names = [
            'Главный вход',
            'Ротонда и фонтан',
            'Арт-веранда',
            'Павильон «Космос»',
            'Детский городок',
            'Аттракционы',
        ];

        ctx.textAlign = 'left';

        for (const [i, [x, z]] of [
            [-181, -113],
            [-9, -110],
            [-127, -58],
            [101, -25],
            [193, -156],
            [277, -67],
        ].entries()) {
            const y = 390 + i * 37;
            ctx.fillStyle = '#19423c';
            ctx.font = '700 23px Arial';
            ctx.fillText(names[i], 62, y + 8);

            for (const [u, v] of [
                [36, y],
                [211 + x * 0.741, 340 + z * 0.897],
            ]) {
                ctx.fillStyle = '#b14731';
                ctx.beginPath();
                ctx.arc(u, v, 14, 0, 7);
                ctx.fill();
                ctx.fillStyle = '#faeacd';
                ctx.font = '700 19px Arial';
                ctx.fillText(i + 1, u - 6, v + 7);
            }
        }

        ctx.fillStyle = '#1f4539';
        ctx.fillRect(0, h - 37, w, 37);
        ctx.fillStyle = '#f6ead4';
        ctx.font = 'bold 18px Arial';
        ctx.fillText('ПАРКИ ПОДМОСКОВЬЯ    /    г. о. КОРОЛЁВ', 29, h - 11);
    });

const kiosk = (builder, i) => {
    const {box, metal, lamp, matte} = builder;
    const dark = i ? 0x30_4d_44 : 0x5d_73_82;
    const tint = i ? 0x2a_76_62 : 0x39_76_a3;
    box(matte, dark, 0, 1.142, 0, 2.597, 2.526, 1.843);
    box(metal, 0x44_48_3e, 0, 0.101, 0, 2.626, 0.311, 1.867);
    box(metal, tint, 0, 0.537, 0.965, 2.473, 0.677, 0.104);
    box(metal, pale, 0, 0.864, 1.087, 2.546, 0.089, 0.42);

    buildShopBay(builder, 0, 0.987, 2.374, 0.912, 1.195, {
        id: 20,
        n: 3,
        frame: inkBlue,
        sill: 0.089,
    });

    for (const s of both) {
        box(metal, pale, 1.273 * s, 1.226, 0.934, 0.124, 2.315, 0.138);
        box(metal, pale, 1.273 * s, 1.226, -0.937, 0.127, 2.316, 0.124);

        for (let loopIndex = 0; loopIndex < 5; loopIndex++) {
            const v = -0.723 + loopIndex * 0.371;
            box(metal, dark, s * 1.308, 1.361, v, 0.033, 2.05, 0.049);
        }

        builder.pose(s * 1.344, 0, 0, -s * Math.PI * 0.5, () => {
            box(metal, pale, 0, 1.325, 0, 1.152, 1.679, 0.041);
            buildShowcase(builder, 14, 0, 1.325, 0.024, 1.098, 1.628);
        });
    }

    box(metal, brown, 0, 1.222, -0.931, 1.124, 2.217, 0.114);

    for (let loopIndex = 0; loopIndex < 11; loopIndex++) {
        const u = (loopIndex - 5) * 0.251;
        box(metal, loopIndex % 2 ? tint : pale, u, 2.131, 1.233, 0.253, 0.061, 0.649, 0, 0.284);
        box(matte, loopIndex % 2 ? tint : pale, u, 1.981, 1.541, 0.253, 0.161, 0.037);
    }

    box(metal, inkBlue, 0, 2.779, 0, 2.94, 0.131, 2.187);
    box(metal, pale, 0, 2.476, 0, 2.703, 0.533, 2.031);
    box(metal, tint, 0, 2.476, 1.044, 2.562, 0.438, 0.073);
    builder.panel(builder.letters('МОРОЖЕНОЕ'), 0xff_f0_cf, 0, 2.479, 1.087, 2.246, 0.273);
    box(lamp, builder.light(0xff_de_a6), 0, 2.047, 1.126, 1.924, 0.047, 0.061);

    for (const s of both) {
        box(metal, pale, s * 0.916, 1.487, 1.073, 0.45, 0.878, 0.062);
        buildShowcase(builder, s < 0 ? 14 : 12, s * 0.916, 1.671, 1.107, 0.4, 0.46);

        for (let j = 0; j < 4; j++) {
            box(
                metal,
                dark,
                s * 0.916,
                1.121 + j * 0.075,
                1.115,
                j === 2 ? 0.233 : 0.334,
                0.034,
                0.01,
            );
        }
    }
};

const southGate = builder => {
    const twist = 0x34_37_37;
    const brass = 0xbb_a1_6d;
    const {box, metal, drum} = builder;

    for (const [x, n] of [
        [-7.492, 3],
        [-5.922, 2],
        [-2.945, 3],
        [-0.144, 3],
    ]) {
        for (let i = 0; i < n; i++) {
            const u = x + (i - (n - 1) * 0.5) * 0.216;
            drum(metal, twist, u, 1.048, 0, 0.086, 2.419, 0.086, 8);
            drum(metal, brass, u, 2.251, 0, 0.082, 0.065, 0.074, 8);
            builder.orb(metal, brass, u, 2.347, 0, 0.081, 0.121, 0.08, 7);
            drum(metal, brass, u, 2.481, 0, 0.046, 0.099, 0.009, 7);
        }
    }

    const lattice = (left, width, angle = 0) =>
        builder.pose(left, 0, 0, angle, () => {
            for (const y of [0.191, 1.731, 1.951]) {
                box(metal, twist, width * 0.5, y, 0, width, 0.06, 0.053);
            }

            const n = Math.ceil(width / 0.134);

            for (let i = 0; i <= n; i++) {
                const x = (width * i) / n;
                box(metal, twist, x, 1.093, 0, 0.023, 1.993, 0.025);
                drum(metal, brass, x, 2.111, 0, 0.032, 0.136, 0.003, 5);
            }

            builder.rod(metal, twist, [0.025, 0.207, 0.027], [width, 1.73, 0.027], 0.037);
        });

    lattice(-7.262, 1.268);
    lattice(-5.824, 2.673);
    lattice(-0.423, 2.121, -1.606);
    box(metal, 0xcc_cb_a7, -3.122, 1.734, 0.119, 0.617, 0.342, 0.038);
    builder.panel(builder.letters('06 – 23'), 0x36_55_4a, -3.115, 1.734, 0.156, 0.533, 0.142);
    box(metal, 0x1b_71_67, -3.836, 1.726, 0.116, 0.476, 0.258, 0.047);
    builder.panel(builder.letters('ПАРК'), 0xef_ef_dc, -3.836, 1.726, 0.154, 0.392, 0.136);
};

const {PI} = Math;

const wicket = (builder, r, large, guide, main) => {
    if (main) {
        const glow = 0xe9_ef_f5;

        for (const s of both) {
            for (const u of [0.316, 0.628]) {
                const x = (r - u) * s;
                builder.drum(builder.metal, 0x30_33_37, x, 1.077, 0, 0.131, 2.77, 0.131, 9);
                builder.drum(builder.metal, 0x96_9d_a4, x, 2.463, 0, 0.157, 0.129, 0.125, 8);
                builder.orb(builder.lamp, glow, x, 2.634, 0, 0.121, 0.189, 0.119, 8);
                builder.drum(builder.lamp, glow, x, 2.793, 0, 0.103, 0.188, 0.009, 8);
            }
        }

        const rules = builder.graphic('У входа в парк · правила', 256, 121, (ctx, w, h) => {
            ctx.fillStyle = '#135946';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#fff0c7';
            ctx.font = 'bold 14px Arial';
            ctx.fillText('ЦЕНТРАЛЬНЫЙ ГОРОДСКОЙ ПАРК', 9, 20, w - 17);
            ctx.fillStyle = '#dbdc81';
            ctx.fillRect(3, 28, w - 6, 75);

            for (let i = 0; i < 3; i++) {
                ctx.save();
                ctx.translate(45 + i * 84, 66);
                ctx.fillStyle = '#f9fff9';
                ctx.strokeStyle = '#c13b34';
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.arc(0, 0, 29, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = '#3b3c3a';
                ctx.font = '26px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(['P', '⚑', '♨'][i], 0, 9);
                ctx.beginPath();
                ctx.moveTo(-20, -20);
                ctx.lineTo(20, 20);
                ctx.stroke();
                ctx.restore();
            }
        });

        builder.box(builder.metal, inkBlue, -r + 0.301, 1.729, 0.166, 0.821, 0.406, 0.041);
        builder.panel(rules, 0xff_ff_ff, -r + 0.301, 1.729, 0.195, 0.813, 0.393);
    }

    const {box, metal, matte} = builder;

    for (const s of both) {
        const u = s * r,
            y = builder.ground(u, 0);

        box(metal, 0x34_3b_3b, u, y + 1.106, 0, 0.251, 2.718, 0.246);
        box(matte, 0x71_70_6a, u, y + 0.241, 0, 0.385, 0.622, 0.377);
        box(metal, inkBlue, u, y + 2.446, 0, 0.323, 0.124, 0.324);
        box(metal, brown, u, y + 2.368, 0, 0.283, 0.048, 0.282);

        if (large) {
            builder.orb(
                builder.lamp,
                builder.light(0xfd_e5_b7, 1.179),
                u,
                y + 2.66,
                0,
                0.162,
                0.204,
                0.163,
                10,
            );

            box(metal, inkBlue, u, y + 2.851, 0, 0.314, 0.075, 0.313);
        } else {
            builder.orb(metal, 0x97_8c_64, u, y + 2.589, 0, 0.094, 0.133, 0.093, 8);
        }

        const a = PI * 0.483 * s;

        builder.pose(main ? u - s * 0.677 : u, y, -0.066, a, () => {
            const width = main ? 2.185 : Math.min(r - 0.174, 2.333);

            for (const t of [0.172, 0.981, 1.716, 1.924]) {
                box(metal, inkBlue, -width * s * 0.5, t, 0, width, 0.048, 0.058);
            }

            const n = Math.ceil(width / 0.172);

            for (let j = 1; j <= n; j++) {
                const x = ((-s * j) / n) * width;
                box(metal, inkBlue, x, 1.131, 0, 0.027, 1.954, 0.029);

                if (j % 2) {
                    builder.drum(metal, 0xa5_92_58, x, 2.107, 0, 0.029, 0.113, 0.002, 5);
                }
            }
        });
    }

    if (guide) {
        const x = -r - 1.228;
        const base = builder.ground(x, 0);
        box(metal, inkBlue, x, base + 1.461, 0.158, 1.396, 1.806, 0.136);
        box(metal, green, x, base + 1.449, 0.221, 1.298, 1.716, 0.04);
        builder.panel(parkPanel(builder), 0xff_ff_ff, x, base + 1.473, 0.254, 1.26, 1.633);
        box(metal, inkBlue, x, base + 2.416, 0.227, 1.513, 0.091, 0.474, 0, 0.128);
        box(builder.lamp, builder.light(0xff_ed_c4), x, base + 2.334, 0.359, 1.134, 0.028, 0.058);

        for (const s of both) {
            box(metal, 0x4b_51_4a, x + s * 0.519, base + 0.495, 0.07, 0.092, 1.216, 0.1);
        }
    }
};

const sorting = (builder, x, z) => {
    const y = builder.ground(x, z);

    for (const s of both) {
        const u = x + s * 0.281;
        const paint = s === 1 ? 0xc5_93_32 : 0x31_76_94;
        builder.box(builder.metal, inkBlue, u, y + 0.451, z, 0.546, 0.987, 0.58);
        builder.box(builder.metal, paint, u, y + 0.818, z, 0.554, 0.298, 0.606);
        builder.box(builder.metal, 0x17_23_27, u, y + 0.842, z, 0.342, 0.143, 0.61);

        for (const k of both) {
            builder.panel(
                builder.letters(s > 0 ? 'ПЛАСТИК' : 'БУМАГА'),
                0xff_f3_cf,
                u,
                y + 0.552,
                z + k * 0.307,
                0.442,
                0.137,
                k === 1 ? 0 : PI,
            );
        }
    }
};

export const buildCentralParkBoulevardFixtures = (site, {gardenLamp, waste}) => {
    site(createCentralParkFrame(createSiteFrame, 0, 4.011, 0.003), southGate, 261, 8);

    for (const [i, g] of centralParkSideGates.entries()) {
        if (i === 8) {
            continue;
        }

        const [x, z, a, r] = g;

        site(
            createCentralParkFrame(createSiteFrame, x, z, a),
            p => wicket(p, r, i < 2 || i === 4 || i === 5, i < 2 || i === 3 || i === 4, i === 0),
            263,
            r + 3.1,
        );
    }

    for (const [i, g] of centralParkIceCreamStands.entries()) {
        site(createCentralParkFrame(createSiteFrame, ...g), p => kiosk(p, i), 283, 4);
    }

    site(
        createCentralParkFrame(createSiteFrame, -219, -168),
        p => {
            sorting(p, 30.472, -36.558);
            sorting(p, -28.168, -31.5);

            for (const z of [-126.764, -146.724, -166.713, -187.195]) {
                gardenLamp(p, 12.39, z + 168, -PI * 0.5);
            }
        },
        279,
        47,
    );

    site(createCentralParkFrame(createSiteFrame, -3.977, -201.836), p => sorting(p, 0, 0), 138, 2);

    for (const [j, list] of centralParkBoulevardSpans.entries()) {
        const u = (list[0] + list.at(-1)) * 0.5;

        site(
            createCentralParkFrame(createSiteFrame, u, -201),
            p => {
                for (const [i, x] of list.entries()) {
                    const z = getCentralParkLaneZ(x);
                    const b = x + (j === 1 && i === 4 ? -4.116 : 3.789);
                    gardenLamp(p, x - u, z - 4.817 + 201, 0);

                    if (i % 3 !== 1) {
                        waste(p, b + 1.694 - u, getCentralParkLaneZ(b) - 4.753 + 201);
                    }

                    if (i % 3 !== 2) {
                        waste(
                            p,
                            x - 4.421 - u,
                            getCentralParkSidewalkZ(x - 2.872) + 1.838 + 201,
                            1,
                        );
                    }
                }
            },
            348,
            74,
        );
    }
};
