import * as T from 'three';

import {TAU} from '../../core/planar.js';
import {getTyreContact} from '../../engine/effects/driving.js';
import {createGeometryBuilder} from '../../engine/geometry/assembly.js';
import {
    createCanvasTexture,
    basic,
    standard,
    updateInstances,
} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';
import {createFleetBatch} from '../vehicles/batching.js';

import {createShuttlePaint} from './minibus-signs.js';
import {buildMinibus} from './minibus.js';
import {createPassengerBuilder} from './passengers.js';

const empty = 0x14_1d_2a;
const seal = 0x15_18_1c;
const pale = 0xd6_d9_d3;
const alloy = 0x9c_a5_ac;
const ink = 0x27_3b_4d;

const destination = () => {
    const stops = ['СТ. ПОДЛИПКИ', 'СТ. ПОДЛИПКИ', 'МЕТРО ВДНХ', 'МЕТРО ВДНХ'];
    const lines = ['2', '1', '392', '499'];
    const bg = '#e4e6e5';

    const map = createCanvasTexture(1024, 1024, (ctx, W, H) => {
        ctx.fillStyle = '#11191b';
        ctx.fillRect(0, 0, W, H);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ffcb62';
        ctx.save();
        ctx.scale(1, 0.75);

        for (const [i, t] of stops.entries()) {
            ctx.font = '900 122px Arial';
            ctx.fillText(lines[i], 113, 96 + i * 192, 154);
            ctx.font = 'bold 92px Arial';
            ctx.fillText(t, 602, 101 + i * 192, 744);
        }

        ctx.restore();
        ctx.fillStyle = 'rgba(0,0,0,.37)';

        for (let i = 0; i < 576; i += 7) {
            ctx.fillRect(0, i, 1024, 1.9);
        }

        for (let i = 0; i < 1024; i += 7) {
            ctx.fillRect(i, 0, 1.3, 576);
        }

        ctx.fillStyle = bg;
        ctx.fillRect(0, 576, 1024, 172);
        ctx.fillStyle = '#304258';
        ctx.font = 'bold 86px Arial';
        ctx.fillText('ПОДМОСКОВЬЕ', 512, 637, 928);
        ctx.lineWidth = 7;
        ctx.strokeStyle = '#617696';

        for (let j = 0; j < 3; j++) {
            ctx.beginPath();

            for (let x = 0; x <= W; x += 4) {
                ctx.lineTo(x, 694 + 12 * j + 13 * Math.sin(x * 0.017 + j * 0.376));
            }

            ctx.stroke();
        }

        for (let i = 0; i < 4; i++) {
            const x = (i % 2) * 512,
                y = i < 2 ? 748 : 850;

            ctx.fillStyle = i < 2 ? '#e6aa30' : '#eef0e9';
            ctx.fillRect(x + 5, y + 5, 502, 92);
            ctx.fillStyle = '#141820';
            ctx.fillRect(x + 383, y + 5, 6, 92);
            ctx.font = 'bold 79px Arial';
            ctx.fillText(['НА 347', 'АК 982', 'С 865 АН', 'Т 516 ТА'][i], x + 193, y + 56, 352);
            ctx.font = 'bold 59px Arial';
            ctx.fillText('50', x + 445, y + 39, 108);
            ctx.font = 'bold 26px Arial';
            ctx.fillText('RUS', x + 445, y + 80);
        }
    });

    const sign = standard(0xff_ff_ff, 0.097, 0.526, {
        map,
        vertexColors: true,
        emissiveMap: map,
        emissive: 0xff_ff_ff,
        emissiveIntensity: 0.17,
    });

    sign.onBeforeCompile = s => {
        s.vertexShader = `attribute vec4 service;\n${s.vertexShader.replace(
            '#include <uv_vertex>',
            `
      #include <uv_vertex>
      if(uv.y>.438){
        if(service.z<0.)vMapUv=vec2(.013,.987);
        else vMapUv.y=.25+.75*vMapUv.y-service.z*.140625;
      }
      if(uv.y<.2694&&uv.y>.071)vMapUv.x+=service.w*.5;
      vEmissiveMapUv=vMapUv;
    `,
        )}`;
    };

    return sign;
};

