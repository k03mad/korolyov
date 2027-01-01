import {buildCondenser} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShopShell,
    buildShopRails,
    buildShutter,
} from '../../../../../city/architecture/shopfronts/fittings.js';

import {buildFrameMural} from './frame-mural.js';
import {frameDoor, framePorch, pickupDoor} from './frame-plan.js';

const {PI} = Math;
const steel = 0x40_42_44;
const white = 0xe6_e3_dc;
const dark = 0x31_30_36;
const brick = 0xd6_b2_7f;
const stone = 0xbb_b5_a9;
const aluminium = 0x9e_a3_a5;
const carpet = 0x27_74_4f;

const buildTerrace = builder => {
    const {box, metal, granite, concrete, rod, matte} = builder;
    const {left, right, top, depth, step, count, ramp, width} = framePorch;
    const mid = (left + right) * 0.5;
    const w = right - left;
    const length = left - ramp;
    const pitch = Math.atan2(top, length);

    box(concrete, stone, mid, (top - 0.31) * 0.5, depth * 0.5, w, top + 0.29, depth);

    for (let i = 0; i <= count; i++) {
        const d = i === 0 ? depth : step;
        const z = i === 0 ? depth / 2 : depth + (i - 0.5) * step;
        const h = top * (1 - i / (count + 1));

        if (i > 0) {
            box(concrete, 0x85_7e_78, mid, h / 2 - 0.134, z, w, h + 0.222, d);
        }

        box(granite, stone, mid, h - 0.031, z, w + 0.038, 0.062, d + 0.029);
        box(metal, 0x77_72_70, mid, h - 0.055, z + d / 2 + 0.021, w, 0.047, 0.013);
    }

    // the green runner turns onto the landing just outside the striped awning
    const u = (ramp + left) / 2;
    const span = Math.hypot(length, top);
    box(concrete, 0xa6_9d_92, u, top / 2 - 0.085, width / 2, span, 0.166, width, 0, 0, pitch);

    box(
        matte,
        carpet,
        u,
        top / 2 + 0.008,
        width / 2,
        span + 0.019,
        0.029,
        width - 0.291,
        0,
        0,
        pitch,
    );

    box(matte, carpet, left + 1.153, top + 0.022, width / 2, 2.306, 0.031, width - 0.132);

    builder.skin(
        concrete,
        0x94_8d_83,
        [
            [
                [ramp, -0.23, width],
                [left, -0.23, width],
            ],
            [
                [ramp, 0, width],
                [left, top, width],
            ],
        ],
        true,
    );

    builder.level(174);
    buildShopRails(builder, ramp, left, 0, top, width - 0.09, steel, 4);

    for (const x of [right - 0.102, left + 0.098]) {
        builder.pose(x, 0, 0, PI * 0.5, () => {
            if (x > 0) {
                buildShopRails(builder, 0.029, depth, top, top, 0, steel, 1);
                rod(metal, steel, [0.029, top, 0], [depth, top + 0.92, 0], 0.042);
            }

            const tip = depth + count * step;
            buildShopRails(builder, depth, tip, top, 0.14, 0, steel, 1);
            rod(metal, steel, [depth, top, 0], [tip, 1.055, 0], 0.042);
        });
    }

    for (let i = 1; i < 25; i++) {
        const x = left + (w * i) / 25;
        box(granite, 0x88_84_7d, x, top + 0.001, depth / 2, 0.008, 0.005, depth);
    }

    builder.level();
};

const curve = x =>
    Array.from({length: 10}, (_, i) => {
        const a = (i / 9) * PI * 0.5;
        return [x, 3.124 + 0.726 * Math.cos(a), 0.092 + 0.923 * Math.sin(a)];
    });

const buildCanopy = builder => {
    const {skin, metal, line} = builder;
    const red = 0x9b_35_33;

    let edge = curve(pickupDoor - 1.42);

    for (let k = 1; k <= 11; k++) {
        const next = curve(pickupDoor - 1.42 + (2.84 * k) / 11);
        const color = k % 2 ? red : 0xe9_cc_a5;
        skin(metal, color, [edge, next], true);

        const p = edge.at(-1),
            q = next.at(-1);

        skin(
            metal,
            color,
            [
                [
                    [p[0], 3.012, p[2]],
                    [q[0], 3.012, q[2]],
                ],
                [p, q],
            ],
            true,
        );

        edge = next;
    }

    for (const s of [-1, 1]) {
        const rim = curve(pickupDoor + s * 1.42);
        skin(metal, red, [rim.map(([x, , z]) => [x, 3.012, z]), rim], true);
        line(metal, steel, rim, 0.026);
    }
};

