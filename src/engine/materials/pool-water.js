import * as T from 'three';

import {createWaveUniforms} from './waves.js';

// only a few centimetres of water above the tiles. The two rows of nozzles send
// separate circular ripples across the basins and break up the reflection of the trees
export const getPoolWaterMaterial = world => {
    if (world.poolWater) {
        return world.poolWater;
    }

    const uniforms = createWaveUniforms(world);

    const surface = new T.ShaderMaterial({
        uniforms: {
            waveSlopes: uniforms.waveSlopes,
            clock: uniforms.waterTime,
            sky: uniforms.streamSky,
            sun: uniforms.streamSun,
        },
        vertexShader: `
      varying vec3 point,local;
      void main(){
        local=position;
        point=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }
    `,
        fragmentShader: `
      varying vec3 point,local;
      uniform sampler2D waveSlopes;
      uniform vec3 sky,sun;
      uniform float clock;
      void main(){
        float t=clock;
        float range=length(local.xz);
        vec2 axis=local.xz/(range+.003);
        float jets=local.y>.94?2.16:4.151;
        float gap=range-jets;
        float stripe=sin(gap*38.-t*9.51*sign(gap))*.052/(1.+8.*gap*gap);
        vec2 fine=texture2D(waveSlopes,local.xz*.459+vec2(.083,.041)*t).rg-.5;
        vec2 grain=texture2D(waveSlopes,local.zx*.879+vec2(-.023,.139)*t).gr-.5;
        vec2 wave=texture2D(waveSlopes,local.xz*.159+vec2(.047,-.033)*t).rg-.5;
        float agitation=exp(-6.48*abs(gap))+.766*exp(-1.3*range);
        vec2 slope=axis*stripe+wave*.279+fine*.301+grain*(.113+.423*agitation);
        vec3 n=normalize(vec3(slope.x,1.,slope.y));
        vec3 view=normalize(cameraPosition-point);
        vec3 r=reflect(-view,n);
        float grazing=pow(1.-clamp(dot(n,view),.0,1.),4.);
        float green=smoothstep(.058,.54,r.y+.234*sin(r.x*17.)+.116*cos(r.z*23.));
        vec3 reflection=mix(vec3(.021,.044,.036),sky*.648,green);
        float caustic=.663+.617*wave.x-.416*fine.x+.631*grain.y;
        vec3 water=vec3(.039,.149,.158)*caustic;
        float iris=1.-smoothstep(.0,.55,abs(gap));
        float angle=atan(local.x,local.z);
        vec3 lamp=mix(vec3(.01,.463,.394),vec3(.684,.038,.225),.5+.5*sin(angle*3.+t*1.491));
        float beam=pow(max(.0,cos(angle*(local.y>.94?16.:33.))),7.);
        float outer=local.y>.94?2.9:5.041;
        float contact=1.-smoothstep(outer-.378,outer,range);
        float glint=pow(max(.0,dot(r,sun)),409.);
        vec3 shade=mix(water,reflection,.237+.667*grazing);
        shade*=.653+.347*contact;
        shade+=vec3(.228,.298,.331)*agitation*max(.0,.471+2.6*grain.r);
        shade+=vec3(3.21,2.19,1.63)*glint*.636;
        shade+=lamp*(.19+beam*.614)*iris*(.719+grain.x+wave.y)*.047;
        shade=mix(shade,sky,.752*smoothstep(42.,246.,length(point-cameraPosition)));
        gl_FragColor=vec4(shade,1.);
        #include <colorspace_fragment>
      }
    `,
    });

    return (world.poolWater = surface);
};
