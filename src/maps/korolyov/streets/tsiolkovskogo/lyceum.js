import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    wallFinish,
    wallStyle,
    buildElevation,
} from '../../../../city/architecture/apartments/walls.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {buildCampusFlag} from '../../buildings/facades/campus.js';
import {tracedWalls, casements, buildOuterLadder} from '../../buildings/facades/civic-facades.js';
import {buildStairwellEntryDoor} from '../kominterna/shops.js';

const {PI} = Math,
    sides = [-1, 1];

const pale = 0xf0_e3_db;
const rose = 0xe6_c6_bd;
const white = 0xe8_e5_de;
const steel = 0xa9_a7_a5;
const black = 0x38_34_30;
const gold = 0xa0_7d_4f;
const base = 0xd8_8e_70;
const flagstone = 0xa2_9d_94;
const claret = 0x6a_2a_27;

// the plaque on the white pilaster commemorates evacuation hospital 4852
const hospitalPlaque = (builder, x, z) => {
    const {box, metal, matte} = builder;

    const ink = builder.graphic('lnip-4852', 812, 294, ctx => {
        ctx.fillStyle = '#ded9d1';
        ctx.fillRect(0, 0, 812, 294);

        for (let i = 0; i < 27; i++) {
            ctx.strokeStyle = '#5e737711';
            ctx.beginPath();
            ctx.moveTo(-2, 24 * i);
            ctx.lineTo(822, i * 12 - 126);
            ctx.stroke();
        }

        ctx.fillStyle = '#767675';
        ctx.beginPath();

        for (let i = 0; i < 10; i++) {
            const d = i % 2 ? 21 : 48;
            const angle = (i * PI) / 5 - PI * 0.5;
            ctx.lineTo(129 + d * Math.cos(angle), 61 + d * Math.sin(angle));
        }

        ctx.closePath();
        ctx.fill();
        ctx.save();
        ctx.translate(126, 73);

        for (const s of sides) {
            for (let k = 0; k < 8; k++) {
                ctx.beginPath();
                ctx.ellipse(s * (53 + k * 4), 18 - k * 5, 13, 4, -s * 1.14, 0, PI * 2);
                ctx.fill();
            }
        }

        ctx.restore();
        ctx.fillStyle = '#3d4147';
        ctx.textAlign = 'center';
        ctx.font = 'bold 34px Arial';
        ctx.fillText('В ЭТОМ ЗДАНИИ В ГОДЫ', 483, 64, 494);

        for (const [j, l] of [
            'ВЕЛИКОЙ ОТЕЧЕСТВЕННОЙ ВОЙНЫ 1941–1945 гг.',
            'РАЗМЕЩАЛСЯ ГОСПИТАЛЬ ДЛЯ РАНЕНЫХ ВОИНОВ',
            'КРАСНОЙ АРМИИ',
        ].entries()) {
            ctx.fillText(l, 406, 126 + 54 * j, 767);
        }

        for (const u of [16, 796]) {
            for (const v of [13, 281]) {
                ctx.fillRect(u - 4, v - 4, 9, 10);
            }
        }
    });

    box(builder.granite, flagstone, x, 3.257, z, 1.486, 0.574, 0.134);
    builder.panel(ink, 0xff_ff_ff, x, 3.257, z + 0.071, 1.454, 0.547);
    builder.level(136);
    box(metal, black, x, 2.733, z + 0.074, 1.346, 0.044, 0.344);

    for (const s of sides) {
        const u = x + s * 0.549;
        builder.rod(metal, black, [u, 2.478, z], [u, 2.727, z + 0.237], 0.032);
    }

    for (let i = 0; i < 13; i++) {
        const u = x - 0.411 + Math.sin(i * 1.729) * 0.158;
        const h = 2.825 + 0.154 * Math.cos(i * 0.881);

        builder.rod(
            matte,
            0x32_5d_42,
            [x + 0.492, 2.782, z + 0.153],
            [u, h, z + 0.201],
            0.025,
            0.022,
        );

        builder.orb(
            matte,
            i % 3 ? 0xb5_16_25 : 0x9b_19_20,
            u,
            h,
            z + 0.229,
            0.065,
            0.061,
            0.057,
            7,
        );
    }

    builder.level();
};

