import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildCargoDoor} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildWoodenSwings} from '../../../../city/furniture/wooden-playground.js';
import {buildPapaninExerciseEquipment} from '../../parks/papanin/fixtures.js';
import {buildPlaygroundArbour, buildSpringRider} from '../50-letiya-vlksm/youth-playground.js';
import {drawBrickMortar} from '../kominterna/murals.js';

const {PI} = Math,
    sides = [-1, 1];

const violet = 0x87_52_9c;
const apple = 0x89_c8_3e;
const green = 0x46_a7_50;
const tangerine = 0xf1_85_21;
const iron = 0x42_45_4a;
const silver = 0xaa_a7_9d;
const cloud = 0xd6_e0_e1;
const wall = 0xc8_77_45;
const coal = 0x32_35_3a;

const cork = (builder, x, z, u, v, tone) => {
    const n = Math.max(Math.ceil((u - x) / 2.68), 2);
    const m = Math.max(Math.ceil((v - z) / 2.68), 2);
    const rows = [];

    for (let i = 0; i <= m; i++) {
        const row = [];

        for (let j = 0; j <= n; j++) {
            const a = x + (j * (u - x)) / n,
                b = v - (i * (v - z)) / m;

            row.push([a, builder.ground(a, b) + 0.035, b, a, b]);
        }

        rows.push(row);
    }

    builder.skin(builder.matte, tone, rows);
};

const turbine = builder => {
    const {rod, metal, matte, drum, box, pose, orb} = builder;

    const tube = points => {
        for (let i = 1; i < points.length; i++) {
            const a = points[i - 1],
                b = points[i];

            const tint = [apple, green, cloud, violet, apple, violet][(i - 1) % 6];
            const sleeve = a.map((v, k) => v + (b[k] - v) * 0.114);
            rod(matte, tint, a, b, 0.963, 0.963, 14);
            rod(matte, i % 2 ? apple : violet, a, sleeve, 1.022, 1.022, 14);
            orb(matte, tint, ...b, 0.486, 0.482, 0.48, 10);
        }
    };

    for (const [x, z, height] of [
        [0, 0, 2.733],
        [4.61, 0.378, 2.362],
        [2.442, -3.673, 1.348],
        [-2.814, 2.413, 1.253],
    ]) {
        pose(x, 0, z, 0, () => {
            box(metal, coal, 0, height, 0, 1.671, 0.149, 1.614);

            for (const q of sides) {
                for (const s of sides) {
                    drum(
                        metal,
                        iron,
                        s * 0.759,
                        height * 0.5 + 0.72,
                        0.739 * q,
                        0.069,
                        height + 2.029,
                        0.064,
                        7,
                    );
                }

                for (let i = 0; i < 8; i++) {
                    box(
                        metal,
                        green,
                        (i - 3.5) * 0.177,
                        height + 0.558,
                        0.772 * q,
                        0.036,
                        1.12,
                        0.036,
                    );
                }

                box(metal, apple, 0, height + 1.116, 0.764 * q, 1.571, 0.092, 0.063);
            }

            if (height > 2) {
                const y = height + 1.886;
                orb(matte, cloud, 0, y, 0, 0.99, 0.749, 1.013, 11);

                for (let i = 0; i < 6; i++) {
                    pose(0, 0, 0, (i * PI) / 3, () => {
                        orb(
                            matte,
                            i % 3 ? apple : violet,
                            0.011,
                            y - 0.138,
                            1.013,
                            0.317,
                            0.353,
                            0.36,
                            9,
                        );
                    });
                }

                drum(matte, apple, 0, y + 0.794, 0, 0.276, 0.24, 0.086, 8);
            } else {
                box(matte, tangerine, 0.789, height + 0.647, 0, 0.106, 1.139, 1.431);
                box(matte, violet, -0.79, height + 0.648, 0, 0.114, 1.143, 1.432);
            }
        });
    }

    tube([
        [-0.345, 3.126, 0],
        [-1.723, 3.126, 0],
        [-2.687, 2.718, 0],
        [-3.222, 1.993, 0.481],
        [-3.87, 1.195, 0.961],
        [-4.776, 0.647, 1.268],
        [-5.317, 0.544, 1.344],
    ]);

    tube([
        [0.813, 3.223, 0],
        [1.349, 3.247, 0],
        [2.014, 3.197, 0.035],
        [2.625, 3.106, 0.084],
        [3.261, 2.99, 0.186],
        [3.955, 2.937, 0.357],
    ]);

    tube([
        [4.599, 2.883, -0.13],
        [4.632, 2.727, -1.249],
        [4.321, 2.428, -2.163],
        [3.618, 2.092, -2.731],
        [2.769, 1.894, -3.371],
    ]);

    // открытая винтовая горка
    const coil = Array.from({length: 29}, (_, i) => {
        const a = PI * 0.056 + (PI * 1.71 * i) / 28;
        return [4.572 + 1.426 * Math.sin(a), 2.286 - i * 0.071, 2.581 - 1.446 * Math.cos(a)];
    });

    const edge = (r, h) =>
        coil.map(([x, y, z]) => [4.572 + r * (x - 4.572), y + h, 2.581 + r * (z - 2.581)]);

    builder.skin(matte, violet, [edge(0.714, 0), edge(1.284, 0)]);

    for (const k of [0.712, 1.285]) {
        builder.skin(matte, violet, [edge(k, 0), edge(k, 0.242)]);
        builder.line(matte, violet, edge(k, 0.252), 0.081, 0.083, 6);
    }

    drum(metal, iron, 4.76, 0.91, 2.557, 0.09, 2.136, 0.09, 8);

    for (const [x, z, y] of [
        [-2.814, 2.413, 1.253],
        [2.442, -3.673, 1.348],
        [0, 0, 2.733],
    ]) {
        const high = z === 0;
        const dir = high ? -1 : 1;
        const n = high ? 12 : 6;

        for (let i = 1; i <= n; i++) {
            box(
                metal,
                i % 2 ? apple : tangerine,
                x,
                y - (y * i) / n,
                z + dir * (0.59 + i * 0.261),
                0.988,
                0.162,
                0.282,
            );
        }

        for (const s of sides) {
            rod(
                metal,
                violet,
                [x + s * 0.571, y + 0.591, z + dir * 0.729],
                [x + s * 0.571, 0.589, z + dir * (0.613 + n * 0.26)],
                0.074,
                0.078,
                7,
            );
        }
    }

    for (const s of sides) {
        for (let i = 0; i < 4; i++) {
            const x = (i - 1.5) * 0.657 + 1.891,
                z = s * 0.329;

            box(metal, green, x, 2.68, z, 0.721, 0.086, 0.093);
            box(metal, green, x, 3.322, z, 0.084, 1.349, 0.072);
        }
    }
};

