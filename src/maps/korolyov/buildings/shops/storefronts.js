import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';
import {handDisplay} from '../../../../city/shops/window-displays.js';
import {buildBankWindowPoster} from '../../streets/prospekt-korolyova/arcades/arcade-bank.js';
import {getSteppedShopFootprint} from '../../streets/prospekt-korolyova/residential/stepped-block-shops.js';

const white = 0xeb_ea_e5;
const stone = 0x91_91_8b;
const zinc = 0xb3_b6_b7;
const iron = 0x52_4c_48;
const bright = 0xef_f4_f4;

// railings have level ends at the landing and a continuous handrail along the incline
const rail = (builder, u, v, z, y, lift, edge = true) => {
    const n = Math.ceil(Math.abs(v - u) / 1.712);

    for (const height of [0.526, 0.918]) {
        const a = y + height;
        builder.rod(builder.metal, zinc, [u, a, z], [v, a - lift, z], 0.05, 0.05, 6);

        if (edge) {
            builder.rod(builder.metal, zinc, [u - 0.417, a, z], [u, a, z], 0.05, 0.05, 6);
        }
    }

    for (let i = 0; i <= n; i++) {
        builder.box(
            builder.metal,
            zinc,
            u + (i * (v - u)) / n,
            y + 0.452 - (lift * i) / n,
            z,
            0.061,
            0.975,
            0.061,
        );
    }
};

export const buildShopEntranceSteps = (
    builder,
    x,
    y,
    w,
    rise,
    count,
    {red = false, ramp = 0, porch = 0.91, guard = false, rails = false} = {},
) => {
    const {box, metal, matte} = builder;
    const stairs = builder.concrete;
    const tint = red ? 0x95_46_3b : 0x9a_92_8c;
    const step = 0.312;
    const end = porch + count * step;

    box(
        stairs,
        tint,
        x,
        y - rise * 0.5 - 0.132,
        porch * 0.5 + 0.112,
        w,
        rise + 0.261,
        porch + 0.163,
    );

    for (let j = 0; j < count; j++) {
        const h = y - (rise * (j + 1)) / (count + 1);

        const span = w + 0.112 * (j + 1),
            z = porch + (j + 0.5) * step + 0.125;

        const high = (rise * (count - j)) / (count + 1) + 0.217;
        box(stairs, tint, x, h - high * 0.5, z, span, high, step + 0.026);
        box(metal, red ? 0xb3_53_36 : stone, x, h - 0.019, z + 0.146, span + 0.018, 0.062, 0.047);
    }

    if (rails) {
        const u = x + w * 0.272;

        for (const s of [-1, 1]) {
            const k = u + s * 0.367;

            builder.rod(
                metal,
                iron,
                [k, y + 0.054, porch + 0.011],
                [k, y - rise + 0.017, end + 0.372],
                0.183,
                0.052,
            );

            for (const d of [-1, 1]) {
                builder.rod(
                    metal,
                    0x6a_65_61,
                    [k + d * 0.079, y + 0.072, porch + 0.011],
                    [k + d * 0.079, y - rise + 0.037, end + 0.372],
                    0.034,
                    0.081,
                );
            }
        }
    }

    if (ramp) {
        // accessibility ramp parallel to the shopfront
        const l = Math.max(2.85, Math.abs(ramp));

        const side = ramp < 0 ? -1 : 1,
            sign = side > 0 ? 0 : Math.PI;

        builder.pose(x + side * (w * 0.5 - 0.083), y, porch * 0.5 + 0.155, sign, () => {
            const depth = Math.max(1.091, porch - 0.162);
            const slope = Math.atan2(rise, l);

            box(
                stairs,
                tint,
                l * 0.5,
                -rise - 0.043,
                0,
                Math.hypot(l, rise),
                rise + 0.077,
                depth,
                0,
                0,
                -slope,
            );

            for (const s of [-1, 1]) {
                const v = depth * 0.47 * s;
                rail(builder, 0, l, v, 0.016, rise);

                box(
                    matte,
                    0x80_7d_72,
                    l * 0.5,
                    0.047 - rise * 0.5,
                    v,
                    Math.hypot(l, rise),
                    0.144,
                    0.101,
                    0,
                    0,
                    -slope,
                );
            }
        });
    }

    if (guard) {
        for (const s of [-1, 1]) {
            const u = x + s * (w * 0.5 - 0.1);

            builder.line(
                metal,
                zinc,
                [
                    [u, y, 0.411],
                    [u, y + 0.937, 0.411],
                    [u, y + 0.937, porch + 0.083],
                    [u, y + 0.94 - rise, end + 0.416],
                    [u, y - rise, end + 0.416],
                ],
                0.058,
                0.056,
                6,
            );

            box(metal, zinc, u, y + 0.476, porch + 0.087, 0.059, 0.958, 0.053);
        }
    }
};