const lyceumEntrance = builder => {
    const {metal, matte, box} = builder;

    const sign = buildStoreStrips(builder, 'lnip', [
        [
            'ЛИЦЕЙ НАУЧНО-ИНЖЕНЕРНОГО ПРОФИЛЯ',
            'b89e79',
            '27201a',
            'Московская область',
            'bold 48px Georgia',
        ],
    ]);

    box(matte, rose, 0, 2.161, 0.257, 5.464, 4.369, 0.42);
    box(matte, 0x90_7e_68, 0, 0.235, 0.465, 5.511, 1.286, 0.147);
    box(metal, 0x38_25_22, 0, 1.597, 0.515, 2.676, 2.637, 0.174);
    box(builder.glass, 0x69_80_8c, 0, 3.158, 0.512, 2.632, 0.374, 0.163);
    box(metal, steel, 0, 3.153, 0.609, 0.074, 0.425, 0.046);

    for (const s of sides) {
        box(metal, 0x50_2e_29, s * 0.718, 1.609, 0.62, 1.281, 2.485, 0.061);
        box(metal, steel, s * 0.134, 1.516, 0.698, 0.04, 0.62, 0.045);
    }

    box(matte, white, -0.784, 1.885, 0.677, 0.413, 0.264, 0.017);
    sign(0, 0, 3.872, 0.584, 3.913, 0.817);

    // projecting flat metal canopy, tiled bases, low step and short side ramp
    for (const s of sides) {
        const x = s * 2.589;
        box(matte, white, x, 2.239, 3.879, 0.558, 4.473, 0.575);

        buildElevation(builder, {
            w: 0.582,
            x,
            z: 4.191,
            base: -0.197,
            h: 1.291,
            width: 0,
            tile: wallFinish.stack,
            color: flagstone,
        });

        box(matte, flagstone, x, 0.431, 3.815, 0.581, 1.308, 0.604);
        box(metal, steel, x, 1.085, 3.852, 0.607, 0.043, 0.661);
        box(metal, steel, x, 3.897, 2.373, 0.062, 0.071, 3.235, 0, -0.282);

        builder.drum(
            builder.lamp,
            builder.light(0xff_ec_c9),
            s * 1.371,
            4.324,
            2.13,
            0.168,
            0.068,
            0.168,
            10,
        );
    }

    box(metal, white, 0, 4.669, 2.312, 6.767, 0.626, 4.66);
    box(metal, steel, 0, 5.033, 2.327, 6.958, 0.113, 4.76);

    buildElevation(builder, {
        x: 0,
        z: 4.662,
        w: 6.759,
        base: 4.384,
        h: 0.559,
        width: 0,
        tile: wallFinish.rib,
        color: white,
    });

    box(builder.concrete, flagstone, 0, -0.317, 2.671, 6.745, 1.234, 5.121);
    box(metal, black, 0, 0.307, 3.637, 2.035, 0.035, 0.782);

    for (const d of [5.298, 5.641]) {
        box(builder.concrete, steel, 0.453, 0.039 - (d - 5.298) * 0.444, d, 4.04, 0.286, 0.384);
    }

    box(builder.concrete, flagstone, -5.736, 0.052, 3.418, 4.853, 0.163, 1.488, 0, 0, 0.074);

    for (const v of [2.632, 4.179]) {
        builder.line(
            metal,
            steel,
            [
                [-8.336, 0.749, v],
                [-8.117, 0.81, v],
                [-3.281, 1.172, v],
                [-3.146, 1.116, v],
            ],
            0.055,
            0.052,
            6,
        );

        for (let j = 0; j < 4; j++) {
            box(metal, steel, -8.029 + 1.559 * j, 0.395 + 0.112 * j, v, 0.054, 0.887, 0.052);
        }
    }

    box(builder.matte, 0x96_6d_42, -1.899, 1.88, 0.611, 0.43, 0.341, 0.052);

    for (let j = 0; j < 3; j++) {
        const x = 6.126 + j * 2.522;
        box(builder.concrete, flagstone, x, 0.163, 3.34, 0.58, 0.549, 0.56);

        if (j === 0) {
            builder.pose(x, 0.243, 3.34, -0.67, () => buildCampusFlag(builder, 0, 0, 0, 8.35));
        } else {
            builder.drum(metal, steel, x, 4.303, 3.34, 0.074, 8.612, 0.04, 8);

            const rows = [0, 1.157].map(y =>
                Array.from({length: 10}, (_, i) => [
                    x + i * 0.159,
                    7.218 + y - i * 0.039,
                    3.341 - i * 0.114 + 0.174 * Math.cos(0.818 * i),
                ]),
            );

            const col = j === 1 ? 0x9e_26_27 : 0x17_3b_6d;
            builder.skin(matte, col, rows);
            builder.skin(matte, col, rows.toReversed());
            builder.orb(metal, gold, x, 8.611, 3.34, 0.075, 0.096, 0.073, 7);
        }
    }
};