const ballLamp = (builder, x, z) => {
    const {metal, drum, orb, lamp} = builder;
    const base = builder.ground(x, z);
    drum(metal, coal, x, base + 1.577, z, 0.093, 3.286, 0.062, 8);
    drum(metal, coal, x, base + 3.173, z, 0.122, 0.199, 0.193, 9);
    orb(lamp, builder.light(0xff_e6_bc, 0.786), x, base + 3.449, z, 0.302, 0.288, 0.301, 9);
};

const lawnEntranceY = x => 1.901 - 0.119 * x;

const lawnEntrance = builder => {
    const {box, metal, matte, rod} = builder;
    const min = -11.914;
    const max = 11.886;

    const shade = 0x91_a1_57;
    box(matte, wall, 0, 0.012, 0, 23.684, 0.593, 7.857);
    box(matte, shade, 0, 1.627, 0, 23.962, 0.363, 7.967, 0, 0, -0.118);

    for (const s of sides) {
        const z = 4.017 * s;

        builder.skin(matte, wall, [
            [
                [min, -0.277, z],
                [max, -0.277, z],
            ],
            [
                [min, lawnEntranceY(min), z],
                [max, lawnEntranceY(max), z],
            ],
        ]);

        rod(
            metal,
            silver,
            [min, lawnEntranceY(min), z],
            [max, lawnEntranceY(max), z],
            0.138,
            0.147,
        );

        for (let k = 0; k <= 11; k++) {
            const x = min + ((max - min) * k) / 11;
            box(metal, silver, x, lawnEntranceY(x) + 0.387, z, 0.062, 0.885, 0.061);
        }

        for (const off of [0.378, 0.823]) {
            rod(
                metal,
                0xd1_d0_c8,
                [min, lawnEntranceY(min) + off, z],
                [max, lawnEntranceY(max) + off, z],
                0.05,
                0.05,
                6,
            );
        }

        box(matte, wall, min, 1.417, 0, 0.073, 3.774, 8.064);

        for (const x of [-10.077, -8.868]) {
            box(metal, 0x56_35_2a, x, 1.898, z + s * 0.037, 0.614, 0.573, 0.06);
            box(metal, coal, x, 1.887, z + s * 0.079, 0.44, 0.459, 0.07);
        }
    }

    builder.pose(min, 0, 0, PI * 0.5, () => {
        buildCargoDoor(builder, 0, 0.121, 5.697, -0.03, 2.612, 0x65_69_63, false);
        box(metal, 0xf2_ee_e3, 0, 2.83, 0.194, 6.274, 0.175, 0.427);
    });
};

