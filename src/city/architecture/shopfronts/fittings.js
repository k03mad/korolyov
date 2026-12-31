import {buildArcadeShell} from './arcade.js';

const gun = 0x5c_5b_5c;
const iron = 0x3c_40_41;
const alloy = 0x9a_9b_97;

// a surveyed footprint in a north-aligned frame at the centre of its block
export const buildShopShell = (builder, building, front, wall, trim, top = building.height) => {
    const ring = building.loops[0];
    const loop = [];

    for (let i = 0; i < ring.length; i += 2) {
        loop.push([ring[i] * 0.1 - building.x, ring[i + 1] * 0.1 - building.z]);
    }

    buildArcadeShell(builder, loop, top, wall, front, trim);
};

// composite sheets and a slightly recessed gasket between them
export const buildCladdingSheets = (
    builder,
    tint,
    x,
    z,
    w,
    y,
    h,
    dx = 1.189,
    dy = 1.042,
    edge = gun,
) => {
    builder.box(builder.metal, tint, x, y + h * 0.5, z - 0.054, w, h, 0.108);
    builder.level(188);
    const n = Math.max(1, Math.round(w / dx));
    const m = Math.max(1, Math.round(h / dy));

    for (let i = 1; i < n; i++) {
        builder.box(
            builder.metal,
            edge,
            x + w * (i / n - 0.5),
            y + h * 0.5,
            z + 0.014,
            0.013,
            h,
            0.018,
        );
    }

    for (let j = 1; j < m; j++) {
        builder.box(builder.metal, edge, x, y + (j * h) / m, z + 0.014, w, 0.014, 0.017);
    }

    builder.level();
};

export const buildShutter = (builder, x, z, w, base, h = 2.614, tint = iron, roll = false) => {
    const {box, metal, matte} = builder;
    const mid = base + h * 0.5;
    box(metal, gun, x, mid, z, w + 0.117, h + 0.068, 0.096);
    box(metal, tint, x, mid, z + 0.066, w, h, 0.051);
    builder.level(174);

    if (roll) {
        const n = Math.round(h / 0.116);

        for (let i = 1; i < n; i++) {
            box(metal, alloy, x, base + (h * i) / n, z + 0.107, w, 0.012, 0.033);
        }

        box(metal, gun, x, base + h + 0.033, z + 0.203, w + 0.17, 0.219, 0.376);
    } else {
        box(matte, 0x35_31_2e, x + w * 0.35, base + 1.01, z + 0.094, 0.056, 0.221, 0.047);
        box(metal, alloy, x + w * 0.314, base + 1.072, z + 0.134, 0.162, 0.024, 0.044);

        for (let i = 0; i < 3; i++) {
            box(
                metal,
                gun,
                x - w * 0.47,
                base + 0.415 + (h * 0.5 - 0.396) * i,
                z + 0.095,
                0.037,
                0.179,
                0.039,
            );
        }
    }

    box(metal, alloy, x, base + 0.032, z + 0.079, w + 0.153, 0.093, 0.379);
    builder.level();
};

export const buildShopRails = (builder, x, u, y, h, z, trim = iron, n = 4) => {
    const {rod, metal} = builder;

    for (let i = 0; i <= n; i++) {
        const v = x + (i * (u - x)) / n;
        const k = y + (i * (h - y)) / n;
        rod(metal, trim, [v, k, z], [v, k + 0.92, z], 0.05, 0.049);

        if (i === n) {
            continue;
        }

        for (const dy of [0.4, 0.911]) {
            rod(
                metal,
                trim,
                [v, k + dy, z],
                [x + ((i + 1) * (u - x)) / n, y + ((i + 1) * (h - y)) / n + dy, z],
                0.051,
            );
        }
    }
};

export const buildBladeSign = (builder, x, y, z, w, h, color, face) => {
    const {box, metal, pose} = builder;

    for (const s of [-1, 1]) {
        box(metal, iron, x, y + h * 0.326 * s, z + 0.147, 0.061, 0.079, 0.341);
    }

    box(metal, color, x, y, z + w * 0.5 + 0.231, 0.174, h + 0.052, w + 0.058);

    for (const d of [-1, 1]) {
        pose(x + 0.094 * d, y, z + w * 0.5 + 0.231, -Math.PI * 0.5 * d, () => face(w, h));
    }
};

export const buildArchedAwning = (builder, x, y, w, d, h, color) => {
    const trim = 0x44_42_43;
    const n = 14;

    const curve = (z, k) =>
        Array.from({length: n + 1}, (_, i) => {
            const u = (i * 2) / n - 1;
            return [x + u * w * 0.5, y + h * (1 - u * u) + k, z];
        });

    const edge = curve(d, 0);
    builder.skin(builder.metal, color, [curve(0.186, 0), edge], true);
    builder.line(builder.metal, trim, edge, 0.067, 0.078, 6);
    builder.skin(builder.matte, color, [edge.map(([a, , v]) => [a, y - 0.083, v]), edge], true);
    builder.level(208);

    for (const s of [-1, 1]) {
        const u = x + w * s * 0.499;
        builder.rod(builder.metal, trim, [u, y, 0.14], [u, y, d], 0.062);
        builder.rod(builder.metal, trim, [u, y - 0.841, 0.144], [u, y, d - 0.341], 0.043);
    }

    builder.level();
};