// all dimensions are in the local frame of the glass, facing the street
export const buildShopWindowDisplay = (builder, sign, w, options = {}) => {
    const {
        id = 6,
        y = 0.31,
        top = 3.649,
        rise = 0.38,
        frame = white,
        sill = 0.225,
        plinth = stone,
        tone = 0xd4_d3_d2,
        paint = 0x58_58_56,
        depth = 0.436,
        plate,
        labels = [],
        size = 1.142,
        awning = 4.702,
        ink = white,
        poster = -1,
        blind = false,
        inset = 0,
        flats = 1,
        crystal = false,
        lampTint = 0xff_ed_d7,
    } = options;

    const {box, metal, matte, level} = builder;
    const {center, entrance, count, n, k} = getSteppedShopFootprint(options, w);
    const glazed = w - 2 * inset;
    const dx = glazed / n;
    const details = handDisplay(builder);

    box(
        matte,
        crystal ? 0x2a_36_42 : tone,
        0,
        (awning - 2.013) * 0.5,
        -0.028,
        w - 0.011,
        awning + 2.013,
        0.11,
    );

    const bottom = y + sill,
        h = top - bottom;

    const width = glazed / Math.ceil(glazed / (6.215 * flats));
    box(builder.concrete, plinth, 0, (bottom - 2.032) * 0.5, 0.098, w, bottom + 2.051, 0.108);
    box(metal, frame, 0, bottom, 0.156, w, 0.072, 0.191);
    box(metal, frame, 0, top, 0.16, w, 0.078, 0.204);

    for (let a = 0; a < glazed - 0.01; a += width) {
        buildShopInterior(
            builder,
            id,
            width * 0.5 - glazed * 0.5 + a,
            (bottom + top) * 0.5,
            0.079,
            width + 0.009,
            h,
            0,
            0,
            crystal ? 2.387 : 1.817,
            tone,
        );
    }

    if (awning > top + 0.055) {
        box(metal, paint, 0, (top + awning) * 0.5, depth * 0.5, w, awning - top, depth);
        box(metal, iron, 0, awning, depth * 0.5, w + 0.053, 0.065, depth + 0.093);

        box(
            matte,
            crystal ? 0x9c_9b_9b : stone,
            0,
            top + 0.035,
            depth * 0.5,
            w,
            0.068,
            depth + 0.048,
        );

        const textHeight = (top + awning) * 0.5;

        const draw = (name, x, drawWidth, tint = ink, tall = 0.517) => {
            if (typeof name === 'string') {
                buildChannelLetters(
                    builder,
                    name,
                    x,
                    textHeight,
                    depth + 0.063,
                    drawWidth,
                    tall,
                    tint,
                    iron,
                    0.112,
                );
            } else {
                sign(
                    name,
                    x,
                    textHeight,
                    depth + 0.113,
                    drawWidth,
                    Math.min(size, awning - top - 0.038),
                    0.057,
                );
            }
        };

        if (plate !== null && plate !== undefined) {
            draw(plate, 0, w - 0.111);
        }

        for (const args of labels) {
            draw(...args);
        }
    }

    const led = Math.max(2, Math.round(4.128 / dx));

    for (let j = 0; j <= n; j++) {
        const u = (j - n * 0.5) * dx;
        box(metal, frame, u, (top + bottom) * 0.5, 0.172, 0.074, h, 0.148);

        if (j === n) {
            continue;
        }

        const x = u + dx * 0.5;

        if (j % led === 0 && depth > 0.353) {
            box(
                builder.lamp,
                builder.light(lampTint),
                x,
                top - 0.026,
                depth * 0.514,
                0.529,
                0.046,
                0.179,
            );
        }

        if (!crystal) {
            box(metal, frame, x, top - 0.554, 0.163, dx, 0.063, 0.118);
        }

        if (j === k) {
            const high = Math.min(top - y - 0.085, 2.411);
            box(metal, frame, x, y + high * 0.5, 0.232, dx, high, 0.166);

            buildShopInterior(
                builder,
                id,
                x,
                y + high * 0.5,
                0.321,
                dx - 0.093,
                high - 0.17,
                0,
                0,
                1.97,
            );

            buildRecessedEntry(builder, x, y, 0.367, dx - 0.099, high, frame, dx < 1.46 ? 1 : 2);

            if (count || rise > 0.085) {
                buildShopEntranceSteps(builder, center, y, entrance, rise, count, options);
            }
        } else {
            level(184);

            if (blind) {
                for (let i = 0; i < 8; i++) {
                    const a = u + ((i + 0.5) * dx) / 8;

                    box(
                        matte,
                        (j + i) % 7 === 0 ? 0xb9_b5_b1 : 0xd9_d8_d1,
                        a,
                        bottom + h * 0.401,
                        0.117,
                        dx * 0.124,
                        h * 0.814,
                        0.018,
                        0.169,
                    );
                }
            }

            if (poster >= 0 && (j % 4 === 2 || (n < 5 && j === 0))) {
                const high = bottom + 0.397 * h;
                box(metal, bright, x, high, 0.226, 0.863, 1.19, 0.041);

                if (id === 6) {
                    buildBankWindowPoster(
                        builder,
                        (poster === 3 ? 2 : 0) + (Math.floor(j / 4) % 2),
                        x,
                        high,
                        0.253,
                        0.789,
                        1.117,
                    );
                } else {
                    details.poster(
                        poster === 1 && j % 8 === 6 ? 6 : poster,
                        x,
                        high,
                        0.253,
                        0.789,
                        1.117,
                    );
                }
            }

            level();
        }
    }

    if (inset > 0.01) {
        for (const s of [-1, 1]) {
            box(
                builder.plaster,
                paint,
                (w - inset) * 0.5 * s,
                (top + bottom) * 0.5,
                0.064,
                inset,
                h + 0.017,
                0.168,
            );
        }
    }
};
