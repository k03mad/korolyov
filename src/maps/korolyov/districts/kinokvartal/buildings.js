import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {
    getKinokvartalRoofHeight,
    kinokvartalOfficeOutline,
    kinokvartalEastOutline,
    kinokvartalWestOutline,
    kinokvartalDirectorOutlines,
} from './site-plan.js';

const iron = 0x29_2c_31;
const trim = 0x4e_50_53;
const deep = 0x3c_39_3e;
const red = 0xb3_5c_40;
const brown = 0x98_4d_38;
const bone = 0xde_db_d6;
const cream = 0xe6_e6_e2;
const violet = 0x85_54_6d;
const white = 0xe6_df_d0;
const clay = 0xca_bf_ab;
const raw = 0xab_a5_9f;
const steel = 0x97_95_95;
const h = 3.067;
const base = 4.215;

const balcony = (builder, x, y, w, works, convector) => {
    const {box, metal, level} = builder;

    if (convector) {
        level(328);
        box(metal, trim, x, y + 0.226, 0.289, w, 0.656, 0.468);
        box(builder.corrugated, 0x53_59_60, x, y + 0.228, 0.554, w + 0.02, 0.638, 0.071);
        box(metal, iron, x, y + 0.567, 0.318, w + 0.079, 0.041, 0.568);
        level();
        return;
    }

    level(552);
    box(builder.concrete, works ? raw : trim, x, y, 0.458, w, 0.115, 0.96);

    if (!works) {
        box(metal, iron, x, y + 1.013, 0.888, w + 0.043, 0.067, 0.064);
        box(builder.corrugated, steel, x, y + 0.51, 0.918, w, 0.937, 0.054);

        for (const s of [-1, 1]) {
            const u = x + s * (w - 0.036) * 0.5;
            box(metal, trim, u, y + 0.539, 0.487, 0.051, 0.994, 0.856);
            box(metal, iron, u, y + 0.546, 0.911, 0.054, 1.034, 0.046);
        }

        level(138);
        const n = Math.max(Math.round(w / 0.148), 1);

        for (let i = 1; i < n; i++) {
            box(metal, 0xb4_b9_ba, x + (i / n - 0.5) * w, y + 0.523, 0.949, 0.021, 0.908, 0.021);
        }
    }

    level();
};

const getOpeningWidth = (wing, twin) => {
    if (wing) {
        return 2.36;
    }

    return twin ? 0.977 : 1.817;
};

