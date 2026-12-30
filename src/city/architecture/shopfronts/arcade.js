import {buildShopInterior, getStoreMaterial} from '../../shops/interior-glass.js';
import {buildGlassRoof} from '../curtain-wall.js';

import {buildRecessedEntry} from './store-strips.js';

const iron = 0x32_38_3d,
    stone = 0x88_88_84;

// footprint points run clockwise in the ground plane, each detailed facade faces local +Z
export const buildArcadeShell = (builder, loop, top, wall, front, trim = stone) => {
    const {ground, box, pose, matte} = builder;
    buildGlassRoof(builder, loop, top, 0.185, trim, 0x73_76_76);

    for (const [i, [x, z]] of loop.entries()) {
        const [u, v] = loop[(i + 1) % loop.length];

        const cx = (x + u) * 0.5,
            cz = (z + v) * 0.5;

        const a = Math.atan2(z - v, x - u),
            width = Math.hypot(u - x, v - z);

        const base = ground(cx, cz);

        pose(cx, 0, cz, a, () => {
            box(
                matte,
                wall,
                0,
                (top + base) * 0.5 - 0.406,
                -0.127,
                width + 0.059,
                top - base + 0.68,
                0.237,
            );

            box(builder.concrete, stone, 0, base - 0.17, -0.021, width + 0.037, 1.052, 0.101);
            front?.(i, width, base, a);
        });
    }
};

// curved shop windows keep one reflected scene and one perspective-correct room across the entire fanlight
export const fanlight = (
    builder,
    x,
    z,
    width,
    y,
    h,
    {
        n = 4,
        id = 5,
        base = 0.396,
        tint = 0xb3_c3_cf,
        edge = 0xd4_d5_d4,
        rail = 0.37,
        depth = 2.118,
        rise = 1,
    } = {},
) => {
    const {box, metal, rod} = builder;
    const m = getStoreMaterial(builder.w);
    const rim = [];
    const lower = [];
    const height = t => base + (h - base) * Math.sqrt(Math.max(0, 1 - t * t * rise));

    for (let i = 0; i <= 24; i++) {
        const a = (Math.PI * i) / 24,
            t = -Math.cos(a),
            u = x + t * width * 0.5;

        rim.push([u, y + height(t), z, t * 0.5 + 0.5, height(t) / h]);
        lower.push([u, y, z, t * 0.5 + 0.5, 0]);
    }

    builder.part(m, 'room', [width, h, id, depth], () => builder.skin(m, tint, [lower, rim]));
    const max = height(1);

    for (const d of [-1, 1]) {
        box(metal, edge, x + d * width * 0.5, y + max * 0.5, z + 0.048, 0.083, max + 0.034, 0.117);
    }

    box(metal, edge, x, y - 0.029, z + 0.059, width + 0.378, 0.124, 0.301);

    for (let i = 1; i < rim.length; i++) {
        const point = k => [rim[k][0], rim[k][1], z + 0.054];
        rod(metal, edge, point(i - 1), point(i), 0.095, 0.108);
    }

    builder.level(280);

    for (let j = 1; j < n; j++) {
        const t = (j * 2) / n - 1;
        const r = height(t);
        box(metal, edge, x + t * width * 0.5, y + r * 0.5, z + 0.057, 0.053, r, 0.076);
    }

    const span =
        rail * h <= base
            ? 1
            : Math.min(1, Math.sqrt((1 - ((h * rail - base) / (h - base)) ** 2) / rise));

    if (rail) {
        box(metal, edge, x, y + h * rail, z + 0.064, width * span, 0.064, 0.083);
    }

    builder.level();
};

// a continuous pane fitted between the measured mullions, with an independent shop door
export const buildShopBay = (
    builder,
    x,
    z,
    width,
    base,
    height,
    {
        n = 4,
        id = 3,
        door = -1,
        frame = iron,
        doorFrame = frame,
        transom = 2.257,
        tint = 0xbe_c5_c8,
        depth = 1.89,
        sill = 0.207,
        leaves = 1,
    } = {},
) => {
    const {box, metal, lamp, light} = builder;

    const dx = width / n,
        h = height - sill,
        y = base + (height + sill) * 0.5;

    if (h <= 0.1 || width <= 0.05) {
        return;
    }

    buildShopInterior(builder, id, x, y, z, width, h, 0, 0, depth, tint);

    for (let i = 0; i <= n; i++) {
        box(metal, frame, x + (i - n * 0.5) * dx, y, z + 0.064, 0.083, h + 0.073, 0.114);
    }

    for (const dy of [sill, height]) {
        box(metal, frame, x, base + dy, z + 0.077, width + 0.087, 0.09, 0.106);
    }

    if (transom > sill + 0.3 && transom < height - 0.111) {
        box(metal, frame, x, base + transom, z + 0.073, width, 0.066, 0.079);
    }

    if (door < 0) {
        return;
    }

    const u = x + (door + (leaves - n) * 0.5) * dx;
    const dh = Math.min(height, transom);

    buildRecessedEntry(
        builder,
        u,
        base + 0.029,
        z + 0.118,
        dx * leaves - 0.082,
        dh - 0.053,
        doorFrame,
        leaves,
    );

    box(
        lamp,
        light(0xff_ec_c8, 0.353),
        u,
        base + dh + 0.111,
        z + 0.139,
        Math.max(0.275, dx * leaves - 0.476),
        0.032,
        0.073,
    );
};
