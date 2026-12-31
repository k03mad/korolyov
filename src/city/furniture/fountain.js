import * as T from 'three';

import {random, TAU} from '../../core/planar.js';
import {getPoolWaterMaterial} from '../../engine/materials/pool-water.js';

const getBaseHeight = (pond, index) => {
    if (pond) {
        return 3.11;
    }

    return index ? 0.867 : 1.04;
};

// steady streams break into drops at the apex, each ring runs at its own pressure
const jets = (builder, index, r, y, pond) => {
    const {w: world, g, level, drum, metal, lamp} = builder;
    const roots = [];
    const flight = [];
    const flow = [];
    const rnd = random(5883 + index * 7);
    const size = new T.Vector4();
    const high = index === 1;
    const low = index === 2;
    let n;

    if (high) {
        n = world.quality === 0 ? 73 : 143;
    } else {
        n = world.quality === 0 ? 44 : 97;
    }

    const tint = 0x60_b5_cc;

    const nozzle = (x, z, dx, dz, apex, ring, count = n, lift = 0) => {
        const base = y + lift;
        const t = Math.sqrt((8 * apex) / 9.81);

        if (low) {
            drum(metal, 0x47_52_62, x, base + 0.019, z, 0.021, 0.066, 0.022, 6);
        } else if (!pond) {
            drum(metal, 0x44_48_4c, x, base + 0.015, z, 0.105, 0.122, 0.058, 7);
            drum(lamp, tint, x, base + 0.084, z, 0.047, 0.021, 0.047, 6);
        }

        for (let k = 0; k < count; k++) {
            const a = TAU * rnd(),
                spray = (0.017 + rnd() ** 4 * 0.216) * (low ? 0.145 : 1);

            roots.push(x, base + 0.051, z);
            flight.push(dx, dz, apex, 1 / t);
            flow.push((k + rnd()) / count, ring, spray * Math.cos(a), spray * Math.sin(a));
        }
    };

    level(261);
    let k;

    if (low) {
        k = 34;
    } else if (high) {
        k = 28;
    } else if (pond) {
        k = 18;
    } else {
        k = index ? 24 : 33;
    }

    for (let i = 0; i < k; i++) {
        const a = (TAU * i) / k,
            c = Math.cos(a),
            s = Math.sin(a);

        if (low) {
            nozzle(c * 0.938, s * 0.938, -c * 0.447, -s * 0.447, 0.124, a, Math.round(n * 0.55));
            continue;
        }

        if (!index) {
            const h = i % 3 ? 0.556 : 0.713;
            nozzle(c * r * 0.769, s * r * 0.769, -c * 0.036, -s * 0.036, h, a, n);

            if (i % 2 === 0) {
                nozzle(
                    c * r * 0.392,
                    s * r * 0.392,
                    c * 0.122,
                    s * 0.122,
                    1.136 + 0.233 * Math.sin(2 * a),
                    -a,
                    n + 6,
                    0.472,
                );
            }

            continue;
        }

        const b = r * (pond ? 0.172 : 0.348);
        let aim;

        if (high) {
            aim = 6.141 + (i % 3) * 0.517;
        } else {
            aim = pond ? 2.06 : r * (index ? 0.447 : 0.397);
        }

        const h = high
            ? 6.391 + (i % 3) * 0.613
            : getBaseHeight(pond, index) * (i % 3 === 0 ? 1.32 : 1);

        nozzle(c * b, s * b, c * aim, s * aim, h, a);

        if (!pond && i % 2 === 0) {
            nozzle(c * r * 0.769, s * r * 0.769, -c * 0.311 * r, -s * 0.311 * r, 2.067, -a);
        }
    }

    for (let i = 0; i < 14; i++) {
        const a = (TAU * i) / 14,
            d = i % 3 ? 0.43 : 0.181;

        if (low) {
            nozzle(
                Math.cos(a) * 0.079,
                Math.sin(a) * 0.079,
                Math.cos(a) * 0.067,
                Math.sin(a) * 0.067,
                0.168 + 0.074 * Math.sin(3 * a),
                a,
            );

            continue;
        }

        let jetHeight;

        if (high) {
            jetHeight = 2.409;
        } else {
            jetHeight = pond ? 1.337 : 1;
        }

        const h = (i % 3 ? 2.643 : 3.819) * jetHeight;

        nozzle(
            Math.cos(a) * d,
            Math.sin(a) * d,
            Math.cos(a) * d,
            Math.sin(a) * d,
            h,
            i % 3 ? 0 : 0.24,
            n + 28,
            index ? 0 : 0.472,
        );
    }

    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(roots, 3));
    geometry.setAttribute('flight', new T.Float32BufferAttribute(flight, 4));
    geometry.setAttribute('flow', new T.Float32BufferAttribute(flow, 4));
    geometry.computeBoundingSphere();
    geometry.boundingSphere.radius += high ? 12.212 : 6.775;

    const spray = new T.Points(
        geometry,
        new T.ShaderMaterial({
            defines: {KOSTINO_POND: high, LOW_BASIN: low},
            transparent: true,
            depthWrite: false,
            blending: T.NormalBlending,
            uniforms: {time: world.uniforms.windT, pixel: {value: 1}},
            vertexShader: `
      attribute vec4 flight,flow;
      uniform float time,pixel;
      varying vec4 hue;
      void main(){
        float age=fract(time*flight.w+flow.x);
        float release=time-age/flight.w;
        float burst=.872+.126*sin(release*1.498+flow.y)+.103*sin(release*.812-flow.y);
        vec3 p=position;
        p.y+=4.*age*(1.-age)*flight.z*burst+.14*flow.z;
        p.xz+=flight.xy*age;
        float smear=age*age*1.662;
        p.xz+=flow.zw*(.121+smear)+vec2(.064*smear,-.021*smear);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        float z=max(.4,-mv.z);
        #ifdef KOSTINO_POND
          gl_PointSize=clamp((72.+age*96.+72.*abs(sin(flow.x*197.9)))*pixel/z,1.79,18.);
        #elif defined(LOW_BASIN)
          gl_PointSize=clamp((11.+age*13.)*pixel/z,.68,5.);
        #else
          gl_PointSize=clamp((31.+age*21.+37.*abs(sin(flow.x*197.9)))*pixel/z,1.13,15.);
        #endif
        float d=1.-smoothstep(122.,262.,z);
        vec3 cold=mix(vec3(.355,.581,.741),vec3(.842,.931,1.),.66+.34*cos(flow.x*22.2));
        #ifdef KOSTINO_POND
          cold=mix(cold,vec3(.997,.998,1.),.589);
          hue=vec4(cold,d*(.654-.285*age));
        #else
          hue=vec4(cold,d*(.792-.378*age));
        #endif
      }
    `,
            fragmentShader: `
      varying vec4 hue;
      void main(){
        float r=length((gl_PointCoord-.5)*vec2(1.411,1.));
        gl_FragColor=vec4(hue.rgb,hue.a*(1.-smoothstep(.067,.5,r)));
        #include <colorspace_fragment>
      }
    `,
        }),
    );

    spray.renderOrder = 5;

    spray.onBeforeRender = (renderer, scene, cam) => {
        renderer.getCurrentViewport(size);

        spray.material.uniforms.pixel.value =
            (size.w * Math.abs(cam.projectionMatrix.elements[5])) / 1586;
    };

    g.add(spray);
};

