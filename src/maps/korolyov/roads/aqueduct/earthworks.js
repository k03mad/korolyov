import * as T from 'three';

import {clamp, random} from '../../../../core/planar.js';
import {applyCityLighting} from '../../../../engine/lighting/materials.js';

const section = new T.DodecahedronGeometry(1, 0);
const rock = section.attributes.position;

for (let i = 0; i < rock.count; i++) {
    const x = rock.getX(i),
        y = rock.getY(i),
        z = rock.getZ(i);

    const k = 0.913 + 0.147 * Math.sin(5.123 * x + 1.872 * y + 7.437 * z);
    rock.setXYZ(i, x * k + 0.127 * y, y * k, z * k - 0.142 * x);
}

section.computeVertexNormals();

const dragged = p => {
    const ground = p.rubble;
    const material = applyCityLighting(p.w, ground.clone(), 'construction-ground');
    material.userData.repeat = 3.882;
    const compile = material.onBeforeCompile;

    material.onBeforeCompile = (shader, r) => {
        compile(shader, r);

        shader.vertexShader = `varying vec2 workLocal;\n${shader.vertexShader.replace(
            '#include <begin_vertex>',
            '#include <begin_vertex>\nworkLocal=position.xz;',
        )}`;

        shader.fragmentShader = `varying vec2 workLocal;\n${shader.fragmentShader.replace(
            '#include <map_fragment>',
            `
        #include <map_fragment>
        vec2 st=workLocal;
        float grain=texture2D(map,vMapUv*2.731).g;
        float patchy=texture2D(map,vMapUv*.316).r;
        vec2 verge=vec2(st.x+.324*patchy,st.y-.23*grain);
        float lane=abs(verge.y+.804-1.42*sin((verge.x+41.63)*.107+2.128));
        float a=abs(lane-1.072);
        float band=1.-smoothstep(.162,.44,a+.081*grain-.097*patchy);
        float track=1.-smoothstep(.144,.495,abs(fract(st.x*4.186+.083*st.y+grain*.14)-.5));
        float old=abs(abs(st.y+1.224+.157*st.x+1.627*cos(st.x*.151))-1.079);
        float wheel=1.-smoothstep(.164,.406,old+grain*.071);
        float ruts=max(.727*wheel,band*(.717+.283*track));
        float use=1.-smoothstep(-21.,-12.54,st.x+patchy*6.8);
        use+=.714*smoothstep(12.,18.7,st.x+grain*5.2);
        float loam=smoothstep(.018,.783,patchy*.863+grain*.52);
        float trench=(1.-smoothstep(3.38,7.19,abs(st.y+.892)+grain));
        float wear=clamp(use*ruts*(.773+.546*loam)*trench,.0,1.);
        diffuseColor.rgb*=.759+.316*patchy+.285*loam;
        vec3 mud=vec3(.107,.081,.055)*(.51+grain*.842+.297*patchy);
        float depth=1.-smoothstep(-.86,.24,vRoadWorld.y-townHeight(vRoadWorld.xz));
        vec2 belt=abs(mat2(.994,-.109,.109,.994)*(st-vec2(11.347,1.526)));
        vec2 truck=abs(mat2(-.729,-.684,.684,-.729)*(st-vec2(23.818,-.721)));
        float base=length(max(vec2(.0),belt-vec2(1.553,.833)));
        float wheelbase=length(max(vec2(.0),truck-vec2(2.943,.788)));
        float occlusion=.81*(1.-smoothstep(.09,1.134,base))+.753*(1.-smoothstep(.01,1.239,wheelbase));
        diffuseColor.rgb=mix(diffuseColor.rgb,mud,wear*.811)*(.99-depth*.392)*(1.-occlusion);
      `,
        )}`;
    };

    return material;
};

const cut = (i, j, t) => clamp((i - Math.abs(t)) / (i - j), 0, 1);

const materialY = (u, v) => {
    const pit = cut(9.437, 5.336, u + 0.453) * cut(7.656, 3.54, v + 0.741);
    const track = cut(14.448, 11.616, u);
    const lip = 0.344 * track * cut(8.245, 4.783, v);
    const tail = 0.126 * cut(41, 32, u + 2.754) * cut(8.744, 5.172, v - 0.122);
    const edge = clamp(Math.abs(u) - 16, 0, 1);
    const low = 0.008 - clamp((v - 8.629) * 1.388, 0, 1) * (0.081 + 0.18 * edge);
    const pad = cut(4.72, 2.781, u - 11.26) * cut(4.619, 2.177, v - 1.477);
    return (lip + tail + low - 1.771 * pit) * (1 - pad) + pad * 0.496;
};

