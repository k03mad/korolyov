import {buildCondenser, buildPlinth} from './fixtures.js';
import {buildElevation, wallFinish, wallStyle} from './walls.js';

const cement = 0x9c_98_8e;
const zinc = 0x96_94_93;
const handrail = 0x63_59_52;

// the projecting slab edge and the window frame are separate on a glazed loggia
export const openBay = (builder, w, h, paint, seed, length, shade) => {
    const {box, metal, matte, level} = builder;
    const side = Math.sin(seed * 632.437) > 0.24 ? 1 : -1;
    const x = (w * 0.5 - 0.912) * side;

    buildElevation(builder, {
        w,
        h,
        seed,
        z: -length,
        width: 2.713,
        height: 1.393,
        tile: wallFinish.painted,
        color: shade,
    });

    box(matte, 0x89_75_66, x, 1.116, -length + 0.019, 0.887, 2.184, 0.048);
    box(metal, 0x59_4e_43, x, 1.524, -length + 0.06, 0.764, 1.267, 0.067);
    box(matte, 0x3c_47_4d, x, 1.52, -length + 0.102, 0.677, 1.198, 0.011);
    box(matte, cement, 0, 0.054, -length * 0.5, w + 0.128, 0.171, length + 0.161);
    const gap = 0.103;
    const rusty = side > 0 ? 0x82_76_6c : 0x9e_8a_7b;
    const decorative = Math.sin(seed * 1011) > 0.435;
    box(metal, handrail, 0, 1.079, -0.075, w, 0.047, 0.061);
    box(metal, handrail, 0, 0.218, -0.097, w, 0.053, 0.051);

    for (const s of [-1, 0, 1]) {
        box(metal, handrail, s * w * 0.476, 0.561, -0.098, 0.041, 1.049, 0.054);
    }

    const span = w * 0.524;

    if (decorative) {
        box(metal, rusty, -w * 0.185 * side, 0.564, -0.061, span, 0.704, 0.053);
    } else {
        box(matte, paint, -w * 0.207 * side, 0.506, -0.052, span, 0.675, 0.123);
        box(metal, zinc, -w * 0.207 * side, 0.874, -0.041, span + 0.066, 0.067, 0.16);
    }

    level(213);
    const n = Math.floor((w * 0.5) / gap);

    for (let i = 0; i < n; i++) {
        const u = w * (0.067 + (0.433 * i) / n) * side;
        box(metal, handrail, u, 0.583, -0.074, 0.022, 0.87, 0.024);
    }

    if (decorative) {
        for (let i = 0; i < 9; i++) {
            const u = (-0.414 + 0.058 * i) * w * side;
            box(metal, 0x61_56_51, u, 0.546, -0.027, 0.023, 0.651, 0.036);
        }
    }

    for (const s of [-1, 1]) {
        box(metal, zinc, s * w * 0.354, 0.646, -0.084, 0.033, 1.088, 0.044);
    }

    level();
};

export const buildRibbonBalconies = (builder, options) => {
    const {
        w,
        count,
        h,
        base,
        rows,
        top,
        seed,
        paint,
        interior,
        trim = cement,
        side = 1,
        depth = 1.214,
        raw = [],
        air = [],
        tile = wallFinish.squares,
        ground = 0x89_85_7a,
        window = 3.923,
        service,
        frames = wallStyle.ribbon,
        balustrade = 0xb9_af_a1,
    } = options;

    const {box, metal, matte, concrete, pose, level} = builder;
    const full = w / count;
    const start = base + h;
    const crown = base + rows * h;
    const extra = top - crown;
    buildPlinth(builder, w, -0.013, base, -0.932, ground);

    for (let i = 0; i < count; i++) {
        const id = side > 0 ? i : count - 1 - i;
        const u = (i + 0.5) * full - w * 0.5;
        const rand = seed + i * 0.36514;
        const voids = raw[id] || [];
        const airRows = air[id] || [];

        pose(u, 0, 0, 0, () => {
            if (!service?.(id, u, full, rand)) {
                buildElevation(builder, {
                    w: full,
                    seed: rand,
                    h,
                    base,
                    z: -0.119,
                    tile,
                    width: window,
                    height: 1.479,
                    color: paint,
                });

                if (window > 0) {
                    box(
                        metal,
                        zinc,
                        0,
                        base + 0.773,
                        -0.015,
                        window + 0.211,
                        0.069,
                        0.271,
                        0,
                        0.059,
                    );
                }
            }

            const topLip = voids.includes(rows);

            const shared = {
                h,
                seed: rand,
                tile,
                color: paint,
                w: full,
                z: -0.035,
                kind: frames,
                width: full - 0.253,
                height: h - 1.153,
                course: u - full * 0.5,
            };

            if (extra > 0.011 && !topLip) {
                buildElevation(builder, {
                    w: full,
                    h: extra + 0.053,
                    seed: rand,
                    z: -depth,
                    base: crown - 0.027,
                    width: 0,
                    tile: wallFinish.painted,
                    color: interior,
                });

                box(matte, cement, 0, crown + 0.04, -depth * 0.483, full, 0.154, depth + 0.093);
            }

            let last = 1;

            for (const row of [...voids, rows]) {
                if (row > last) {
                    buildElevation(builder, {
                        ...shared,
                        base: base + h * last,
                        rows: row - last,
                        seed: rand + last * 0.2771,
                    });
                }

                if (row >= rows) {
                    break;
                }

                pose(0, base + h * row, 0, 0, () =>
                    openBay(builder, full, h, balustrade, rand + row * 0.1268, depth, interior),
                );

                last = row + 1;
            }

            if (topLip && extra > 0) {
                box(matte, cement, 0, crown + extra * 0.5, -0.076, full, extra, 0.225);
            }

            for (const [j, k] of airRows) {
                buildCondenser(
                    builder,
                    k * (full * 0.5 - 0.68),
                    base + h * j + 0.502,
                    0.035,
                    -k,
                    0.765,
                );
            }
        });
    }

    const cap = top - start;

    for (let i = 0; i <= count; i++) {
        const x = (i / count - 0.5) * w;

        box(
            concrete,
            trim,
            x,
            top - cap * 0.5,
            -depth * 0.5 + 0.087,
            0.154,
            cap + 0.093,
            depth + 0.215,
        );

        box(matte, 0x97_94_8a, x, base + h * 0.5, -0.069, 0.184, h + 0.039, 0.179);
    }

    box(matte, trim, 0, start - 0.051, -0.047, w + 0.083, 0.231, 0.361);
    box(matte, 0x85_75_6a, 0, top - 0.074, -depth * 0.424, w + 0.096, 0.176, depth * 1.164);
    level(316);

    for (let j = 1; j <= rows; j++) {
        const y = base + h * j;
        box(matte, trim, 0, y + 0.021, -0.077, w + 0.151, 0.124, 0.311);
        box(metal, j % 5 === 1 ? handrail : zinc, 0, y + 0.037, 0.092, w + 0.096, 0.054, 0.072);
    }

    level();
};