const moving = surface => {
    surface.onBeforeCompile = s => {
        s.vertexShader = `attribute vec4 service; attribute float segment;\n${s.vertexShader
            .replace(
                '#include <beginnormal_vertex>',
                `
        #include <beginnormal_vertex>
        float spin=service.x;
        mat2 turn=mat2(cos(spin),-sin(spin),sin(spin),cos(spin));
        float hinge=segment>-2.5?1.:-1.;
        float opening=-hinge*service.y*1.392;
        mat2 leaf=mat2(cos(opening),sin(opening),-sin(opening),cos(opening));
        if(segment>1.5 && segment<4.5)objectNormal.yz=turn*objectNormal.yz;
        if(segment< -1.5)objectNormal.xz=leaf*objectNormal.xz;
      `,
            )
            .replace(
                '#include <begin_vertex>',
                `
        #include <begin_vertex>
        // на отстое service.z отрицателен, маршрутные таблички сняты
        if(segment>4.5){
          bool inService=service.z>=0.;
          if((segment<5.5)==inService)transformed=vec3(0.);
        }else if(segment>1.5){
          vec2 axle=segment<2.5?vec2(.452,3.006):vec2(.374,1.98);
          axle.y*=sign(position.z);
          if(segment>3.5)axle=vec2(.351,position.z<0.?-2.271:1.474);
          transformed.yz=turn*(transformed.yz-axle)+axle;
        }else if(segment< -1.5){
          vec2 axle=vec2(1.106,-.2015+hinge*.603);
          transformed.xz=leaf*(transformed.xz-axle)+axle;
        }else if(abs(segment)>.5){
          float t=service.y;
          transformed.x+=.087*min(1.,t*4.);
          transformed.z+=segment*max(0.,t-.15)*.665;
        }
      `,
            )}`;
    };

    return surface;
};

const entrances = [-4.348, -0.113, 4.259];
const entrance = 0.657;