const schoolGate = builder => {
    const {box, metal} = builder;
    const x = 1.576;
    const z = 55.584;
    const b = builder.ground(x, z);
    const color = 0x41_3b_32;

    builder.pose(x, b, z, 0.011, () => {
        for (const u of [-5.347, -3.396, -2.945, 3.347]) {
            box(metal, color, u, 0.896, 0, 0.135, 2.301, 0.144);
            box(metal, black, u, 2.041, 0, 0.172, 0.074, 0.176);
        }

        for (const y of [0.119, 1.919]) {
            box(metal, black, 0.19, y, 0.036, 6.244, 0.086, 0.084);
        }

        for (let j = 0; j < 35; j++) {
            box(metal, color, -2.884 + 0.18 * j, 1.027, 0.058, 0.038, 1.803, 0.036);
        }

        for (const [u, w] of [
            [-4.371, 1.86],
            [0.212, 6.159],
        ]) {
            builder.rod(
                metal,
                black,
                [u - w * 0.5, 0.087, 0.015],
                [u + w * 0.5, 1.983, 0.015],
                0.054,
                0.05,
            );
        }

        arch(builder, -4.38, 2.144, 0.784, 1.077, 1.606, {
            fill: null,
            rim: 0x74_5a_40,
            top: 0x8c_56_28,
            rise: 0.69,
            width: 0.067,
        });

        for (const y of [0.143, 1.989]) {
            box(metal, black, -4.399, y, 0.025, 1.837, 0.073, 0.061);
        }

        for (let j = 0; j < 9; j++) {
            box(metal, color, -5.211 + j * 0.201, 1.062, 0.018, 0.052, 1.921, 0.046);
        }

        builder.drum(
            builder.lamp,
            builder.light(0xff_9f_22, 0.746),
            3.347,
            2.168,
            0,
            0.073,
            0.143,
            0.062,
            8,
        );
    });

    // small outbuilding beside the corner garden
    builder.pose(33.882, builder.ground(33.882, 47.164), 47.164, 0.018, () => {
        box(builder.matte, 0xd5_84_62, 0, 1.105, 0, 9.875, 3.411, 4.726);
        box(metal, white, 0, 3.298, 0, 10.151, 1.03, 4.984);

        for (const innerX of [-4.644, -1.601, 1.576, 4.638]) {
            box(builder.matte, white, innerX, 1.358, 2.368, 0.24, 2.863, 0.371);
        }

        for (const innerX of [-3.046, 0.016, 3.095]) {
            box(builder.matte, 0xc1_67_4e, innerX, 1.304, 2.379, 2.713, 2.61, 0.122);
        }

        box(metal, steel, 0, 3.86, 0, 10.33, 0.142, 5.088);
    });
};

const yardBars = builder => {
    const {metal, box} = builder;

    const tube = (x, z, h, y = 0) => {
        builder.drum(metal, white, x, (y + h) * 0.5, z, 0.047, h - y, 0.047, 7);
        builder.drum(metal, 0x40_99_54, x, h - 0.074, z, 0.064, 0.148, 0.064, 7);
    };

    builder.level(208);

    builder.pose(-3.993, builder.ground(-3.993, -40.233), -40.233, 0, () => {
        for (const z of [-2.808, 2.788]) {
            for (let j = 0; j <= 5; j++) {
                const x = -4.411 + j * 1.783;
                tube(x, z, 2.453, -0.392);

                if (j > 0) {
                    box(metal, white, x - 0.891, 2.334 - (j % 3) * 0.233, z, 1.781, 0.048, 0.048);
                }

                if (j === 4 || j === 2) {
                    for (let k = 0; k < 8; k++) {
                        box(metal, white, x - 0.891, 0.259 + 0.209 * k, z, 1.781, 0.041, 0.046);
                    }
                }
            }
        }

        for (const u of [-2.628, -0.845]) {
            box(metal, white, u, 2.326, 0, 0.066, 0.075, 5.641);
        }

        for (let i = 1; i < 13; i++) {
            box(metal, white, -1.737, 2.311, i * 0.423 - 2.807, 1.794, 0.047, 0.05);
        }
    });

    builder.pose(6.424, builder.ground(6.424, -43.264), -43.264, 0, () => {
        for (const u of [-0.411, 0.411]) {
            for (const z of [-2.136, 0.056, 2.179]) {
                tube(u, z, 1.261, -0.386);
            }

            box(metal, white, u, 1.252, 0, 0.063, 0.071, 4.633);
        }
    });

    builder.level();
};

