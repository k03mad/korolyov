import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildWindowGuard} from '../../../../city/architecture/panel-house-details.js';
import {
    getHouse17FloorLevel,
    HOUSE17_BASE_HEIGHT,
    HOUSE17_FLOOR_HEIGHT as h,
    HOUSE17_EAVES,
    HOUSE17_ORIEL_SHOULDER,
    HOUSE17_ORIEL_NOSE,
    HOUSE17_ORIEL_DEPTH,
    getHouse17OrielOutline,
} from '../../streets/kaliningradskaya/house-17-2-plan.js';

const {PI} = Math;
export const OCHRE = 0xff_ed_ae;
export const LEMON = 0xff_e2_a2;
export const PORCELAIN = 0xee_ee_f1;
export const PLINTH = 0xd7_b8_8b;
export const MINT = 0xb6_d5_c6;
export const IRON = 0x5b_57_50;
export const CLAY = 0x80_33_30;
const trim = 0x61_38_2b;
const light = 0xe6_d7_bf;

// the cast panels wrap the end faces of the loggias. Each edge has its own glass normal
export const edgePose = (builder, [x, z], [u, v], draw) => {
    const w = Math.hypot(u - x, v - z);
    builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(v - z, u - x), () => draw(w));
};

export const skirting = (builder, x, w, z = 0, color = PLINTH, y = HOUSE17_BASE_HEIGHT) => {
    buildElevation(builder, {
        x,
        z,
        w,
        base: -0.922,
        h: y + 0.933,
        width: 0,
        tile: wallFinish.pebble,
        color,
    });

    builder.box(builder.matte, 0x92_7c_62, x, y - 0.02, z + 0.018, w + 0.016, 0.044, 0.069);
};

export const sheetWall = (
    builder,
    x,
    w,
    start,
    y,
    tile,
    color,
    seed = 0.257,
    z = 0,
    n = 1,
    kind = wallStyle.flat,
) => {
    buildElevation(builder, {
        x,
        w,
        z,
        base: start,
        h: y - start,
        width: 0,
        tile,
        color,
        seed,
        n,
        kind,
    });
};

export const plainTop = (builder, x, w, z, y, color = LEMON) => {
    sheetWall(
        builder,
        x,
        w,
        HOUSE17_EAVES,
        y,
        wallFinish.weathered,
        color,
        x * 0.611,
        z,
        Math.max(1, Math.round(w / 3.215)),
        wallStyle.precast,
    );

    builder.box(builder.matte, trim, x, y - 0.13, z + 0.016, w + 0.018, 0.283, 0.133);
    builder.box(builder.metal, 0x50_4b_44, x, y + 0.035, z + 0.059, w + 0.109, 0.073, 0.214);
};

