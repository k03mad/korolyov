import * as T from 'three';

import {hasGrassVerge} from '../../city/roads/grass-verges.js';
import {mix, random, rect} from '../../core/planar.js';
import {MIRROR_DETAIL} from '../../engine/camera/visibility.js';
import {createGeometryBuilder} from '../../engine/geometry/assembly.js';
import {createInstances} from '../../engine/geometry/instances.js';
import {basic, standard} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';

import {createPassers} from './behavior.js';
import {createBoardingQueue} from './boarding-queue.js';
import {createWalkingDogs} from './dogs.js';
import {buildPavements, buildWalkways} from './footpaths.js';
import {createOverpassPassengers} from './overpass.js';

// four reusable rigs. Animation runs in the vertex shader on both colour and depth passes
const figure = (material, look, simple) => {
    const g = new T.Group();
    const builder = createGeometryBuilder(g);

    const jacket = new T.Color(0.998, -0.979, 0.984),
        shadow = new T.Color(0.619, -0.618, 0.634);

    const style = look % 2;
    const cap = look < 2;
    const skin = [0xbb_88_69, 0xdf_aa_86, 0xd1_9a_77, 0xbb_80_61][look];
    const hair = [0x36_21_19, 0xd1_8c_45, 0x60_41_2e, 0x28_23_28][look];
    const bag = look === 0 || look === 3;
    const jeans = [0x25_35_4b, 0x30_2b_31, 0x37_36_3c, 0x66_5c_4d][look];
    const boot = look === 0 || look === 1 ? 0xee_dc_d1 : 0x24_21_2a;
    const black = 0x1d_1b_20;
    let limb = 0;

    // part numbers are folded into the red channel during baking
    const color = t => {
        const col = typeof t === 'number' ? new T.Color(t) : t.clone();
        col.r += 2 * limb;
        return col;
    };

    const ell = (c, x, y, z, w, h, d, n = 7) =>
        builder.orb(material, color(c), x, y, z, w, h, d, simple ? 4 : n);

    const box = (c, ...a) => builder.box(material, color(c), ...a);
    const rod = (c, a, b, w, d = w) => builder.rod(material, color(c), a, b, w, d, simple ? 4 : 7);

    const drum = (c, x, y, z, r, h, t, n, a, k) =>
        builder.drum(material, color(c), x, y, z, r, h, t, simple ? Math.min(n, 6) : n, a, k);

    // a soft profile for each garment, with its seam at the back
    const cut = (col, n, rows, wrinkles = 0) => {
        builder.skin(
            material,
            color(col),
            rows.map(([y, w, d, z = 0, x = 0], i) => {
                const row = [];

                for (let j = 0; j <= n; j++) {
                    const a = (j * 6.28318530718) / n;
                    const pinch = 1 + wrinkles * Math.cos(a * 4 + i * 1.72);

                    row.push([
                        x + w * Math.sin(a) * pinch,
                        y + 0.104 * wrinkles * Math.sin(i + 3 * a),
                        z + d * Math.cos(a) * pinch,
                    ]);
                }

                return row;
            }),
        );
    };

    const hem = style ? 0.849 : 0.908;
    const shirt = jacket;
    const scarf = look === 3;
    const waist = style ? 0.152 : 0.177;
    const shoulder = style ? 0.166 : 0.196;
    const chest = 0.125 + (look === 2 ? 0.014 : 0);
    const belt = waist - (style ? 0.026 : 0.012);
    const sole = look < 2 ? 0xa9_a5_a1 : black;
    const skinTone = new T.Color(skin);

    if (simple) {
        ell(jeans, 0, 0.891, 0, waist, 0.137, 0.129);
        drum(jacket, 0, (hem + 1.23) * 0.5, 0, waist, 1.23 - hem, waist, 7, 0, 0.739);
        drum(jacket, 0, 1.297, 0, waist, 0.176, shoulder, 7, 0, 0.747);
        ell(jacket, 0, 1.37, 0, shoulder, 0.072, chest, 7);
        ell(skin, 0, 1.586, -0.023, 0.085, 0.136, 0.096, 6);
        ell(hair, 0, 1.652, 0.018, 0.092, 0.102, 0.107, 6);
    } else {
        ell(jeans, 0, 0.897, 0.018, waist, 0.114, 0.122, 8);

        cut(
            jacket,
            12,
            [
                [hem - 0.021, waist * 0.886, chest * 0.84],
                [hem, waist + 0.016, chest * 0.96],
                [hem + 0.064, waist + 0.009, chest * 0.911],
                [1.029, belt + 0.012, 0.121],
                [1.098, belt, 0.114],
                [1.122, belt + 0.013, 0.126],
                [1.216, shoulder - 0.027, chest * 0.953],
                [1.304, shoulder, chest, -0.013],
                [1.355, shoulder + 0.016, chest * 0.936],
                [1.389, shoulder - 0.009, chest * 0.732],
                [1.422, 0.089, 0.073],
                [1.432, 0.059, 0.068],
            ],
            0.034,
        );

        cut(shadow, 10, [
            [hem - 0.023, waist, 0.109],
            [hem + 0.013, waist + 0.006, chest * 0.971],
        ]);

        for (const s of [-1, 1]) {
            rod(
                shadow,
                [s * 0.064, 1.412, -0.071],
                [s * 0.011, 1.246, -chest - 0.014],
                0.037,
                0.018,
            );

            rod(
                shadow,
                [s * (waist - 0.027), 1.065, -0.076],
                [s * 0.061, 0.961, -0.109],
                0.023,
                0.009,
            );
        }

        const zip = look === 2 ? 0xc0_ad_9e : 0x31_34_3a;
        rod(zip, [0, hem, -chest * 0.976], [0, 1.068, -0.126], 0.009);
        rod(zip, [0, 1.068, -0.126], [0, 1.256, -chest - 0.018], 0.009);

        if (look === 0) {
            box(0xd0_d5_d9, 0.096, 1.318, -chest + 0.004, 0.048, 0.015, 0.013);
        }

        const head = style ? 0.078 : 0.081;

        cut(skin, 14, [
            [1.493, 0.024, 0.044, -0.059],
            [1.511, 0.052, 0.067, -0.037],
            [1.545, head * 0.824, 0.084, -0.019],
            [1.586, head, 0.094, -0.013],
            [1.623, head, 0.098, -0.009],
            [1.669, 0.081, 0.099, -0.003],
            [1.698, 0.066, 0.082],
            [1.721, 0.043, 0.041],
            [1.725, 0.004, 0.004],
        ]);

        const shades = look === 0;

        for (const s of [-1, 1]) {
            ell(skinTone, 0.081 * s, 1.595, 0.005, 0.014, 0.026, 0.018, 5);

            if (shades) {
                ell(0x27_23_2a, 0.037 * s, 1.619, -0.105, 0.036, 0.023, 0.009);
                box(black, 0.072 * s, 1.623, -0.047, 0.008, 0.009, 0.124);
            } else {
                ell(0x36_2b_25, 0.032 * s, 1.611, -0.099, 0.012, 0.004, 0.008, 5);
                ell(hair, 0.033 * s, 1.625, -0.097, 0.021, 0.004, 0.005, 5);
            }
        }

        rod(skin, [0, 1.621, -0.103], [0, 1.577, -0.126], 0.021, 0.019);
        ell(skin, 0, 1.576, -0.116, 0.016, 0.009, 0.013, 6);

        if (shades) {
            box(black, 0, 1.622, -0.111, 0.036, 0.005, 0.006);
        }

        if (look === 2) {
            cut(0x59_48_3c, 11, [
                [1.468, 0.021, 0.027, -0.058],
                [1.491, 0.063, 0.071, -0.036],
                [1.539, 0.073, 0.082, -0.022],
                [1.555, 0.072, 0.076, -0.023],
            ]);

            ell(hair, 0, 1.566, -0.106, 0.037, 0.008, 0.006, 5);
        }

        ell(0x85_49_3e, 0, 1.551, -0.106, 0.021, 0.004, 0.005, 5);
        ell(hair, 0, 1.613, 0.048, 0.087, 0.111, 0.078, 8);

        cut(
            hair,
            12,
            [
                [1.657, 0.081, 0.108, -0.009],
                [1.689, 0.089, 0.113, 0.002],
                [1.731, 0.054, 0.084, 0.013],
                [1.742, 0.009, 0.015, 0.017],
            ],
            0.048,
        );

        if (style) {
            for (const s of [-1, 1]) {
                cut(
                    hair,
                    7,
                    [
                        [1.419, 0.019, 0.035, 0.057, 0.091 * s],
                        [1.483, 0.031, 0.072, 0.031, 0.081 * s],
                        [1.606, 0.022, 0.079, 0.014, 0.077 * s],
                        [1.685, 0.018, 0.054, 0.008, 0.071 * s],
                    ],
                    0.114,
                );
            }
        }
    }

    drum(skin, 0, 1.45, 0, 0.061, 0.161, 0.047, 7);

    if (style) {
        ell(hair, 0, 1.517, 0.092, 0.097, 0.144, 0.069, 7);
    }

    if (scarf) {
        const wool = look % 2 ? 0x99_61_45 : 0x32_35_3e;
        drum(wool, 0, 1.431, 0, 0.111, 0.099, 0.085, 10);

        if (!simple) {
            cut(
                wool,
                7,
                [
                    [1.168, 0.041, 0.018, -0.133, -0.039],
                    [1.234, 0.045, 0.02, -chest - 0.022, -0.032],
                    [1.314, 0.043, 0.022, -chest - 0.027, -0.028],
                    [1.436, 0.043, 0.026, -0.074, 0.023],
                ],
                0.062,
            );
        }
    } else if (!simple) {
        drum(shadow, 0, 1.416, 0.029, 0.128, 0.071, 0.092, 10);
    }

    if (cap) {
        ell(shirt, 0, 1.704, 0, 0.093, 0.069, 0.112);
        ell(jacket, 0, 1.673, -0.118, 0.088, 0.01, 0.067);
    }

    if (bag) {
        if (simple) {
            box(black, 0, 1.188, 0.148, 0.273, 0.37, 0.136);
        } else {
            cut(
                black,
                9,
                [
                    [0.996, 0.088, 0.021, 0.167],
                    [1.024, 0.132, 0.069, 0.172],
                    [1.133, 0.146, 0.094, 0.184],
                    [1.336, 0.127, 0.074, 0.161],
                    [1.396, 0.079, 0.051, 0.131],
                    [1.41, 0.016, 0.017, 0.132],
                ],
                0.032,
            );

            ell(look === 3 ? 0x58_46_3a : 0x42_4e_56, 0, 1.143, 0.249, 0.125, 0.11, 0.058, 7);

            for (const s of [-1, 1]) {
                rod(black, [s * 0.128, 1.026, -0.072], [s * 0.117, 1.309, -chest + 0.003], 0.031);
                rod(black, [s * 0.117, 1.309, -chest + 0.003], [s * 0.132, 1.412, -0.052], 0.036);
                rod(black, [s * 0.132, 1.412, -0.052], [s * 0.144, 1.414, 0.065], 0.036);
                rod(black, [s * 0.144, 1.414, 0.065], [s * 0.103, 1.318, 0.193], 0.035);
            }
        }
    }

    for (const s of [-1, 1]) {
        const x = s * (style ? 0.076 : 0.088);
        const b = style ? 0.067 : 0.079;
        limb = s > 0 ? 1 : 2;

        if (simple) {
            rod(jeans, [x, 0.927, 0], [x, 0.497, -0.019], style ? 0.144 : 0.169, 0.166);
        } else {
            cut(
                jeans,
                8,
                [
                    [0.464, b * 0.823, 0.066, -0.019, x],
                    [0.52, b * 0.809, 0.079, -0.014, x],
                    [0.554, b * 0.882, 0.076, -0.011, x],
                    [0.701, b, 0.089, 0.002, x],
                    [0.86, b * 1.198, 0.117, 0.012, x * 0.932],
                    [0.96, b * 0.873, 0.098, 0, x * 0.906],
                ],
                0.043,
            );

            ell(jeans, x, 0.493, -0.017, b * 0.848, 0.069, 0.071, 6);
        }

        limb += 2;

        if (simple) {
            rod(jeans, [x, 0.5, -0.016], [x, 0.113, 0.009], style ? 0.108 : 0.134, 0.127);
            ell(boot, x, 0.092, -0.033, 0.069, 0.069, 0.134);
        } else {
            cut(
                jeans,
                7,
                [
                    [0.093, b * 0.804, 0.06, 0.008, x],
                    [0.129, b * 0.789, 0.069, 0.005, x],
                    [0.157, b * 0.726, 0.061, 0.014, x],
                    [0.198, b * 0.77, 0.062, 0.007, x],
                    [0.281, b * 0.787, 0.063, 0.009, x],
                    [0.381, b * 0.886, 0.074, 0.008, x],
                    [0.443, b * 0.751, 0.061, -0.017, x],
                    [0.527, b * 0.85, 0.066, -0.008, x],
                ],
                0.085,
            );

            cut(boot, 8, [
                [0.023, 0.059, 0.135, -0.045, x],
                [0.071, 0.057, 0.131, -0.046, x],
                [0.096, 0.054, 0.094, -0.018, x],
                [0.136, 0.05, 0.058, 0.007, x],
            ]);

            cut(sole, 8, [
                [0.006, 0.052, 0.121, -0.046, x],
                [0.017, 0.063, 0.142, -0.046, x],
                [0.041, 0.062, 0.14, -0.046, x],
            ]);

            for (let j = 0; j < 2; j++) {
                box(
                    look < 2 ? 0xff_ff_ff : 0x53_50_4a,
                    x,
                    0.089 + j * 0.012,
                    -0.11 + j * 0.018,
                    0.063,
                    0.009,
                    0.011,
                );
            }
        }

        const ax = s * (shoulder + 0.037);
        limb = s > 0 ? 5 : 6;
        const down = [ax, 1.046, 0.03];

        if (simple) {
            ell(jacket, s * shoulder, 1.328, 0.001, 0.076, 0.083, 0.093);
            rod(jacket, [s * shoulder, 1.338, 0], down, 0.126, 0.141);
        } else {
            const r = style ? 0.052 : 0.06;

            cut(
                jacket,
                8,
                [
                    [1.021, r * 0.955, 0.068, 0.024, ax],
                    [1.09, r, 0.065, 0.028, ax],
                    [1.122, r * 1.091, 0.072, 0.019, ax - 0.012 * s],
                    [1.256, r * 1.147, 0.082, 0.003, ax - 0.018 * s],
                    [1.34, r * 1.122, 0.087, 0.001, ax - 0.032 * s],
                    [1.384, r * 0.81, 0.067, 0, ax - 0.046 * s],
                    [1.407, 0.017, 0.026, 0, ax - 0.058 * s],
                ],
                0.075,
            );

            ell(jacket, ...down, r, 0.065, 0.071, 6);
        }

        limb += 2;
        const wrist = [ax - 0.014 * s, 0.811, -0.038];

        if (simple) {
            rod(jacket, down, wrist, 0.105, 0.114);
        } else {
            const r = 0.057;

            cut(
                jacket,
                7,
                [
                    [0.812, r * 0.76, 0.047, -0.037, ax - 0.013 * s],
                    [0.855, r * 0.912, 0.061, -0.029, ax - 0.008 * s],
                    [0.911, r, 0.066, -0.021, ax],
                    [0.947, r * 1.14, 0.067, -0.009, ax],
                    [1.005, r, 0.061, 0.018, ax],
                    [1.083, r, 0.066, 0.025, ax],
                ],
                0.075,
            );

            drum(shadow, ax - 0.013 * s, 0.821, -0.037, r * 0.862, 0.034, r * 0.888, 8);
        }

        const hand = skin;
        ell(hand, wrist[0], wrist[1] - 0.042, wrist[2], 0.034, 0.073, 0.044, 6);

        if (!simple) {
            ell(
                hand,
                wrist[0] - 0.018 * s,
                wrist[1] - 0.041,
                wrist[2] - 0.042,
                0.014,
                0.039,
                0.017,
                5,
            );

            if (s > 0) {
                limb = 9;

                box(
                    black,
                    wrist[0] - 0.027,
                    wrist[1] - 0.057,
                    wrist[2] - 0.029,
                    0.082,
                    0.014,
                    0.156,
                    -0.031,
                    -0.618,
                );

                box(
                    0x9c_a7_ac,
                    wrist[0] - 0.027,
                    wrist[1] - 0.045,
                    wrist[2] - 0.025,
                    0.073,
                    0.003,
                    0.138,
                    -0.031,
                    -0.618,
                );
            }
        }

        if (!simple && s < 0) {
            limb = 12;

            const figureX = wrist[0] - 0.038,
                z = wrist[2];

            for (const dir of [-1, 1]) {
                rod(
                    0x54_3b_28,
                    [figureX + 0.041, 0.779, z],
                    [figureX + 0.041, 0.616, z + dir * 0.085],
                    0.012,
                );

                rod(
                    0x54_3b_28,
                    [figureX + 0.041, 0.779, z],
                    [figureX - 0.027, 0.616, z + dir * 0.085],
                    0.011,
                );
            }

            cut(
                look % 2 ? 0xb5_8d_5a : 0x9c_a5_a6,
                8,
                [
                    [0.274, 0.073, 0.148, z, figureX],
                    [0.289, 0.102, 0.186, z, figureX],
                    [0.554, 0.097, 0.171, z, figureX],
                    [0.638, 0.069, 0.17, z, figureX],
                ],
                0.041,
            );

            cut(0x6a_48_38, 8, [
                [0.605, 0.081, 0.178, z, figureX],
                [0.63, 0.081, 0.176, z, figureX],
            ]);
        }
    }

    builder.finish();
    const {geometry} = g.children[0].children[0];
    const cols = geometry.getAttribute('color');
    const attribute = new T.Float32BufferAttribute(new Float32Array(cols.count), 1);

    for (let i = 0; i < cols.count; i++) {
        const n = Math.floor(cols.getX(i) * 0.5);
        attribute.setX(i, n);
        cols.setX(i, Math.max(0, cols.getX(i) - n * 2));
    }

    geometry.setAttribute('segment', attribute);
    return geometry;
};