const saloon = (builder, m, x) => {
    const {body, glass, glow} = m;
    const {box, rod, part} = builder;
    const handrail = 0xed_b5_2e;
    const strip = new T.Color(0.36, 0.394, 0.43);
    const foot = new T.Color(0.57, 0.438, 0.27);
    const fabric = 0x35_69_92;
    box(body, 0x53_58_61, 0, 0.387, 0, x * 1.94, 0.104, 10.906);
    box(body, 0xc0_ca_ca, 0, 2.843, 0, x * 1.973, 0.145, 10.693);

    for (const s of [-1, 1]) {
        box(glow, strip, s * 0.635, 2.745, 0, 0.174, 0.058, 10.442);
        box(body, handrail, s * 0.568, 2.273, 0, 0.039, 0.037, 9.748);

        for (const z of [-3.261, -1.043, 0.927, 3.376]) {
            box(body, handrail, s * 0.572, 1.589, z, 0.03, 2.303, 0.032);
            box(body, seal, s * 0.575, 1.72, z, 0.044, 0.135, 0.044);
            box(body, handrail, s * 0.866, 2.28, z, 0.635, 0.039, 0.039);
        }
    }

    for (const z of entrances) {
        box(body, seal, x, 0.354, z, 0.126, 0.184, 1.403);
        box(body, handrail, x + 0.027, 0.435, z, 0.099, 0.034, 1.302);
        box(glow, foot, x - 0.048, 2.583, z, 0.089, 0.056, 1.19);

        for (const k of [-1, 1]) {
            const edge = z + k * entrance;
            box(body, seal, x, 1.543, edge, 0.137, 2.348, 0.073);
            box(body, handrail, x - 0.264, 1.63, edge, 0.04, 1.852, 0.041);
            box(body, handrail, x - 0.197, 1.366, edge, 0.161, 0.037, 0.035);

            const u = x + 0.055,
                v = z + k * entrance * 0.5;

            part(body, 'segment', k, () => {
                for (const y of [0.516, 2.547]) {
                    box(body, seal, u, y, v, 0.062, 0.157, 0.655);
                }

                for (const side of [-1, 1]) {
                    box(body, seal, u, 1.507, v + side * 0.29, 0.069, 2.164, 0.068);
                }

                box(body, seal, u, 1.069, v, 0.053, 0.077, 0.639);
                box(body, handrail, u - 0.036, 1.517, v + k * 0.205, 0.027, 1.419, 0.027);
                box(body, 0xe3_e7_e8, u + 0.013, 0.548, v, 0.041, 0.092, 0.424);
                box(body, 0xa5_57_41, u + 0.016, 1.369, v, 0.04, 0.123, 0.093);
            });

            part(glass, 'segment', k, () =>
                box(glass, 0x22_33_44, u, 1.529, v, 0.022, 1.947, 0.549),
            );
        }

        const a = z + entrance + 0.137;
        box(body, seal, x + 0.019, 1.216, a, 0.091, 0.149, 0.106);
        box(body, handrail, x + 0.069, 1.215, a, 0.025, 0.077, 0.071);
    }

    const sitter = createPassengerBuilder(builder, body);

    for (const s of [-1, 1]) {
        for (let i = 0; i < 11; i++) {
            const z = 4.577 - i * 0.781;

            if (s > 0 && entrances.some(d => Math.abs(d - z) < 0.998)) {
                continue;
            }

            const u = s * 0.857;
            const h = Math.abs(Math.abs(z) - 3) < 0.923 ? 1.138 : 0.951;
            box(body, seal, u, h - 0.25, z, 0.193, 0.513, 0.263);
            box(body, fabric, u, h, z, 0.534, 0.143, 0.499);
            box(body, fabric, u, h + 0.347, z + 0.24, 0.512, 0.728, 0.136, 0, 0.087);
            box(body, 0x6a_8a_a1, u, h + 0.645, z + 0.169, 0.433, 0.064, 0.043);

            if ((i * 3 + s * 2 + 9) % 5 < 2) {
                sitter(u, z, h + 0.083, [0x53_44_50, 0x71_65_48, 0x37_3f_4a, 0x33_51_58][i % 4]);
            }
        }
    }

    box(body, 0x29_34_43, -0.59, 0.879, -4.254, 0.623, 0.883, 0.544);
    box(body, 0x21_27_33, -0.59, 1.592, -4.025, 0.61, 0.931, 0.146, 0, 0.06);
    box(body, 0x24_2c_38, -0.595, 1.213, -5.319, 1.239, 0.404, 0.596);
    rod(body, 0x17_1c_23, [-0.59, 1.217, -5.151], [-0.59, 1.56, -4.84], 0.098, 0.089);
    box(body, 0x17_1c_23, -0.594, 1.562, -4.83, 0.394, 0.071, 0.137, 0, 0.3);

    builder.geometry(
        body,
        0x17_1c_23,
        new T.TorusGeometry(0.207, 0.022, 5, 14),
        -0.59,
        1.575,
        -4.829,
        1,
        1,
        1,
        0,
        -1.132,
    );

    sitter(-0.59, -4.281, 1.246, 0x36_40_52, true);
};

const section = (y, w, h, r = 0.149) => [
    [-w + r, y, -h],
    [w - r, y, -h],
    [w, y, -h + r],
    [w, y, h - r],
    [w - r, y, h],
    [-w + r, y, h],
    [-w, y, h - r],
    [-w, y, -h + r],
    [-w + r, y, -h],
];

