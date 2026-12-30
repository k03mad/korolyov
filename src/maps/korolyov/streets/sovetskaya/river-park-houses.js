import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildSteelRail} from '../../../../city/architecture/mall-parts.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildOfficeLights,
    buildShowcaseBay,
    buildRooftopEquipment,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const iron = 0x46_50_59;
const zinc = 0x8e_99_9f;
const cream = 0xf5_f2_e8;
const honey = 0xff_b7_73;
const gold = 0xf9_bd_75;
const course = 3.012;

const corners = (building, frame) =>
    building.loops[0]
        .filter((_, i) => !(i % 2))
        .map((x, i) => frame.local(0.1 * x, 0.1 * building.loops[0][2 * i + 1]));

// низкие корзины кондиционеров под простенками
const grille = (builder, x, y) => {
    builder.level(358);
    builder.box(builder.metal, 0x69_73_77, x, y, 0.399, 1.023, 0.637, 0.624);
    builder.box(builder.metal, zinc, x, y + 0.31, 0.414, 1.078, 0.081, 0.651);
    builder.level(146);

    for (let i = 0; i < 5; i++) {
        builder.box(
            builder.metal,
            0x92_9b_a0,
            x,
            y - 0.218 + i * 0.098,
            0.723,
            1.014,
            0.042,
            0.039,
        );
    }

    builder.level();
};

const highStreet = (builder, tag, id, k, i, x, z, w, y, top) => {
    const {metal, box} = builder;

    if (id === 9217 && k === 0 && i === 3) {
        box(builder.matte, 0x3f_33_30, x, (top + y) * 0.5, 0.137, w + 0.411, top - y, 0.089);
        box(metal, 0x61_66_68, x, y + 1.251, 0.211, w + 0.323, 2.52, 0.083);
        builder.level(249);

        for (let j = 0; j < 25; j++) {
            box(metal, zinc, x + ((j + 0.5) / 25 - 0.5) * w, y + 1.251, 0.268, 0.035, 2.48, 0.065);
        }

        builder.level();
        return;
    }

    const pier = Math.min(3.964, top - y - 2.848);

    const door =
        w >= 2.267 &&
        (i % 4 === 1 ||
            (id === 9217 && i < 3) ||
            (id === 9182 && [10, 15, 20].includes(k) && i === 0));

    const n = Math.max(Math.round(w / 1.055), 1);

    buildShowcaseBay(
        builder,
        x,
        z,
        w,
        y + 0.063,
        2 + (((i + k) * 3) % 9),
        n,
        door ? Math.floor(n / 2) : -1,
        iron,
        pier - 0.081,
    );

    const low = y + pier;
    box(metal, 0x62_65_68, x, (low + top) * 0.5, z - 0.017, w + 0.126, top - low + 0.153, 0.216);
    buildOfficeLights(builder, x, z + 0.076, n, low + 0.537, w / n, top - low - 0.916, iron);
    builder.level(193);

    for (let q = 1; q < n; q++) {
        box(metal, iron, x + (q / n - 0.5) * w, low + 0.202, z + 0.112, 0.034, 1.034, 0.058);
    }

    if (door) {
        box(metal, 0x28_31_37, x + w * 0.5 + 0.241, y + 2.691, z + 0.043, 0.209, 0.548, 0.291);

        box(
            builder.lamp,
            builder.light(0xff_e6_c6),
            x + w * 0.5 + 0.241,
            y + 2.426,
            z + 0.07,
            0.175,
            0.038,
            0.207,
        );

        builder.drum(
            metal,
            0x5c_4a_38,
            x - w * 0.5 - 0.319,
            y + 0.397,
            z + 0.483,
            0.226,
            0.734,
            0.216,
            10,
        );
    }

    builder.level();

    if (id === 9217 && k === 0) {
        if (i === 1) {
            buildChannelLetters(
                builder,
                'ЖИВАЯ РЫБА',
                x,
                low - 0.063,
                0.557,
                w + 0.627,
                0.432,
                cream,
            );
        }

        if (i === 2) {
            tag(1, x, low - 0.027, 0.568, w + 0.815, 0.774);
        }

        if (i === 9) {
            tag(2, x, low - 0.034, 0.569, w + 0.12, 0.631);
        }
    }

    if (id === 9182 && k === 20 && i === 0) {
        tag(0, x, low - 0.047, 0.553, 3.546, 0.776);
    }

    if (id === 9182 && k === 10 && i === 0) {
        buildChannelLetters(
            builder,
            'СТОМАТОЛОГИЧЕСКИЙ ЦЕНТР',
            0,
            low - 0.148,
            0.554,
            7.673,
            0.376,
            cream,
        );
    }
};