const buildShopNames = builder => {
    const {graphic, box, panel, metal} = builder;

    const logo = graphic('grabina-wildberries', 1024, 106, (ctx, w, h) => {
        ctx.fillStyle = '#efece8';
        ctx.fillRect(0, 0, w, h);
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'center';
        ctx.font = '900 79px Arial';
        ctx.fillStyle = '#73646c';
        ctx.fillText('WILDBERRIES', w / 2 + 4, h / 2 + 8);
        const gradient = ctx.createLinearGradient(235, 0, 783, 0);
        gradient.addColorStop(0, '#e60b72');
        gradient.addColorStop(0.52, '#ae237c');
        gradient.addColorStop(1, '#563584');
        ctx.fillStyle = gradient;
        ctx.fillText('WILDBERRIES', w / 2, h / 2 + 2);
    });

    const sign = graphic('grabina-frame', 384, 166, (ctx, w, h) => {
        ctx.fillStyle = '#282a31';
        ctx.fillRect(0, 0, w, h);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#c6c6c4';
        ctx.font = '76px Arial';
        ctx.fillText('Frame', w / 2, h / 2);
    });

    box(metal, white, 3.466, 3.491, 0.169, 8.675, 0.738, 0.273);
    panel(logo, 0xff_ff_ff, 3.466, 3.492, 0.321, 8.646, 0.726);
    box(metal, dark, frameDoor, 3.294, 0.163, 2.065, 1.021, 0.237);
    panel(sign, 0xff_ff_ff, frameDoor, 3.299, 0.289, 2.032, 1.003);

    // flower garland around the studio door
    builder.level(128);

    for (let k = 0; k < 88; k++) {
        const turn = k * 2.694;
        const x = frameDoor - 1.123 + Math.max(0, k - 58) * 0.076 + Math.sin(turn) * 0.087;
        const y = 0.76 + Math.min(k, 58) * 0.054 + 0.075 * Math.cos(turn);
        const z = 0.293 + 0.069 * Math.cos(turn * 0.5);

        builder.orb(
            builder.matte,
            k % 2 ? 0x4a_5e_42 : 0x70_7d_50,
            x,
            y,
            z,
            0.123,
            0.095,
            0.104,
            6,
        );

        if (k % 3 !== 0) {
            builder.orb(
                builder.matte,
                [0xff_ca_cd, 0xc0_37_67, 0xfd_ec_d5][Math.floor(k / 2) % 3],
                x + 0.032,
                y,
                z + 0.074,
                0.083,
                0.085,
                0.087,
                6,
            );
        }
    }

    builder.level();
};

const buildEastSide = builder => {
    const {box, metal} = builder;
    const {top} = framePorch;

    for (const [x, w] of [
        [-7.958, 1.941],
        [-5.194, 1.976],
        [0.346, 2.014],
        [3.07, 2.082],
        [5.869, 2.067],
    ]) {
        buildShopBay(builder, x, 0.087, w, 1.056, 2.037, {
            n: 2,
            id: 8,
            sill: 0.039,
            frame: aluminium,
            tint: 0xae_bf_c7,
        });

        box(metal, 0xa1_57_42, x, 1.015, 0.126, w + 0.233, 0.094, 0.317);

        if (x > 2) {
            box(metal, 0xc2_b7_a9, x, 2.087, 0.117, w - 0.089, 1.893, 0.021);
            builder.level(122);

            for (let i = 1; i < 23; i++) {
                box(metal, 0x9c_92_88, x, 1.137 + i * 0.081, 0.135, w - 0.095, 0.011, 0.012);
            }

            builder.level();
        }
    }

    for (const x of [pickupDoor, frameDoor]) {
        buildShopBay(builder, x, 0.101, 1.912, top, x < 0 ? 2.54 : 2.182, {
            n: 2,
            id: x < 0 ? 23 : 9,
            door: 0,
            leaves: 2,
            frame: x < 0 ? aluminium : white,
            transom: 2.092,
            sill: 0.041,
        });
    }

    buildTerrace(builder);
    buildCanopy(builder);
    buildShopNames(builder);
};

