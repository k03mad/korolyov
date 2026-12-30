import * as T from 'three';

import {random} from '../../core/planar.js';
import {MIRROR_DETAIL} from '../../engine/camera/visibility.js';
import {createInstances} from '../../engine/geometry/instances.js';
import {standard, basic, createCanvasTexture} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';
import {joints} from '../cyclists/rider-rig.js';

import {motorcycleSpecs} from './dynamics.js';
import {buildMotorcycle} from './model.js';
import {getRidingPose} from './rider.js';

const dimensions = values => {
    const at = i => `vec${values[i].length}(${values[i].map(x => x.toFixed(5)).join(',')})`;
    return `type<.5?${at(0)}:type<1.5?${at(1)}:${at(2)}`;
};

// common to shadows, reflections and the main camera
const motion = `${joints}
  vec3 steerAxis(vec3 p,float angle){
    vec3 n=vec3(0.,.921367,.388693);
    return p*cos(angle)-cross(n,p)*sin(angle)+n*dot(n,p)*(1.-cos(angle));
  }
  void balance(inout vec3 p,inout vec3 n){
    float flags=floor(detail.w+.0001);
    float type=mod(flags,4.);
    float standby=(detail.w-flags)*2.;
    float bank=detail.z+.046*standby;
    vec3 bike=${dimensions(motorcycleSpecs.map(b => [b.axle, b.front, b.rear]))};
    float steer=detail.y;
    bool down=mod(flags,128.)>=64.;
    dissolve=down&&joint>=4.?1.:0.;
    vec3 post=vec3(0.,bike.y,.031-bike.x);
    mat2 roll=spin(bank);
    if(joint==1.||joint==2.){
      vec2 hub=joint==2.?vec2(bike.y,-bike.x):vec2(bike.z,bike.x);
      mat2 turn=spin(-detail.x);
      p.yz=turn*(p.yz-hub)+hub;
      n.yz=turn*n.yz;
    }
    if(joint==2.||joint==3.){
      p=steerAxis(p-post,steer)+post;
      n=steerAxis(n,steer);
    }
    if(joint>=4.){
      vec3 hip=vec3(0.,${dimensions(motorcycleSpecs.map(b => getRidingPose(b).hip))});
      vec3 shoulder=vec3(0.,${dimensions(motorcycleSpecs.map(b => getRidingPose(b).shoulder))});
      vec3 creep=vec3(-.045,-.019,-.034)*standby;
      vec3 lean=vec3(.113*steer,-.022*abs(bank),-.013*abs(bank))+.48*creep;
      if(joint==4.)p+=mix(creep,lean,smoothstep(hip.y+.136,shoulder.y,p.y));
      else if(joint==5.){
        mat2 look=spin(.716*steer);
        vec2 center=vec2(0.,(${dimensions(motorcycleSpecs.map(b => getRidingPose(b).head))}).y);
        p.xz=look*(p.xz-center)+center;
        n.xz=look*n.xz;
        p+=lean;
      }else{
        float side=joint<12.?-1.:1.;
        float limb=mod(joint-6.,6.);
        if(limb<3.){
          float foot=side<0.?standby:0.;
          vec3 footrest=${dimensions(motorcycleSpecs.map(b => b.peg))};
          footrest.x*=side;
          footrest.y+=.014;
          vec3 stepDown=vec3(-.371,.004,.119);
          stepDown.xy=vec2(dot(roll[0],stepDown.xy),dot(roll[1],stepDown.xy));
          vec3 boot=mix(footrest,stepDown,foot);
          if(limb==2.){
            mat2 level=spin(-bank*foot);
            p.xy=level*p.xy;
            n.xy=level*n.xy;
            p+=boot;
          }else{
            hip+=creep+vec3(side*.115,0.,0.);
            vec3 ankle=boot+vec3(0.,.103,.061);
            vec3 knee=elbow(hip,ankle,.435,.428,1.);
            knee.x+=side*(.097-.073*foot);
            if(limb==0.)linkTo(hip,knee,p,n);
            else linkTo(knee,ankle,p,n);
          }
        }else{
          shoulder+=lean+vec3(side*.196,0.,0.);
          vec3 grip=${dimensions(motorcycleSpecs.map(b => b.grip))};
          grip.x*=side;
          vec3 hand=steerAxis(grip-post,steer)+post;
          if(limb==5.){
            p=steerAxis(p,steer)+hand;
            n=steerAxis(n,steer);
          }else{
            vec3 wrist=hand+vec3(0.,.046,.048);
            vec3 jointAt=elbow(shoulder,wrist,.32,.271,-1.);
            jointAt.x+=side*.055;
            if(limb==3.)linkTo(shoulder,jointAt,p,n);
            else linkTo(jointAt,wrist,p,n);
          }
        }
      }
    }
    p.xy=roll*p.xy;
    n.xy=roll*n.xy;
    p.y+=.061*(1.-roll[0].x)+.065*smoothstep(.72,1.3,abs(bank));
  }
`;