// the former roadway is fenced off. The grass corridor continues on either side under the abutments
export const buildAqueductEarthworks = builder => {
    const {box, rod, skin, metal, matte, concrete, gravel, rubble, ground, level, geometry} =
        builder;

    const rnd = random(61_896);
    const subgrade = (u, v) => builder.data.parkGround(...builder.f.at(u, v)) - builder.y;

    const shoulder = (u, v) => {
        const t = clamp((Math.abs(v + 0.471) - 8.12) / 5.84, 0, 1);
        return t * t * (3 - 2 * t) * (subgrade(u, v) - ground(u, v) - 0.224);
    };

    const floor = (u, v) => ground(u, v) + materialY(u, v) + shoulder(u, v);
    const rough = [];

    for (let i = 0; i <= 37; i++) {
        const row = [];

        for (let j = 0; j <= 96; j++) {
            const u = -42.729 + j * 0.787;

            const edge =
                -14.996 + Math.max(0, Math.abs(u) - 18) * 0.337 + Math.max(0, -29 - u) * 0.424;

            const v = edge + ((15.69 - edge) * i) / 37;
            const verge = clamp(v - 8.378, 0, 1);
            const t = materialY(u, v);
            const noise = (rnd() - 0.451) * (0.068 + clamp(0.431 - t, 0, 1) * 0.144) * (1 - verge);
            const y = ground(u, v) + t + noise + shoulder(u, v);
            row.push([u, y, v, u + 0.149 * noise, v + 0.27 * t]);
        }

        rough.push(row);
    }

    skin(dragged(builder), 0xb6_ac_a2, rough, true);
    // a raw bank of chalk, broken concrete and turf below the temporary mesh
    const edge = random(7609);
    level(192);

    for (const side of [-1, 1]) {
        for (let i = 0; i < 97; i++) {
            const u = edge() * 25 - 12.5,
                v = side * (8.104 + edge() * 5.636);

            const s = 0.072 + 0.361 * edge() ** 1.8;
            const tint = edge() > 0.64 ? 0xb7_af_9e : 0x75_6e_62;

            geometry(
                i % 5 ? gravel : concrete,
                tint,
                section,
                u,
                floor(u, v),
                v,
                s * 1.235,
                s * 0.553,
                s,
                edge() * 3,
                0.33 * side,
            );
        }
    }

    level();
    const stony = 0xab_9f_90;
    const patina = 0x9d_93_83;
    const coal = 0x3f_3d_37;

    for (const s of [-1, 1]) {
        const x = s * 8.554;
        box(concrete, patina, x, ground(x, 0) - 0.671, 0.238, 0.816, 2.067, 13.082);
        box(concrete, 0xa9_a2_94, x, ground(x, 0) + 0.317, 0.238, 1.763, 0.319, 13.145);

        for (let j = 0; j < 20; j++) {
            const z = (j - 9.5) * 0.636;
            const u = x - s * (0.47 + 0.217 * rnd());

            box(
                concrete,
                patina,
                u,
                ground(x, z) + 0.421,
                z,
                0.618,
                0.238,
                0.62,
                0.164 * (rnd() - 0.5),
                0.423 * (rnd() - 0.5),
                0.258 * (rnd() - 0.5),
            );

            rod(
                metal,
                0x68_47_30,
                [u, ground(x, z) + 0.461, z],
                [u - s * 0.857, ground(x, z) + 0.323 + rnd() * 0.486, z + 0.169 * rnd()],
                0.022,
            );
        }
    }

    // a displaced rib of concrete sits under the hydraulic breaker
    const apron = ground(11.347, 1.526) + 0.494;
    box(concrete, 0xa2_91_79, 4.44, apron - 0.697, 0.91, 2.184, 1.372, 2.733, 0.113);

    box(
        concrete,
        0xb7_af_9c,
        4.435,
        apron - 0.156,
        0.792,
        2.781,
        0.319,
        1.998,
        0.116,
        0.005,
        0.009,
    );

    for (let i = 0; i < 20; i++) {
        const a = (2 * Math.PI * i) / 20,
            x = 4.376 + 1.245 * Math.cos(a),
            z = 0.839 + 1.012 * Math.sin(a);

        const h = 0.116 + rnd() * 0.187;

        geometry(
            rubble,
            0xc3_b7_a4,
            section,
            x,
            apron - 0.137,
            z,
            h,
            h * 0.767,
            h * 0.84,
            a,
            rnd() * 0.841,
        );

        if (i % 4 === 0) {
            rod(
                metal,
                0x76_51_3d,
                [x, apron - 0.1, z],
                [x + 0.43 * Math.cos(a), apron - 0.44, z + 0.447 * Math.sin(a)],
                0.023,
            );
        }
    }

    // broken edge of the old slab with an exposed web of steel
    box(concrete, 0x6f_66_5e, -0.013, -0.27, 7.429, 21.946, 1.021, 1.833, 0, 0, 0.005);

    for (let i = 0; i < 41; i++) {
        const u = (i - 20) * 0.509,
            v = 6.868 + rnd() * 0.342,
            y = ground(u, v);

        box(
            concrete,
            stony,
            u,
            y + 0.314,
            v,
            0.711,
            0.317,
            1.684,
            rnd() * 0.167,
            (rnd() - 0.5) * 0.197,
            (rnd() - 0.5) * 0.159,
        );

        box(
            matte,
            coal,
            u,
            y + 0.486,
            v + 0.048,
            0.546,
            0.082 + 0.141 * rnd(),
            1.641,
            rnd() * 0.134,
        );

        const end = [u + rnd() * 0.111, y - 0.21, 5.4 + rnd() * 0.452];

        builder.line(
            metal,
            0x92_63_49,
            [
                [u, y + 0.256, v],
                [u + 0.078, y + 0.363, 5.995],
                end,
                [u - 0.285, y - 0.342, end[2] + 0.33],
            ],
            0.019,
        );
    }

    const banks = [
        [-9.254, -6.37, 5.19, 2.4, 1.096],
        [-15.04, -3.857, 3.798, 1.737, 0.801],
        [-13.711, 3.278, 5.356, 2.167, 1.216],
        [-5.66, 1.068, 6.127, 3.538, 2.485],
        [1.73, 1.359, 5.768, 3.137, 2.111],
        [0.457, -5.585, 5.489, 1.652, 1.116],
        [12.613, -6.552, 8.729, 2.265, 1.321],
        [17.783, 5.738, 4.217, 1.788, 1.631],
        [-33.327, 5.36, 6.27, 1.496, 0.834],
        [27.674, -4.695, 3.715, 1.37, 0.91],
    ];

    const heap = (x, z, width, depth, h, n) => {
        const c = ground(x, z) + materialY(x, z);
        const mix = n % 3 === 0 ? gravel : rubble;
        const base = (u, v) => Math.min(c, floor(u, v));

        const mound = (r, a, scale = 1) => {
            const u = x + width * r * Math.cos(a),
                v = z + depth * r * Math.sin(a);

            const k = r * (0.891 + 0.112 * Math.sin(5 * a) + 0.11 * Math.cos(8 * a));
            const y = Math.max(c + h * (1 - k) * scale - 0.129 * r, base(u, v) - 0.097 * r);
            return [u, y, v, u + x, v + z + 0.42 * y];
        };

        const work = [];

        for (let k = 0; k <= 7; k++) {
            const row = [];

            for (let j = 0; j < 24; j++) {
                row.push(mound((k / 7) * 1.387, (j * Math.PI) / 12, 0.839 + rnd() * 0.244));
            }

            row.push(row[0]);
            work.push(row);
        }

        skin(mix, 0xa3_9a_8b, work);
        level(244);

        for (let j = 0; j < 48; j++) {
            const a = rnd() * Math.PI * 2;
            const [u, y, v] = mound(Math.sqrt(rnd()) * 1.174, a);
            const d = 0.105 + 0.401 * rnd() ** 2;
            const cube = rnd() < 0.16;
            const m = cube ? concrete : mix;
            const col = rnd() < 0.3 ? 0xc1_b8_ae : 0x83_73_66;

            if (cube) {
                box(
                    m,
                    col,
                    u,
                    y + 0.026,
                    v,
                    d * 1.996,
                    d * 0.779,
                    d * 1.31,
                    a,
                    a * 0.458,
                    a * 0.821,
                );
            } else {
                geometry(
                    m,
                    col,
                    section,
                    u,
                    y + 0.039,
                    v,
                    d,
                    d * (0.658 + rnd() * 0.238),
                    d * 0.879,
                    a,
                    a * 0.749,
                );
            }
        }

        level();
    };

    for (const [i, b] of banks.entries()) {
        heap(...b, i);
    }

    level(235);

    for (let i = 0; i < 116; i++) {
        const u = rnd() * 32 - 16;
        const v = -7.19 + 13.217 * rnd();
        const d = 0.124 + 0.306 * rnd();

        geometry(
            concrete,
            rnd() < 0.6 ? 0x73_72_74 : 0xaf_99_83,
            section,
            u,
            floor(u, v) + 0.044,
            v,
            d,
            d * (0.149 + rnd() * 0.511),
            d * 0.677,
            rnd() * 6.25,
        );
    }

    for (let i = 0; i < 8; i++) {
        const x = 21.143 + i * 0.011,
            z = 4.289 + (i % 4) * 0.459;

        box(
            concrete,
            0xb7_ae_a3,
            x,
            ground(x, z) + 0.389 + Math.floor(i / 4) * 0.218,
            z,
            3.678,
            0.214,
            0.448,
            -0.084,
        );
    }

    level();
};
