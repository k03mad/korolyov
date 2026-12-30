import * as T from 'three';

import {createAtlasTile} from '../../engine/geometry/assembly.js';
import {standard} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';

// sections in thousandths of the casting's height, with positive z towards the inscription
const {PI, sin, cos, abs, exp} = Math;
const mass = 0xd2_de_da;
const fold = 0xb3_c3_b9;
const deep = 0x67_79_6c;
const polish = 0xe6_ef_e8;
const bell = x => exp(-x * x);
const power = (a, n) => Math.sign(a) * abs(a) ** n;

// colour the deep recesses once when baking this small object, before it joins the street batches
const occlusion = ([x, y, z]) => {
    if (y >= 862 && z > 65) {
        const u = abs(x + 3);
        const dip = (a, h, r, d) => bell((u - a) / r) * bell((y - h) / d);
        const socket = dip(21, 935, 15.5, 6.418);
        const lip = dip(9, 894, 9, 2.9);

        const chin = dip(7, 906, 9, 3.994),
            ear = dip(44, 921, 6.27, 19);

        const brow = dip(21, 947, 17, 5.04),
            cheek = dip(26, 922, 12, 8.84);

        const laugh = bell((u - 19 + (y - 901) * 0.726) / 3.41) * bell((y - 899) / 13.421);

        return Math.max(
            0.18,
            1 -
                0.741 * socket -
                0.338 * lip -
                0.642 * chin -
                0.163 * ear +
                0.217 * brow +
                0.139 * cheek -
                0.398 * laugh,
        );
    }

    if (y > 830) {
        return z > 0 ? 0.679 + 0.301 * bell((y - 861) / 15.237) : 0.837;
    }

    const u = abs(x);
    const inside = Math.max(0, 1 - bell((y - 288) / 311));

    if (z < 0) {
        return 0.887 + 0.113 * bell(u / 88);
    }

    if (y < 495) {
        return (0.381 + 0.623 * bell((u - 89) / 55)) * (z < 86 ? 0.647 + inside * 0.313 : 0.994);
    }

    return Math.max(
        0.212,
        0.977 -
            0.457 * bell((u - 42) / 12) * bell((y - 731) / 127) -
            0.517 * bell((u - 137) / 18) * bell((y - 681) / 94),
    );
};