// stairs behind the blind end wall get daylight from a tall painted strip of short windows
export const blindEnd = (builder, w, color, foundation, old = false, other = false) => {
    const {box, metal, matte} = builder;
    const y = HOUSE17_EAVES + 3.378;
    const n = 4;
    const d = w / n;
    skirting(builder, 0, w, 0, foundation, old ? 2.068 : HOUSE17_BASE_HEIGHT);

    for (let i = 0; i < n; i++) {
        const x = (i - 1.5) * d;

        for (let j = 0; j < 17; j++) {
            const worn =
                old && (j === 10 || j === 16 || j === 13)
                    ? i < 2 || j === 16
                    : old && j === 14 && i === 0;

            const peeled = old && j > 7 && Math.sin(i * 37 + j * 141) < -0.612;
            let tile;

            if (worn) {
                tile = wallFinish.tar;
            } else {
                tile = peeled ? wallFinish.flaking : wallFinish.weathered;
            }

            const tone = i === 3 && j < 3 ? 0xff_df_a1 : color;
            const start = !j && old ? 2.067 : getHouse17FloorLevel(j);

            sheetWall(
                builder,
                x,
                d,
                start,
                getHouse17FloorLevel(j + 1),
                tile,
                tone,
                j * 0.137 + i * 0.174,
                0,
                1,
                wallStyle.precast,
            );
        }

        if (i === 1 || i === 2) {
            const offset = x + (i === 2 ? -0.032 : 0.032);
            box(matte, 0x59_4e_43, offset, 26.01, 0.016, 0.024, 52.391, 0.018);
        }
    }

    plainTop(builder, 0, w, 0.002, y, color);
    const a = -0.207;
    const seam = (x, v, l, tint = IRON) => box(matte, tint, x, v, 0.039, l, 0.064, 0.071);
    const strip = 1.111;

    sheetWall(
        builder,
        a,
        strip,
        HOUSE17_BASE_HEIGHT + 0.14,
        HOUSE17_EAVES,
        wallFinish.render,
        0xff_fc_f4,
        0.132,
        0.029,
    );

    for (let i = 0; i < 17; i++) {
        const v = getHouse17FloorLevel(i) + 2.144;
        box(metal, 0x77_6b_5a, a, v, 0.086, 0.956, 0.641, 0.084);
        box(metal, 0xe6_e1_d4, a, v, 0.138, 0.843, 0.548, 0.058);
        box(builder.glass, other ? 0x37_48_4e : 0x42_45_42, a, v, 0.169, 0.728, 0.412, 0.035);
        box(metal, light, a, v - 0.282, 0.187, 1.003, 0.064, 0.195);

        if (i === 4 || i === 11) {
            box(matte, 0x62_5e_55, a, v + 0.365, 0.216, 0.974, 0.118, 0.398, 0, 0.196);
        }

        const patched = old && [3, 4, 8, 11, 13, 16].includes(i);
        builder.level(251);

        if (i) {
            seam(a, getHouse17FloorLevel(i), 1.121, patched ? IRON : 0xb1_a8_92);
        }

        if (patched) {
            seam(0, getHouse17FloorLevel(i), w, 0x61_5e_56);
        }

        if (!i || i > 2) {
            box(metal, other ? IRON : light, a, v, 0.202, 0.739, 0.038, 0.045);
        }

        builder.level();
    }

    for (const s of [-1, 1]) {
        const x = a + s * 0.878;
        box(matte, light, x, HOUSE17_EAVES + 0.141, 0.034, 0.516, 0.288, 0.076);
        let prev = [x, HOUSE17_EAVES + 0.216, 0.04];

        for (let j = 1; j <= 6; j++) {
            const ang = (PI * j) / 12;

            const next = [
                a + s * 0.878 * Math.cos(ang),
                HOUSE17_EAVES + 0.216 + 0.869 * Math.sin(ang),
                0.04,
            ];

            builder.rod(matte, light, prev, next, 0.519, 0.074);
            prev = next;
        }
    }

    if (!other) {
        buildCondenser(builder, 2.788, 3.376, 0.043, 1, 0.781);
    }
};

// a run terminates at the joint. Ground floor door openings are filled separately
export const panels = (builder, x, w, n, width, seed, options = {}) => {
    const {
        z = 0,
        color = OCHRE,
        stone = PLINTH,
        kind = wallStyle.precast,
        tile = wallFinish.weathered,
        ground = width,
        barred = false,
        hide = false,
        top = HOUSE17_EAVES + 3.374,
    } = options;

    const common = {x, z, w, n, h, seed, tile, kind, color, width, height: 1.518};
    buildElevation(builder, {...common, rows: 16, base: getHouse17FloorLevel(1)});

    if (!hide) {
        buildElevation(builder, {
            ...common,
            seed: seed + 0.574,
            rows: 1,
            base: HOUSE17_BASE_HEIGHT,
            width: ground,
        });

        if (barred && ground > 0) {
            builder.pose(0, 0, z, 0, () => {
                for (let i = 0; i < n; i++) {
                    buildWindowGuard(
                        builder,
                        x + w * ((i + 0.5) / n - 0.5),
                        HOUSE17_BASE_HEIGHT + 0.696,
                        ground,
                        1.518,
                        3,
                    );
                }
            });
        }

        skirting(builder, x, w, z, stone);
    }

    plainTop(builder, x, w, z, top, color);
};

