import {buildRainPipe, buildCondenser, buildPlinth} from './apartments/fixtures.js';
import {wallFinish, wallStyle, buildElevation} from './apartments/walls.js';
import {buildLowRiseBalcony} from './low-rise-houses.js';

const steel = 0x5c_57_50;
const black = 0x29_2c_2e;

// a three-rail welded guard with alternating balusters and a second row on the returns
const guard = (builder, x, z, w, ink) => {
    const {box, metal} = builder;

    for (const [h, t] of [
        [0.139, 0.038],
        [0.761, 0.046],
        [0.978, 0.067],
    ]) {
        box(metal, ink, x, h, z, w + 0.007, t, 0.041);

        for (const s of [-1, 1]) {
            box(metal, ink, x + (w * 0.5 - 0.021) * s, h, z * 0.5, 0.047, t, z + 0.012);
        }
    }

    for (const s of [-1, 1]) {
        box(metal, ink, x + (w * 0.5 - 0.037) * s, 0.458, z, 0.064, 1.061, 0.062);
    }

    builder.level(169);
    const n = Math.round(w / 0.174);

    for (let i = 1; i < n; i++) {
        const u = x + w * (i / n - 0.5);
        box(metal, ink, u, 0.493, z, 0.026, 0.938, 0.026);

        if (i % 3 === 0) {
            box(metal, ink, u, 0.867, z + 0.023, 0.113, 0.113, 0.034, 0, 0, 0.785);
        }
    }

    for (let i = 0; i < 5; i++) {
        for (const s of [-1, 1]) {
            box(
                metal,
                ink,
                x + (w * 0.5 - 0.022) * s,
                0.493,
                (z * (i + 1)) / 6,
                0.026,
                0.924,
                0.027,
            );
        }
    }

    builder.level();
};

export const buildClassicBay = (
    builder,
    x,
    floor,
    step,
    w,
    closed,
    salt,
    light,
    weathered = false,
) => {
    const {box, metal, matte} = builder;
    const depth = weathered ? 1.014 : 0.952;

    builder.pose(x, floor, 0.061, 0, () => {
        if (closed) {
            buildLowRiseBalcony(builder, w, step, closed === 2 ? 1 : 0, salt);
        } else {
            guard(builder, 0, depth, w, weathered ? 0x54_4e_47 : black);
            const side = salt > 0.548 ? 0.43 : -0.43;

            box(
                metal,
                salt > 0.78 ? 0x63_43_33 : 0xbd_b9_ae,
                side,
                0.731,
                0.164,
                0.717,
                1.581,
                0.089,
            );

            box(builder.glass, 0x42_3e_37, side, 1.141, 0.225, 0.632, 0.731, 0.056);
        }

        box(builder.concrete, light, 0, -0.013, depth * 0.486, w + 0.227, 0.196, depth + 0.104);
        box(matte, light, 0, -0.157, depth * 0.447, w + 0.089, 0.115, depth * 0.977);
        box(metal, steel, 0, 0.082, depth * 0.479, w + 0.243, 0.037, depth + 0.154);
        builder.level(144);

        for (const s of [-1, 1]) {
            const u = s * (w * 0.5 - 0.257);

            builder.rod(
                builder.plaster,
                light,
                [u, -0.381, 0.114],
                [u, -0.133, depth - 0.106],
                0.182,
                0.157,
            );
        }

        builder.level();
    });
};

