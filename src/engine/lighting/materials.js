import * as T from 'three';

import {clamp} from '../../core/planar.js';

import {LIGHT_FIELD_GLSL} from './daylight.js';

// shared pools of light keep the trees and road in the same light field
const localShader = `
  uniform vec4 lampPos[5];
  uniform vec4 vehiclePos;
  uniform vec3 beamDir;
  uniform bool underCover;
  vec3 localLight(vec3 world){
    vec3 shine=vec3(0.);
    if(underCover)for(int i=0;i<5;i++){
      vec3 v=world-lampPos[i].xyz;
      float radius=dot(v.xz,v.xz);
      float below=smoothstep(-1.,2.,-v.y+.85);
      float spread=max(13.,v.y*v.y*1.22);
      float pool=exp(-radius/spread)*below;
      float bloom=.08*exp(-dot(v,v)*.017);
      shine+=(pool+bloom)*(lampPos[i].w>0.?vec3(1.,.452,.129):vec3(.507,.726,1.))*abs(lampPos[i].w);
    }
    vec3 rel=world-vehiclePos.xyz;
    float along=dot(rel.xz,beamDir.xz);
    float side=rel.x*beamDir.z-rel.z*beamDir.x;
    float across=abs(side);
    float cutoff=rel.y-beamDir.y*along;
    float far=abs(vehiclePos.w);
    float mask=(1.-smoothstep(-.4,.15+along*.01,cutoff))*(1.-smoothstep(.59,1.,along/far));
    float cone=1.-smoothstep(1.3+along*.159,2.4+along*.463,across);
    float bulb=pow(max(0.,1.-abs(across-.82)/max(.3,1.+along*.221)),2.);
    float beam=(1.-smoothstep(14.,far,along))*(1.12*cone+.71*bulb);
    shine+=vec3(.945,.928,.865)*smoothstep(1.7,4.2,along)*mask*beam*1.09;
    return shine*.035;
  }
`;

// cut a soft corridor only where a branch actually covers the car in the chase view
const behindDriver = `
  if(chaseEye.w>0.&&distance(cameraPosition,chaseEye.xyz)<.015){
    vec3 ray=vehiclePos.xyz-cameraPosition-vec3(0.,.21,0.);
    vec3 branch=vRoadWorld-cameraPosition;
    float along=dot(ray,branch)/max(.01,dot(ray,ray));
    if(along>=0.&&along<1.){
      vec3 delta=(branch-ray*along)*vec3(1.,1.16,1.);
      float radius=.859+.842*along;
      float r=dot(delta,delta)/(radius*radius);
      float visible=max(smoothstep(.681,.884,along),smoothstep(.783,2.158,r));
      visible*=smoothstep(.654,1.44,length(branch));
      float threshold=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      if(visible<=threshold)discard;
    }
  }
`;

const worldPos = `
  vec4 worldV=vec4(transformed,1.);
  #ifdef USE_INSTANCING
    worldV=instanceMatrix*worldV;
  #endif
  vRoadWorld=(modelMatrix*worldV).xyz;
`;

