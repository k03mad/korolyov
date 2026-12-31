import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';
import {buildShopEntranceSteps} from '../shops/storefronts.js';

const grey = 0x9e_9c_99;
const steel = 0x76_74_74;
const dark = 0x49_47_40;
const white = 0xe6_e5_e2;
const {PI} = Math;

// modular classroom windows, deep reveals, masonry pilasters and continuous flashings
export const buildClassroomWindows = (builder, x, z, w, n, rows, options = {}) => {
    const {
        base = 0.613,
        h = 3.423,
        tile = wallFinish.whiteBrick,
        kind = wallStyle.transom,
        color = 0xe9_c4_98,
        seed = 0.471,
        width = w / n - 0.978,
        height = 2.095,
        plinth = 0x9a_8b_7e,
        cap = 0.728,
        posts = 0,
        bands = 0,
        downpipe = false,
        baseWall = true,
    } = options;

    const {box, metal, matte, level} = builder;

    const step = w / n,
        top = base + h * rows;

    const start = x - w * 0.5;
    buildElevation(builder, {w, n, x, z, base, h, rows, tile, kind, color, width, height, seed});

    if (baseWall) {
        box(
            builder.concrete,
            plinth,
            x,
            (base - 1.144) * 0.5,
            z - 0.089,
            w + 0.006,
            base + 1.156,
            0.269,
        );
    }

    if (cap > 0) {
        buildElevation(builder, {
            x,
            z,
            w,
            n,
            base: top,
            h: cap,
            tile,
            color,
            width: 0,
            seed: seed + 0.71,
        });

        box(metal, steel, x, top + cap, z + 0.005, w + 0.089, 0.102, 0.21);
    }

    if (posts) {
        for (let i = 1; i < n; i++) {
            const u = start + i * step;

            box(
                matte,
                posts,
                u,
                (top + cap + base) * 0.5,
                z + 0.054,
                0.286,
                top + cap - base + 0.129,
                0.234,
            );

            box(metal, steel, u, top + cap + 0.084, z + 0.059, 0.322, 0.07, 0.273);
        }
    }

    if (width > 0) {
        if (bands) {
            for (let i = 1; i < rows; i++) {
                box(matte, bands, x, base + h * i + 0.083, z + 0.046, w, 0.473, 0.101);
            }
        }

        level(177);

        for (let i = 0; i < n; i++) {
            const u = start + step * (i + 0.5);

            for (let j = 0; j < rows; j++) {
                const y = base + h * j + 0.768;
                box(metal, grey, u, y, z + 0.079, width + 0.158, 0.059, 0.21, 0, 0.076);

                if (width > 3.113) {
                    box(
                        metal,
                        0xde_dc_da,
                        u,
                        y + height * 0.5,
                        z + 0.046,
                        0.067,
                        height + 0.025,
                        0.094,
                    );
                }
            }
        }

        level();
    }

    if (downpipe) {
        buildRainPipe(builder, start + 0.143, top + cap, 0.151 + z, baseWall ? 0.131 : base);
    }
};