export const createBronzeCastingTools = (builder, verdigris = false) => {
    builder.w.bronzeTile ??= createAtlasTile(builder.w.pediment, 1, 0);
    const map = builder.w.bronzeTile;

    const metal = applyCityLighting(
        builder.w,
        standard(0xff_ff_ff, 0.452, 0.541, {
            map,
            bumpMap: map,
            bumpScale: 0.021,
            roughnessMap: map,
            side: T.DoubleSide,
            vertexColors: true,
            emissiveMap: map,
            emissive: 0xff_e6_c6,
            emissiveIntensity: 0.027,
        }),
        verdigris ? 'cast-verdigris' : 'cast-bronze',
    );

    const compose = metal.onBeforeCompile;

    metal.onBeforeCompile = (s, r) => {
        compose(s, r);

        if (verdigris) {
            s.vertexShader = `varying vec3 patinaPoint;\n${s.vertexShader.replace(
                '#include <begin_vertex>',
                '#include <begin_vertex>\npatinaPoint=transformed;',
            )}`;

            s.fragmentShader = `varying vec3 patinaPoint;\n${s.fragmentShader
                .replace(
                    '#include <map_fragment>',
                    `#include <map_fragment>
        float rubbed=smoothstep(.031,.37,vColor.r-vColor.b);
        vec3 brass=diffuseColor.rgb*vec3(1.22,1.251,1.32);
        float bright=dot(brass,vec3(.27,.53,.2));
        diffuseColor.rgb=mix(mix(brass,vec3(bright),.469)*vec3(.626,.835,.92),
          brass*vec3(1.489,1.,.559),rubbed);
      `,
                )
                .replace(
                    '#include <normal_fragment_maps>',
                    `#include <normal_fragment_maps>
        vec3 knee=(patinaPoint-vec3(-.096,1.074,.44))*vec3(8.9,19.7,7.3);
        vec3 boot=(patinaPoint-vec3(.066,.503,.712))*vec3(14.,21.,12.);
        float patina=dot(diffuseColor.rgb,vec3(.287,.523,.19));
        float touch=1.-smoothstep(.067,1.524,min(dot(knee,knee),dot(boot,boot))-.75*patina);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.171,.071)*(.49+4.*patina),touch);
        roughnessFactor=mix(roughnessFactor,.214,touch);
        metalnessFactor=mix(metalnessFactor,.771,touch);
      `,
                )}`;
        }

        s.fragmentShader = s.fragmentShader
            .replace(
                '#include <roughnessmap_fragment>',
                `#include <roughnessmap_fragment>
        roughnessFactor=clamp(.318+roughnessFactor*.94,.328,.598);
      `,
            )
            .replace(
                '#include <opaque_fragment>',
                `
        vec3 face=inverseTransformDirection(normal,viewMatrix);
        float sky=clamp(face.y*.82+.37,0.,1.);
        float foot=max(.0,dot(face,vec3(-.69,-.68,.23)));
        float ridge=max(.0,dot(face,vec3(.24,.499,-.833)));
        vec3 aged=diffuseColor.rgb*vec3(.796,1.036,.913)*(.49+.51*sky);
        outgoingLight+=aged*.407;
        outgoingLight+=(diffuseColor.rgb+.021)*vec3(1.,.871,.666)*
          (foot*foot*.074+ridge*ridge*.24);
        #include <opaque_fragment>
      `,
            );
    };

    const ellipsoid = (tint, x, y, z, rx, ry, rz, n = 10) =>
        builder.orb(metal, tint, x, y, z, rx, ry, rz, n);

    const relief = (tint, rows, flip = false, scale = 352) => {
        let arc = 0;

        const front = rows.map((row, i) => {
            if (i) {
                arc += Math.hypot(...row[0].map((x, k) => x - rows[i - 1][0][k]));
            }

            let u = 0;

            return row.map(([x, y, z], j) => {
                if (j) {
                    const a = row[j - 1];
                    u += Math.hypot(x - a[0], y - a[1], z - a[2]);
                }

                return [x, y, z, u / scale, arc / scale];
            });
        });

        builder.skin(metal, tint, front, flip, occlusion);
    };

    const section = (tint, rows, n = 24, modify = null) => {
        relief(
            tint,
            rows.map(([y, x, z, w, face, back = face, e = 0.918], i) =>
                Array.from({length: n + 1}, (_, j) => {
                    const a = ((j * 2) / n - 1) * PI;
                    const s = sin(a);
                    const c = cos(a);
                    const point = [x + w * power(s, e), y, z + power(c, e) * (c > 0 ? face : back)];
                    return modify ? modify(point, s, c, a, i) : point;
                }),
            ),
        );
    };

    const fillet = (tint, points, width, sides = 7) => {
        const path = new T.CatmullRomCurve3(points.map(([x, y, z]) => new T.Vector3(x, y, z)));
        const slices = (points.length - 1) * 2;
        const frames = path.computeFrenetFrames(slices, false);
        const v = new T.Vector3();

        relief(
            tint,
            Array.from({length: slices + 1}, (_, i) => {
                const u = i / slices;
                const t = path.getPointAt(u);
                const radius = width * (0.32 + 0.68 * sin(u * PI) ** 0.392);

                return Array.from({length: sides + 1}, (_itemValue, k) => {
                    const a = (PI * 2 * k) / sides;

                    v.copy(t)
                        .addScaledVector(frames.normals[i], radius * cos(a))
                        .addScaledVector(frames.binormals[i], radius * sin(a));

                    return [v.x, v.y, v.z];
                });
            }),
        );
    };

    return {
        metal,
        section,
        relief,
        ellipsoid,
        fillet,
        skin: (tone, rows) => builder.skin(metal, tone, rows, false, occlusion),
    };
};

