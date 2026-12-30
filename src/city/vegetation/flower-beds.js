import * as T from 'three';

import {random} from '../../core/planar.js';
import {basic, standard} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';

const cells = [
    [0.007, 0.531, 0.488, 0.393],
    [0.509, 0.532, 0.485, 0.374],
    [0.009, 0.056, 0.478, 0.344],
    [0.505, 0.059, 0.488, 0.381],
];

const stems = cells.map(([u, v, w, h]) => {
    const geometry = new T.PlaneGeometry(1, 1, 2, 2);
    const {uv, position} = geometry.attributes;

    for (let i = 0; i < position.count; i++) {
        const s = uv.getX(i),
            t = uv.getY(i);

        uv.setXY(i, u + s * w, v + t * h);
        position.setXYZ(i, s - 0.5, t, (s - 0.5) ** 2 * 0.761 + 0.123 * Math.sin(t * 3.23));
    }

    geometry.computeVertexNormals();
    return geometry;
});

const bedding = world => {
    const map = new T.Texture(world.parterre);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    map.needsUpdate = true;

    const material = applyCityLighting(
        world,
        basic(0xff_ff_ff, {map, alphaTest: 0.637, vertexColors: true}),
        'herb',
    );

    const core = material.onBeforeCompile;
    material.customProgramCacheKey = () => `flower-borders/${world.quality}`;

    material.onBeforeCompile = (s, r) => {
        core(s, r);

        s.vertexShader = `uniform vec4 vehiclePos; varying float tip;\n${s.vertexShader.replace(
            '#include <project_vertex>',
            `
      tip=clamp(fract(uv.y*2.)*1.32-.09,0.,1.);
      float rustle=sin(windT*1.739+vRoadWorld.x*2.761+vRoadWorld.z*3.532);
      transformed.x+=.016*tip*tip*rustle;
      vec2 off=vRoadWorld.xz-vehiclePos.xz;
      float bend=1.-smoothstep(.928,2.388,length(off));
      transformed.y-=tip*.297*bend;
      transformed.xz+=off*(.116*tip*bend);
      #include <project_vertex>
    `,
        )}`;

        s.fragmentShader = `varying float tip;\n${s.fragmentShader.replace(
            '#include <color_fragment>',
            `
      float petal=smoothstep(.011,.118,max(diffuseColor.b,diffuseColor.r)-.71*diffuseColor.g);
      diffuseColor.rgb*=mix(vec3(.671,.778,.654),vColor.rgb,petal);
      diffuseColor.rgb*=(.541+.721*tip);
    `,
        )}`;
    };

    return material;
};

// three bowed sprays per planting, sharing one material from the flower beds to the hanging baskets
export const clumps = (p, seed = 352) => {
    const {geometry, w} = p;
    w.bedding ??= bedding(w);
    const mat = w.bedding;
    const rng = random(seed);
    const colour = new T.Color();

    const tints = [
        0xff_ff_ff, 0xff_ff_fb, 0xe2_d5_ff, 0xff_ff_e0, 0xff_80_9a, 0xff_58_31, 0xda_30_58,
        0xff_ad_39,
    ];

    const kinds = [0, 1, 2, 3, 1, 3, 1, 3];

    return (x, y, z, h, k, width = h * 1.635) => {
        const a = 2 * Math.PI * rng();
        const l = h * (0.896 + 0.188 * rng());
        const g = stems[kinds[k]];
        const wide = width * (0.94 + 0.137 * rng());

        for (let i = 0; i < 3; i++) {
            const tilt = (0.201 + rng() * 0.329) * (i === 2 ? -1 : 1);
            const scale = 0.81 + 0.278 * rng();
            colour.setHex(tints[k]).multiplyScalar(0.847 + 0.347 * rng());

            geometry(
                mat,
                colour,
                g,
                x,
                y,
                z,
                wide,
                l * scale,
                l,
                a + i * 2.092,
                tilt,
                0.171 * (rng() - 0.5),
            );
        }
    };
};

const canna = (builder, x, y, z, h, rng) => {
    const turns = 2 * Math.PI * rng();

    builder.rod(
        builder.matte,
        0x6f_93_44,
        [x, y, z],
        [x + 0.038, y + h * 0.808, z],
        0.017,
        0.02,
        5,
    );

    for (let i = 0; i < 7; i++) {
        const a = turns + i * 2.356,
            c = Math.cos(a),
            s = Math.sin(a);

        const length = h * (0.275 + 0.287 * rng()) * (1 - i * 0.074);
        const height = h * (0.528 + i * 0.066);
        const start = h * (0.121 + i * 0.096);
        const ribbon = [];

        for (let n = 0; n < 6; n++) {
            const t = n * 0.2,
                w = 0.156 * h * Math.sin(Math.PI * t) ** 0.749;

            const u = t * length * 0.944,
                v = t ** 1.426 * length * 0.201;

            ribbon.push(
                [-1, 0, 1].map(m => {
                    const q = m * w - v;

                    return [
                        x + c * u + s * q,
                        y +
                            start +
                            (height - start) * t +
                            0.041 * Math.abs(m) * w +
                            0.125 * h * Math.sin(t * 2.698),
                        z + s * u - c * q,
                    ];
                }),
            );
        }

        builder.skin(builder.matte, i % 2 ? 0x6f_98_37 : 0x84_a9_35, ribbon);
    }
};