export const buildFountain = (builder, index, r) => {
    const {box, drum, granite, glass, w} = builder;
    const colour = 0x33_6d_78;
    const pond = index === 1 || index === 4;

    if (index === 2) {
        // light stone tiles and a ring of artificial grass under the upper bowl
        for (const [radius, base, height] of [
            [r, -0.197, 0.406],
            [r * 0.521, 0.353, 0.821],
        ]) {
            drum(
                builder.matte,
                0xd7_ca_c3,
                0,
                (base + height) / 2,
                0,
                radius,
                height - base,
                radius,
                48,
            );

            drum(
                builder.matte,
                0xf3_e6_d9,
                0,
                height - 0.032,
                0,
                radius + 0.025,
                0.076,
                radius + 0.025,
                48,
            );

            builder.level(118);

            for (let i = 0; i < 48; i++) {
                const a = (TAU * i) / 48;

                box(
                    builder.matte,
                    0x92_84_7d,
                    Math.cos(a) * radius,
                    (height + base) / 2,
                    Math.sin(a) * radius,
                    0.014,
                    height - base,
                    0.009,
                    a,
                );
            }

            builder.level();
        }

        drum(builder.matte, 0x4f_b0_4e, 0, 0.403, 0, r - 0.267, 0.027, r - 0.267, 48);
        drum(getPoolWaterMaterial(w), 0xff_ff_ff, 0, 0.836, 0, 1.103, 0.026, 1.103, 40);
    } else if (!pond) {
        if (index) {
            drum(granite, 0xb5_b3_b6, 0, 0.261, 0, r, 0.818, r, 32);
            drum(granite, 0xc4_bd_a9, 0, 0.702, 0, r * 1.036, 0.205, r * 1.036, 32);
            drum(glass, colour, 0, 0.808, 0, r - 0.321, 0.036, r - 0.321, 32);
        } else {
            const brown = 0x79_49_42,
                lip = 0x58_33_2a;

            for (const [a, b, radius] of [
                [-0.493, 0.581, r],
                [0.549, 1.056, r * 0.583],
            ]) {
                drum(granite, brown, 0, (a + b) * 0.5, 0, radius, b - a, radius, 48);
                drum(granite, lip, 0, b + 0.031, 0, radius + 0.031, 0.093, radius + 0.031, 48);

                drum(
                    getPoolWaterMaterial(w),
                    0xff_ff_ff,
                    0,
                    b + 0.084,
                    0,
                    radius - 0.213,
                    0.047,
                    radius - 0.213,
                    48,
                );

                builder.level(152);

                for (let i = 0; i < 48; i++) {
                    const t = (i * TAU) / 48;

                    const x = Math.sin(t) * (radius + 0.001),
                        z = Math.cos(t) * (radius + 0.001);

                    box(builder.matte, 0x57_34_31, x, (a + b) * 0.5, z, 0.011, b - a, 0.013, -t);
                }

                builder.level();
            }
        }
    }

    let y = index ? 0.811 : 0.69;

    if (pond) {
        y = -0.038;
    }

    if (index === 1) {
        drum(builder.metal, 0x35_3c_3d, 0, y + 0.031, 0, 0.904, 0.206, 0.695, 18);

        for (let j = 0; j < 20; j++) {
            const a = (j * TAU) / 20;

            drum(
                builder.metal,
                0x79_78_75,
                0.492 * Math.cos(a),
                y + 0.219,
                0.492 * Math.sin(a),
                0.101,
                0.437,
                0.046,
                6,
            );
        }
    }

    jets(builder, index, r, y, pond);
};
