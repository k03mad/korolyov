import * as T from 'three';

import {createInstances} from '../../engine/geometry/instances.js';
import {standard} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';

// one draw call for every pair of doors in the streamed neighbourhood
export const createGarageDoorPool = world => {
    const map = new T.Texture(world.workshops);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    map.needsUpdate = true;

    const material = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.239, 0.648, {map, side: T.FrontSide}),
        'workshop',
    );

    const stock = material.onBeforeCompile;

    material.onBeforeCompile = (p, r) => {
        stock(p, r);

        p.vertexShader = `attribute vec4 detail;varying float jamb;\n${p.vertexShader.replace(
            '#include <uv_vertex>',
            `
      #include <uv_vertex>
      vMapUv=detail.xy+uv*detail.zw;
      jamb=uv.y;
    `,
        )}`;

        p.fragmentShader = `varying float jamb;\n${p.fragmentShader.replace(
            '#include <map_fragment>',
            `
      #include <map_fragment>
      diffuseColor.rgb*=mix(.48,1.,smoothstep(.0,.27,jamb))*(1.-.33*smoothstep(.87,1.,jamb));
    `,
        )}`;
    };

    return createInstances(world.decor, new T.PlaneGeometry(), material, 1728, false, true);
};

const finish = [
    0xe9_e1_d8, 0xf5_eb_df, 0xff_ff_ff, 0xc0_c7_ca, 0xec_db_c8, 0x92_7c_6a, 0xd7_d8_d1, 0x96_a3_b2,
    0xd9_e6_ed, 0xd4_e8_d1,
];

const roller = [0xd2_cf_c0, 0x85_72_5c, 0x60_67_66, 0x84_98_9b, 0x9d_8b_7b];
const edge = 0x4d_46_41;

