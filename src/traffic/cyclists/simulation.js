import * as T from 'three';

import {MIRROR_DETAIL} from '../../engine/camera/visibility.js';
import {createGeometryBuilder} from '../../engine/geometry/assembly.js';
import {createInstances} from '../../engine/geometry/instances.js';
import {basic, standard} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';

import {buildBicycle, crank, PEDAL_RADIUS} from './bicycle.js';
import {createDeliveryDecals, deliveryColors} from './delivery-decals.js';
import {ELECTRIC_MOTION_GLSL, buildDeliveryCase} from './electric-shader.js';
import {buildCyclist} from './rider-model.js';
import {joints} from './rider-rig.js';
import {createCyclistSimulation} from './routes.js';

const twoPi = 2 * Math.PI;

const jerseys = [
    0xe6_3c_36, 0x82_a8_dc, 0xf6_b2_25, 0x90_24_48, 0x9a_ca_45, 0x2d_68_7d, 0x15_9e_ac, 0xe0_44_73,
    0x95_37_31, 0x4e_5e_9b, 0x79_8c_8d,
];

const rider = (m, style, simple) => {
    const g = new T.Group();
    const builder = createGeometryBuilder(g);

    const jersey = new T.Color(1, -1, 0.998),
        trim = new T.Color(0.461, -0.499, 0.476);

    const skin = style ? 0xbf_88_66 : 0xd9_a5_86;
    const shadow = style ? 0x94_5f_47 : 0xb2_78_56;
    const tights = style ? 0x28_33_49 : 0x28_27_31;
    const lycra = 0x34_35_42;

    const shoe = style ? 0x23_25_2e : 0xe9_e0_ca,
        sole = style ? 0x48_4b_4f : 0x65_59_4f;

    const white = 0xe6_e5_db;
    const black = 0x19_1c_22;
    const ink = 0x24_21_26;

    const ball = (col, x, y, z, w, h, d, n = 9) =>
        builder.orb(m, col, x, y, z, w, h, d, simple ? 5 : n);

    const part = (n, body) => builder.part(m, 'joint', n, body);
    const pipe = (col, u, v, w) => builder.rod(m, col, u, v, w, w, simple ? 4 : 6);

    const loft = (col, rows, n = 12) => {
        const steps = simple ? 6 : n;

        builder.skin(
            m,
            col,
            rows.map(([y, w, d, z = 0, x = 0]) => {
                const points = [];

                for (let j = 0; j <= steps; j++) {
                    const a = (j * twoPi) / steps;
                    points.push([x + w * Math.sin(a), y, z + d * Math.cos(a)]);
                }

                return points;
            }),
        );
    };

    buildBicycle(builder, m, style ? 0xe1_50_31 : 0x36_77_9c, true, simple);

    part(7, () => {
        ball(tights, 0, 1.103, 0.229, 0.168, 0.128, 0.139);

        builder.pose(
            0,
            1.108,
            0.228,
            0,
            () => {
                const u = style ? 0.206 : 0.173;

                loft(jersey, [
                    [-0.015, 0.169, 0.132],
                    [0.048, 0.178, 0.128],
                    [0.124, u - 0.044, 0.114],
                    [0.246, u - 0.04, 0.119, -0.011],
                    [0.335, u - 0.022, 0.144, -0.016],
                    [0.414, u, 0.139, -0.016],
                    [0.483, u - 0.017, 0.086],
                    [0.514, 0.071, 0.061, -0.018],
                    [0.529, 0.041, 0.039, -0.019],
                ]);

                loft(trim, [
                    [0.011, 0.185, 0.135],
                    [0.042, 0.181, 0.132],
                ]);

                if (!simple) {
                    loft(style ? white : trim, [
                        [0.284, u - 0.028, 0.139, -0.013],
                        [0.302, u - 0.025, 0.144, -0.014],
                    ]);

                    for (const s of [-1, 1]) {
                        pipe(lycra, [0.116 * s, 0.124, 0.092], [0.107 * s, 0.439, 0.104], 0.027);
                        builder.box(m, white, 0.112 * s, 0.188, 0.104, 0.024, 0.021, 0.012);
                    }

                    pipe(trim, [0, 0.059, -0.127], [0, 0.243, -0.134], 0.015);
                    pipe(trim, [0, 0.242, -0.134], [0, 0.381, -0.154], 0.015);

                    if (style) {
                        ball(black, 0, 0.261, 0.162, 0.13, 0.217, 0.071);
                        ball(0x59_68_75, 0, 0.288, 0.205, 0.117, 0.148, 0.037);
                        builder.box(m, white, 0, 0.29, 0.238, 0.101, 0.027, 0.014);
                    } else {
                        builder.box(m, trim, 0, 0.138, 0.116, 0.216, 0.102, 0.049);
                        builder.box(m, white, 0, 0.413, 0.136, 0.208, 0.039, 0.008);
                    }
                }
            },
            1,
            -0.695,
        );

        pipe(shadow, [0, 1.444, -0.079], [0, 1.534, -0.192], 0.109);
    });

    part(8, () => {
        loft(
            skin,
            [
                [1.459, 0.034, 0.057, -0.271],
                [1.488, 0.061, 0.084, -0.247],
                [1.532, 0.083, 0.101, -0.234],
                [1.607, 0.084, 0.103, -0.211],
                [1.667, 0.067, 0.088, -0.192],
                [1.687, 0.023, 0.049, -0.169],
            ],
            14,
        );

        ball(ink, 0, 1.598, -0.162, 0.094, 0.084, 0.089);

        if (!style) {
            ball(0x56_37_2b, 0, 1.575, -0.086, 0.059, 0.053, 0.089);
        }

        const helmet = style ? jersey : white;
        ball(black, 0, 1.646, -0.203, 0.107, 0.079, 0.151, 12);
        ball(helmet, 0, 1.669, -0.198, 0.113, 0.087, 0.169, 14);
        ball(0x17_2b_33, 0, 1.566, -0.319, 0.093, 0.027, 0.027);

        if (!simple) {
            ball(skin, 0, 1.532, -0.335, 0.016, 0.017, 0.024);
            ball(0x75_3a_32, 0, 1.501, -0.329, 0.023, 0.005, 0.009, 6);

            for (const s of [-1, 1]) {
                ball(skin, s * 0.084, 1.56, -0.19, 0.014, 0.026, 0.015);
                pipe(black, [s * 0.085, 1.571, -0.313], [s * 0.085, 1.588, -0.211], 0.013);
                pipe(black, [s * 0.094, 1.623, -0.255], [s * 0.073, 1.498, -0.216], 0.014);
                pipe(black, [s * 0.087, 1.613, -0.167], [s * 0.07, 1.47, -0.233], 0.012);
                ball(0x21_23_29, s * 0.043, 1.747, -0.205, 0.013, 0.008, 0.072);
                ball(0x3c_40_41, s * 0.091, 1.709, -0.201, 0.012, 0.013, 0.081);

                ball(
                    style ? 0x74_7f_8f : 0x66_75_88,
                    s * 0.037,
                    1.579,
                    -0.342,
                    0.04,
                    0.003,
                    0.004,
                    6,
                );
            }
        }
    });

    // each section is modelled on a unit bone, assembled by the same joint solver in both passes
    for (const s of [-1, 1]) {
        const n = s < 0 ? 9 : 16;

        part(n, () => {
            builder.box(m, black, 0, 0, 0, 0.126, 0.024, 0.084);
            builder.box(m, 0xeb_7a_24, 0, 0.002, 0.044, 0.069, 0.015, 0.006);
        });

        part(n + 1, () => {
            ball(shoe, 0, 0.067, 0.044, 0.053, 0.051, 0.131);
            ball(sole, 0, 0.027, 0.039, 0.057, 0.019, 0.132);
            ball(shoe, 0, 0.091, 0.109, 0.047, 0.044, 0.061);

            if (!simple) {
                for (let k = 0; k < 3; k++) {
                    builder.box(m, ink, 0, 0.107, 0.011 + 0.022 * k, 0.078, 0.007, 0.009);
                }
            }
        });

        part(n + 2, () => {
            const hem = [-0.771, 0.076, 0.083];
            const band = [-0.689, 0.081, 0.09];
            loft(tights, [[-1, 0.054, 0.06], [-0.862, 0.069, 0.074], hem]);
            loft(jersey, [hem, band]);

            loft(tights, [
                band,
                [-0.42, 0.091, 0.103],
                [-0.263, 0.097, 0.109],
                [-0.066, 0.089, 0.092],
                [0.034, 0.073, 0.065],
            ]);

            ball(tights, 0, -0.967, 0, 0.066, 0.148, 0.064);
        });

        part(n + 3, () => {
            const lower = style ? tights : lycra;
            const heel = [-0.789, 0.039, 0.046];
            const sock = [-0.573, 0.044, 0.051];
            const calf = [-0.475, 0.047, 0.048, 0.009];
            loft(black, [[-1, 0.033, 0.036], heel]);
            loft(white, [heel, sock]);
            loft(black, [sock, calf]);

            loft(lower, [
                calf,
                [-0.337, 0.057, 0.065, 0.016],
                [-0.224, 0.062, 0.066, 0.015],
                [-0.051, 0.053, 0.058, 0.001],
                [0.016, 0.054, 0.056],
            ]);
        });

        part(n + 4, () => {
            loft(jersey, [
                [-1, 0.042, 0.044],
                [-0.638, 0.059, 0.057],
                [-0.246, 0.065, 0.076],
                [-0.02, 0.068, 0.071],
                [0.108, 0.051, 0.059],
            ]);

            ball(jersey, 0, 0, 0, 0.069, 0.205, 0.073);

            loft(trim, [
                [-0.72, 0.059, 0.059],
                [-0.654, 0.062, 0.061],
            ]);
        });

        part(n + 5, () => {
            const fabric = style ? black : jersey;

            loft(fabric, [
                [-1, 0.039, 0.033],
                [-0.89, 0.041, 0.037],
                [-0.423, 0.05, 0.052],
                [-0.207, 0.058, 0.055],
                [0.064, 0.044, 0.044],
            ]);

            ball(fabric, 0, -0.031, 0, 0.049, 0.153, 0.052);

            loft(white, [
                [-0.866, 0.044, 0.041],
                [-0.802, 0.046, 0.043],
            ]);
        });

        part(n + 6, () => {
            ball(black, 0, 0.011, 0, 0.049, 0.046, 0.054);
            ball(tights, 0, 0.022, -0.018, 0.052, 0.034, 0.041);

            if (!simple) {
                for (let j = 0; j < 4; j++) {
                    ball(black, (j - 1.5) * 0.021, -0.007, -0.021, 0.013, 0.024, 0.024, 5);
                }
            }
        });
    }

    builder.finish();
    return g.children[0].children[0].geometry;
};

