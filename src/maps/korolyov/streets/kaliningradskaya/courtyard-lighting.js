import {buildYardSeat} from '../../../../city/architecture/apartments/fixtures.js';
import {siteLamp} from '../../../../city/furniture/fixture-parts.js';
import {
    buildRoadSignGroup,
    paintAccessibleParkingSymbols,
} from '../../../../city/roads/restriction-signs.js';

import {
    house17LightPoles,
    house17CourtSigns,
    house17AccessibleSpaces,
    house17Benches,
    house17Bins,
} from './house-17-courtyard.js';

const {PI} = Math;
const paint = 0x30_4b_3d;
const steel = 0x62_5e_56;
const zinc = 0xb3_b6_b1;
const lead = 0x4a_48_44;

export const buildCourtyardLightMast = (builder, index, v) => {
    const {box, metal, matte, drum} = builder;

    const [x, z, a] = v,
        y = builder.ground(x, z);

    siteLamp(
        builder,
        x,
        z,
        a + PI * 0.5,
        {side: -1, reach: 1.961, bulb: -0.956, concrete: true},
        () =>
            builder.pose(x, y, z, a, () => {
                const lamp = index % 3 !== 2;
                box(builder.concrete, 0xa4_a0_9b, 0, 3.994, 0, 0.229, 9.186, 0.218);
                box(matte, 0x86_7b_69, 0, 0.863, 0.025, 0.253, 1.832, 0.281);
                box(metal, 0x66_63_60, 0, 6.213, 0, 0.254, 0.099, 0.272);
                box(metal, 0x8c_8a_83, 0, 7.799, 0, 0.241, 0.084, 0.331);

                builder.line(
                    metal,
                    steel,
                    [
                        [0, 6.163, 0.145],
                        [0, 7.283, 1.092],
                        [0, 7.661, 1.73],
                    ],
                    0.084,
                    0.082,
                    6,
                );

                builder.rod(metal, lead, [0, 7.831, 0.108], [0, 7.289, 1.091], 0.061, 0.061);
                box(metal, 0x69_69_63, 0, 7.644, 1.937, 0.368, 0.131, 0.779, 0, -0.116);

                box(
                    builder.lamp,
                    builder.light(lamp ? 0xff_f1_cc : 0xd9_ec_ff, 1.14),
                    0,
                    7.585,
                    2.01,
                    0.324,
                    0.076,
                    0.532,
                    0,
                    -0.122,
                );

                builder.level(206);
                box(metal, 0x45_47_3c, 0, 8.294, 0, 1.329, 0.082, 0.062);

                for (const s of [-1, 1]) {
                    drum(metal, 0x30_2b_26, s * 0.493, 8.377, 0, 0.072, 0.149, 0.059, 6);
                    drum(metal, zinc, s * 0.493, 8.393, 0, 0.079, 0.031, 0.081, 6);
                    box(metal, 0x75_65_56, 0, 4.016 + s * 0.56, 0, 0.287, 0.056, 0.288);
                }

                if (index % 2 === 0) {
                    box(metal, 0x70_69_5c, 0.054, 3.805, 0.139, 0.287, 0.584, 0.193);
                    box(metal, 0xd8_d2_ba, 0.054, 3.837, 0.232, 0.235, 0.432, 0.06);
                    box(matte, 0x50_48_40, 0.143, 3.836, 0.251, 0.029, 0.128, 0.057);

                    builder.rod(
                        metal,
                        0x37_38_37,
                        [0.087, 4.051, 0.142],
                        [0.087, 7.94, 0.163],
                        0.028,
                    );
                }

                if (index === 1 || index === 0 || index === 9 || index === 5) {
                    box(metal, 0xab_9f_83, 0, 5.144, 0.361, 0.094, 0.069, 0.627);
                    box(matte, 0xdf_de_d1, 0, 5.177, 0.708, 0.212, 0.176, 0.387, 0, 0.216);
                    box(metal, 0xe5_e7_db, 0, 5.256, 0.72, 0.26, 0.048, 0.464, 0, 0.214);
                    box(matte, 0x26_27_27, 0, 5.131, 0.918, 0.168, 0.127, 0.067, 0, 0.216);
                    builder.orb(builder.glass, 0x34_50_55, 0, 5.121, 0.938, 0.041, 0.046, 0.039, 6);
                }

                builder.level(116);

                if (index === 0 || index === 9) {
                    const label = builder.graphic('service-poster', 256, 144, (ctx, w, h) => {
                        ctx.fillStyle = '#efe442';
                        ctx.fillRect(0, 0, w, h);
                        ctx.fillStyle = '#31261c';
                        ctx.textAlign = 'center';
                        ctx.font = '900 48px Arial';
                        ctx.fillText('РЕМОНТ', w * 0.5, 49, 224);
                        ctx.font = 'bold 26px Arial';
                        ctx.fillText('СТИРАЛЬНЫХ', w * 0.5, 82, 229);
                        ctx.fillText('МАШИН', w * 0.5, 108);
                        ctx.fillRect(9, 115, 238, 3);

                        for (let i = 0; i < 15; i++) {
                            ctx.fillRect(11 + 16 * i, 119, 2, 24);
                        }
                    });

                    box(matte, 0x6d_65_34, 0, 3.221, 0.196, 0.54, 0.276, 0.074);
                    builder.panel(label, 0xff_ff_ff, 0, 3.223, 0.235, 0.521, 0.277);
                }

                builder.level();
            }),
    );
};