const stride = ({section, relief, fillet}) => {
    for (const s of [-1, 1]) {
        const front = s > 0;

        const mx = front ? 69 : -81,
            mz = front ? 114 : -132;

        // broader toes, stepped outsole and a compressed heel beneath the lifted rear trouser cuff
        for (const upper of [false, true]) {
            const rows = upper
                ? [
                      [8, 115, 41],
                      [15, 111, 39],
                      [25, 98, 36],
                      [49, 59, 32],
                      [63, 34, 25],
                      [65, 27, 19],
                  ]
                : [
                      [-2, 111, 40],
                      [1, 117, 43],
                      [9, 117, 42],
                      [12, 112, 39],
                  ];

            section(
                upper ? mass : fold,
                rows.map(([y, f, w]) => [y, mx, mz, w, f, 51, 0.731]),
                24,
                ([x, y, z]) => {
                    const u = z - mz;
                    const heel = front ? 0 : Math.max(0, 49 - u) * 0.214;
                    return [x + s * u * 0.13, y + heel + Math.max(0, u - 94) * 0.21, z];
                },
            );

            if (upper) {
                fillet(
                    fold,
                    [
                        [mx - 33, 19, mz + 24],
                        [mx - 12, 31, mz + 41],
                        [mx + 31, 24, mz + 45],
                    ],
                    1.83,
                );
            }
        }

        const rows = front
            ? [
                  [22, 73, 109, 38, 53, 51],
                  [38, 72, 109, 44, 55, 53],
                  [51, 70, 111, 43, 59, 49],
                  [58, 72, 108, 38, 53, 47],
                  [71, 70, 107, 43, 51, 51],
                  [92, 73, 105, 49, 59, 57],
                  [112, 74, 103, 49, 61, 61],
                  [154, 73, 105, 49, 64, 61],
                  [206, 75, 111, 51, 61, 64],
                  [247, 78, 111, 51, 68, 72],
                  [279, 77, 109, 48, 70, 75],
                  [315, 76, 108, 49, 69, 76],
                  [336, 78, 102, 51, 73, 72],
                  [355, 76, 94, 55, 74, 77],
                  [380, 69, 78, 56, 74, 83],
                  [421, 65, 58, 56, 77, 91],
                  [447, 61, 36, 61, 82, 89],
                  [472, 55, 17, 62, 81, 98],
                  [486, 54, 9, 65, 86, 103],
                  [516, 53, -5, 62, 83, 105],
                  [548, 52, -18, 55, 84, 86],
              ]
            : [
                  [18, -84, -139, 36, 47, 51],
                  [32, -84, -138, 40, 52, 55],
                  [42, -83, -142, 43, 52, 52],
                  [58, -86, -141, 42, 49, 47],
                  [68, -87, -139, 36, 54, 47],
                  [76, -83, -136, 42, 62, 51],
                  [95, -88, -128, 44, 58, 51],
                  [125, -89, -121, 44, 58, 61],
                  [164, -85, -103, 45, 57, 65],
                  [218, -83, -88, 48, 57, 64],
                  [265, -81, -71, 48, 58, 64],
                  [287, -82, -70, 51, 60, 65],
                  [319, -77, -57, 53, 59, 71],
                  [356, -75, -43, 53, 65, 69],
                  [384, -68, -39, 56, 67, 74],
                  [427, -59, -27, 62, 72, 82],
                  [456, -56, -24, 67, 75, 88],
                  [487, -54, -21, 68, 88, 89],
                  [527, -51, -20, 61, 98, 89],
                  [542, -48, -21, 56, 87, 83],
              ];

        section(mass, rows, 26, ([x, y, z], t, c, a, i) => {
            const foot = bell((y - 77) / 59),
                knee = bell((y - 316) / 53);

            const line = 5.128 * sin(5 * a + y * 0.013) + 2.49 * sin(8 * a - y * 0.009);
            const press = 6.6 * bell((t - 0.029) / 0.172) * c;
            const hem = (7 * foot + 2.84 * knee) * sin(a * 2.18 + i * 1.41);
            const drape = i === 0 ? 0 : hem + line * 0.74;

            return [
                x + t * drape + s * (front ? knee * 7.7 : foot * 8.9),
                y + (i < 8 ? foot * 13.5 * sin(a * 1.98 + i * 0.36) : knee * 6.37 * t),
                z + press + c * drape + (front ? knee * 19.817 : 0),
            ];
        });
    }

    section(
        fold,
        [
            [453, -2, 3, 44, 68, 68],
            [474, 1, -1, 96, 99, 93],
            [498, 1, -6, 111, 104, 101],
            [538, 0, -12, 113, 99, 104],
            [559, 0, -13, 102, 95, 98],
        ],
        22,
    );

    relief(fold, [
        [
            [-31, 460, 73],
            [-11, 469, 92],
            [27, 458, 101],
        ],
        [
            [-21, 484, 94],
            [3, 476, 106],
            [33, 463, 114],
        ],
        [
            [-13, 497, 96],
            [7, 502, 102],
            [38, 499, 100],
        ],
    ]);

    fillet(
        fold,
        [
            [8, 472, 103],
            [14, 490, 102],
            [13, 513, 99],
        ],
        1.89,
    );
};

const shirt = ({section, relief, fillet, ellipsoid}) => {
    section(
        mass,
        [
            [512, 2, -11, 108, 105, 101],
            [518, 2, -9, 114, 106, 108],
            [528, 2, -10, 112, 105, 106],
            [533, 2, -9, 108, 99, 107],
            [547, 1, -10, 113, 109, 109],
            [558, 0, -11, 115, 109, 109],
            [576, 2, -12, 118, 114, 110],
            [611, 3, -12, 121, 118, 111],
            [655, 2, -9, 122, 118, 112],
            [689, 0, -7, 127, 116, 112],
            [729, 1, -3, 134, 116, 113],
            [769, 1, -1, 144, 107, 111],
            [801, 2, -3, 143, 98, 96],
            [825, 1, -2, 118, 82, 96],
            [838, 3, -1, 84, 81, 84],
            [852, 2, 7, 56, 76, 73],
            [859, 4, 8, 47, 63, 53],
        ],
        40,
        ([x, y, z], s, c, a) => {
            const l = bell((y - 541) / 32),
                u = bell((y - 735) / 42);

            const sectionShirt = sin(a * 12 - y * 0.028) * 2.12 + cos(a * 5 + y * 0.024) * 2.41;

            return [
                x,
                y + l * 7.7 * sin(a * 3.1 - 1.071) + u * 2.1 * cos(a * 7),
                z + (sectionShirt + l * 2.9 * cos(x * 0.094)) * c + 3.22 * u * abs(s),
            ];
        },
    );

    // continuous neck, turned collar and three shallow buttons
    section(
        fold,
        [
            [811, 5, 21, 66, 54],
            [851, 1, 19, 59, 49, 63],
            [872, -2, 23, 48, 45, 57],
            [905, -5, 17, 45, 49, 44],
            [923, -2, 16, 40, 42],
        ],
        25,
    );

    for (const s of [-1, 1]) {
        const band = (y, a, b, c) => [
            [s * a, y, 81],
            [s * b, y, c],
            [s * (b + 5), y, c - 3],
        ];

        relief(
            polish,
            [
                band(809, 39, 39, 103),
                band(824, 22, 44, 102),
                band(842, 7, 49, 92),
                [
                    [s * 4, 847, 86],
                    [s * 28, 856, 82],
                    [s * 47, 864, 63],
                ],
                [
                    [s * 6, 854, 87],
                    [s * 26, 862, 78],
                    [s * 49, 869, 57],
                ],
            ],
            s < 0,
        );

        fillet(
            fold,
            [
                [s * 6, 843, 82],
                [s * 8, 821, 93],
                [s * 9, 797, 101],
                [s * 8, 776, 106],
            ],
            1.503,
        );
    }

    for (const [y, z] of [
        [833, 86],
        [811, 97],
        [789, 103],
    ]) {
        ellipsoid(fold, 0, y, z, 3.664, 3.15, 2.4, 8);
    }
};