const surface = `
  #include <color_vertex>
  vColor.rgb=color.rgb;
  finish=vec3(.079,.621,0.);
  if(color.b<0.){
    float lamp=-color.b;
    float bits=floor(detail.w/4.);
    if(lamp>4.5){
      float i=floor(detail.w/128.);
      vMapUv=(uv*.982+.009+vec2(mod(i,8.),floor(i/8.)))*.125;
      vColor.rgb=vec3(1.);
      finish=vec3(.074,.41,.13);
    }else if(lamp<1.5){
      vColor.rgb=vec3(.692,.818,1.);
      finish=vec3(.16,.18,4.84);
    }else if(lamp<2.5){
      vColor.rgb=vec3(1.,.017,.006);
      finish=vec3(.21,.17,mod(floor(bits*.25),2.)>.5?6.12:1.324);
    }else{
      float factor=lamp<3.5?1.:2.;
      bool lit=mod(floor(bits/factor),2.)>.5;
      vColor.rgb=lit?vec3(1.,.341,.014):vec3(.216,.133,.071);
      finish=vec3(.42,.158,lit?6.1:0.);
    }
  }else if(color.g<0.){
    vColor.rgb=abs(color.rgb)*instanceColor;
    finish=vec3(.283,.224,0.);
  }else if(color.r<0.){
    vColor.rgb=abs(color.rgb);
    finish=color.r>-.1?vec3(.41,.121,0.):vec3(.624,.302,0.);
  }
`;

const plates = () =>
    createCanvasTexture(960, 784, ctx => {
        const rand = random(5564);
        const series = 'АВЕКМНОРСТУХ';
        const letter = () => series[Math.floor(series.length * rand())];
        ctx.textAlign = 'center';

        for (let i = 0; i < 64; i++) {
            ctx.save();
            ctx.translate((i % 8) * 120, Math.floor(i / 8) * 98);
            ctx.fillStyle = '#15191e';
            ctx.fillRect(0, 0, 120, 98);
            ctx.fillStyle = '#f0f3f5';
            ctx.fillRect(3, 3, 114, 92);
            ctx.fillStyle = '#14161b';
            ctx.font = 'bold 45px Arial';
            ctx.fillText(String(Math.floor(rand() * 9999) + 1).padStart(4, '0'), 60, 43);
            ctx.font = 'bold 37px Arial';
            ctx.fillText(letter() + letter(), 32, 83);
            ctx.fillRect(60, 49, 60, 2);
            ctx.fillRect(60, 49, 2, 47);
            ctx.font = 'bold 29px Arial';
            ctx.fillText(String([50, 77, 90, 97, 99, 150, 750, 790][i % 8]), 90, 76);
            ctx.font = 'bold 14px Arial';
            ctx.fillText('RUS', 89, 91);
            ctx.restore();
        }
    });

