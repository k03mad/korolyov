import * as T from 'three';

import {clamp} from '../../core/planar.js';
import {MIRROR_DETAIL} from '../../engine/camera/visibility.js';
import {createInstances} from '../../engine/geometry/instances.js';
import {basic, standard} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';

import {buildDog, getDogScale, getDogHeight} from './dog-model.js';
import {getDogPose} from './dog-walk.js';

const gait = (material, clock, depth) => {
    const before = material.onBeforeCompile;
    const key = material.customProgramCacheKey();
    material.customProgramCacheKey = () => `${key}-dog-${depth}`;

    material.onBeforeCompile = (s, r) => {
        before(s, r);
        s.uniforms.walkTime = clock;
        const vary = 'varying float dissolve;\n';

        s.vertexShader = `${
            vary
        }attribute vec2 bone; attribute vec4 detail; uniform float walkTime;\n${s.vertexShader}`;

        s.fragmentShader =
            vary +
            s.fragmentShader.replace(
                '#include <alphatest_fragment>',
                `
      #include <alphatest_fragment>
      if(dissolve>0.&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<dissolve)discard;`,
            );

        s.vertexShader = s.vertexShader.replace(
            '#include <begin_vertex>',
            `
      #include <begin_vertex>
      float gait=detail.x;
      float pace=detail.y;
      float nose=detail.z;
      float hip=max(.26,bone.y);
      float t=walkTime+instanceMatrix[3].x*.73;
      float lift=1.-smoothstep(-.23,-.04,position.z);
      float body=(.009+.012*sin(2.*gait))*pace;
      float bow=lift*nose*(hip>.36?.086:.059);
      float swing=1.;
      if(bone.x>.5&&bone.x<4.5){
        float leg=bone.x;
        float turn=leg==1.||leg==4.?1.:-1.;
        float gaitC=cos(gait)*turn;
        float gaitS=sin(gait)*turn;
        swing=smoothstep(.058,hip+.025,position.y);
        float stepSize=hip<.36?.157:.223;
        float push=pace*(1.-swing);
        transformed.z+=stepSize*gaitC*push;
        transformed.y+=max(0.,gaitS)*.082*push;
        float knee=sin(3.14159*clamp((position.y-.047)/(hip-.018),0.,1.));
        transformed.z-=knee*.079*max(0.,gaitS)*pace;
        transformed.x+=.006*gaitC*push;
      }else if(bone.x==5.){
        float dip=-(hip>.36?.967:.659)*nose+.061*cos(gait)*pace+.026*sin(3.6*t);
        vec2 joint=vec2(hip+.033,-.156);
        transformed.yz=mat2(cos(dip),sin(dip),-sin(dip),cos(dip))*(position.yz-joint)+joint;
        float glance=.119*sin(t*1.94)+.137*sin(t*7.9)*nose;
        transformed.xz=mat2(cos(glance),sin(glance),-sin(glance),cos(glance))*(transformed.xz-vec2(0.,-.218))+vec2(0.,-.218);
      }else if(bone.x==7.){
        transformed.z-=nose*.075;
        transformed.y-=nose*.081;
      }else if(bone.x==6.){
        float wag=(.34+.163*nose)*sin(9.42*t)+.202*sin(4.23*t);
        transformed.xz=mat2(cos(wag),sin(wag),-sin(wag),cos(wag))*(position.xz-vec2(0.,.26))+vec2(0.,.26);
        transformed.y+=.063*sin(5.1*t)*(position.z-.26);
      }
      transformed.y+=swing*(body-bow)+min(0.,detail.w);
      dissolve=max(0.,detail.w);
    `,
        );
    };
};

// the grip uses the same elbow angle, shoulder rotation and sway as the walker vertex shader
const grip = (p, y, scale, width, out) => {
    const {phase: t, pace} = p;
    const swing = 0.086 + 0.063 * Math.cos(t) * pace;
    const bend = 1.021;
    const dy = 1.046 - 1.336 - 0.277 * Math.cos(bend) + 0.068 * Math.sin(bend);
    const dz = 0.03 - 0.277 * Math.sin(bend) - 0.068 * Math.cos(bend);

    const height =
        (1.336 +
            dy * Math.cos(swing) -
            dz * Math.sin(swing) +
            (0.018 - 0.049 * Math.abs(Math.cos(t))) * pace) *
        scale;

    const forward = (-dy * Math.sin(swing) - dz * Math.cos(swing)) * width;
    const left = (0.302 - 0.011 * Math.sin(t) * pace) * width;

    const c = Math.cos(p.a),
        s = Math.sin(p.a);

    out.set(p.x - left * c + forward * s, y + height, p.z - left * s - forward * c);
};