// the dark stair shafts split each red brick or white plaster section into window groups
const windows = (builder, x, w, n, tint, seed, works, flank = false) => {
    const {box, level, metal, matte} = builder;

    const gap = 0.367,
        storeys = n - 1;

    const end = getKinokvartalRoofHeight(n);
    const count = Math.max(1, Math.round((w - gap * 2) / (flank ? 4.667 : 3.251)));
    const span = (w - gap * 2) / count;
    const clayCard = works && tint === 0xb6_a6_6f;

    let tile;

    if (works) {
        tile = clayCard ? wallFinish.stucco : wallFinish.silicate;
    } else {
        tile = tint === red || tint === brown ? wallFinish.clinker : wallFinish.render;
    }

    for (const s of [-1, 1]) {
        box(
            matte,
            tint,
            x + s * (w - gap) * 0.5,
            (base + end) * 0.5,
            0.047,
            gap + 0.017,
            end - base,
            0.128,
        );
    }

    for (let i = 0; i < count; i++) {
        const u = x + (i + 0.5 - count * 0.5) * span;
        const twin = count > 3 && i % 3 === 1;
        const plain = flank && i > 0 && i !== count - 1;
        const profile = i % 2 === 0 && count > 1;
        const wing = profile && tint !== deep && span > 2.344 && !plain;

        const aperture = plain ? 0 : Math.min(span * 0.807, getOpeningWidth(wing, twin));

        buildElevation(builder, {
            w: span + 0.005,
            x: u,
            z: 0.076,
            base,
            h,
            n: 1,
            rows: storeys,
            width: aperture,
            height: wing ? 2.368 : 1.951,
            kind: works ? wallStyle.vacant : wallStyle.anthracite,
            tile,
            color: tint,
            seed: seed + i * 0.567,
        });

        if (plain) {
            continue;
        }

        level(532);

        for (let j = 0; j < storeys; j++) {
            const lo = base + j * h;

            if (!works && tint === bone && wing && (j + i) % 3 !== 1) {
                box(matte, violet, u + 0.77, lo + 1.571, 0.135, 0.638, 2.38, 0.093);
                box(metal, iron, u + 0.446, lo + 1.569, 0.197, 0.062, 2.429, 0.088);
            }

            box(
                metal,
                works ? trim : iron,
                u,
                lo + (wing ? 0.357 : 0.582),
                0.163,
                aperture + 0.116,
                0.064,
                0.187,
            );

            if (!wing && tint === deep && i % 3 === 0) {
                box(metal, iron, u, lo + 1.107, 0.197, aperture + 0.061, 0.059, 0.089);
            }
        }

        level();

        if (tint !== deep) {
            for (let j = 0; j < storeys; j++) {
                const lo = base + j * h;

                if (wing && (!works || (j + 3 * i) % 4 !== 2)) {
                    balcony(builder, u, lo + 0.314, Math.min(span - 0.266, 2.476), works, false);
                } else if (!flank && !works && !twin && (i + j) % 3 !== 0) {
                    balcony(builder, u + 0.276, lo + 0.413, 1.164, false, true);
                }
            }
        }
    }

    if (works) {
        for (let j = 0; j < n; j++) {
            const y = j ? h * (j - 1) + base : 0;
            box(builder.concrete, raw, x, y + 0.017, 0.117, w + 0.009, 0.184, 0.177);
        }

        level(326);

        for (let j = 0; j <= count; j++) {
            box(
                metal,
                0x8b_81_78,
                x + w * (j / count - 0.5),
                (base + end) * 0.5,
                0.137,
                0.039,
                end - base,
                0.112,
            );
        }

        level();
    }

    box(matte, tint, x, end - 0.583, 0.042, w + 0.023, 1.197, 0.157);
    box(metal, works ? trim : iron, x, end - 0.072, 0.047, w + 0.047, 0.097, 0.241);
};

const wrap = (builder, width, dy) => {
    const {level, box, metal, rod} = builder;
    const n = Math.max(1, Math.round(width / 2.238));
    const m = Math.floor(dy / 2.117);

    const span = width / n,
        start = -width * 0.5;

    const cover = builder.graphic(
        'Защитная сетка над лесами',
        124,
        124,
        (ctx, w, canvasHeight) => {
            ctx.fillStyle = '#426452';

            for (let i = 0; i <= w; i += 6) {
                ctx.fillRect(i, 0, 2.2, canvasHeight);
                ctx.fillRect(0, i, w, 2);
            }
        },
        true,
    );

    level(498);

    for (let j = 0; j < m; j++) {
        const y = 0.133 + j * 2.117;
        box(metal, 0x6a_54_50, 0, y, 0.976, width, 0.097, 1.245);

        if (j % 2) {
            box(metal, 0x91_78_6a, 0, y + 0.868, 1.562, width, 0.046, 0.048);
        }

        for (let i = 0; i < n; i += 3) {
            const x = start + i * span;
            const s = j % 2 ? 1 : 0;

            rod(
                metal,
                0x89_52_3e,
                [x, y + s * 2.117, 1.637],
                [x + span, y + (1 - s) * 2.117, 1.637],
                0.048,
            );
        }
    }

    for (let i = 0; i <= n; i++) {
        for (const v of [0.398, 1.549]) {
            box(metal, 0x77_45_37, start + i * span, dy * 0.5 - 0.324, v, 0.063, dy + 0.784, 0.066);
        }
    }

    if (dy > 17) {
        builder.panel(builder.matte, 0x27_3b_35, 0, dy * 0.543, 1.679, width * 0.74, dy * 0.81);
        level(211);
        builder.panel(cover, 0x74_9e_79, 0, dy * 0.543, 1.709, width * 0.734, dy * 0.816);

        for (const e of [-1, 1]) {
            box(metal, 0x78_98_88, e * width * 0.371, dy * 0.543, 1.683, 0.079, dy * 0.821, 0.152);
        }
    }

    level();
};

