import {rect} from '../../../../core/planar.js';

const footpathStops = [
    {x: 0, z: -4.454, a: 0},
    {x: 0.136, z: 14.281, a: -0.139, hasBrace: true},
];

// local barrier sections and their collision shapes share all corner points
export const prepareRailGuards = (cityData, walk) => {
    const {name, f, width, ends} = walk;
    const sections = [];

    const rail = (x, z, u, v, kind = 'rail') => {
        const length = Math.hypot(u - x, v - z);
        const angle = Math.atan2(v - z, u - x);
        const height = kind === 'screen' ? 2.98 : 1.04;

        const x0 = (x + u) / 2,
            z0 = (z + v) / 2;

        // leave the shared post to the adjoining fence segment
        const bodyLength = kind === 'screen' ? length - 0.18 : length;
        cityData.add(rect(...f.at(x0, z0), bodyLength, 0.102, f.a + angle), height, 'rail');
        sections.push({x, z, u, v, length, angle, kind});
    };

    if (name === 'arcade') {
        // узкие поперечины не пускают машины на настил, по бокам проходят люди
        for (const {x, z, a, hasBrace} of footpathStops) {
            cityData.add(rect(...f.at(x, z), 1.019, 0.062, f.a + a), 0.443, 'rail');

            if (hasBrace) {
                cityData.add(
                    rect(
                        ...f.at(x - 0.39 * Math.sin(a), z + 0.39 * Math.cos(a)),
                        0.077,
                        0.796,
                        f.a + a,
                    ),
                    0.448,
                    'rail',
                );
            }
        }

        // joint of the two corrugated screens facing the square
        rail(-4.232, 14.07, -1.484, 13.881, 'screen');
        rail(1.482, 13.467, 5.021, 12.827, 'screen');

        for (const sign of [-1, 1]) {
            rail((sign * width) / 2, 4.03, sign * 1.48, 13.67 - sign * 0.202, 'mesh');
        }
    }

    if (name === 'leonidovka') {
        for (const end of ends) {
            const s = end.side;
            const row = (x, z, u, v) => rail(s * x, end.edge + s * z, s * u, end.edge + s * v);
            row(-1.04, 2.27, -1.04, 4.22);
            row(-1.04, 4.22, 0.87, 4.22);
            row(-2.87, 2.27, -2.87, 6.42);
            row(-2.87, 6.42, 0.13, 6.42);
            row(1.04, 2.27, 2.87, 2.27);
            row(2.87, 2.27, 2.87, 8.52);
            row(0.13, 6.42, 0.13, 8.52);
            row(-2.87, 2.27, -1.04, 2.27);
        }
    }

    if (name === 'valentinovka') {
        const [north, south] = ends;
        const v = north.edge - 1.53;
        const z = south.edge + 1.53;
        rail(-1.52, v, -10.65, v, 'ochre');
        rail(1.52, v - 2.22, -8.12, v - 2.22, 'ochre');
        rail(-10.65, v, -10.65, v - 3.85, 'ochre');
        rail(1.52, south.edge, 11.46, south.edge + 0.06, 'ochre');
        rail(-1.52, z + 2.36, 6.95, z + 2.36, 'ochre');
        rail(9.79, z + 1.69, 9.79, z + 3.69, 'ochre');
    }

    if (name === 'komitetskaya' || name === 'nesterenko') {
        for (const {edge, side} of ends) {
            for (const sign of [-1, 1]) {
                const x = (sign * width) / 2;
                rail(x, edge + side * 0.28, x + sign * 7.035, edge + side * 0.434, 'mesh');
            }
        }
    }

    walk.guards = sections;
};

const tin = 0xb2_b4_ae;
const grey = 0x9a_9f_a2;
const rust = 0xaa_3a_2e;

export const buildRailGuards = (builder, walk) => {
    const {metal, matte, level, ground, box, rod, pose} = builder;

    for (const {x, z, u, v, angle, length, kind} of walk.guards) {
        const y = ground(x, z);
        const k = ground(u, v) - y;

        pose(x, y, z, angle, () => {
            const pt = (t, h) => [t * length, k * t + h, 0];

            if (kind === 'screen') {
                box(metal, tin, length / 2, 1.399, 0, length, 3.148, 0.126);
                level(167);

                for (let i = 0; i < 23; i++) {
                    box(metal, grey, length / 2, 0.098 + i * 0.127, 0, length, 0.039, 0.181);
                }

                level();
                return;
            }

            const ochre = kind === 'ochre';
            const color = ochre ? 0xbd_93_42 : tin;
            const n = Math.ceil(length / 1.557);

            for (let i = 0; i <= n; i++) {
                box(metal, color, ...pt(i / n, 0.493), 0.059, 1.074, 0.059);
            }

            for (const h of [0.233, 0.844, 1.017]) {
                rod(
                    metal,
                    h > 1 && (ochre || walk.name === 'arcade') ? rust : color,
                    pt(0, h),
                    pt(1, h),
                    0.052,
                    0.056,
                );
            }

            level(129);

            if (kind === 'mesh') {
                const bars = Math.ceil(length / 0.152);

                for (let i = 1; i < bars; i++) {
                    box(metal, tin, ...pt(i / bars, 0.544), 0.024, 0.615, 0.024);
                }
            } else {
                for (let i = 0; i < n; i++) {
                    for (const s of [-1, 1]) {
                        rod(
                            metal,
                            color,
                            pt(i / n, 0.54 + 0.29 * s),
                            pt((i + 1) / n, 0.54 - 0.29 * s),
                            0.037,
                            0.041,
                        );
                    }
                }
            }

            level();
        });
    }

    if (walk.name === 'arcade') {
        const y = ground(0, 13.67);

        pose(0, y, 13.67, -0.139, () => {
            box(metal, tin, 0, 2.592, 0, 3.115, 0.768, 0.154);

            for (let i = 0; i < 6; i++) {
                box(metal, grey, 0, 2.262 + i * 0.127, 0, 3.04, 0.039, 0.183);
            }

            for (const s of [-1, 1]) {
                box(metal, tin, s * 1.49, 1.401, 0, 0.1, 3.153, 0.211);
            }
        });

        for (const {x, z, a, hasBrace} of footpathStops) {
            pose(x, ground(x, z), z, a, () => {
                for (const s of [-1, 1]) {
                    box(metal, rust, s * 0.485, 0.202, 0, 0.043, 0.44, 0.05);
                }

                box(metal, rust, 0, 0.417, 0, 1, 0.054, 0.054);

                if (hasBrace) {
                    box(metal, rust, 0, 0.417, 0.39, 0.077, 0.061, 0.796);
                }
            });
        }
    }

    if (walk.name === 'valentinovka') {
        for (const {side, edge} of walk.ends) {
            const w = side < 0 ? 10.61 : 9.78;
            const x = side * w * 0.5;
            const z = edge + side * 2.675;
            const slope = Math.atan((ground(x + w / 2, z) - ground(x - w / 2, z)) / w);
            box(matte, 0x92_8c_80, x, ground(x, z) - 0.055, z, w, 0.176, 2.38, 0, 0, slope);
        }
    }

    if (walk.name === 'leonidovka') {
        for (const end of walk.ends) {
            const {side, edge} = end;
            const z = edge + side * 5.36;
            box(matte, 0x97_94_8b, 0, ground(0, z) - 0.055, z, 5.94, 0.172, 6.74);
        }
    }
};