const customize = (world, material, depth) => {
    const stock = material.onBeforeCompile;
    material.customProgramCacheKey = () => `motorcycle/${world.quality}/${depth}`;

    material.onBeforeCompile = (shader, r) => {
        stock.call(material, shader, r);
        shader.vertexShader = motion + shader.vertexShader;

        if (depth) {
            shader.vertexShader = shader.vertexShader.replace(
                '#include <begin_vertex>',
                `
        #include <begin_vertex>
        vec3 unitNormal=vec3(.0,1.,.0);
        balance(transformed,unitNormal);
      `,
            );
        } else {
            shader.vertexShader = `varying vec3 finish;\n${shader.vertexShader
                .replace(
                    '#include <beginnormal_vertex>',
                    `
        #include <beginnormal_vertex>
        vec3 mounted=position;
        balance(mounted,objectNormal);
      `,
                )
                .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed=mounted;')
                .replace('#include <color_vertex>', surface)}`;

            shader.vertexShader = shader.vertexShader.replace(
                '#include <uv_vertex>',
                '#include <uv_vertex>\nvMapUv=vec2(-1.);',
            );

            shader.fragmentShader = `varying vec3 finish;\n${shader.fragmentShader
                .replace(
                    '#include <map_fragment>',
                    `
        if(vMapUv.x>=0.){
          #include <map_fragment>
        }
      `,
                )
                .replace(
                    '#include <roughnessmap_fragment>',
                    `
        #include <roughnessmap_fragment>
        roughnessFactor=finish.y;
        totalEmissiveRadiance+=vColor.rgb*finish.z;
      `,
                )
                .replace(
                    '#include <metalnessmap_fragment>',
                    '#include <metalnessmap_fragment>\nmetalnessFactor=finish.x;',
                )}`;
        }

        shader.fragmentShader = `varying float dissolve;\n${shader.fragmentShader.replace(
            '#include <alphatest_fragment>',
            '#include <alphatest_fragment>\nif(dissolve>.5)discard;',
        )}`;
    };
};

export const createMotorcycleTraffic = world => {
    const mat = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.115, 0.518, {map: plates(), side: T.DoubleSide, vertexColors: true}),
        'moto',
    );

    const depth = new T.MeshDepthMaterial({depthPacking: T.RGBADepthPacking});
    customize(world, mat, false);
    customize(world, depth, true);
    const batches = [];

    for (const low of [false, true]) {
        for (let s = 0; s < 3; s++) {
            const g = buildMotorcycle(mat, s, low);
            const b = createInstances(world.decor, g, mat, 6, !low && world.quality > 0, true);

            if (!low) {
                b.item.layers.set(MIRROR_DETAIL);
            }

            b.item.customDepthMaterial = depth;
            batches.push(b);
        }
    }

    const shade = basic(0x12_14_1a, {
        map: world.lamp,
        opacity: 0.834,
        transparent: true,
        depthWrite: false,
    });

    const contact = createInstances(
        world.decor,
        new T.PlaneGeometry(1, 1).rotateX(-Math.PI * 0.5),
        shade,
        24,
    );

    contact.item.renderOrder = 3;
    const full = [33, 62, 81][world.quality] ** 2;

    const add = (p, d2) => {
        const type = p.bike;
        const render = batches[type + (d2 < full ? 0 : 3)];

        const {spin} = p,
            {steer} = p,
            bank = p.lean;

        const stopped = p.down ? 0 : Math.min(1, Math.max(0, 1 - p.speed * 0.531));
        const y = p.y ?? 0;
        const tilt = p.slope ?? 0;

        const bit =
            type +
            (p.flash === -1 || p.flash === 2 ? 4 : 0) +
            (p.flash > 0 ? 8 : 0) +
            (p.braking ? 16 : 0) +
            (p.down ? 64 : 0);

        render.put(
            p.col,
            p.x,
            y,
            p.z,
            1,
            1,
            1,
            p.a,
            spin,
            steer,
            bank,
            bit + (p.id & 63) * 128 + stopped * stopped * (3 - 2 * stopped) * 0.5,
            tilt,
        );

        const r = motorcycleSpecs[type].axle;
        contact.put(0xff_ff_ff, p.x, y + 0.032, p.z, 1.315, 1, 3.54, p.a, 0, 0, 0, 0, tilt);

        if (d2 < full) {
            for (const d of [-r, r]) {
                contact.put(
                    0xff_ff_ff,
                    p.x - d * p.s,
                    y + 0.021 - d * tilt,
                    p.z + d * p.c,
                    0.458,
                    1,
                    0.762,
                    p.a,
                    0,
                    0,
                    0,
                    0,
                    tilt,
                );
            }
        }
    };

    batches.push(contact);

    return {
        add,
        begin() {
            for (const b of batches) {
                b.clear();
            }
        },
        flush() {
            for (const b of batches) {
                b.flush();
            }
        },
    };
};