// geometry, feet and cranks share a single crank angle measured from the distance travelled
const motion = `
  void ride(inout vec3 p,inout vec3 n){
    float distance=detail.x;
    float turn=detail.y;
    float lean=detail.z;
    float waiting=floor(detail.w+.00005)/192.;
    dissolve=2.*fract(detail.w+.00005)-.0001;
    float crankAngle=-distance*1.445;
    vec3 axle=vec3(0.,.346,-.517);
    vec3 bottom=vec3(${crank.join(',')});
    vec3 sway=vec3(.019*sin(crankAngle)*(.98-waiting),.008*sin(2.*crankAngle),0.);
    vec3 stand=vec3(.085,-.136,-.126)*waiting;
    vec3 shoulder=sway+stand*vec3(.7,.47,.73)+vec3(.093*turn,0.,0.);
    if(joint==1.||joint==2.){
      vec2 hub=vec2(.346,joint==2.?-.517:.517);
      mat2 roll=spin(-distance/.346);
      p.yz=roll*(p.yz-hub)+hub;
      n.yz=roll*n.yz;
    }
    if(joint==2.||joint==4.){
      p=handle(p-axle,turn)+axle;
      n=handle(n,turn);
    }
    if(joint==3.){
      mat2 rotation=spin(crankAngle);
      p.yz=rotation*(p.yz-bottom.yz)+bottom.yz;
      n.yz=rotation*n.yz;
    }
    if(joint==7.){
      p+=mix(stand,shoulder,smoothstep(1.184,1.45,p.y));
    }
    if(joint==8.){
      vec2 axis=vec2(0.,-.21);
      p.xz=spin(turn*.691)*(p.xz-axis)+axis;
      n.xz=spin(turn*.691)*n.xz;
      p+=shoulder;
    }
    if(joint>=9.){
      float side=joint<16.?-1.:1.;
      float limb=mod(joint-9.,7.);
      float foot=side>0.?waiting:0.;
      vec3 pedal=bottom;
      pedal.x=.13*side;
      pedal.yz+=spin(crankAngle)*vec2(-${PEDAL_RADIUS}*side,0.);
      vec3 shoe=mix(pedal,vec3(.369,.001,.028),foot);
      if(limb==0.)p+=pedal;
      else if(limb==1.)p+=shoe;
      else if(limb<4.){
        vec3 hip=vec3(side*.091,1.093,.218)+stand;
        vec3 ankle=shoe+vec3(0.,.119,.09);
        vec3 knee=elbow(hip,ankle,.461,.447,1.);
        knee.x+=side*(.019+foot*.021);
        if(limb==2.)linkTo(hip,knee,p,n);
        else linkTo(knee,ankle,p,n);
      }else{
        vec3 arm=vec3(side*.181,1.44,-.066)+shoulder;
        vec3 hand=handle(vec3(.272*side,.977,-.461)-axle,turn)+axle;
        vec3 wrist=hand+vec3(0.,.045,.044);
        vec3 hinge=elbow(arm,wrist,.303,.319,-1.);
        hinge.x+=side*.032;
        if(limb==4.)linkTo(arm,hinge,p,n);
        else if(limb==5.)linkTo(hinge,wrist,p,n);
        else p+=hand;
      }
    }
    mat2 roll=spin(lean+.016*sin(crankAngle)*(1.-waiting)-.033*waiting);
    p.xy=roll*p.xy;
    n.xy=roll*n.xy;
  }
`;