const shopFloor = (builder, w, y, front, opening, sign) => {
    const {level, box, metal} = builder;
    const bays = Math.max(1, Math.round(w / (front ? 6.713 : 6.172)));
    const span = (w - 0.338) / bays;

    for (let i = 0; i < bays; i++) {
        const x = (i + 0.5 - bays * 0.5) * span;
        const grocery = front === 1 && i < 4;
        const fixtures = front === 2 && (i === 6 || i === 7);
        const sale = front === 2 && i === 4;
        let door;

        if (grocery) {
            door = i === 3;
        } else {
            door = fixtures ? i === 6 : i % 3 === 1;
        }

        const width = span - (front ? 0.159 : 0.592);
        box(metal, iron, x, base - 0.162, 0.091, span + 0.036, 0.343, 0.205);

        let selectedId;

        if (grocery) {
            selectedId = 16;
        } else if (fixtures) {
            selectedId = 6;
        } else {
            selectedId = front ? 11 : 6;
        }

        buildShopBay(builder, x, 0.101, width, y + 0.024, base - y - 0.331, {
            frame: iron,
            n: Math.max(3, Math.round(width / 1.211)),
            id: selectedId,
            tint: front ? 0xa9_b8_c2 : 0x87_87_89,
            sill: 0.162,
            door: door ? 1 : -1,
            leaves: door ? 2 : 1,
            transom: 2.556,
            depth: front ? 3.322 : 2.393,
        });

        level(308);

        if (grocery) {
            box(metal, 0x92_25_28, x, 0.469, 0.262, width, 0.137, 0.063);
            box(metal, 0xe4_44_3c, x, 2.735, 0.272, width, 0.062, 0.047);
        }

        if (sale) {
            sign(2, x, 1.843, 0.362, width * 0.563, 1.049);
        }

        level();
    }

    if (opening && front === 1) {
        sign(0, -w * 0.5 + span * 2.752, 3.588, 0.454, 7.82, 1.103, 0.228);
    }

    if (opening && front === 2) {
        sign(1, -w * 0.5 + 7 * span, 3.756, 0.434, 8.931, 0.878, 0.178);
    }
};

const shell = (builder, loop, n, facades, works = false, index = 0) => {
    const {box, metal, level, pose, concrete, matte} = builder;
    const top = getKinokvartalRoofHeight(n);

    const signs = works
        ? null
        : buildStoreStrips(builder, 'Киноквартал', [
              'magnit',
              ['САНТЕХНИКА ЗДЕСЬ', '253243', 'f5f2e8', 'МАГАЗИН'],
              ['АРЕНДА', 'a72735', 'fffdee', 'КОММЕРЧЕСКОЕ ПОМЕЩЕНИЕ'],
          ]);

    buildArcadeShell(
        builder,
        loop,
        top,
        works ? raw : trim,
        (i, w, y) => {
            if (w < 1.38) {
                return;
            }

            const row = facades[i] || [white];
            let first;

            if (index === 0 && i === 0) {
                first = 1;
            } else {
                first = index === 0 && i === 7 ? 2 : 0;
            }

            const active =
                first ||
                (index === 0 && i === 2) ||
                (index === 0 && i === 3) ||
                (index === 1 && i === 4) ||
                (index === 1 && i === 8);

            if (works) {
                const m = Math.max(Math.round(w / 5.321), 1);
                box(concrete, clay, 0, 1.906, 0.013, w, 0.967, 0.044);

                for (let j = 0; j < m; j++) {
                    const x = ((j + 0.5) / m - 0.5) * w;

                    if ((i + j) % 4 === 0) {
                        box(concrete, 0xa7_a2_97, x, 1.731, 0.061, w / m - 0.479, 4.596, 0.149);
                        continue;
                    }

                    box(matte, 0x36_35_34, x, 1.973, 0.038, w / m - 0.561, 3.77, 0.066);
                    const v = w / m;
                    box(concrete, raw, x, 3.839, 0.144, v - 0.269, 0.416, 0.174);

                    if ((i + j) % 3 !== 0) {
                        box(builder.brick, 0xa1_9a_8e, x, 0.214, 0.158, v - 0.471, 1.868, 0.197);
                    }
                }
            } else if (active && w > 4.764) {
                shopFloor(builder, w, y, first, true, signs);
            } else {
                const k = Math.max(1, Math.round(w / 3.566));

                buildElevation(builder, {
                    z: 0.087,
                    w,
                    h: 3.856,
                    n: k,
                    rows: 1,
                    width: w > 3 ? 1.796 : 0,
                    height: 2.081,
                    base: 0.118,
                    tile: wallFinish.stack,
                    kind: wallStyle.anthracite,
                    color: row[0],
                });

                box(concrete, trim, 0, 0.084, 0.093, w, 0.933, 0.147);
            }

            const stairs = row.length === 1 ? 0 : row.filter(c => c === deep).length;
            const wide = (w - 3.117 * stairs) / (row.length - stairs);
            let u = -w * 0.5;

            for (const [j, color] of row.entries()) {
                const span = color === deep && stairs ? 3.117 : wide;

                if (span > 0.633) {
                    windows(
                        builder,
                        u + span * 0.5,
                        span,
                        n,
                        color,
                        index * 0.416 + j * 0.781 + i * 0.386,
                        works,
                        w < 6.45 && i % 2 === 1,
                    );
                }

                u += span;
            }

            if (works) {
                const flank = index === 3 && (i === 1 || i === 3);

                if ((index === 2 && (i === 0 || i === 7)) || flank) {
                    pose(i === 0 ? -0.127 * w : 0, 0, 0, 0, () => {
                        let wrapOffset;

                        if (i === 0) {
                            wrapOffset = 0.432;
                        } else {
                            wrapOffset = flank ? 0.71 : 0.424;
                        }

                        return wrap(builder, w * wrapOffset, top);
                    });
                }
            }

            if (!works) {
                level(327);

                for (const arcadeShellU of [-1, 1]) {
                    const x = arcadeShellU * (w * 0.5 - 0.138);
                    box(metal, trim, x, base * 0.487, 0.172, 0.117, base, 0.164);
                }

                level();
            }
        },
        iron,
    );
};