const wing = ([y, w, left, right, out, back], s) => {
    const l = s < 0;
    const edge = l ? left : right;

    const high = 1.051 * bell((y - 791) / 89),
        low = bell((y - 212) / 252);

    const a = out + (l ? -42 : 45) * low + (l ? 6 : 1) * (1 - low);
    const side = sin(0.022 * y + s) * 5.31;
    const joint = (l ? -1 : 1) * bell((y - 488) / 218);
    const free = bell((y - 600) / 212);
    const folds = 3.72 * sin(0.009 * y + s * 2.7);
    const cut = low * (l ? -9 : -2);
    const lower = m => y + cut * (1 - m) + 6.7 * joint * sin(m * 4) + low * 4 * cos(2.4 * m);
    const top = 1 - (Math.max(0, y - 815) / 60) ** 1.17;
    const wr = top * (w - edge);
    const x = edge + s * joint * 4.8 + (l ? 2.45 : 3.26);

    return [
        [s * (x + 1.6), lower(0), a - 18],
        [s * (x - 1.6), lower(0.01), a - 13],
        [s * x, lower(0.034), a - 2],
        [s * (x + wr * 0.117), lower(0.06), a + 1.2 + free],
        [s * (x + wr * 0.28 + folds), lower(0.15), a - 3],
        [s * (x + wr * 0.36 + folds), lower(0.19), a - 13 * low - 16 * free - 8 * high],
        [s * (x + wr * 0.527 + folds), lower(0.233), a - 5.31 * free - low * 15 - high * 16],
        [s * (w * 0.839 + folds), lower(0.31), a * 0.721 + free * 4 + side],
        [s * (w * 0.936 - 2 * joint), lower(0.37), a * 0.513 + side * 2],
        [s * (w * 0.928 + 4 * high), lower(0.414), a * 0.316 + side],
        [s * (w + side), lower(0.478), a * 0.117 + side],
        [s * (w * 0.977 + side), lower(0.514), -back * 0.191 + side],
        [s * (w * 0.919), lower(0.615), -back * 0.407 + 2 * folds],
        [s * (w * 0.91 + side * 0.44), lower(0.66), -back * 0.589 + folds],
        [s * (w * 0.817 + side), lower(0.704), -back * 0.697],
        [s * (w * 0.741 + side), lower(0.729), -back * 0.794],
        [s * (w * 0.61 + side), lower(0.767), -back * 0.801 + folds],
        [s * w * 0.49, lower(0.829), -back * 0.93],
        [s * w * 0.29, lower(0.884), -back * 0.948 - side * 0.61],
        [s * w * 0.11, lower(0.974), -back],
        [s * w * 0.046, lower(1), -back + 4],
    ];
};