const animate = (world, material, depth, flags) => {
    const name = flags ? 'glide' : 'ride';
    const code = joints + (flags ? ELECTRIC_MOTION_GLSL : motion);
    const stock = material.onBeforeCompile;
    material.customProgramCacheKey = () => `cyclists/${world.quality}/${depth}/${name}`;

    material.onBeforeCompile = (shader, r) => {
        stock.call(material, shader, r);
        shader.vertexShader = code + shader.vertexShader;

        if (flags) {
            shader.uniforms.cycleClock = world.uniforms.windT;

            if (!depth) {
                buildDeliveryCase(shader, flags);
            }
        }

        if (depth) {
            shader.vertexShader = shader.vertexShader.replace(
                '#include <begin_vertex>',
                `
        #include <begin_vertex>
        vec3 bikeNormal=vec3(0.,1.,0.);
        ${name}(transformed,bikeNormal);
      `,
            );
        } else {
            if (!flags) {
                shader.vertexShader = shader.vertexShader.replace(
                    '#include <color_vertex>',
                    `
        #include <color_vertex>
        vColor.rgb=color.g<0.?abs(vColor.rgb):color.rgb;
      `,
                );
            }

            shader.vertexShader = shader.vertexShader
                .replace(
                    '#include <beginnormal_vertex>',
                    `
        #include <beginnormal_vertex>
        vec3 poseOnBike=position;
        ${name}(poseOnBike,objectNormal);
      `,
                )
                .replace(
                    '#include <begin_vertex>',
                    '#include <begin_vertex>\ntransformed=poseOnBike;',
                );
        }

        shader.fragmentShader = `varying float dissolve;\n${shader.fragmentShader.replace(
            '#include <alphatest_fragment>',
            `
      #include <alphatest_fragment>
      if(dissolve>.0&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<dissolve)discard;
    `,
        )}`;
    };
};