export const buildOverheadLightWire = (builder, i, j, n, sag, pointsOnMap = house17LightPoles) => {
    const {metal} = builder;

    const start = (k, step) => {
        if (Array.isArray(k)) {
            return k;
        }

        const [x, z, a] = pointsOnMap[k];
        return [x + step * Math.cos(a), 8.392 + builder.ground(x, z), z + step * Math.sin(a)];
    };

    builder.level(263);

    for (let k = 0; k < n; k++) {
        const step = k === 0 ? -0.498 : 0.498;

        const [x, y, z] = start(i, step),
            [u, h, v] = start(j, step);

        if (builder.w.damage) {
            const world = (worldX, worldY, worldZ) => {
                const [worldU, worldV] = builder.f.at(worldX, worldZ);
                return [worldU, builder.y + worldY, worldV];
            };

            builder.w.damage.wires.push({
                from: world(x, y, z),
                to: world(u, h, v),
                dip: sag + 0.184 * k,
            });

            continue;
        }

        const length = Math.hypot(u - x, v - z);
        const count = Math.ceil(length * 0.21) + 2;
        const points = [];

        for (let loopIndex = 0; loopIndex <= count; loopIndex++) {
            const t = loopIndex / count;

            points.push([
                x + (u - x) * t,
                y + (h - y) * t - 4 * t * (1 - t) * (sag + 0.184 * k),
                z + (v - z) * t,
            ]);
        }

        builder.line(metal, 0x36_2f_27, points, 0.025, 0.023);
    }

    builder.level();
};