// pairs of pressed wool ridges run from the shoulder to the open hem
const overcoat = ({relief, fillet}) => {
    const stations = [
        [173, 173, 54, 94, 152, 138],
        [181, 172, 54, 94, 151, 137],
        [195, 166, 52, 93, 154, 136],
        [237, 168, 51, 92, 155, 134],
        [282, 163, 46, 87, 151, 131],
        [331, 158, 43, 86, 149, 130],
        [384, 156, 39, 81, 142, 126],
        [443, 151, 32, 71, 135, 125],
        [497, 159, 27, 64, 123, 128],
        [543, 147, 31, 56, 124, 132],
        [588, 148, 34, 51, 123, 136],
        [634, 145, 35, 47, 122, 135],
        [674, 151, 30, 46, 119, 133],
        [721, 154, 40, 47, 121, 133],
        [779, 159, 46, 52, 116, 124],
        [816, 155, 57, 51, 101, 108],
        [838, 137, 61, 51, 89, 101],
        [849, 91, 57, 48, 75, 82],
        [859, 70, 53, 45, 68, 71],
        [875, 53, 49, 47, 45, 58],
    ];

    const lines = stations.map(row => {
        const a = wing(row, -1),
            b = wing(row, 1);

        b.reverse();
        return [...a, [0, row[0], -row[5] + 2.215], ...b];
    });

    relief(mass, lines, true);

    const hem = lines[0];
    const inner = lines.map(r => r.map(([x, y, z]) => [x * 0.913, y + 1.387, z * 0.913]));
    relief(deep, inner);
    relief(fold, [inner[0], hem], false);

    for (const s of [-1, 1]) {
        const lapel =
            s < 0
                ? [
                      [
                          [-23, 642, 121],
                          [-22, 642, 123],
                          [-21, 642, 125],
                      ],
                      [
                          [-45, 672, 132],
                          [-37, 665, 132],
                          [-31, 665, 128],
                      ],
                      [
                          [-79, 734, 113],
                          [-62, 715, 126],
                          [-37, 701, 126],
                      ],
                      [
                          [-102, 801, 88],
                          [-76, 803, 119],
                          [-48, 788, 123],
                      ],
                      [
                          [-107, 827, 76],
                          [-73, 833, 111],
                          [-51, 836, 96],
                      ],
                  ]
                : [
                      [
                          [63, 598, 114],
                          [67, 600, 116],
                          [69, 601, 116],
                      ],
                      [
                          [62, 652, 123],
                          [77, 651, 118],
                          [81, 649, 114],
                      ],
                      [
                          [53, 715, 125],
                          [79, 735, 115],
                          [92, 728, 109],
                      ],
                      [
                          [50, 777, 118],
                          [79, 786, 111],
                          [105, 787, 84],
                      ],
                      [
                          [48, 824, 101],
                          [79, 823, 99],
                          [111, 813, 73],
                      ],
                  ];

        relief(polish, lapel);
        const crease = lapel.map(row => row[0]);
        relief(fold, [crease, crease.map(([x, y, z]) => [x + 4 * s, y - 1.3, z - 7])], s > 0);
        fillet(fold, crease, 2.38);

        const last = lapel.at(-1),
            point = last[s < 0 ? 0 : 2];

        fillet(deep, [point, last[1], last[s < 0 ? 2 : 0]], 2.604);

        relief(mass, [
            last.map(([x, y, z]) => [x, y + 3, z - 3]),
            [
                [s < 0 ? -101 : 48, 841, s < 0 ? 72 : 94],
                [s * 73, 847, 89],
                [s < 0 ? -50 : 102, 841, s < 0 ? 96 : 72],
            ],
            [
                [s < 0 ? -67 : 45, 853, 66],
                [s * 61, 864, 71],
                [s < 0 ? -48 : 71, 853, 65],
            ],
            [
                [s < 0 ? -52 : 44, 871, 51],
                [s * 49, 875, 56],
                [s < 0 ? -47 : 51, 869, 52],
            ],
        ]);

        const seam = lines.map(r => r[s < 0 ? 2 : r.length - 3]);

        fillet(
            deep,
            seam.slice(1, 14).map(([x, y, z]) => [x - s * 2.7, y, z - 4.505]),
            3.627,
        );

        fillet(
            mass,
            seam.filter((_, i) => i < 11 || i % 2 === 0),
            2.88,
        );

        relief(
            fold,
            [lines.map(r => (s < 0 ? r[0] : r.at(-1))), inner.map(r => (s < 0 ? r[0] : r.at(-1)))],
            s > 0,
        );

        // pocket mouths run down the coat, each beneath a separate cuff
        const start = s < 0 ? 536 : 508;
        const top = s < 0 ? 94 : 83;

        relief(
            fold,
            [
                [
                    [s * 159, start - 69, 50],
                    [s * 156, start - 65, 60],
                    [s * 147, start - 75, 62],
                ],
                [
                    [s * 141, start - 26, 74],
                    [s * 138, start - 29, 87],
                    [s * 131, start - 37, 88],
                ],
                [
                    [s * 121, start + 28, top],
                    [s * 116, start + 26, top + 14],
                    [s * 104, start + 14, top + 17],
                ],
                [
                    [s * 103, start + 39, top + 14],
                    [s * 98, start + 39, top + 14],
                    [s * 98, start + 35, top + 14],
                ],
            ],
            s > 0,
        );

        fillet(
            deep,
            [
                [s * 99, start + 37, top + 14],
                [s * 122, start + 17, top + 7],
                [s * 142, start - 23, 77],
                [s * 156, start - 68, 57],
            ],
            4.96,
        );
    }

    fillet(
        fold,
        [
            [1, 855, -72],
            [0, 805, -112],
            [0, 731, -132],
            [0, 574, -133],
            [-2, 423, -125],
            [-1, 174, -134],
        ],
        2.374,
    );
};