const buildGlazedEnd = (builder, w) => {
    const {box, metal} = builder;
    const edge = w * 0.5 - 0.588;

    buildGlassRibbon(
        builder,
        [
            [-edge, 0.076],
            [edge, 0.076],
        ],
        2.763,
        7.127,
        {n: 5, rows: 4, split: false, unit: 5, seed: 0.244, tint: 0xaa_bc_c6},
    );

    builder.level(222);

    for (let i = 0; i < 6; i++) {
        box(metal, aluminium, (i / 5 - 0.5) * 2 * edge, 4.945, 0.109, 0.057, 4.421, 0.073);
    }

    for (let i = 0; i < 5; i++) {
        box(metal, aluminium, 0, 2.763 + i * 1.091, 0.109, w - 1.11, 0.058, 0.076);
    }

    box(metal, steel, 0, 2.715, 0.139, w - 1.051, 0.084, 0.263);
    builder.level();
};

const buildCabWindows = builder => {
    for (const x of [-1.937, 1.429]) {
        buildShopBay(builder, x, 0.085, 2.247, 3.019, 1.014, {
            n: 2,
            id: 22,
            frame: steel,
            tint: 0x9b_a9_b1,
            sill: 0.009,
        });

        builder.box(builder.metal, aluminium, x, 3.021, 0.135, 2.39, 0.073, 0.248);
    }

    buildCondenser(builder, 0.445, 3.678, 0.223);
    builder.level(147);

    for (let i = 0; i < 8; i++) {
        builder.box(builder.metal, steel, -1.332, 3.936 - i * 0.111, 0.157, 0.913, 0.063, 0.051);
    }

    builder.level();
};

const buildUpperFloor = (builder, w, front, top) => {
    const {box, metal} = builder;
    const count = front ? 6 : 5;

    for (let i = 0; i < count; i++) {
        const x = (i - (count - 1) / 2) * (front ? 3.452 : 3.87);
        box(metal, 0x68_48_37, x, 5.535, 0.037, 2.356, 2.423, 0.128);

        buildGlassRibbon(
            builder,
            [
                [x - 1.102, 0.108],
                [x + 1.102, 0.108],
            ],
            4.782,
            6.657,
            {n: 2, rows: 1, split: false, unit: 2, silver: true, seed: 0.713 + i * 0.107},
        );

        box(metal, steel, x, 4.776, 0.102, 2.291, 0.077, 0.187);
        box(metal, white, x, 5.718, 0.156, 0.069, 1.884, 0.049);
    }

    // the lattice over the parapet carries no lettering
    const a = top + 0.078,
        b = a + 0.44;

    for (const y of [a, b]) {
        box(metal, steel, 0, y, -0.244, w - 2.472, 0.063, 0.061);
    }

    builder.level(187);

    for (let i = 0; i < 28; i++) {
        const x = (w - 2.476) * (i / 28 - 0.5);
        const u = (w - 2.476) * ((i + 1) / 28 - 0.5);
        builder.rod(metal, steel, [x, i % 2 ? b : a, -0.244], [u, i % 2 ? a : b, -0.244], 0.046);
    }

    builder.level();
};

export const buildFrameStudio = (builder, building) => {
    buildShopShell(
        builder,
        building,
        (i, w, y) => {
            const base = y - 0.275;
            const top = building.height - 0.116;

            if (i !== 2) {
                buildElevation(builder, {
                    w: w + 0.017,
                    z: 0.014,
                    base,
                    h: top - base,
                    width: 0,
                    tile: wallFinish.silicate,
                    color: brick,
                });
            }

            let edge = 4.552;

            if (i === 0) {
                edge = 2.721;
            }

            if (i === 2) {
                edge = top;
            }

            buildFrameMural(builder, i, w + 0.024, base, edge);

            if (i === 0) {
                buildGlazedEnd(builder, w);
            } else if (i === 2) {
                buildCabWindows(builder);
            } else {
                buildUpperFloor(builder, w, i === 1, building.height);

                if (i === 1) {
                    buildEastSide(builder);
                } else {
                    for (const x of [-5.788, 5.823]) {
                        buildShutter(builder, x, 0.081, 1.097, y + 0.129, 2.232, 0x74_78_74);
                    }
                }
            }
        },
        brick,
        0x5d_55_4a,
    );
};