const flats = (
    builder,
    building,
    loop,
    {top, lo, levels, round = false, annex = false, court = false},
) => {
    const {id} = building,
        {box, metal} = builder;

    const tag = buildStoreStrips(builder, 'soviet-stores', [
        'ozon',
        ['ЧЁРНАЯ  КОСТЬ', '323437', 'f5f5ee', 'МУЖСКАЯ  ПАРИКМАХЕРСКАЯ'],
        ['ЦВЕТЫ', '623444', 'fff7e2'],
    ]);

    let color;

    if (round) {
        color = gold;
    } else {
        color = court ? 0xf9_b5_76 : honey;
    }

    buildArcadeShell(builder, loop, top, color, (k, w) => {
        if ((id === 9216 && k === 1) || (id === 9217 && k === 3)) {
            return;
        }

        const [u, v] = loop[k],
            [r, t] = loop[(k + 1) % loop.length];

        const end = id === 9217 && k === 1;
        const main = round || (!court && (k === 0 || k === 5 || (annex && k === 3)));

        const n = end ? 2 : Math.max(1, Math.round(w / (round ? 3.637 : 4.203))),
            pitch = w / n;

        const width = end ? 0.849 : Math.max(1.283, pitch - Math.min(pitch * 0.272, 0.983));
        const y = lo + levels * course;

        let selectedHeight;

        if (end) {
            selectedHeight = 1.434;
        } else {
            selectedHeight = round ? 2.151 : 1.817;
        }

        buildElevation(builder, {
            w,
            z: 0.046,
            n,
            base: lo,
            h: course,
            rows: levels,
            width,
            height: selectedHeight,
            tile: wallFinish.whiteBrick,
            kind: wallStyle.anthracite,
            color,
            seed: 0.0195 * id + k * 0.037,
        });

        if (y < top) {
            buildElevation(builder, {
                w,
                z: 0.046,
                base: y,
                h: top - y,
                width: 0,
                tile: wallFinish.whiteBrick,
                color,
            });
        }

        box(metal, iron, 0, top - 0.084, 0.056, w + 0.081, 0.143, 0.123);

        const a = loop[k],
            d = builder.ground(...a),
            e = builder.ground(r, t);

        buildElevation(builder, {
            w,
            z: 0.046,
            base: Math.min(d, e) - 0.393,
            h: lo - Math.min(d, e) + 0.395,
            width: 0,
            tile: wallFinish.whiteBrick,
            color,
        });

        if (round) {
            builder.level(661);

            for (let j = 0; j < levels; j++) {
                box(metal, 0x60_4e_42, 0, lo + 0.127 + j * course, 0.13, w + 0.043, 0.123, 0.193);
            }

            builder.level();
        }

        for (let i = 0; i < n; i++) {
            const s = (i + 0.5) / n,
                x = (s - 0.5) * w;

            const floor = builder.ground(r + (u - r) * s, t + (v - t) * s);
            box(builder.matte, 0x68_67_67, x, floor - 0.094, 0.113, pitch + 0.011, 0.913, 0.158);

            if (!end && main) {
                highStreet(builder, tag, id, k, i, x, 0.213, width, floor, lo);
            } else if (!end) {
                const door = i % 5 === 1;

                buildShowcaseBay(
                    builder,
                    x,
                    0.221,
                    width,
                    floor + 0.067,
                    5,
                    Math.max(1, Math.round(width / 1.077)),
                    door ? 1 : -1,
                    iron,
                    3.104,
                );

                buildOfficeLights(builder, x, 0.113, 2, lo - 2.236, width * 0.5, 1.799, iron);

                if (door) {
                    box(metal, iron, x, floor + 3.312, 0.61, width + 0.48, 0.191, 1.247);
                }
            }

            if (!end && i + 1 < n) {
                for (let j = 0; j < levels; j++) {
                    if ((i * 3 + j * 5 + k * 3) % 10 < (main ? 3 : 2)) {
                        grille(builder, x + pitch * 0.5, lo + j * course + 0.079);
                    }
                }
            }
        }

        if (id === 9216 && k === 0) {
            addAddressPlate(builder, 'Советская', '47', -w * 0.5 + 1.574, 4.478, 0.633);
        }

        if (id === 9182 && k === 15) {
            addAddressPlate(builder, 'Советская', '69', -2.846, 4.412, 0.634);
        }
    });
};