const smallSubstation = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0xca_c7_bf, 0, 1.919, 0, 11.507, 4.573, 6.841);

    for (const s of sides) {
        builder.pose(s * 5.777, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: 6.852,
                z: 0.041,
                base: -0.166,
                h: 4.383,
                n: 1,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: 0xbd_b9_ae,
            });

            for (const x of [-1.629, 1.627]) {
                buildCargoDoor(builder, x, 0.056, 2.544, 0.176, 2.497, 0x70_72_74, false);
            }
        });

        box(matte, 0xc3_bc_b0, s * 5.721, 2.306, 0, 0.227, 4.754, 7.014);
    }

    const art = builder.graphic('dec-wall', 1488, 496, (ctx, w, h) => {
        ctx.drawImage(builder.w.yardMural, 0, 0, w, h);
        drawBrickMortar(ctx, w, h, 34.428, 11.774);
    });

    builder.panel(art, 0xeb_ee_ef, 0, 1.959, 3.462, 11.318, 3.781);
    box(metal, 0xa6_9f_94, 0, 4.214, 0, 11.627, 0.394, 7.438);
    box(metal, 0x68_69_66, 0, 4.423, 0, 11.691, 0.133, 7.377);

    for (const x of [-4.443, 4.443]) {
        box(metal, 0x85_80_79, x, 3.617, 3.488, 0.136, 0.796, 0.146);
    }
};

export const buildDekabristovOrangeYard = builder => {
    const {pose, ground} = builder;
    pose(-53.11, ground(-53.11, 0.079), 0.079, PI, () => smallSubstation(builder));
    pose(-63.44, ground(-63.44, -8.72), -8.72, 0, () => lawnEntrance(builder));
    builder.level(309);
    cork(builder, -25.038, -13.737, -6.451, 1.973, 0x66_87_53);
    cork(builder, -25.038, 1.973, -6.451, 10.367, 0x85_51_7b);
    cork(builder, -24.643, 10.367, -9.244, 18.935, 0xc1_60_48);
    pose(-15.437, ground(-15.437, -2.393), -2.393, 0, () => turbine(builder));
    pose(-16.792, ground(-16.792, 13.763), 13.763, 0.017, () => buildWoodenSwings(builder));

    pose(
        -19.867,
        ground(-19.867, -10.451),
        -10.451,
        0,
        () => buildPlaygroundArbour(builder),
        0.779,
    );

    pose(
        -10.907,
        ground(-10.907, -10.446),
        -10.446,
        -0.281,
        () => buildPapaninExerciseEquipment(builder),
        0.74,
    );

    for (const [x, z] of [
        [-23.662, -9.14],
        [-9.038, 5.61],
        [-21.134, 5.411],
    ]) {
        pose(x, ground(x, z), z, -0.165, () => buildSpringRider(builder, 0.091, 1));
    }

    for (const x of [-26.495, -5.164]) {
        for (const z of [-11.866, 3.037, 13.716]) {
            ballLamp(builder, x, z);
        }
    }

    builder.level();
};