export const buildTsiolkovskogoLyceum = (builder, building) => {
    const {box, matte, metal} = builder;

    tracedWalls(builder, building, 8.732, rose, (i, w) => {
        const main = i === 20,
            n = main ? 13 : Math.max(1, Math.round(w / 3.692));

        if (i === 12) {
            casements(builder, 0, 0.127, w, 1, {
                n: 5,
                width: 1.923,
                height: 2.19,
                h: 3.58,
                base: 0.782,
                tint: 0xbd_b6_a5,
                plinth: 0x9e_8d_77,
                cap: 0.19,
            });

            casements(builder, 0, 0.124, w * 0.472, 1, {
                n: 2,
                width: 2.592,
                height: 1.868,
                h: 3.669,
                base: 4.552,
                tint: 0xbd_b6_a5,
                plinth: 0,
                cap: 0.51,
            });

            for (const s of sides) {
                casements(builder, w * 0.368 * s, 0.124, w * 0.264, 1, {
                    n: 1,
                    width: s < 0 ? 2.283 : 0,
                    height: 1.768,
                    h: 3.669,
                    base: 4.552,
                    tint: 0xbd_b6_a5,
                    plinth: 0,
                    cap: 0.51,
                });
            }

            buildStairwellEntryDoor(builder, 0, 0.231, 0.415, claret);
            buildOuterLadder(builder, w * 0.5 - 1.189, 0.216, 8.783);
            return;
        }

        const col = main ? rose : 0xe6_c5_b2;

        casements(builder, 0, 0.121, w, 2, {
            n,
            tint: col,
            tile: wallFinish.render,
            kind: wallStyle.transom,
            width: w > 2.91 ? 1.98 : 0,
            height: 2.182,
            h: 3.588,
            base: 1.016,
            cap: 0.514,
            plinth: base,
            seed: 0.374 + i * 0.26,
            pipe: !main && w > 6.48,
            units: 0.043,
        });

        box(matte, pale, 0, 8.469, 0.165, w + 0.124, 0.23, 0.414);
        box(matte, white, 0, 8.706, 0.156, w + 0.29, 0.238, 0.728);
        box(metal, black, 0, 8.864, 0.142, w + 0.347, 0.093, 0.805);
        box(matte, 0xc1_a6_92, 0, 1.028, 0.138, w, 0.146, 0.221);

        if (main) {
            const step = w / n;

            for (const s of sides) {
                for (const d of [1.476, 4.493, 7.423]) {
                    const u = s * step * d;
                    box(matte, white, u, 4.795, 0.159, 1.073, 7.742, 0.329);
                    box(matte, pale, u, 8.113, 0.272, 1.254, 0.127, 0.401);
                }
            }

            hospitalPlaque(builder, step * 1.476, 0.382);
            lyceumEntrance(builder);
            addAddressPlate(builder, 'ЦИОЛКОВСКОГО', '9', w * 0.5 - 2.116, 3.794, 0.293);
        } else if (i === 2 || i === 9 || i === 15) {
            buildStairwellEntryDoor(builder, 0, 0.231, 0.415, claret);
        }
    });

    builder.pose(0.29, 0, 20.774, 0, () =>
        buildSlateRoof(builder, 58.614, 14.31, 8.761, 1.223, 0x5c_57_54, 4),
    );

    for (const [x, z, d, w] of [
        [-26.773, -3.52, 40.758, 18.64],
        [27.318, -5.01, 44.902, 17.355],
    ]) {
        builder.pose(x, 0, z, PI * 0.5, () =>
            buildSlateRoof(builder, d, w, 8.711, 1.418, 0x59_57_5a, 3),
        );
    }

    schoolGate(builder);
    yardBars(builder);
};