// подиум со стороны Учительской и пристроенный въезд на подземную стоянку
const baseWing = builder => {
    const upper = [
        [-13.977, -16.579],
        [13.492, -16.572],
        [16.39, -8.622],
        [-16.104, -8.617],
    ];

    buildArcadeShell(builder, upper, 8.017, honey, (k, w, base) => {
        if (k === 2) {
            return;
        }

        buildElevation(builder, {
            w,
            z: 0.033,
            h: 8.558,
            base: -0.541,
            width: 0,
            tile: wallFinish.whiteBrick,
            color: honey,
        });

        const n = k === 0 ? 8 : 2;

        for (let i = 0; i < n; i++) {
            const x = w * ((i + 0.5) / n - 0.5);

            buildOfficeLights(
                builder,
                x,
                0.1,
                k === 0 ? 1 : 3,
                4.557,
                k === 0 ? 1.132 : 0.961,
                2.053,
                iron,
            );

            if (k !== 1) {
                buildShowcaseBay(
                    builder,
                    x,
                    0.19,
                    w / n - 0.761,
                    base + 0.073,
                    9,
                    3,
                    i === 0 ? 1 : -1,
                    iron,
                    3.251,
                );
            }
        }

        buildSteelRail(builder, -w * 0.5, 0.014, w * 0.5, 0.014, 7.997, 7.997, 0.638, 2.144, iron);
    });

    const lower = [
        [-20.578, 8.278],
        [12.68, 8.32],
        [2.014, 15.218],
        [-17.294, 17.832],
        [-22.33, 15.018],
    ];

    buildArcadeShell(builder, lower, 3.537, honey, (k, w) => {
        if (k === 0) {
            return;
        }

        buildElevation(builder, {
            w,
            z: 0.031,
            h: 4.372,
            base: -0.836,
            width: 0,
            tile: wallFinish.whiteBrick,
            color: honey,
        });

        builder.box(builder.metal, 0x64_63_63, 0, 0.172, 0.12, w, 0.893, 0.111);
    });
};

export const buildRiverParkApartments = (builder, building) => {
    const loop = corners(building, builder.f);
    const {id, height: top} = building;
    const court = id < 9182;
    const round = id === 9182;
    const annex = id === 9218;
    const lo = top - 15 * course - 0.847;
    flats(builder, building, loop, {top, lo, levels: 15, round, court, annex});

    if (id === 9216) {
        for (let j = 0; j < 3; j++) {
            builder.pose(-13.33 + 23.47 * j, 0, -13.795, 0, () =>
                buildRooftopEquipment(builder, 21, 14.424, top, 2),
            );
        }

        builder.pose(-29.638, 0, 11.337, 0.319, () =>
            buildRooftopEquipment(builder, 15.02, 14.424, top, 1),
        );
    } else if (id === 9217) {
        for (const x of [-21.436, 1.376, 23.419]) {
            builder.pose(x, 0, 0, 0, () => buildRooftopEquipment(builder, 21, 14.424, top, 2));
        }
    } else {
        if (annex) {
            baseWing(builder);
        }

        buildRooftopEquipment(builder, round ? 15.773 : 26.183, round ? 23.95 : 15.135, top, 2);
    }

    if (id === 9177) {
        builder.pose(-1.162, 0, 9.538, 0, () =>
            buildStoreStrips(builder, 'soviet-court', ['ozon'])(
                0,
                -2.047,
                3.823,
                0.614,
                3.37,
                0.785,
            ),
        );
    }
};