const scooterClothes = [
    0x72_49_4e, 0x41_5b_84, 0xd1_93_52, 0xd4_c5_9d, 0x39_7d_82, 0x72_52_8b, 0x35_3b_47, 0x95_ac_66,
    0xbb_44_2d,
];

const clamp01 = x => Math.max(0, Math.min(x, 1));

export const createCyclists = (world, cityData) => {
    const rides = createCyclistSimulation(cityData);
    world.cycleLanes = rides.lanes;
    const groups = [];
    const flags = createDeliveryDecals();

    const keep = [32, 62, 81][world.quality] ** 2,
        range = [96, 158, 196][world.quality];

    const shadows = basic(0x16_17_1a, {
        map: world.lamp,
        opacity: 0.754,
        depthWrite: false,
        transparent: true,
    });

    const shade = createInstances(
        world.decor,
        new T.PlaneGeometry(1, 1).rotateX(-Math.PI * 0.5),
        shadows,
        128,
    );

    shade.item.renderOrder = 3;

    const mesh = (powered = false) => {
        const m = applyCityLighting(
            world,
            standard(0xff_ff_ff, 0.083, 0.695, {vertexColors: true, side: T.FrontSide}),
            'cycling',
        );

        const depth = new T.MeshDepthMaterial({depthPacking: T.RGBADepthPacking});
        animate(world, m, false, powered ? flags : null);
        animate(world, depth, true, powered ? flags : null);

        const group = (geo, far) => {
            const b = createInstances(
                world.decor,
                geo(m),
                m,
                32,
                world.quality !== 0 && !far,
                true,
            );

            b.item.layers.set(MIRROR_DETAIL);
            b.item.customDepthMaterial = depth;
            groups.push(b);
            return b;
        };

        return group;
    };

    const touring = [];
    const cases = [];
    const stand = [];

    {
        const road = mesh();

        for (let i = 0; i < 4; i++) {
            touring.push(road(m => rider(m, i % 2, i >= 2), i >= 2));
        }
    }

    const local = mesh(true);

    for (const low of [false, true]) {
        cases.push(local(m => buildCyclist(m, true, low), low));
        stand.push(local(m => buildCyclist(m, false, low), low));
    }

    let driver;

    const draw = (p, seed, kind = 0) => {
        const {x, z, a} = p,
            dist = (x - driver.x) ** 2 + (z - driver.z) ** 2;

        if (dist > range ** 2 || p.fade > 0.998) {
            return;
        }

        const c = Math.cos(a),
            s = Math.sin(a);

        const y = world.land(x, z) + (p.height ?? -0.051);

        const pitch = Math.atan(
            world.land(x + s * 0.5, z - c * 0.5) - world.land(x - s * 0.5, z + c * 0.5),
        );

        const fade = Math.max(p.fade, 1 - clamp01((range - Math.sqrt(dist)) * 0.073));
        const slow = Math.round((1 - clamp01(p.pace * 2.013)) * 192);
        const far = dist > keep ? 1 : 0;
        const courier = kind > 1;
        let frame;

        if (courier) {
            frame = cases[far];
        } else {
            frame = kind ? stand[far] : touring[(seed % 2) + 2 * far];
        }

        if (!frame) {
            return;
        }

        let code;

        if (courier) {
            code = kind - 2 + 4 * (seed % 2);
        } else {
            code = kind ? 8 + (seed % 5) : 0;
        }

        let color;

        if (courier) {
            color = deliveryColors[kind - 2];
        } else {
            color = kind
                ? scooterClothes[seed % scooterClothes.length]
                : jerseys[seed % jerseys.length];
        }

        frame.put(
            color,
            x,
            y,
            z,
            1,
            1,
            1,
            a,
            p.travel,
            p.steer,
            p.lean,
            256 * code + slow + fade * 0.5,
            pitch,
        );

        if (fade < 0.414) {
            shade.put(
                0xff_ff_ff,
                x,
                y + 0.026,
                z,
                kind === 1 ? 1.324 : 1.651,
                1,
                kind === 1 ? 2.871 : 3.669,
                a,
                0,
                0,
                0,
                0,
                pitch,
            );

            if (!far) {
                let axle;

                if (courier) {
                    axle = 0.574;
                } else {
                    axle = kind ? 0.488 : 0.517;
                }

                for (let i = -1; i <= 1; i += 2) {
                    const k = axle * i;

                    shade.put(
                        0xff_ff_ff,
                        x + s * k,
                        y + 0.028 + k * pitch,
                        z - c * k,
                        0.473,
                        1,
                        0.934,
                        a,
                        0,
                        0,
                        0,
                        0,
                        pitch,
                    );
                }
            }
        }
    };

    const tick = (t, car) => {
        driver = car;
        shade.clear();

        for (const b of groups) {
            b.clear();
        }

        rides.tick(t, world.parked || car, draw);

        for (const b of groups) {
            b.flush();
        }

        shade.flush();
    };

    return {load: (x, z) => rides.load(x, z, range), tick};
};
