import * as T from 'three';

import {getStreetReflectionShader} from '../../../engine/materials/shop-reflections.js';
import {carPaints} from '../../../vehicles/player-car.js';

// use the rolling street capture only when it is complete. It excludes the player's car,
// so put a small analytic body into this reflection in the same frame as the headlamps
export const getConvexMirrorMaterial = (world, x, z) => {
    world.roadMirrors ??= [];
    world.roadMirrors.push({x, z});

    if (world.cornerMirror) {
        return world.cornerMirror;
    }

    const material = new T.MeshBasicMaterial({color: 0xff_ff_ff});

    material.onBeforeCompile = shader => {
        const tint = carPaints[world.car][world.colors?.[world.car] ?? 0][1];

        Object.assign(shader.uniforms, {
            vehiclePos: world.uniforms.vehiclePos,
            beamDir: world.uniforms.beamDir,
            paint: {value: new T.Color(tint)},
        });

        const shared = `varying vec3 mirrorPosition; varying vec3 mirrorNormal;\n`;

        shader.vertexShader =
            shared +
            shader.vertexShader.replace(
                '#include <project_vertex>',
                `
      mirrorPosition=(modelMatrix*vec4(transformed,1.)).xyz;
      mirrorNormal=mat3(modelMatrix)*normal;
      #include <project_vertex>
    `,
            );

        shader.fragmentShader = `${shared + getStreetReflectionShader(world, shader)}
      uniform vec4 vehiclePos;
      uniform vec3 beamDir;
      uniform vec3 paint;
      float shell(vec3 source,vec3 r,vec3 extent){
        vec3 a=-source*r;
        vec3 b=abs(r)*extent;
        vec3 lo=a-b,hi=a+b;
        float hit=max(lo.x,max(lo.y,lo.z));
        return hit>.0&&hit<min(hi.x,min(hi.y,hi.z))?hit:1e4;
      }
      vec3 passing(vec3 scene,vec3 bounce){
        vec3 front=normalize(vec3(beamDir.x,.0,beamDir.z));
        mat3 basis=mat3(vec3(-front.z,.0,front.x),vec3(.0,1.,.0),front);
        vec3 ro=(mirrorPosition-vehiclePos.xyz)*basis;
        vec3 rd=bounce*basis;
        vec3 r=mix(vec3(-1.),vec3(1.),step(vec3(.0),rd))/max(abs(rd),vec3(.0001));
        float low=shell(ro+vec3(.0,.557,.0),r,vec3(.912,.408,2.185));
        float high=shell(ro+vec3(.0,-.076,.27),r,vec3(.81,${world.car ? '.47' : '.37'},1.426));
        float t=min(low,high);
        if(t>26.)return scene;
        vec3 hit=ro+t*rd;
        vec3 body=paint*.674+scene*.161;
        if(low<high){
          if(abs(hit.x)>.886&&length(vec2(abs(hit.z)-1.34,hit.y+.88))<.366)body=vec3(.019);
          if(hit.z>2.171&&abs(hit.x)>.488&&abs(hit.y+.482)<.083)body=vec3(2.4,2.1,1.8);
          if(hit.z<-2.171&&abs(hit.x)>.421&&abs(hit.y+.284)<.083)body=vec3(1.947,.029,.006);
        }else if(hit.y<${world.car ? '.511' : '.411'}&&abs(hit.z+.377)>.067){
          body=vec3(.024,.043,.063)+scene*.271;
        }else body+=vec3(.07,.08,.105);
        return mix(scene,body,1.-smoothstep(19.,26.,t));
      }
    ${shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      vec3 ray=normalize(mirrorPosition-cameraPosition);
      vec3 face=normalize(mirrorNormal);
      vec3 view=streetImage(ray,face,mirrorPosition,1.);
      if(distance(mirrorPosition,vehiclePos.xyz)<28.)view=passing(view,reflect(ray,face));
      float lens=pow(1.-clamp(-dot(face,ray),.0,1.),3.);
      outgoingLight=view*vec3(1.27,1.14,.984)+vec3(.034,.033,.019)+lens*.147;
      #include <opaque_fragment>
    `,
    )}`;
    };

    material.customProgramCacheKey = () => `corner/${world.car}`;
    return (world.cornerMirror = material);
};