export const prepareLights = world => {
    const lamps = Array.from({length: 5}, () => new T.Vector4(0, -100, 0, 0));

    const car = new T.Vector4(0, 0, 0, 54),
        dir = new T.Vector3(0, 0, -1);

    const uniforms = {
        chaseEye: {value: new T.Vector4()},
        lampPos: {value: lamps},
        vehiclePos: {value: car},
        beamDir: {value: dir},
        underCover: {value: false},
        windT: {value: 0},
    };

    world.uniforms = uniforms;

    world.lightTick = (pose, t, observer = pose) => {
        uniforms.windT.value = t;
        car.set(pose.x, pose.y + 1.25, pose.z, world.highBeam ? 102 : 60);

        dir.set(
            Math.sin(pose.yaw),
            pose.pitch * 0.93 + (pose.squat || 0) * 0.463 + (world.highBeam ? 0.036 : 0.008),
            -Math.cos(pose.yaw),
        );

        uniforms.underCover.value = Boolean(world.shelter);

        if (!world.shelter) {
            return;
        }

        const list = [];

        for (const light of world.nearLights) {
            const [x, y, z, col] = light;
            const d = (x - observer.x) ** 2 + (z - observer.z) ** 2;

            if (d > 118 * 118 || y - observer.y > 20 || y - observer.y < -0.6) {
                continue;
            }

            if (list.length === 5 && list[4].d < d) {
                continue;
            }

            list.push({x, y, z, d, col});
            list.sort((a, b) => a.d - b.d);

            if (list.length > 5) {
                list.pop();
            }
        }

        for (let i = 0; i < 5; i++) {
            const p = list[i];

            if (p) {
                const dim = 0.78 * clamp((121 - Math.sqrt(p.d)) / 56, 0, 1);

                lamps[i].set(
                    p.x,
                    p.y,
                    p.z,
                    dim * (p.col < 0xef_00_00 ? -0.64 : 1) * (p.y - observer.y < 4 ? 0.36 : 1),
                );
            } else {
                lamps[i].w = 0;
            }
        }
    };
};

export const applyCityLighting = (world, material, kind = 'road') => {
    const previous = material.onBeforeCompile;
    const foliage = kind === 'tree' || kind === 'herb' || kind === 'blade';
    const branches = kind === 'tree' || kind === 'wood' || kind === 'trunk' || kind === 'palm';

    const code = foliage
        ? `
    vec3 highlights=localLight(vRoadWorld);
    float canopy=${kind === 'blade' ? '1.' : '.57+.43*min(1.,vMapUv.y*1.46)'};
    outgoingLight=diffuseColor.rgb*(vec3(canopy)+highlights*1.19);
  `
        : `
    vec3 highlights=localLight(vRoadWorld);
    outgoingLight+=diffuseColor.rgb*highlights*.84;
  `;

    material.customProgramCacheKey = () => `${kind}/${world.quality}`;

    material.onBeforeCompile = (program, renderer) => {
        previous.call(material, program, renderer);
        Object.assign(program.uniforms, world.uniforms);

        program.vertexShader = `varying vec3 vRoadWorld;uniform float windT;\n${program.vertexShader.replace(
            '#include <project_vertex>',
            `${
                worldPos +
                (foliage
                    ? `
        float w1=vRoadWorld.x*.17+vRoadWorld.z*.071+windT*.95;
        transformed.x+=.0052*(sin(w1)+.33*sin(w1*2.7))*uv.y*uv.y;
      `
                    : '')
            }\n#include <project_vertex>`,
        )}`;

        if (branches) {
            program.fragmentShader = `uniform vec4 chaseEye;\n${program.fragmentShader.replace(
                '#include <alphatest_fragment>',
                `#include <alphatest_fragment>${behindDriver}`,
            )}`;
        }

        const contact =
            world.cityShadow && kind !== 'showcase'
                ? `
      vec3 field=cascade(vRoadWorld);
      vec3 attenuation=vec3(1.)-field.x*vec3(.409,.386,.34);
      float shadowBlend=${world.quality ? 'field.y' : 'min(1.0,field.y*2.88)'};
      attenuation*=vec3(1.)-shadowBlend*.88*vec3(.566,.487,.359);
    `
                : '';

        program.fragmentShader = `${
            (world.terrainShader || '') + (world.cityShadow ? LIGHT_FIELD_GLSL : '') + localShader
        }\nvarying vec3 vRoadWorld;\n${program.fragmentShader.replace(
            '#include <opaque_fragment>',
            `${
                contact +
                (contact && !foliage ? 'outgoingLight*=attenuation;' : '') +
                code +
                (world.cityShadow && foliage ? 'outgoingLight*=attenuation;' : '')
            }\n#include <opaque_fragment>`,
        )}`;
    };

    return material;
};