const sleeves = ({section, fillet, relief}) => {
    for (const s of [-1, 1]) {
        const l = s < 0;

        const sleeve = l
            ? [
                  [539, -157, 74, 29, 25, 32],
                  [544, -155, 77, 34, 39, 39],
                  [562, -169, 67, 37, 52, 48],
                  [578, -173, 62, 46, 55, 48],
                  [602, -177, 45, 49, 53, 51],
                  [619, -181, 33, 49, 53, 51],
                  [646, -182, 18, 47, 54, 49],
                  [655, -178, 6, 43, 53, 58],
                  [663, -180, 6, 47, 52, 58],
                  [673, -182, 4, 50, 59, 57],
                  [689, -177, -5, 47, 50, 54],
                  [726, -168, -13, 45, 51, 55],
                  [761, -161, -18, 42, 57, 58],
                  [790, -156, -18, 42, 61, 62],
                  [816, -145, -16, 34, 62, 51],
                  [830, -139, -9, 24, 51, 59],
                  [836, -133, -4, 14, 39, 42],
                  [839, -133, 2, 6, 22, 23],
              ]
            : [
                  [493, 151, 68, 25, 30, 33],
                  [508, 158, 73, 35, 41, 38],
                  [529, 159, 71, 42, 48, 45],
                  [547, 165, 68, 46, 52, 44],
                  [574, 170, 54, 44, 51, 49],
                  [598, 173, 47, 44, 53, 51],
                  [614, 175, 29, 43, 49, 53],
                  [621, 177, 28, 47, 52, 54],
                  [632, 176, 26, 43, 48, 54],
                  [644, 178, 28, 47, 58, 56],
                  [656, 175, 23, 48, 57, 54],
                  [695, 170, 12, 43, 51, 54],
                  [743, 165, 3, 44, 54, 57],
                  [786, 155, -1, 42, 55, 57],
                  [808, 147, -5, 40, 54, 54],
                  [826, 141, -4, 31, 48, 47],
                  [832, 133, -4, 23, 34, 33],
                  [837, 123, -6, 9, 23, 19],
              ];

        section(mass, sleeve, 22, ([x, y, z], t, c, a, i) => {
            const crease = bell((y - (l ? 666 : 636)) / 44);
            const ripples = 4 * sin(a * 5 + y * 0.0086) + 1.85 * cos(a * 8 - y * 0.026);
            const move = ripples * (0.74 + 0.55 * crease) + cos(a * 3 + 1.09 * i) * 4 * crease;

            return [
                x + move * t,
                y + (i < 4 ? 18.342 : 7.217 * crease) * c + s * t * 4.22,
                z + move * c + 8.419 * bell((y - (l ? 556 : 523)) / 60),
            ];
        });

        const centre = l ? [-151, 560, 79] : [144, 523, 79];
        const [x, y, z] = centre;

        section(
            fold,
            [
                [y - 38, x + 10 * s, z - 18, 11, 15, 12],
                [y - 26, x + 3 * s, z - 6, 21, 29, 31],
                [y - 11, x, z, 27, 34, 36],
                [y, x, z, 31, 36, 37],
                [y + 15, x + 2 * s, z - 1, 31, 37, 39],
                [y + 24, x + 4 * s, z - 4, 23, 28, 31],
                [y + 33, x + 11 * s, z - 10, 15, 20, 19],
            ],
            18,
        );

        fillet(
            mass,
            [
                [x + 2 * s, y + 19, z + 14],
                [x - 8 * s, y + 9, z + 29],
                [x - 17 * s, y - 8, z + 35],
                [x - 22 * s, y - 16, z + 34],
                [x - 25 * s, y - 19, z + 29],
            ],
            10.14,
            9,
        );

        fillet(
            fold,
            [
                [x + s * 36, y - 14, z + 14],
                [x + s * 28, y + 3, z + 41],
                [x + s * 9, y + 16, z + 47],
                [x - s * 14, y + 22, z + 39],
                [x - s * 27, y + 4, z + 34],
            ],
            4.32,
        );

        relief(
            deep,
            [
                [
                    [x + s * 33, y - 15, z + 12],
                    [x + s * 15, y + 9, z + 42],
                    [x - s * 26, y + 1, z + 29],
                ],
                [
                    [x + s * 30, y - 12, z + 11],
                    [x + s * 16, y + 5, z + 40],
                    [x - s * 25, y, z + 22],
                ],
            ],
            s > 0,
        );
    }
};

const sample = (n, f) => Array.from({length: n + 1}, (_, i) => f(i / n, i));

const bronzePortraitCentre = y => -3 + 0.014 * (y - 924) + sin((y - 913) * 0.036) * 0.952;

const base = y => 44 + (y - 931) * 0.076;