const stride = (world, material, depth) => {
    const prev = material.onBeforeCompile;

    material.customProgramCacheKey = () =>
        `human/${depth ? 'depth' : 'coat'}/${Boolean(world.cityShadow)}`;

    material.onBeforeCompile = (s, r) => {
        prev(s, r);

        s.vertexShader = `attribute vec4 detail;attribute float segment; varying float dissolve;\n${
            s.vertexShader
        }`;

        s.fragmentShader = `varying float dissolve;\n${s.fragmentShader.replace(
            '#include <alphatest_fragment>',
            `
      #include <alphatest_fragment>
      if(dissolve>0.){
        float pixel=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(pixel<dissolve)discard;
      }`,
        )}`;

        if (!depth) {
            s.vertexShader = s.vertexShader.replace(
                '#include <color_vertex>',
                `
        #include <color_vertex>
        vColor.rgb=color.g<0.?abs(vColor.rgb):color.rgb;
      `,
            );
        }

        const movement = `
      float side=mod(segment,2.)>.5?1.:-1.;
      float phase=detail.x;
      float hustle=detail.y;
      float waving=detail.z;
      float gesture=max(0.,-waving-2.);
      float routine=floor(gesture/1024.);
      float gaze=waving< -1.5?mod(floor(gesture),1024.)/320.-1.25:0.;
      float travel=waving< -1.5?(fract(gesture)-.5)*6.8016:0.;
      bool walkingDog=routine==7.;
      bool waiting=routine==1.;
      bool phone=routine==2.;
      bool seated=routine==3.;
      float sit=seated?clamp(1.-travel,0.,1.):0.;
      if(seated)travel=0.;
      bool carrying=routine==4.||routine==6.;
      float stairs=routine>=5.&&!walkingDog?travel:0.;
      if(routine>=5.&&!walkingDog)travel=0.;
      float sw=cos(phase)*side;
      float standing=1.-smoothstep(.043,.826,hustle);
      float lead=sw*hustle;
      float walk=lead*cos(travel);
      float knee=(.087+(.47+.428*stairs)*max(.0,sin(phase)*side))*hustle;
      float elbow=.09+.19*max(.0,-walk);
      float spin=0.;
      float kneeSpin=0.;
      vec2 joint=vec2(.91,.011);
      vec2 hinge=vec2(.501,-.018);
      if(segment>.5&&segment<4.5){
        spin=.386*walk+.061*hustle+.47*stairs*max(0.,sin(phase)*side);
        if(segment>2.5)kneeSpin=-knee;
        transformed.x+=.299*lead*sin(travel)*clamp(1.-position.y/.911,.0,1.);
        if(seated){
          spin=mix(spin,1.309+.054*side,sit);
          if(segment>2.5)kneeSpin=mix(kneeSpin,-1.309-.124*side,sit);
        }
        if(routine>.5){
          float ankle=clamp(1.11-position.y*1.396,0.,1.);
          transformed.x+=side*(seated?.037:.067)*ankle*standing;
          transformed.z+=side*(phone?.063:.082)*ankle*standing;
        }
      }else if(segment>4.5&&segment<9.5){
        joint=vec2(1.336,.0);
        hinge=vec2(1.046,.03);
        spin=-.336*walk+.062;
        if(segment>6.5)kneeSpin=elbow;
        if(waving>.0&&side>0.){
          spin=2.183+.59*sin(waving*1.36);
          kneeSpin=1.044+.45*sin(waving*2.7);
        }
        if(waiting&&side<0.){
          spin=-.206;
          if(segment>6.5)kneeSpin=1.057;
        }
        if(seated){
          spin=mix(spin,.454+.097*side,sit);
          if(segment>6.5)kneeSpin=mix(kneeSpin,.815,sit);
        }
        if(carrying&&side<0.){
          spin=-.023+.083*walk;
          if(segment>6.5)kneeSpin=.116;
        }
        if(walkingDog&&side<0.){
          spin=.086-.063*lead;
          if(segment>6.5)kneeSpin=1.021;
          transformed.x-=mix(.098,0.,smoothstep(.806,1.271,position.y));
        }
        if(phone&&side>0.){
          spin=.447+.056*sin(phase*.94);
          if(segment>6.5)kneeSpin=1.881;
        }
      }
      transformed.yz=mat2(cos(kneeSpin),sin(kneeSpin),-sin(kneeSpin),cos(kneeSpin))*(transformed.yz-hinge)+hinge;
      transformed.yz=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*(transformed.yz-joint)+joint;
      transformed.y+=clamp(position.y*4.,.0,1.)*(.018-.049*abs(sw))*hustle;
      transformed.x+=.014*position.y*sin(phase)*hustle;
      if(carrying&&side<0.&&segment>4.5){
        transformed.x-=.081*(1.-smoothstep(.848,1.34,position.y));
        if(segment>11.)transformed.z+=.029*sin(phase*.728);
      }
      if(routine>.5&&segment>4.5&&segment<9.5){
        float reach=smoothstep(.807,1.214,position.y);
        float fold=side>0.&&phone?.112:seated?.109:waiting&&side<0.?.112:0.;
        transformed.x-=side*(1.-reach)*fold;
      }
      if(segment<.5&&position.y>1.224){
        float neck=smoothstep(1.224,1.515,position.y);
        float glance=gaze*neck;
        if(phone){
          float bend=-.361*neck;
          transformed.yz=mat2(cos(bend),sin(bend),-sin(bend),cos(bend))*(transformed.yz-vec2(1.451,0.))+vec2(1.451,0.);
          glance+=.113*neck;
        }
        transformed.xz=mat2(cos(glance),sin(glance),-sin(glance),cos(glance))*transformed.xz;
      }
      if(routine>.5&&!walkingDog&&segment<9.5){
        float lean=seated?.019:.033;
        transformed.x+=min(1.1,position.y)*lean*sin(phase*.364);
        if(!seated)transformed.x+=min(1.06,position.y)*standing*(waiting?.041:-.039);
        transformed.y+=.004*smoothstep(.928,1.452,position.y)*sin(phase*1.9);
        if(seated)transformed.z-=.073*max(.0,position.y-.91);
      }
      if((segment>8.5&&segment<9.5&&!phone)||(segment>11.&&(seated||!carrying)))transformed=vec3(0.,1.,0.);
      if(routine>=5.&&!walkingDog){
        // incline the head to pass the lintel
        float tilt=-.499*stairs;
        if(segment<.5||segment>4.5){
          float bend=tilt*smoothstep(.839,1.386,position.y);
          transformed.yz=mat2(cos(bend),sin(bend),-sin(bend),cos(bend))*(transformed.yz-vec2(.884,.0))+vec2(.884,.0);
        }
      }
      transformed.y+=min(.0,detail.w);
      dissolve=max(.0,detail.w);
    `;

        s.vertexShader = s.vertexShader.replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>\n${movement}`,
        );
    };
};

const heightOf = seed => 0.942 + (seed % 2 ? -0.032 : 0.001) + 0.123 * ((seed * 13.313) % 1);
const widthOf = (k, scale) => scale * (0.903 + 0.191 * ((k * 7.121) % 1));

const cloth = [
    0x35_3b_47, 0xa1_3c_25, 0xb4_75_2e, 0x28_3c_63, 0x47_53_5f, 0x41_58_6f, 0x47_6c_55, 0xd6_c9_b0,
    0x88_2b_41, 0x42_39_58, 0x42_40_45, 0x2a_25_2a, 0x9a_8d_7e, 0x42_84_98, 0x28_25_31, 0x67_59_57,
    0x27_33_42,
];

export const buildSeatedPedestrian = (world, x, z, height, a, k, seat) => {
    world.outdoors.add('visitor', {x, z, y: height - 0.91 * heightOf(k), a, k, rest: 3, seat});
};

const people = (world, parent = world.decor, capacity = 80, lod = false) => {
    const m = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.013, 0.832, {vertexColors: true, side: T.FrontSide}),
        'pedestrians',
    );

    const depth = new T.MeshDepthMaterial({depthPacking: T.RGBADepthPacking});
    stride(world, m, false);
    stride(world, depth, true);
    const looks = [];

    const shade = basic(0x08_0c_14, {
        map: world.lamp,
        opacity: 0.932,
        depthWrite: false,
        transparent: true,
    });

    const shadows = createInstances(
        parent,
        new T.PlaneGeometry(1, 1).rotateX(-Math.PI * 0.5),
        shade,
        7 * capacity,
    );

    shadows.item.renderOrder = 3;

    for (let i = 0; i < (lod ? 8 : 4); i++) {
        const b = createInstances(
            parent,
            figure(m, i % 4, i >= 4),
            m,
            capacity,
            world.quality !== 0 && i < 4,
            true,
        );

        b.item.layers.set(MIRROR_DETAIL);
        b.item.customDepthMaterial = depth;
        looks.push(b);
    }

    const put = (x, z, a, y, seed, phase, pace = 0, wave = 0, sink = 0, far = false) => {
        const scale = heightOf(seed);
        const width = widthOf(seed, scale);

        looks[(seed % 4) + (far ? 4 : 0)].put(
            cloth[(seed * 13) % cloth.length],
            x,
            y,
            z,
            width,
            scale,
            width,
            a,
            phase,
            pace,
            wave,
            sink,
        );

        if (sink > -0.32 && sink < 0.42 && (wave > -5122 || wave <= -7170)) {
            const seated = wave < -3073 && wave > -4097;
            const h = seated ? y + 0.91 * scale - 0.56 : y + 0.027;

            const c = Math.cos(a),
                s = Math.sin(a);

            const reach = seated ? 0.427 : 0.067;
            shadows.put(0xff_ff_ff, x + s * reach, h, z - c * reach, 1.76, 1, 1.57, a);

            if (!far) {
                for (const dir of [-1, 1]) {
                    const u = 0.125 * dir,
                        v = reach + Math.cos(phase) * pace * 0.244 * dir;

                    shadows.put(
                        0xff_ff_ff,
                        x + s * v + u * c,
                        h,
                        z - c * v + u * s,
                        0.715,
                        1,
                        1.138,
                        a,
                    );
                }
            }
        }
    };

    return {
        put,
        begin() {
            for (const b of looks) {
                b.clear();
            }

            shadows.clear();
        },
        end() {
            for (const b of looks) {
                b.flush();
            }

            shadows.flush();
        },
    };
};

// walkers follow the pavement between intersections, groups keep their spacing
export const createPedestrians = (world, cityData) => {
    // keep silhouettes, clothing and the same stride when a face falls below a few pixels
    const crowd = people(world, world.decor, 74, true);
    const dogs = createWalkingDogs(world);
    const detail = (world.quality ? 63 : 39) ** 2;
    const pavement = world.land;

    if (!cityData.promenades) {
        const rnd = random(71_475);

        for (const road of cityData.plan.roads) {
            if (road.fast || road.bridge || road.noWalk) {
                continue;
            }

            for (let i = 1; i < road.crosses.length; i++) {
                const a = road.crosses[i - 1],
                    b = road.crosses[i];

                const start = a.d + a.node.max + 13;
                const end = b.d - b.node.max - 13;

                if (end - start < 24) {
                    continue;
                }

                const n = Math.max(1, Math.floor((end - start) / 66));

                for (const side of [-1, 1]) {
                    for (let j = 0; j < n; j++) {
                        const length = (end - start) / n;
                        const d = start + (j + 0.1) * length;
                        const quay = road.bank === -side;
                        const inset = side * (road.width * 0.5 + road.walk * 0.586);
                        const k = road.at(d + 0.4 * length, inset);

                        if (cityData.touchRoad(rect(k.x, k.z, 1.56, 12, k.a), road)) {
                            continue;
                        }

                        if (cityData.houseAt(k.x, k.z, 1)) {
                            continue;
                        }

                        const count = 1 + Math.floor(rnd() * (quay ? 5 : 3));
                        const walkers = [];

                        for (let t = 0; t < count; t++) {
                            walkers.push({
                                seed: Math.floor(rnd() * 1884),
                                offset: rnd() * 2 * length,
                                speed: 1.04 + 0.551 * rnd(),
                                pair: rnd() > 0.758 ? 1 : 0,
                                s: side * (rnd() - 0.5),
                            });
                        }

                        if (
                            road.gravelVerge?.(d, side) ||
                            road.gravelVerge?.(d + length * 0.812, side)
                        ) {
                            continue;
                        }

                        const limit = d + length * 0.812;

                        if (
                            hasGrassVerge(road, side, d, limit) ||
                            road.driveways?.some(
                                yard => yard.side === side && yard.start <= d && yard.end >= limit,
                            )
                        ) {
                            continue;
                        }

                        cityData.registry.add('walk', {
                            x: k.x,
                            z: k.z,
                            d,
                            inset,
                            side,
                            quay,
                            length: length * 0.812,
                            road,
                            walkers,
                        });
                    }
                }
            }
        }

        cityData.promenades = true;
    }

    if (world.outdoors && cityData.greenway) {
        for (const {x, y, z, a, k, body} of cityData.greenway.rest) {
            if (k % 2) {
                continue;
            }

            buildSeatedPedestrian(
                world,
                x + 0.057 * Math.cos(a),
                z + 0.057 * Math.sin(a),
                y + 0.535,
                a - Math.PI * 0.5,
                k,
                body,
            );
        }
    }

    const stands = [];
    const actors = [];
    const range = world.quality ? 162 : 95;
    const space = buildPavements(world, cityData);
    const motion = createPassers(world, space);
    const walks = new WeakMap();
    const queues = new WeakMap();
    const passengers = createBoardingQueue(world);
    const elevated = cityData.bolshevoWalk && createOverpassPassengers(cityData.bolshevoWalk);

    const queue = f => {
        const waiting = [];
        const count = 1 + (f.k % 5);

        for (let i = 0; i < count; i++) {
            const jitter = Math.sin(f.k + i * 4.371);

            let reach;

            if (f.code === 'metro') {
                reach = 1.94;
            } else {
                reach = f.platform?.single
                    ? -0.54 + 0.306 * jitter
                    : Math.min((f.platform?.offset ?? 2.38) - 0.494, 1.581 + 0.238 * jitter);
            }

            const t = -f.side * reach;

            const offset =
                (i - (count - 1) * 0.5) * 1.038 +
                (f.platform ? 0.206 : 0.329) * Math.cos(f.k * 5.36 + i * 2.661);

            const x = f.x + offset * f.s + f.c * t,
                z = f.z - offset * f.c + f.s * t;

            if (!space.safe(x, z)) {
                continue;
            }

            const a = f.a - f.side * 1.511 + 0.894 * jitter;
            const k = (f.k * 19 + i * 11 + Math.floor(f.seed * 181)) % 9703;
            let rest;

            if (k % 3 === 1) {
                rest = 4;
            } else if (i === 0 && f.k % 3 !== 0) {
                rest = 2;
            } else {
                rest = i % 3 === 1 ? 1 : 0;
            }

            waiting.push({
                x,
                z,
                a,
                c: f.side * f.c,
                s: f.side * f.s,
                k,
                rest,
                street: f,
                base: 0.079,
            });
        }

        if (f.code === 'bus' && !f.platform?.single && f.k % 5 !== 1) {
            const offset = -1.071 + 1.822 * ((f.k * 7.18) % 1);
            const t = f.side * (f.platform.seatDepth - 0.081);
            const k = f.k * 37 + 3;

            const x = f.x + offset * f.s + f.c * t,
                z = f.z - offset * f.c + f.s * t;

            const y = (f.y || 0) + 0.662 - 0.91 * heightOf(k);
            waiting.push({x, z, y, a: f.a - f.side * 1.536, k, rest: 3, street: f});
        }

        return waiting;
    };

    const load = (x, z) => {
        actors.length = 0;
        stands.length = 0;
        world.outdoors?.around(x, z, range, 'visitor', b => stands.push(b));

        cityData.registry.around(x, z, range + 63, 'walk', f => {
            if (!walks.has(f)) {
                const list = buildWalkways(cityData, f, space);

                for (const actor of list) {
                    actor.base = f.base ?? 0.089;

                    if (f.deck) {
                        actor.deck = true;
                    }
                }

                walks.set(f, list);
            }

            const list = walks.get(f);

            if (list.length === 0) {
                return;
            }

            for (const q of list) {
                actors.push(q);
            }
        });

        cityData.registry.around(x, z, range, 'street', f => {
            if (f.code !== 'metro' && f.code !== 'bus') {
                return;
            }

            if (!queues.has(f)) {
                queues.set(f, queue(f));
            }

            stands.push(...queues.get(f));
        });
    };

    const tick = (t, car) => {
        const {x, z} = car;
        motion.start(world.parked || car);
        passengers.prepare(t, stands, car);

        const add = q => {
            const p = motion.place(q, t);
            const stair = q.street?.platform ? passengers.pose(q, p, t, car) : 0;
            const r2 = (p.x - x) ** 2 + (p.z - z) ** 2;

            if (r2 > range ** 2 || p.fade >= 0.9999) {
                return;
            }

            const floor = q.deck ? world.height(p.x, p.z) : (pavement?.(p.x, p.z) ?? 0);
            const dip = q.route && q.base > 0 ? cityData.kerbs?.drop(p.x, p.z) || 0 : 0;

            const h = p.rise
                ? mix(q.y, floor + 0.041, p.rise)
                : (q.y ?? floor + (q.base ?? -0.032) + stair - dip);

            if (world.damage) {
                p.fade = Math.max(p.fade, world.damage.guard(p.x, h, p.z));
            }

            if (p.fade > 0.999) {
                return;
            }

            let sink = p.fade || Math.min(0, (range - Math.sqrt(r2) - 16) * 0.153);

            if (q.pet) {
                const scale = heightOf(q.k);
                sink = dogs.put(q, p, h, scale, widthOf(q.k, scale), sink, t, pavement);

                if (sink >= 0.9999) {
                    return;
                }
            }

            let routine;

            if (q.pet) {
                routine = 7;
            } else if (p.rise === 1) {
                routine = 1;
            } else if (q.street?.platform && p.board) {
                routine = q.rest === 4 ? 6 : 5;
            } else {
                routine = q.rest ?? (q.route ? 0 : 1);
            }

            const idle =
                0.293 * Math.sin(t * 0.583 + q.k * 4.727) + 0.164 * Math.cos(t * 1.127 + q.k);

            let lookAngle;

            if (q.pet) {
                lookAngle = -0.174 - 0.394 * p.scent + idle * 0.512;
            } else if (routine === 2) {
                lookAngle = 0.067 * idle;
            } else {
                lookAngle = routine ? 1.36 * idle : idle * 0.467;
            }

            const look = p.look + (1 - p.attention) * lookAngle;

            const gesture =
                -2 -
                1024 * routine -
                Math.round((look + 1.25) * 320) -
                0.5 -
                (routine === 3 ? p.rise : p.travel) * 0.147;

            crowd.put(p.x, p.z, p.a, h, q.k, p.phase, p.pace, gesture, sink, r2 > detail);
        };

        crowd.begin();
        dogs.begin(t);
        elevated?.(crowd, t, car, range, detail);

        for (const f of stands) {
            add(f);
        }

        for (const q of actors) {
            add(q);
        }

        crowd.end();
        dogs.end();
    };

    return {load, tick};
};