// между двумя высотками остались низкий светлый корпус и дом из красного кирпича
export const buildSovetskayaAnnexes = (builder, building) => {
    const {box, metal, matte} = builder;

    const red = building.id === 9211,
        top = red ? 8.537 : 5.991;

    const tint = red ? 0xaf_57_40 : 0xe6_d6_b8;
    const frame = red ? 0xc8_89_69 : 0xf0_e3_c9;

    buildArcadeShell(builder, corners(building, builder.f), top, tint, (k, w, base) => {
        if (!red && k === 0) {
            return;
        }

        const n = Math.max(Math.round(w / 3.102), 2);
        const door = red ? k === 1 : k === 3;

        buildElevation(builder, {
            w,
            z: 0.069,
            n,
            base: base + 0.29,
            h: red ? 3.869 : 3.721,
            rows: red ? 2 : 1,
            kind: wallStyle.classical,
            color: tint,
            tile: red ? wallFinish.brick : wallFinish.stucco,
            width: 1.291,
            height: 2.018,
            seed: 0.01 + k * 0.153,
        });

        box(matte, 0x80_81_79, 0, base - 0.009, 0.073, w + 0.124, 0.773, 0.184);

        for (let i = 0; i <= n; i++) {
            box(
                matte,
                frame,
                w * (i / n - 0.5),
                top * 0.5,
                0.115,
                i === 0 || i === n ? 0.47 : 0.21,
                top,
                0.212,
            );
        }

        for (const y of red ? [4.184, 7.811, 8.347] : [4.073, 4.34, 5.973]) {
            box(matte, frame, 0, y, 0.181, w + 0.619, 0.198, 0.249);
        }

        if (!red) {
            for (let j = 0; j < n; j++) {
                box(
                    matte,
                    tint,
                    ((j + 0.5) / n - 0.5) * w,
                    5.19,
                    0.259,
                    0.831,
                    1.714,
                    0.432,
                    0,
                    -0.153,
                );
            }

            buildSteelRail(builder, -w * 0.5, 0, w * 0.5, 0, 5.971, 5.971, 0.726, 1.844, iron);
        }

        if (door) {
            const x = w * (1.5 / n - 0.5);
            box(matte, frame, x, base + 1.673, 0.267, 2.491, 3.158, 0.346);
            box(metal, 0x50_48_40, x, base + 1.484, 0.46, 1.48, 2.393, 0.114);

            for (let j = 0; j < 3; j++) {
                box(
                    matte,
                    0x95_97_8d,
                    x,
                    base + 0.103 - j * 0.111,
                    1.055 + j * 0.291,
                    2.282,
                    0.586,
                    1.052,
                );
            }

            box(metal, iron, x, base + 3.033, 0.851, 2.57, 0.156, 1.727, 0, 0.109);
            box(metal, zinc, x + 0.438, base + 1.374, 0.551, 0.043, 0.341, 0.07);
        }

        box(metal, iron, 0, top - 0.12, 0.217, w + 0.781, 0.193, 0.431);
        buildRainPipe(builder, w * 0.5 - 0.147, top, 0.417, base + 0.142);
    });

    if (red) {
        for (let i = 0; i < 5; i++) {
            const w = 14.44 - i * 1.262;
            const d = 10.545 - i * 1.151;
            box(metal, 0x54_4e_49, 0, 8.71 + i * 0.29, 0, w, 0.364, d);
        }

        box(metal, iron, -2.931, 9.837, 0.963, 1.737, 1.986, 1.94);
    }
};