export const createWalkingDogs = world => {
    const fabric = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.013, 0.868, {vertexColors: true, side: T.DoubleSide}),
        'dogs',
    );

    const depth = new T.MeshDepthMaterial({depthPacking: T.RGBADepthPacking});
    const time = {value: 0};
    gait(fabric, time, false);
    gait(depth, time, true);

    const pack = [1, 2, 3].map(kind => {
        const group = createInstances(
            world.decor,
            buildDog(fabric, kind),
            fabric,
            10,
            world.quality !== 0,
            true,
        );

        group.item.layers.set(MIRROR_DETAIL);
        group.item.customDepthMaterial = depth;
        return group;
    });

    const leads = createInstances(
        world.decor,
        new T.CylinderGeometry(0.5, 0.5, 1, 6),
        standard(0xff_ff_ff, 0.021, 0.633),
        198,
    );

    leads.item.layers.set(MIRROR_DETAIL);

    const shade = basic(0x1b_14_11, {
        map: world.lamp,
        opacity: 0.946,
        depthWrite: false,
        transparent: true,
    });

    const shadows = createInstances(
        world.decor,
        new T.PlaneGeometry(1, 1).rotateX(-Math.PI * 0.5),
        shade,
        72,
    );

    shadows.item.renderOrder = 3;
    const start = new T.Vector3();
    const end = new T.Vector3();
    const cursor = new T.Vector3();
    const next = new T.Vector3();
    const pet = {};

    const cord = (tone, a, b, r) => {
        const dx = b.x - a.x,
            dy = b.y - a.y,
            dz = b.z - a.z;

        leads.put(
            tone,
            a.x + 0.5 * dx,
            a.y + 0.5 * dy,
            a.z + 0.5 * dz,
            r,
            Math.hypot(dx, dy, dz) + 0.005,
            r,
            Math.atan2(-dx, dz),
            0,
            0,
            0,
            0,
            Math.atan2(Math.hypot(dx, dz), dy),
        );
    };

    const put = (q, p, y, scale, width, initialSink, t, ground) => {
        let sink = initialSink;

        const {x, z, a, step, phase, sniff} = getDogPose(q, p, t, pet);
        const r = getDogScale(q.pet, q.k);
        const h = ground(x, z) + (q.base ?? 0);
        const fade = world.damage?.guard(x, h, z) || 0;

        if (fade) {
            sink = Math.max(sink, fade);
        }

        if (sink >= 0.999 || sink < -1.279) {
            return sink;
        }

        pack[q.pet - 1].put(0xff_ff_ff, x, h, z, r, r, r, a, phase, step, sniff, sink);

        if (sink <= -0.221 || sink > 0.281) {
            return sink;
        }

        shadows.put(0xff_ff_ff, x, h + 0.033, z, 1.063 * r, 1, 1.734 * r, a);

        const c = Math.cos(a),
            s = Math.sin(a);

        for (const front of [-1, 1]) {
            for (const side of [-1, 1]) {
                const reach = side * front * Math.cos(phase) * step * (q.pet === 2 ? 0.157 : 0.223);

                const u = 0.104 * side * r,
                    v = (front * 0.208 + reach) * r;

                const px = x + u * c - v * s,
                    pz = z + u * s + v * c;

                shadows.put(
                    0xff_ff_ff,
                    px,
                    ground(px, pz) + (q.base ?? 0) + 0.023,
                    pz,
                    0.398 * r,
                    1,
                    0.604 * r,
                    a,
                );
            }
        }

        grip(p, y, scale, width, start);

        const rise =
            getDogHeight(q.pet) +
            0.198 +
            (0.009 + 0.012 * Math.sin(2 * phase)) * step -
            (q.pet === 2 ? 0.019 : 0.052) * sniff;

        end.set(x + 0.164 * r * Math.sin(a), h + r * rise, z - 0.164 * r * Math.cos(a));
        const slack = clamp(1.381 - start.distanceTo(end), 0.051, 0.543);
        let color;

        if (q.pet === 1) {
            color = 0x18_57_5c;
        } else {
            color = q.pet === 2 ? 0xa8_23_22 : 0x9d_37_1e;
        }

        next.set(start.x - 0.108 * Math.cos(p.a), start.y - 0.045, start.z - 0.108 * Math.sin(p.a));
        cord(0x28_27_2a, start, next, 0.059);
        start.copy(next);
        cursor.copy(next);

        for (let i = 1; i <= 7; i++) {
            const localT = i / 7;
            next.lerpVectors(start, end, localT);
            next.y -= slack * 1.68 * localT * (1 - localT);
            cord(color, cursor, next, 0.017);
            cursor.copy(next);
        }

        return sink;
    };

    const batches = [...pack, leads, shadows];

    return {
        put,
        begin(t) {
            time.value = t;

            for (const b of batches) {
                b.clear();
            }
        },
        end() {
            for (const b of batches) {
                b.flush();
            }
        },
    };
};