const binShelter = builder => {
    const {box, matte, metal} = builder;
    const [x, z, w, d] = house17Bins;

    builder.pose(x, builder.ground(x, z), z, PI * 0.5, () => {
        const r = w * 0.5;
        const h = 2.553;
        const a = d * 0.5;
        box(builder.concrete, 0xa0_99_8d, 0, -0.177, 0, d + 0.344, 0.423, w + 0.33);

        const green = 0x0b_41_39,
            roof = 0x1e_3d_31;

        for (const s of [-1, 1]) {
            box(builder.corrugated, green, s * a, 1.065, 0, 0.087, 2.053, w);

            box(
                builder.corrugated,
                s > 0 ? green : 0xe6_e1_d5,
                s * d * 0.311,
                1.027,
                r,
                d * 0.204,
                2.063,
                0.078,
            );

            box(builder.corrugated, green, s * a * 0.5, 1.017, -r, a, 2.034, 0.09);
            box(metal, paint, s * a, 2.49, 0.061, 0.092, 0.115, w + 0.236);
            const tilt = s * 0.359;
            const length = (r + 0.302) / Math.cos(tilt);

            box(
                builder.corrugated,
                roof,
                0,
                h + 0.264,
                s * (r + 0.302) * 0.5,
                d + 0.452,
                0.095,
                length,
                0,
                tilt,
            );

            box(metal, paint, 0, h - 0.078, s * (r + 0.163), d + 0.463, 0.135, 0.087);
        }

        box(metal, roof, 0, h + 0.651, 0, d + 0.562, 0.086, 0.173);

        for (const u of [-a, -a * 0.5, 0, a * 0.5, a]) {
            for (const s of [-1, 1]) {
                box(metal, paint, u, 1.265, s * r, 0.093, 2.627, 0.093);

                builder.rod(
                    metal,
                    paint,
                    [u, 2.426, s * (r + 0.217)],
                    [u, h + 0.642, 0],
                    0.084,
                    0.077,
                );
            }

            box(metal, paint, u, 2.796, 0, 0.087, 0.667, 0.083);
        }

        builder.level(192);

        for (let i = 0; i < 5; i++) {
            const u = (i - 2) * 1.324;
            const c = [0x69_79_5c, 0x3f_58_46, 0x43_48_44, 0x1f_56_64, 0x57_59_5b][i];
            box(matte, c, u, 0.728, 0.616, 1.211, 1.039, 1.07);
            box(metal, 0x27_29_25, u, 1.294, 0.621, 1.271, 0.112, 1.168);
            box(matte, 0xe9_e5_d7, u, 0.951, 1.16, 0.517, 0.246, 0.033);
            box(matte, 0x3d_47_38, u, 0.92, 1.173, 0.403, 0.043, 0.033);

            for (const s of [-1, 1]) {
                box(metal, lead, u + 0.477 * s, 0.202, 1.026, 0.091, 0.18, 0.171);
            }
        }

        for (let j = 0; j < 3; j++) {
            box(metal, paint, 0, 2.124 + j * 0.137, -r, d, 0.049, 0.043);
        }

        box(matte, 0xb3_8a_5b, 0.061, 0.793, 1.464, 1.116, 1.424, 0.063, -0.342, 0.366);
        box(matte, 0xb4_a7_92, -0.769, 0.655, 1.569, 0.494, 1.107, 0.046, 0.081, 0.224, 0.183);
        builder.level();
    });
};

export const buildKaliningradskayaYardFixtures = builder => {
    for (const [i, v] of house17LightPoles.entries()) {
        buildCourtyardLightMast(builder, i, v);
    }

    for (const [a, b, n, s] of [
        [0, 1, 2, 0.741],
        [1, 2, 2, 0.682],
        [2, 3, 1, 1.248],
        [3, 4, 1, 0.467],
        [4, 5, 1, 0.698],
        [5, 6, 1, 0.789],
        [6, 7, 1, 0.847],
        [7, 8, 2, 0.939],
        [8, 9, 2, 0.282],
        [9, 10, 2, 0.941],
        [10, 2, 1, 0.831],
        [0, [-26.681, 10.36, 31.61], 1, 0.317],
        [3, [30.661, 11.114, -14.53], 1, 0.487],
    ]) {
        buildOverheadLightWire(builder, a, b, n, s);
    }

    for (const [i, [x, z, a]] of house17Benches.entries()) {
        builder.pose(0, builder.ground(x, z), 0, 0, () =>
            buildYardSeat(builder, x, z, a, i % 3 === 0 ? 1 : 0, i % 2 ? 0x18_57_45 : 0x9b_45_37),
        );
    }

    buildRoadSignGroup(builder, house17CourtSigns);

    paintAccessibleParkingSymbols(
        builder,
        house17AccessibleSpaces.map(z => [3.816, z, PI * 0.5]),
    );

    binShelter(builder);
};