export const buildClassicalFacade = (builder, w, n, settings) => {
    const {
        levels = 4,
        base,
        dy = 3.24,
        wall,
        edge,
        low = 0x95_83_73,
        paint = wall,
        major = [],
        shell = [],
        tile = wallFinish.render,
        seed = 0.417,
        aperture = 1.816,
        height = 1.867,
        full = true,
        brick = false,
        aged = false,
    } = settings;

    const {box, metal, matte} = builder;
    const top = base + dy * levels;
    const step = w / n;
    const at = i => w * ((i + 0.5) / n - 0.5);
    const light = paint;

    const face = (x, width, count, lo, h, rows, open, shade, salt, kind = wallStyle.classical) => {
        buildElevation(builder, {
            w: width,
            n: count,
            base: lo,
            h,
            rows,
            width: open,
            height,
            x,
            z: 0.039,
            tile,
            kind,
            color: shade,
            seed: salt,
        });
    };

    if (full) {
        buildPlinth(builder, w, 0.074, 0.888, -1.051, low);
        face(0, w, n, 0.884, base - 0.884, 1, aperture, wall, seed * 0.333);
    }

    face(0, w, n, base, dy, levels - 1, aperture, wall, seed);
    face(0, w, n, top - dy, dy, 1, aperture, paint, seed + 0.776);

    const turn = (h, t, d, col, lip = 0) =>
        box(builder.plaster, col, 0, h, d * 0.5 - 0.016, w + lip, t, d);

    const ledge = top - dy;

    if (!brick) {
        turn(base - 0.269, 0.274, 0.122, edge, 0.142);
        turn(base - 0.016, 0.111, 0.319, light, 0.114);
        turn(ledge - 0.062, 0.164, 0.137, edge, 0.124);
        turn(ledge + 0.069, 0.095, 0.236, light, 0.253);
    }

    turn(top + 0.337, 0.837, 0.216, paint, 0.067);
    turn(top + 0.549, 0.157, 0.368, edge, 0.203);
    turn(top + 0.721, 0.176, 0.541, light, 0.521);
    box(metal, steel, 0, top + 0.827, 0.261, w + 0.738, 0.064, 0.747);
    box(metal, steel, 0, top + 1.481, -0.042, w + 0.11, 0.026, 0.034);
    box(metal, steel, 0, top + 1.09, -0.042, w + 0.067, 0.028, 0.034);
    const fences = Math.ceil(w / 2.39);

    for (let i = 0; i <= fences; i++) {
        box(metal, steel, w * (i / fences - 0.5), top + 1.137, -0.052, 0.036, 0.778, 0.035);
    }

    for (let k = 0; k < major.length; k++) {
        const i = major[k],
            x = at(i);

        for (const s of [-1, 1]) {
            const u = x + s * (step * 0.5 - 0.041);

            if (!brick) {
                box(
                    builder.plaster,
                    edge,
                    u,
                    (base + ledge) * 0.5,
                    0.081,
                    0.294,
                    dy * (levels - 1),
                    0.174,
                );

                box(
                    builder.plaster,
                    light,
                    u,
                    (base + ledge) * 0.5,
                    0.178,
                    0.177,
                    dy * (levels - 1) - 0.059,
                    0.071,
                );

                box(builder.plaster, light, u, ledge - 0.327, 0.165, 0.413, 0.317, 0.194);
            }
        }

        for (let j = 1; j < levels; j++) {
            const index = shell[k]?.[j - 1] ?? 0;

            buildClassicBay(
                builder,
                x,
                base + j * dy,
                dy,
                Math.min(2.487, step * 0.777),
                index,
                (0.718 + i * 0.217 + j * 0.438) % 1,
                edge,
                aged,
            );
        }
    }

    for (let i = 0; i < n; i++) {
        const u = at(i);
        const t = Math.sin(seed * 5 + i * 2.347);

        if (t < -0.642 && !major.includes(i) && step > 3.025) {
            buildCondenser(
                builder,
                u - step * 0.319,
                base + 0.871,
                0.125,
                t < -0.73 ? -1 : 1,
                0.757,
            );
        }
    }

    builder.level(197);

    if (!brick) {
        for (let i = 0; i < n; i++) {
            const u = at(i);
            const x = u + step * 0.5;

            if (i + 1 < n) {
                const bw = Math.min(1.079, step - aperture - 0.569);
                box(builder.plaster, light, x, ledge + 1.639, 0.054, bw, 2.185, 0.104);
                box(builder.matte, wall, x, ledge + 1.639, 0.109, bw - 0.171, 2.051, 0.039);
            }

            box(builder.plaster, edge, u, ledge + 2.724, 0.087, aperture + 0.297, 0.169, 0.131);
            box(matte, light, u, ledge + 2.844, 0.164, aperture + 0.456, 0.104, 0.246);

            for (const s of [-1, 1]) {
                box(
                    matte,
                    edge,
                    u + s * (aperture * 0.5 + 0.055),
                    ledge + 1.68,
                    0.081,
                    0.107,
                    1.978,
                    0.13,
                );
            }
        }

        for (let i = 0; i < levels * 6; i++) {
            const v = base + (dy * i) / 6;

            if (i % 6 === 1 || i % 6 === 5) {
                box(metal, low, 0, v, 0.051, w, 0.017, 0.024);
            } else {
                for (let j = 0; j < n - 1; j++) {
                    box(
                        metal,
                        low,
                        at(j) + step * 0.5,
                        v,
                        0.055,
                        step - aperture - 0.14,
                        0.015,
                        0.029,
                    );
                }
            }
        }
    }

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < levels; j++) {
            const y = base + j * dy + 0.692;
            box(metal, 0xb5_b0_a7, at(i), y, 0.127, aperture + 0.224, 0.057, 0.168, 0, 0.083);
        }
    }

    builder.level();

    for (let i = 1; i < n; i += 5) {
        buildRainPipe(builder, at(i) - step * 0.5, top + 0.832, 0.281);
    }
};