// work in metres along the wall, including the varying grade under long rows
export const buildGarageRows = ({land}, pool, {part, panel}) =>
    function (building, side, d) {
        const {x, z, l, a, front, near, rank, angled} = side;
        const factory = building.type === 4;
        const cooperative = building.id >= 2343 && building.id <= 2346;
        const school = building.id === 2593;

        if (building.id === 2347) {
            return;
        }

        const alley = l > 6.36 && rank === 0 && !angled && near < 7.8;
        const doors = ((alley && !factory) || (front && near < 28)) && near > -0.51 && l > 3.74;
        const h = building.height;

        const c = Math.cos(a),
            s = Math.sin(a);

        if (!factory && !building.simple) {
            part('trim', 0x5b_57_53, 0, h - 0.006, 0.008, l + 0.139, 0.096, 0.264);
        }

        if (!doors) {
            if (cooperative && l > 5 && l < 45 && d < 125 ** 2) {
                part('trim', 0xb6_60_39, 0, h - 0.973, 0.017, l + 0.02, 0.308, 0.038);
                part('trim', 0xb5_61_39, 0, h - 1.397, 0.017, l + 0.02, 0.086, 0.038);
            }

            return;
        }

        let spacing;

        if (factory) {
            spacing = 5.088;
        } else {
            spacing = cooperative ? 3.558 : 3.654;
        }

        const n = Math.max(1, Math.round(l / spacing));
        const m = l / n;
        const start = Math.floor(building.seed * 3013 + Math.abs(a) * 154);
        const first = 1 + (start % Math.max(1, 140 - n));
        const cable = (cooperative || building.tile === 14) && n > 2;

        if (cable && d < 110 ** 2) {
            part('trim', 0x37_35_34, 0, h - 0.181, 0.066, l, 0.024, 0.024);
        }

        for (let i = 0; i < n && !pool.shutters.full(); i++) {
            const u = (i + 0.5 - n * 0.5) * m;
            const serial = start + i * 127;

            let tile;

            if (school) {
                tile = 3;
            } else if (factory) {
                tile = 5;
            } else if (cooperative && serial % 5 < 3) {
                tile = serial % 3 ? 0 : 4;
            } else {
                tile = (serial + (((serial * serial) >> 7) & 9)) % 6;
            }

            let tint;

            if (school) {
                tint = 0xe5_f4_ed;
            } else {
                tint = tile === 5 ? roller[serial % 5] : finish[((serial * serial) >> 4) % 10];
            }

            const width = Math.min(
                m - (factory ? 0.544 : 0.449),
                factory ? 4.316 : 2.891 + (serial % 3) * 0.039,
            );

            const px = x + c * u,
                pz = z + s * u;

            const foot = land(px, pz) - building.y - 0.066;

            const height = Math.min(
                h - foot - 0.143,
                factory ? 4.148 : (cooperative ? 2.104 : 2.215) + (serial % 3) * 0.105,
            );

            if (height < 1.473) {
                continue;
            }

            const y = foot + height * 0.5;
            const wide = width + 0.08;
            const base = height + foot;
            part('trim', edge, u, y, 0.035, wide, height + 0.078, 0.108);

            pool.shutters.put(
                tint,
                px - s * 0.092,
                building.y + y,
                pz + c * 0.092,
                width,
                height,
                1,
                a,
                ((tile % 3) + 0.006) / 3,
                (1 - Math.floor(tile / 3) + 0.006) * 0.5,
                0.329333,
                0.494,
            );

            if (!factory && d < 105 ** 2) {
                if (cable && serial % 3) {
                    const q = u + m * 0.32,
                        r = 0.397 + 0.149 * (serial % 4);

                    part('rod', 0x82_7d_75, q, h + r * 0.41, -0.584, 0.176, r + 0.2, 0.176);

                    part(
                        'rod',
                        serial % 2 ? 0xa0_44_2f : edge,
                        q,
                        h + r * 0.91,
                        -0.584,
                        0.239,
                        0.158,
                        0.239,
                    );

                    if (d < 52 ** 2) {
                        part('rod', 0x29_2d_2f, q, h + r - 0.012, -0.584, 0.147, 0.194, 0.147);
                    }
                }

                if (cable && serial % 5 === 0) {
                    part('trim', 0x4b_48_44, u, h - 0.146, 0.148, 0.39, 0.166, 0.243);
                    part('bright', 0xd9_d4_c3, u, h - 0.181, 0.279, 0.311, 0.117, 0.056);
                }
            }

            if (d > 69 ** 2) {
                continue;
            }

            if (!school && serial % 4 && tile !== 4) {
                const label = String(first + i);
                const offset = u + width * 0.328;

                for (let j = 0; j < label.length; j++) {
                    panel(
                        `stencil${label[j]}`,
                        offset + (j - 0.5 * label.length + 0.5) * 0.11,
                        base - 0.313,
                        0.102,
                        0.107,
                        0.166,
                    );
                }
            }

            if (d > 41 ** 2) {
                continue;
            }

            part('steel', edge, u, y, 0.107, 0.026, height + 0.058, 0.035);
            const t = tile === 4 ? 0.31 : 0.532;

            part(
                'steel',
                tile === 2 ? 0x92_4e_43 : 0x74_6e_64,
                u + 0.027,
                foot + height * t,
                0.128,
                0.116,
                0.118,
                0.074,
            );

            if (serial % 3 !== 1) {
                part(
                    'trim',
                    0x3e_3a_32,
                    u + 0.014,
                    foot + height * t - 0.062,
                    0.164,
                    0.063,
                    0.071,
                    0.042,
                );
            }

            if (serial % 3 === 2 && height > 2.212 && h > base + 0.259) {
                part('trim', 0x53_50_4b, u - 0.891, base + 0.14, 0.053, 0.359, 0.147, 0.108);

                for (let j = 0; j < 3; j++) {
                    part(
                        'trim',
                        0x2d_29_27,
                        u - 0.891,
                        base + 0.088 + 0.045 * j,
                        0.11,
                        0.321,
                        0.018,
                        0.025,
                    );
                }
            }
        }
    };