const coach = (builder, m, bus) => {
    const paint = bus ? 0xe9_ea_e8 : 0xe9_e9_e2;
    const {body, sign, window, glass, glow} = m;
    const white = new T.Color(1.372, 1.479, 1.54);
    const red = new T.Color(1.912, 0.063, 0.029);
    const orange = new T.Color(1.53, 0.624, 0.026);
    const led = new T.Color(0.191, 0.194, 0.217);
    const d = bus ? 5.719 : 3.044;
    const width = bus ? 1.235 : 1.027;
    const roof = bus ? 3.197 : 2.58;
    const {box, rod, drum, skin, orb} = builder;

    const panel = (x, y, z, length, height, a, b, index = 0, plate = false) => {
        const row = (dy, v) =>
            [-1, 1].map(s => [
                x + s * Math.cos(a) * length * 0.5,
                y + dy * height,
                z + s * Math.sin(a) * length * 0.5,
                (s + 1) * (plate ? 0.249 : 0.499) + 0.001,
                v,
            ]);

        skin(sign, 0xff_ff_ff, [row(-0.5, 1 - b / 1024), row(0.5, 1 - index / 1024)]);
    };

    const sides = (material, color, rows) => {
        if (!bus) {
            skin(material, color, rows, true);
            return;
        }

        skin(
            material,
            color,
            rows.map(r => [...r.slice(3), r[1], r[2]]),
            true,
        );

        for (let i = 0; i <= entrances.length; i++) {
            skin(
                material,
                color,
                rows.map(r => [
                    i === 0 ? r[2] : [r[2][0], r[2][1], entrances[i - 1] + entrance],
                    i === entrances.length ? r[3] : [r[3][0], r[3][1], entrances[i] - entrance],
                ]),
                true,
            );
        }
    };

    sides(body, paint, [
        section(0.282, width - 0.093, d - 0.069),
        section(0.558, width, d),
        section(1.17, width, d - 0.03),
    ]);

    box(body, seal, 0, 0.32, 0, width * 1.72, 0.23, d * 1.938);

    if (!bus) {
        box(body, paint, 0, 1.146, 0, width * 1.922, 0.169, d * 1.937);
    }

    if (bus) {
        saloon(builder, m, width);

        sides(glass, 0x24_35_46, [
            section(1.168, width + 0.012, d - 0.028),
            section(2.84, width, d - 0.176),
            section(3.027, width - 0.026, d - 0.254),
        ]);

        skin(
            body,
            paint,
            [section(2.946, width, d - 0.217), section(roof, width - 0.09, d - 0.289)],
            true,
        );

        for (const side of [-1, 1]) {
            box(body, seal, 0, 2.707, side * (d - 0.201), 2.139, 0.471, 0.102);
        }

        box(body, paint, 0, roof - 0.071, 0, width * 1.84, 0.154, d * 1.888);
        box(body, 0xa9_b8_bf, 0, roof + 0.064, 0.32, 1.64, 0.261, 6.656);

        for (let i = -1; i <= 1; i++) {
            const z = 2.178 * i;
            drum(body, alloy, 0, roof + 0.241, z, 0.701, 0.136, 0.689, 18);
            drum(body, seal, 0, roof + 0.324, z, 0.551, 0.029, 0.562, 16);

            for (let j = 0; j < 6; j++) {
                box(body, alloy, 0, roof + 0.353, z, 1.103, 0.04, 0.031, (Math.PI * j) / 6);
            }
        }

        panel(0, 2.683, -d + 0.116, 2.056, 0.393, Math.PI, 191, 1);
        panel(0, 2.695, d - 0.109, 2.071, 0.39, 0, 191, 1);
        box(body, empty, 0, 1.019, d - 0.031, 1.719, 0.389, 0.132);

        for (let i = -1; i <= 1; i++) {
            box(body, 0x65_74_81, 0, 1 + i * 0.086, d + 0.041, 1.621, 0.027, 0.039);
        }

        box(glow, red, 0, 2.974, d - 0.173, 0.925, 0.055, 0.109);

        for (const s of [-1, 1]) {
            const x = s * width;

            for (const end of [-1, 1]) {
                rod(
                    body,
                    seal,
                    [x * 0.973, 1.132, end * (d - 0.151)],
                    [x * 0.962, 2.99, end * (d - 0.33)],
                    0.213,
                    0.199,
                );

                rod(
                    body,
                    seal,
                    [x * 0.916, 1.192, end * (d - 0.018)],
                    [x * 0.896, 2.969, end * (d - 0.196)],
                    0.126,
                    0.113,
                );
            }

            box(body, seal, x, 2.778, 0, 0.077, 0.131, d * 1.91);
            box(glow, led, x * 1.018, 2.555, 0, 0.031, 0.047, d * 1.86);

            const spans =
                s > 0
                    ? [
                          [-5.431, entrances[0] - entrance],
                          [entrances[0] + entrance, entrances[1] - entrance],
                          [entrances[1] + entrance, entrances[2] - entrance],
                          [entrances[2] + entrance, 5.431],
                      ]
                    : [[-5.434, 5.434]];

            for (const [a, b] of spans) {
                box(body, seal, x, 1.176, (a + b) * 0.5, 0.061, 0.099, b - a);

                // жёлтая полоса и серый низ у машин в ливрее Подмосковья
                builder.part(body, 'segment', 5, () => {
                    box(body, 0xe5_9a_22, x * 1.004, 1.035, (a + b) * 0.5, 0.034, 0.099, b - a);
                    box(body, 0x4b_54_61, x * 1.002, 0.418, (a + b) * 0.5, 0.039, 0.249, b - a);
                });

                box(body, ink, x, 2.318, (a + b) * 0.5, 0.048, 0.061, b - a);
                box(body, 0x4d_57_60, x * 0.987, 0.358, (a + b) * 0.5, 0.034, 0.069, b - a);
            }

            for (let i = 0; i < 9; i++) {
                const z = 1.084 * (i - 4);

                if (s > 0 && entrances.some(itemDepth => Math.abs(itemDepth - z) < 0.817)) {
                    continue;
                }

                box(body, seal, x * 1.012, 1.943, z, 0.055, 1.724, 0.077);

                if (Math.abs(Math.abs(z) - 3.006) > 0.631) {
                    box(body, 0x79_81_88, x, 0.737, z, 0.023, 0.752, 0.014);
                }
            }

            const sz = s > 0 ? 1.569 : 1.101;
            box(body, empty, x, 2.124, sz, 0.087, 0.353, 1.736);
            panel(x * 1.041, 2.124, sz, 1.681, 0.302, -s * Math.PI * 0.5, 191, 2);
            panel(x * 1.019, 0.717, -1.546, 1.343, 0.261, -s * Math.PI * 0.5, 743, 579);

            if (s < 0) {
                for (let i = 0; i < 6; i++) {
                    box(body, seal, x * 1.008, 0.51 + i * 0.055, 4.358, 0.03, 0.021, 1.569);
                }
            }

            for (const z of [-2.195, 2.153, 5.139]) {
                box(glow, orange, x * 1.014, 0.496, z, 0.036, 0.051, 0.157);
            }
        }
    } else {
        const trailing = d - 1.026;
        box(body, paint, 0, 1.763, 1.032, width * 2.02, 1.624, trailing * 2);
        box(body, paint, 0, 0.758, 1.032, width * 2.019, 1.102, trailing * 2);
        box(body, paint, 0, 2.52, 1.021, width * 1.916, 0.191, trailing * 2 - 0.033);
        box(body, paint, 0, 1.058, -1.986, 1.944, 0.319, 1.947);

        const windshield = [
            [
                [-0.956, 1.208, -d + 0.25],
                [0.956, 1.208, -d + 0.25],
            ],
            [
                [-0.883, 2.113, -d + 1.032],
                [0.883, 2.113, -d + 1.032],
            ],
        ];

        skin(window, 0x1b_2b_35, windshield);
        box(body, paint, 0, 2.161, -1.419, 1.919, 0.177, 1.237);

        for (const s of [-1, 1]) {
            const x = s * width;

            skin(window, empty, [
                [
                    [s * 0.937, 1.14, -2.712],
                    [s * 0.972, 1.14, -1.017],
                ],
                [
                    [s * 0.882, 2.12, -2.012],
                    [s * 0.926, 2.12, -1.022],
                ],
            ]);

            rod(body, paint, [s * 0.941, 1.167, -d + 0.248], [s * 0.884, 2.14, -d + 1.02], 0.09);
            box(body, paint, s * 0.954, 1.621, -1.061, 0.132, 1.062, 0.172);
            box(body, 0xa5_ad_bd, x, 0.571, 1.016, 0.093, 0.173, 3.993);
            box(body, seal, s * 0.994, 0.99, -1.416, 0.119, 0.052, 0.247);

            for (let i = 0; i < 3; i++) {
                box(
                    body,
                    0x89_96_a9,
                    x * 1.022,
                    1.358,
                    0.016 + i * 0.23,
                    0.017,
                    0.319,
                    0.142,
                    0.25,
                );
            }

            box(body, 0x90_97_a1, s * 0.864, 1.462, d + 0.034, 0.169, 1.831, 0.057);
        }

        box(body, 0x89_92_9c, 0, 1.529, d + 0.014, 0.049, 1.68, 0.092);
        box(body, seal, 0, 1.22, d + 0.065, 0.249, 0.073, 0.092);
    }

    for (const s of [-1, 1]) {
        const y = s === 1 ? 0.593 : 0.548;
        box(body, empty, 0, y, s * (d + 0.034), 0.631, 0.202, 0.087);

        panel(
            0,
            y,
            s * (d + 0.084),
            0.562,
            0.118,
            s === 1 ? 0 : Math.PI,
            bus ? 849 : 951,
            bus ? 749 : 851,
            true,
        );

        box(body, 0x24_29_2d, 0, 0.405, s * (d - 0.032), width * 1.82, 0.122, 0.138);
    }

    if (bus) {
        for (let i = 0; i < 4; i++) {
            box(body, 0x5c_63_67, 0, 0.839 + i * 0.062, -d + 0.005, 1.155, 0.017, 0.041);
        }

        box(body, 0x4b_4e_55, 0, 0.744, -d, 0.439, 0.059, 0.055);
    } else {
        box(body, seal, 0, 0.854, -d, 1.271, 0.317, 0.054);

        for (let i = 0; i < 4; i++) {
            box(body, 0x61_6d_77, 0, 0.735 + 0.081 * i, -d - 0.032, 1.219, 0.027, 0.039);
        }
    }

    for (const s of [-1, 1]) {
        if (bus) {
            rod(body, seal, [s * 0.576, 1.206, -d + 0.01], [s * 0.129, 1.494, -d + 0.033], 0.027);
            rod(body, seal, [s * 0.446, 1.262, -d + 0.008], [s * 0.039, 1.596, -d + 0.041], 0.028);
        } else {
            rod(body, seal, [s * 0.764, 1.194, -d + 0.029], [s * 0.195, 1.406, -d + 0.138], 0.036);
        }

        const x = s * width;

        if (bus) {
            box(body, 0xe8_ec_ef, x * 0.722, 0.681, -d + 0.004, 0.548, 0.248, 0.085);

            for (let j = 0; j < 3; j++) {
                const lens = s * (0.721 + j * 0.173);
                orb(body, 0x47_4d_57, lens, 0.681, -d - 0.046, 0.08, 0.08, 0.041, 8);

                orb(
                    glow,
                    j === 2 ? orange : white,
                    lens,
                    0.681,
                    -d - 0.073,
                    0.058,
                    0.058,
                    0.028,
                    8,
                );
            }
        } else {
            box(body, seal, x * 0.747, 0.693, -d + 0.003, 0.517, 0.246, 0.107);
            box(glow, white, x * 0.747, 0.721, -d - 0.067, 0.406, 0.071, 0.032);
        }

        box(glow, red, x * 0.825, 0.78, d + 0.057, 0.168, 0.573, 0.056);
        box(glow, orange, x * 0.879, 0.668, d + 0.08, 0.087, 0.104, 0.049);
        const z = bus ? -d + 0.667 : -d + 0.897;

        rod(
            body,
            seal,
            [x * 0.878, bus ? 2.459 : 1.372, z],
            [x * 1.166, bus ? 2.387 : 1.429, z - 0.284],
            0.042,
        );

        box(
            body,
            seal,
            x * 1.131,
            bus ? 2.166 : 1.516,
            z - 0.291,
            0.238,
            bus ? 0.437 : 0.287,
            0.149,
        );

        box(
            body,
            0x56_68_79,
            x * 1.131,
            bus ? 2.158 : 1.512,
            z - 0.21,
            0.195,
            bus ? 0.36 : 0.241,
            0.029,
        );

        for (const side of [-1, 1]) {
            const r = bus ? 0.452 : 0.374,
                v = side * (bus ? 3.006 : 1.98);

            orb(body, seal, x * 0.955, r + 0.056, v, 0.093, r + 0.113, r + 0.111, 9);
            const wheel = new T.CylinderGeometry(r, r, 0.322, 18);
            builder.geometry(body, 0x16_18_1a, wheel, x * 0.928, r, v, 1, 1, 1, 0, 0, Math.PI / 2);

            builder.part(body, 'segment', bus ? 2 : 3, () => {
                const rim = new T.CylinderGeometry(r * 0.64, r * 0.639, 0.083, 18);

                builder.geometry(
                    body,
                    alloy,
                    rim,
                    x * 0.928 + 0.168 * s,
                    r,
                    v,
                    1,
                    1,
                    1,
                    0,
                    0,
                    Math.PI / 2,
                );

                for (let j = 0; j < 9; j++) {
                    const a = (j * TAU) / 9;

                    orb(
                        body,
                        seal,
                        x * 0.928 + s * 0.207,
                        r + Math.cos(a) * r * 0.463,
                        v + Math.sin(a) * r * 0.463,
                        0.019,
                        0.036,
                        0.036,
                        5,
                    );

                    orb(
                        body,
                        0x59_60_68,
                        x * 0.928 + s * 0.212,
                        r + Math.cos(a) * r * 0.286,
                        v + Math.sin(a) * r * 0.286,
                        0.023,
                        0.019,
                        0.019,
                        4,
                    );
                }
            });

            orb(body, 0x47_53_5d, x * 0.928 + s * 0.208, r, v, 0.041, 0.093, 0.093, 7);
            const rimPts = [];

            for (let j = 0; j <= 12; j++) {
                const a = (Math.PI * j) / 12;

                rimPts.push([
                    x * 1.029,
                    r + Math.sin(a) * (r + 0.104),
                    v + Math.cos(a) * (r + 0.104),
                ]);
            }

            builder.line(body, seal, rimPts, 0.078);
            const mark = x * 1.051;
            box(glow, orange, mark, 0.463, v + s * (r + 0.3), 0.028, 0.051, 0.172);
        }
    }

    builder.panel(m.shade, pale, 0, 0.056, 0, width * 3.667, d * 2.538, 0, -Math.PI * 0.5);
};