// the flower bed occupies the entire splitter island, including the round end by the turn
const turf = p => {
    const {w} = p;

    if (w.lawnBed) {
        return w.lawnBed;
    }

    const mesh = applyCityLighting(
        w,
        standard(0xff_ff_ff, 0.012, 0.877, {
            map: w.lawnMap,
            bumpMap: w.lawnMap,
            bumpScale: 0.105,
            side: T.DoubleSide,
            vertexColors: true,
        }),
        'flower-soil',
    );

    mesh.userData.repeat = 3.721;
    return (w.lawnBed = mesh);
};

const keep = builder => {
    const {ground} = builder;

    const outline = [
        [-8.436, -18.68],
        [-7.916, 9.066],
        [-7.757, 11.771],
        [-7.297, 13.102],
        [-6.43, 14.22],
        [-5.287, 15.09],
        [-3.436, 15.702],
        [-0.572, 15.888],
        [1.658, 15.592],
        [3.345, 14.971],
        [4.542, 13.877],
        [5.381, 12.747],
        [5.801, 10.692],
        [12.547, -20.785],
        [12.479, -21.673],
        [11.781, -22.432],
        [10.421, -22.759],
        [-5.852, -20.538],
        [-7.477, -20.162],
        [-8.084, -19.633],
    ];

    const path = [];

    for (let i = 0; i < outline.length; i++) {
        const [x, z] = outline[i],
            [u, v] = outline[(i + 1) % outline.length];

        const n = Math.max(1, Math.round(Math.hypot(u - x, v - z) / 1.613));

        for (let j = 0; j < n; j++) {
            path.push([x + ((u - x) * j) / n, z + ((v - z) * j) / n]);
        }
    }

    const n = path.length;
    const light = 0xe3_e2_d9;
    const dark = 0x32_33_36;
    const soil = turf(builder);
    const vertex = (x, z, r, h) => [x * r, ground(x * r, z * r) + h, z * r, x * r, z * r];

    const rim = (scale, bump) => {
        const points = path.map(([x, z]) => vertex(x, z, scale, bump));
        return [...points, points[0]];
    };

    builder.skin(soil, new T.Color(1.111, 1.429, 0.906), [
        rim(1, 0.04),
        rim(0.89, 0.066),
        rim(0.724, 0.05),
        rim(0.384, 0.046),
        rim(0, 0.046),
    ]);

    const shade = builder.concrete;

    for (let i = 0; i < n; i++) {
        const [x, z] = path[i],
            [u, v] = path[(i + 1) % n];

        const length = Math.hypot(u - x, v - z);

        const a = ground(x, z),
            b = ground(u, v);

        const col = i % 2 ? light : dark;

        builder.pose(
            (x + u) * 0.5,
            (a + b) * 0.5,
            (z + v) * 0.5,
            Math.atan2(v - z, u - x),
            () => {
                builder.box(shade, col, 0, 0.048, 0, length + 0.026, 0.191, 0.187);
            },
            1,
            0,
            Math.atan2(b - a, length),
        );
    }
};

export const buildFlowerIsland = builder => {
    keep(builder);
    const rnd = random(7461);
    const plant = clumps(builder, 82);

    const ring = (r, k, n) => {
        const first = rnd() * 0.6;
        const points = [];

        for (let i = 0; i < n; i++) {
            const a = (i * Math.PI * 2) / n + first;

            const u = Math.cos(a),
                v = Math.sin(a);

            const t = 1 + 0.037 * Math.cos(4 * a + r * 0.81);

            const x = u * 5.172 * r * t,
                z = v * 8.978 * r * t;

            points.push([x - 0.049 * z, builder.ground(x - 0.049 * z, z), z]);
        }

        for (const [x, y, z] of points) {
            plant(
                x + rnd() * 0.067,
                y + 0.008,
                z + 0.071 * rnd(),
                0.281 + rnd() * 0.087,
                k,
                0.575 + rnd() * 0.123,
            );
        }
    };

    // dark planting soil under the concentric bands of marigolds, petunias and coleus
    const rim = (r, h) =>
        Array.from({length: 57}, (_, i) => {
            const a = (2 * Math.PI * i) / 56,
                dr = r * (1 + 0.037 * Math.cos(4 * a + 0.81));

            const z = 8.976 * dr * Math.sin(a);
            const x = 5.177 * dr * Math.cos(a) - 0.049 * z;
            return [x, builder.ground(x, z) + h, z, x, z];
        });

    builder.skin(builder.gravel, 0x7d_68_53, [
        rim(1.039, 0.028),
        rim(1.016, 0.087),
        rim(0.71, 0.092),
        rim(0.001, 0.107),
    ]);

    builder.level(215);
    const beds = [0, 0, 6, 2, 4, 1, 1, 7, 0, 7, 6, 3];

    for (const [i, tone] of beds.entries()) {
        const f = (i + 1.85) / (beds.length + 1.85);
        ring(f, tone, Math.round(86 * f));
    }

    builder.level(102);

    for (let i = 0; i < 18; i++) {
        const a = (i * Math.PI) / 9;

        const x = Math.cos(a) * 0.598 * rnd(),
            z = Math.sin(a) * 1.233 * rnd();

        canna(builder, x, builder.ground(x, z) + 0.08, z, 0.557 + rnd() * 0.317, rnd);
    }

    builder.level();
};