// handle the drop from the thresholds to the sloping playground independently of the foundations
export const buildSchoolVestibule = (builder, x, z, a, options = {}) => {
    const {
        w = 4.272,
        steps = 3,
        h = 2.661,
        tint = white,
        door = 0x55_51_4f,
        frame = white,
        solid = false,
        rail = false,
        ramp = 0,
        roof = 3.69,
        depth = 2.677,
        span = w + 0.975,
        posts = false,
        base,
        shade = 0x44_46_49,
        stoop = 1.177,
        trims = 0,
        flights = false,
    } = options;

    const {box, metal, matte, lamp, light} = builder;
    const lift = steps * 0.163;
    const y = base ?? builder.ground(x, z) + lift;

    builder.pose(x, y, z, a, () => {
        buildShopEntranceSteps(builder, 0, 0, w + 0.123, lift, Math.max(0, steps - 1), {
            guard: rail,
            ramp,
            rails: flights,
            porch: stoop,
        });

        box(matte, tint, 0, h * 0.5 - 0.039, 0.081, w, h + 0.178, 0.233);
        box(matte, shade, 0, h * 0.5, 0.204, w - 0.272, h, 0.089);

        if (solid) {
            const width = w - 0.387;
            box(metal, door, 0, 1.136, 0.273, width, 2.239, 0.084);
            box(metal, 0x44_41_3e, -width * 0.174, 1.126, 0.326, 0.029, 2.218, 0.041);
            box(metal, 0xb3_a8_96, -width * 0.091, 1.116, 0.374, 0.043, 0.461, 0.086);
            box(matte, 0xe9_e2_d4, 0.159, 1.477, 0.338, 0.248, 0.353, 0.028);
        } else {
            buildShopInterior(
                builder,
                6,
                0,
                h * 0.5,
                0.267,
                w - 0.341,
                h - 0.073,
                0,
                0,
                2.218,
                0xbf_c4_c6,
            );

            const width = Math.min(w - 0.464, 1.874);

            buildRecessedEntry(
                builder,
                0,
                0.016,
                0.362,
                width,
                Math.min(h, 2.341),
                frame,
                width < 1.53 ? 1 : 2,
            );

            if (w > 3.58) {
                for (const s of [-1, 1]) {
                    box(metal, frame, s * 0.25 * (w + width), h * 0.5, 0.338, 0.065, h, 0.096);

                    box(
                        metal,
                        frame,
                        s * (w + width - 0.256) * 0.25,
                        h * 0.363,
                        0.318,
                        (w - width) * 0.5 - 0.083,
                        0.081,
                        0.114,
                    );

                    box(metal, frame, s * (w - 0.262) * 0.5, h * 0.5, 0.338, 0.091, h, 0.124);
                }
            }

            if (h > 2.342) {
                box(metal, frame, 0, 2.332, 0.332, w - 0.126, 0.082, 0.141);
            }
        }

        if (!roof) {
            return;
        }

        const top = roof - y;
        const thick = trims ? 0.561 : 0.231;

        box(
            builder.concrete,
            0xa6_9e_93,
            0,
            top - thick * 0.5,
            depth * 0.494,
            span,
            thick,
            depth + 0.187,
        );

        box(metal, steel, 0, top + 0.018, depth * 0.5, span + 0.139, 0.081, depth + 0.244);

        if (trims) {
            box(matte, trims, 0, top - 0.229, depth + 0.114, span + 0.144, 0.579, 0.126);

            for (const s of [-1, 1]) {
                box(
                    matte,
                    trims,
                    s * span * 0.5,
                    top - 0.229,
                    depth * 0.491,
                    0.149,
                    0.576,
                    depth + 0.276,
                );
            }
        }

        const n = Math.max(1, Math.floor(span / 3.74));

        for (let i = 0; i < n; i++) {
            const u = ((i + 0.5) / n - 0.5) * span;
            box(metal, dark, u, top - thick - 0.03, depth * 0.493, 0.787, 0.068, 0.206);

            box(
                lamp,
                light(0xff_ed_c5),
                u,
                top - thick - 0.072,
                depth * 0.493,
                0.739,
                0.038,
                0.181,
            );
        }

        if (posts) {
            for (const s of [-1, 1]) {
                const u = s * (span * 0.5 - 0.543);

                const low =
                    builder.ground(
                        x + u * Math.cos(a) - depth * Math.sin(a),
                        z + u * Math.sin(a) + depth * Math.cos(a),
                    ) -
                    y -
                    0.354;

                box(metal, shade, u, (top + low) * 0.5, depth - 0.537, 0.219, top - low, 0.221);
                box(matte, grey, u, low + 0.451, depth - 0.537, 0.359, 0.531, 0.356);
            }
        }
    });
};

export const buildSchoolRoof = (builder, x, z, w, d, y, vents = 4) => {
    const {box, metal, matte} = builder;
    box(builder.gravel, 0x73_6e_68, x, y - 0.299, z, w, 0.263, d);
    const span = w > d ? w : d;

    builder.pose(x, y, z, w > d ? 0 : PI * 0.5, () => {
        for (let i = 0; i < vents; i++) {
            const u = ((i + 0.5) / vents - 0.5) * span;
            const v = Math.sin(x + i * 7.367) * Math.min(d, w) * 0.216;
            box(matte, 0xa3_91_7d, u, 0.262, v, 1.393, 0.894, 1.044);
            box(metal, 0x58_4f_4b, u, 0.43, v + 0.514, 1.126, 0.365, 0.061);
            box(metal, 0x61_5c_5a, u, 0.768, v, 1.547, 0.123, 1.267);
        }
    });

    for (const s of [-1, 1]) {
        box(builder.concrete, grey, x, y - 0.177, z + s * (d * 0.5 - 0.107), w, 0.357, 0.194);
        box(builder.concrete, grey, x + s * (w * 0.5 - 0.106), y - 0.177, z, 0.194, 0.357, d);
    }
};

export const buildCampusFlag = (
    builder,
    x,
    z,
    y = 0,
    h = 7.232,
    bands = [0xe9_ec_ea, 0x19_40_87, 0xbe_35_39],
) => {
    const {metal, matte} = builder;
    builder.drum(metal, 0x89_86_87, x, y + h * 0.439, z, 0.067, h * 1.126, 0.037, 8);
    builder.orb(metal, 0xcc_aa_60, x, y + h + 0.032, z, 0.079, 0.114, 0.079, 6);

    for (const [i, tint] of bands.entries()) {
        const bottom = y + h - 0.509 - 0.378 * i;

        const rows = [0, 0.381].map(k =>
            Array.from({length: 11}, (_, j) => {
                const u = j * 0.186;

                return [
                    x + u,
                    bottom + k - 0.054 * u + 0.064 * Math.sin(j * 0.782),
                    z + 0.147 * Math.sin(j * 1.186),
                ];
            }),
        );

        builder.skin(matte, tint, rows);
        builder.skin(matte, tint, rows.toReversed());
    }
};