export const oriel = (builder, x, seed, options = {}) => {
    const {box, metal, matte} = builder;
    const center = options.color || OCHRE;
    const corners = getHouse17OrielOutline(x);

    for (let i = 0; i < 3; i++) {
        edgePose(builder, corners[i], corners[i + 1], w => {
            const stock = {
                w,
                width: i === 1 ? 1.086 : 0.979,
                base: HOUSE17_BASE_HEIGHT,
                h,
                rows: 17,
                color: center,
                kind: wallStyle.precast,
                tile: wallFinish.weathered,
                height: 1.481,
                seed: seed + 0.16 * i,
            };

            buildElevation(builder, {
                ...stock,
                kind: options.bordered ? wallStyle.surround : wallStyle.precast,
            });

            skirting(builder, 0, w, 0, options.stone || PLINTH);

            sheetWall(
                builder,
                0,
                w,
                HOUSE17_EAVES - 0.006,
                HOUSE17_EAVES + 0.128,
                wallFinish.render,
                0x91_71_56,
            );

            if (options.barred) {
                buildWindowGuard(builder, 0, HOUSE17_BASE_HEIGHT + 0.695, stock.width, 1.49, 3);
            }

            if (i === 1 && seed < 0.52) {
                buildCondenser(builder, 0.008, getHouse17FloorLevel(4) + 0.512, 0.021, 1, 0.816);
            }

            if (i === 0 && seed > 0.37) {
                buildCondenser(builder, -0.107, getHouse17FloorLevel(9) + 0.341, 0.021, -1, 0.756);
            }

            if (i === 2 && seed > 0.42) {
                buildCondenser(builder, 0.08, getHouse17FloorLevel(12) + 0.438, 0.021, 1, 0.784);
            }

            if (options.bordered) {
                for (const s of [-1, 1]) {
                    box(
                        matte,
                        light,
                        w * 0.477 * s,
                        (HOUSE17_BASE_HEIGHT + HOUSE17_EAVES) * 0.5,
                        0.018,
                        0.088,
                        HOUSE17_EAVES - HOUSE17_BASE_HEIGHT,
                        0.077,
                    );
                }
            }
        });
    }

    const cap = options.cap ?? LEMON;
    plainTop(builder, x, 2 * HOUSE17_ORIEL_SHOULDER, 0.005, HOUSE17_EAVES + 3.371, cap);

    const lip = 0x4a_2d_26,
        y = HOUSE17_EAVES + 0.157;

    const line = [
        [x - HOUSE17_ORIEL_SHOULDER - 0.251, -0.103],
        [x - HOUSE17_ORIEL_NOSE - 0.1, HOUSE17_ORIEL_DEPTH + 0.269],
        [x + HOUSE17_ORIEL_NOSE + 0.1, HOUSE17_ORIEL_DEPTH + 0.269],
        [x + HOUSE17_ORIEL_SHOULDER + 0.251, -0.103],
    ];

    for (let i = 0; i < 3; i++) {
        const [u, v] = line[i],
            [s, t] = line[i + 1];

        const point = [x, y + 1.822, -0.022];

        const a = [u, y, v],
            b = [s, y, t];

        builder.skin(metal, 0x84_38_32, [
            [a, b],
            [point, point],
        ]);

        builder.rod(matte, lip, a, b, 0.177, 0.176);
        builder.rod(metal, 0x9d_55_51, a, point, 0.064);

        if (i === 2) {
            builder.rod(metal, 0x9d_55_51, b, point, 0.064);
        }

        builder.level(239);

        for (let j = 1; j < 5; j++) {
            const mix = j / 5;

            builder.rod(
                metal,
                CLAY,
                [u + (s - u) * mix, y + 0.046, v + (t - v) * mix],
                point,
                0.039,
                0.037,
            );
        }

        builder.level();
    }

    box(
        matte,
        0x7d_69_5b,
        x,
        y - 0.117,
        HOUSE17_ORIEL_DEPTH * 0.51,
        HOUSE17_ORIEL_NOSE * 2 + 0.163,
        0.179,
        HOUSE17_ORIEL_DEPTH + 0.43,
    );
};