const roof = (builder, x, z, a, high, count = 1) => {
    const {box, metal, concrete, level} = builder;

    builder.pose(x, getKinokvartalRoofHeight(high), z, a, () => {
        box(concrete, cream, 0, 0.869, 0, 6.422, 1.918, 4.626);
        box(metal, iron, 0, 1.865, 0, 6.56, 0.117, 4.772);
        box(metal, 0x62_66_64, -1.318, 0.865, 2.331, 1.479, 1.781, 0.104);

        for (let j = 0; j < count; j++) {
            const u = (j + 0.5 - count * 0.5) * 6.728;

            for (const s of [-1, 1]) {
                const v = 4.988 * s + Math.sin(j * 0.731) * 0.558;
                box(concrete, 0xa8_a3_95, u, 0.631, v, 1.096, 1.294, 1.426);
                box(metal, trim, u, 1.33, v, 1.173, 0.107, 1.479);
                level(381);
                box(builder.corrugated, steel, u, 0.746, v + s * 0.72, 0.891, 0.784, 0.074);
                builder.drum(metal, steel, u + 1.274, 0.351, v, 0.242, 0.844, 0.241, 10);
                builder.drum(metal, trim, u + 1.274, 0.867, v, 0.432, 0.128, 0.336, 10);
                level();
            }
        }
    });
};

export const buildKinokvartalEastAndWestBlocks = builder => {
    shell(builder, kinokvartalEastOutline, 4, [
        [red, deep, bone, deep, red],
        [red],
        [red, deep, bone, deep, brown],
        [red, red, red],
        [red],
        [red],
        [red],
        [bone, brown, deep, red, bone],
    ]);

    shell(
        builder,
        kinokvartalWestOutline,
        8,
        [
            [red],
            [red],
            [deep],
            [bone, brown],
            [white],
            [bone],
            [bone],
            [bone],
            [red, bone],
            [red, bone, red],
        ],
        false,
        1,
    );

    roof(builder, -24.29, -4.609, 0.167, 4, 3);
    roof(builder, 11.772, 1.642, 0.174, 4, 3);
    roof(builder, 28.261, 29.88, 1.524, 4, 6);
    roof(builder, -54.817, 19.584, 1.521, 8, 6);
    roof(builder, -41.412, 51.683, -0.042, 8, 4);
};

const yellow = 0xb6_a6_6f;