export const buildBronzePortrait = ({skin, relief, fillet, ellipsoid}, young = false) => {
    // the brow, lids, nose and lips belong to the same continuous surface as the cheeks
    const head = [
        [862, 8, 28, 21],
        [864, 21, 45, 33],
        [866, 27, 54, 38],
        [869, 33, 59, 39],
        [873, 37, 61, 42],
        [878, 39, 62, 44],
        [883, 40, 61, 47],
        [886, 41, 60, 49],
        [889, 41, 61, 51],
        [893, 42, 61, 51],
        [897, 42, 61, 53],
        [900, 43, 60, 54],
        [904, 43, 59, 56],
        [908, 44, 58, 57],
        [914, 45, 57, 60],
        [920, 48, 57, 62],
        [926, 48, 57, 64],
        [933, 49, 56, 66],
        [939, 48, 57, 67],
        [946, 49, 60, 66],
        [951, 50, 59, 65],
        [956, 51, 59, 62],
        [961, 50, 58, 59],
        [967, 49, 56, 56],
        [972, 47, 54, 53],
        [977, 43, 48, 48],
        [982, 38, 42, 42],
        [986, 32, 36, 34],
        [989, 25, 28, 26],
        [992, 15, 17, 17],
        [993, 0.001, 0.001, 0.001],
    ];

    const cross = y => {
        let i = 1;

        while (y > head[i][0] && i < head.length - 1) {
            i++;
        }

        const a = head[i - 1],
            b = head[i],
            t = (y - a[0]) / (b[0] - a[0]);

        return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t];
    };

    const face = (u, y, c) => {
        const v = abs(u);
        const spot = (a, h, b, k) => bell((v - a) / b) * bell((y - h) / k);
        const plane = (a, h, b, k, tilt) => bell((v - a) / b) * bell((y - h + tilt * (v - a)) / k);
        const brow = plane(22, 945, 17, 5.51, 0.153) * 6.26 + spot(9, 945, 5.6, 9) * 3.2;

        const wrinkle =
            -1.52 * spot(5, 951, 2, 6) -
            0.9 * plane(17, 960, 14, 1.94, 0.04) -
            0.63 * plane(19, 966, 17, 1.75, -0.037);

        const orbital = -6.93 * plane(21, 935, 13, 6.52, 0.083) + 1.4 * spot(21, 939, 9, 2.1);
        const crease = 934.386 - 0.023 * (v - 21) ** 2 - 0.06 * (v - 21);

        const lids =
            bell((v - 21) / 10.53) *
                (2.68 * bell((y - crease - 1.534) / 1.701) -
                    1.81 * bell((y - crease) / 1.08) +
                    1.751 * bell((y - crease + 3.26) / 2.131)) -
            0.982 * plane(24, 926, 11, 2.17, 0.064);

        const nose =
            11.77 * spot(0, 926, 6.43, 15.224) +
            15.82 * spot(0, 913, 8.52, 6.216) +
            9.11 * spot(10, 911, 4.87, 4.6);

        const nostril = -4.554 * spot(7, 907, 3.717, 2.153) - 2.323 * spot(0, 902, 1.88, 4.039);

        const cheek =
            5.273 * plane(29, 922, 13, 8, -0.25) +
            3.36 * spot(16, 917, 7, 5.1) -
            1.821 * spot(33, 906, 8.1, 10.574);

        const lipV = y + v * v * (young ? -0.0097 : 0.0119) + u * 0.026;

        const lip =
            bell(v / 16.73) *
            (3.152 * bell((lipV - 897.2) / 2.97) -
                2.4 * bell((lipV - 894.54) / 1.254) +
                3.22 * bell((lipV - 891) / 2.342) -
                2.677 * bell((lipV - 886.228) / 2.378));

        const corner = -3.066 * bell((v - 20) / 3.216) * bell((lipV - 894) / 4.267);

        const cheekFold =
            -3.541 * bell((v - 18 + (y - 901) * 0.726) / 3.229) * bell((y - 899) / 13.411);

        const jaw = 3.72 * spot(10, 878, 12, 8.4) - 2.178 * spot(28, 891, 5.831, 11.551);

        if (young) {
            return (
                (brow * 0.864 +
                    orbital * 0.87 +
                    lids +
                    nose * 0.83 +
                    nostril +
                    cheek +
                    lip +
                    corner +
                    cheekFold * 0.713 +
                    jaw +
                    2.727 * spot(24, 910, 16, 11)) *
                Math.min(1, c * 1.854)
            );
        }

        return (
            (brow +
                wrinkle +
                orbital +
                lids +
                nose +
                nostril +
                cheek +
                lip +
                corner +
                cheekFold +
                jaw) *
            Math.min(1, c * 1.854)
        );
    };

    const raw = ([w, front, back], s, c, y) => {
        const u = w * power(s, 0.914),
            x = bronzePortraitCentre(y) + u * (young ? 1 - 0.13 * bell((y - 882) / 31) : 1);

        const z = base(y) + power(c, 0.912) * (c > 0 ? front : back);

        return [
            x,
            y + s * s * 6.21 * bell((y - 871) / 28.66) + s * 0.46,
            z + (c > 0 ? face(u, y, c) : 0),
        ];
    };

    const heights = head.map(q => q[0]);

    for (let y = 886; y <= 948; y += 1.243) {
        if (!heights.some(k => abs(k - y) < 0.573)) {
            heights.push(y);
        }
    }

    heights.sort((a, b) => a - b);
    const steps = 98;

    const layers = heights.map(y => {
        const f = cross(y);

        return Array.from({length: steps + 1}, (_, j) => {
            const v = (2 * j) / steps - 1;
            const a = v * PI * (0.51 + 0.49 * v * v);
            return [...raw(f, sin(a), cos(a), y), a * 0.354, y * 0.01];
        });
    });

    skin(mass, layers);

    const feature = (x, y, dz) => {
        const f = cross(y),
            s = power(x / f[0], 1 / 0.914);

        const p = raw(f, s, Math.sqrt(Math.max(0, 1 - s * s)), y);
        p[2] += dz;
        return p;
    };

    for (const s of [-1, 1]) {
        const eyelid = (t, r, depth) => {
            const x = t * 20.8 + 10.3;
            const k = sin(t * PI);
            return feature(s * x, 932.761 + r * k - 0.055 * (x - 21), depth);
        };

        const patch = (tone, profile) =>
            relief(
                tone,
                profile.map(([v, d]) => sample(12, t => eyelid(t, v, d))),
                s < 0,
            );

        patch(deep, [
            [-2.8, 0.433],
            [-1.11, 1.12],
            [0.387, 1.66],
            [1.776, 2.139],
            [2.841, 0.894],
        ]);

        patch(mass, [
            [1.339, 1.86],
            [2.285, 2.739],
            [3.139, 1.611],
            [4.024, -1.617],
        ]);

        patch(fold, [
            [-4.312, -0.724],
            [-3.454, 1.137],
            [-2.69, 1.153],
            [-2.021, 1.006],
        ]);

        const [ix, iy, iz] = eyelid(0.508, 0, 1.693);
        ellipsoid(0x59_6a_62, ix, iy, iz, 2.809, 2.004, 0.902, 10);

        fillet(
            deep,
            sample(9, t => eyelid(0.031 + 0.931 * t, 1.174, 2.26)),
            0.691,
            6,
        );

        fillet(
            fold,
            sample(6, t => eyelid(0.052 + 0.896 * t, 6.771, 1.018)),
            1.661,
            6,
        );

        fillet(
            deep,
            sample(5, u => feature(s * (5 + 6 * u), 907.15 + 1.192 * u, 0.931)),
            0.936,
            5,
        );

        relief(
            mass,
            [
                [1, -4],
                [0.921, 3],
                [0.778, 5],
                [0.598, 2],
                [0.431, 1],
                [0.3, 1.74],
                [0.15, 0.783],
                [0, -4],
            ].map(([r, k]) =>
                sample(18, u => {
                    const a = u * 2 * PI;

                    return [
                        s * (48.174 + k + 1.511 * r * sin(a)) - 3,
                        921.871 + r * 17.439 * sin(a),
                        44.296 + r * (11.383 * cos(a) - 4.62 * sin(a)),
                    ];
                }),
            ),
            s > 0,
        );

        fillet(
            fold,
            [
                [s * 48 - 3, 913, 43],
                [s * 51 - 3, 921, 43],
                [s * 51 - 3, 929, 47],
                [s * 50 - 3, 929, 41],
            ],
            1.454,
        );
    }

    fillet(
        deep,
        sample(15, t => {
            const u = t * 33.1 - 16.55;
            return feature(u, 894.54 - u * u * (young ? -0.0097 : 0.0119) - u * 0.026, 1.171);
        }),
        0.782,
        6,
    );

    if (young) {
        return;
    }

    // low relief above the temples, combed back from a small off-centre part
    const hair = (a, t) => {
        const c = cos(a),
            s = sin(a);

        const shape =
            961 + 13.71 * c - 38.33 * (1 - c) * 0.675 + 9.65 * s * s - 5.73 * bell(s / 0.243);

        const low = shape + 4.03 * c - 11.72 * bell((abs(c) - 0.126) / 0.198);
        const y = low + (993 - low) * (1 - (1 - t) ** 1.37);
        const [x, b, z] = raw(cross(y), s, c, y);
        const density = 1 - 2.28 * bell((x + 15 + (z - 73) * 0.29) / 4.446);

        const grooved =
            sin((x + 0.223 * z) * 0.672 + 0.362 * sin(a * 5)) + 0.43 * sin(a * 31.01 + t * 7.9);

        const h = 2.411 + 1.764 * bell((a - 0.765) / 0.53) + density + grooved * 0.916;
        const lift = h * Math.min(1, t * 13.437) * Math.min(1, 0.039 + (1 - t) * 4.18);
        const angle = Math.max(0, (y - 956) / 37) * PI * 0.5;

        return [
            x + s * lift * cos(angle),
            b + sin(angle) * lift + 4.8 * t * t,
            z + c * lift * cos(angle),
        ];
    };

    relief(
        fold,
        sample(24, t => sample(77, u => hair((u * 2 - 1) * PI, t))),
    );

    for (let i = 0; i < 11; i++) {
        const a = -1.39 + i * 0.261;

        let filletDepth;

        if (i === 4) {
            filletDepth = deep;
        } else {
            filletDepth = i % 3 === 0 ? mass : fold;
        }

        fillet(
            filletDepth,
            sample(6, t => hair(a - 0.438 * t, 0.043 + t * (0.875 - 0.22 * abs(a)))),
            i === 4 ? 1.451 : 1.034,
            5,
        );
    }
};

export const buildBronzeFigure = builder => {
    const tools = createBronzeCastingTools(builder);
    stride(tools);
    shirt(tools);
    overcoat(tools);
    sleeves(tools);
    buildBronzePortrait(tools);
};