export const createTransitServices = world => {
    const m = {
        body: applyCityLighting(
            world,
            moving(standard(0xff_ff_ff, 0.214, 0.472, {vertexColors: true})),
            'commercial',
        ),
        glass: applyCityLighting(
            world,
            moving(
                standard(0xff_ff_ff, 0.281, 0.151, {
                    vertexColors: true,
                    transparent: true,
                    opacity: 0.567,
                    depthWrite: false,
                    envMapIntensity: 1.79,
                    side: T.FrontSide,
                }),
            ),
            'bus-glass',
        ),
        window: applyCityLighting(
            world,
            standard(0xff_ff_ff, 0.524, 0.116, {vertexColors: true}),
            'city-glass',
        ),
        sign: destination(),
        labels: createShuttlePaint(),
        glow: basic(0xff_ff_ff, {vertexColors: true}),
        shade: basic(0xff_ff_ff, {
            map: getTyreContact(1.55),
            transparent: true,
            opacity: 0.91,
            depthWrite: false,
        }),
    };

    const pose = new T.Object3D();

    const type = (kind, fine = true) => {
        const bus = kind === 3,
            shuttle = kind === 5;

        const batch = [];

        const progress = new T.InstancedBufferAttribute(new Float32Array(24 * 4), 4).setUsage(
            T.DynamicDrawUsage,
        );

        const g = new T.Group(),
            p = createGeometryBuilder(g);

        if (shuttle) {
            buildMinibus(p, m, fine);
        } else {
            coach(p, m, bus);
        }

        p.finish();

        for (const obj of g.children[0].children) {
            const piece = new T.InstancedMesh(obj.geometry, obj.material, 24);

            if ([m.sign, m.labels, m.body, m.glass].includes(piece.material)) {
                obj.geometry.setAttribute('service', progress);
            }

            piece.castShadow = piece.material === m.body || piece.material === m.window;
            piece.receiveShadow = true;

            if (piece.material === m.shade) {
                piece.renderOrder = 4;
            }

            batch.push(piece);
            world.decor.add(piece);
        }

        const body = createFleetBatch(batch, bus ? 16 : 9);
        let count = 0;

        return {
            add(c) {
                if (count > 23) {
                    return;
                }

                pose.position.set(c.x, c.y || 0, c.z);
                pose.rotation.set(c.slope || 0, -c.a, c.bank || 0, 'YXZ');
                pose.updateMatrix();
                body.add(pose);

                progress.setXYZW(
                    count,
                    c.spin || 0,
                    c.doors || 0,
                    c.line || 0,
                    c.id % (shuttle ? 4 : 2),
                );

                count++;
            },
            flush() {
                body.flush();
                updateInstances(progress, count);
                count = 0;
            },
        };
    };

    const transit = [type(3), type(4), type(5), type(5, false)];

    return {
        add(p, high) {
            transit[p.kind === 5 && !high ? 3 : p.kind - 3].add(p);
        },
        flush() {
            for (const b of transit) {
                b.flush();
            }
        },
    };
};