export const buildKinokvartalDirectorHouses = builder => {
    shell(
        builder,
        kinokvartalDirectorOutlines[0],
        8,
        [
            [yellow, clay, clay, white],
            [yellow],
            [white, clay, white],
            [white, white],
            [yellow],
            [clay],
            [white, white],
            [clay, white, yellow],
        ],
        true,
        2,
    );

    shell(
        builder,
        kinokvartalDirectorOutlines[1],
        4,
        [[yellow], [yellow, clay, yellow], [clay], [white, clay, clay], [clay]],
        true,
        3,
    );

    roof(builder, -27.317, 91.627, -0.041, 8, 6);
    roof(builder, -50.901, 120.496, 1.527, 8, 5);
    roof(builder, -29.378, 134.738, -0.045, 8, 2);
    roof(builder, 32.467, 112.624, 1.529, 4, 6);
};

export const buildKinokvartalSalesOffice = builder => {
    const film = builder.graphic('Вывеска Киноквартал', 1136, 311, (ctx, w, canvasHeight) => {
        ctx.fillStyle = '#192027';
        ctx.fillRect(0, 0, w, canvasHeight);
        ctx.fillStyle = '#f4f4ed';

        for (let i = 0; i < 32; i++) {
            ctx.fillRect(13 + i * 35, 268, 22, 24);
        }

        ctx.font = '900 58px Arial';
        ctx.fillText('ЖИЛОЙ', 27, 163);
        ctx.fillStyle = '#f63538';
        ctx.font = 'italic 900 179px Georgia';
        ctx.fillText('Кино', 287, 176, 403);
        ctx.font = '900 71px Arial';
        ctx.fillText('КВАРТАЛ', 692, 169);
        ctx.fillStyle = '#fff9ef';
        ctx.font = '30px Arial';
        ctx.fillText('ТЫ  В  ГЛАВНОЙ  РОЛИ', 418, 235);
    });

    const y = builder.ground(0, 3.546);
    const deck = y + 0.754;
    const top = deck + 4.317;

    buildArcadeShell(
        builder,
        kinokvartalOfficeOutline,
        top,
        cream,
        (i, w) => {
            builder.box(
                builder.metal,
                0x53_57_56,
                0,
                (top + y) * 0.5 - 0.457,
                0.086,
                w,
                top - y + 0.934,
                0.193,
            );

            if (i === 2) {
                builder.panel(film, 0xff_ff_ff, 0, top - 0.777, 0.397, 7.383, 1.494);

                for (let j = -1; j <= 1; j++) {
                    buildShopBay(builder, j * 3.072, 0.199, 2.538, deck, 2.828, {
                        n: 2,
                        id: 6,
                        door: j === 0 ? 0 : -1,
                        sill: j === 0 ? 0.025 : 0.211,
                        frame: iron,
                        tint: 0x9c_a6_a8,
                    });
                }

                for (let j = 0; j < 4; j++) {
                    builder.box(
                        builder.matte,
                        cream,
                        (j - 1.5) * 3.072,
                        deck + 1.328,
                        0.227,
                        0.427,
                        3.117,
                        0.274,
                    );
                }

                builder.box(builder.concrete, raw, 0, deck - 0.691, 0.509, 10.842, 1.398, 1.253);

                for (let j = 0; j < 4; j++) {
                    builder.box(
                        builder.concrete,
                        raw,
                        -0.468,
                        deck - 0.191 - j * 0.145,
                        1.327 + 0.341 * j,
                        5.489,
                        0.174,
                        0.391,
                    );
                }

                builder.box(
                    builder.concrete,
                    raw,
                    3.357,
                    deck - 0.383,
                    1.774,
                    1.724,
                    0.239,
                    1.913,
                    0,
                    0.309,
                );

                for (const x of [-4.785, 4.817]) {
                    builder.box(builder.metal, iron, x, deck + 0.433, 0.961, 0.063, 1.166, 0.064);
                    builder.box(builder.metal, iron, x, deck + 0.978, 0.483, 0.064, 0.061, 1.043);
                }
            } else if (i === 1 || i === 3) {
                builder.box(
                    builder.corrugated,
                    0x57_59_58,
                    0,
                    2.177,
                    0.179,
                    w - 0.237,
                    5.759,
                    0.112,
                );

                buildChannelLetters(
                    builder,
                    'ОФИС ПРОДАЖ',
                    0,
                    3.421,
                    0.241,
                    4.342,
                    0.373,
                    cream,
                    iron,
                    0.09,
                    1.421,
                );
            }
        },
        iron,
    );
};
