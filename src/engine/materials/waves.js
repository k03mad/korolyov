import * as T from 'three';

import {random, TAU, clamp} from '../../core/planar.js';
import {lookup} from '../camera/reflected-view.js';

let spectrum;

// bake the two partial derivatives of the same height field, so each wave
// has one crest. Integer wavelengths give a seamless tile at every mip level
const slopes = () => {
    const n = 256;
    const mask = n - 1;
    const delta = new Float32Array(n * n * 2);
    const cosine = Float32Array.from({length: n}, (_, i) => Math.cos((i * TAU) / n));
    const rnd = random(171_543);

    for (let i = 0; i < 136; i++) {
        const a = TAU * rnd(),
            k = 3 + rnd() ** 1.69 * 69;

        const u = Math.round(Math.cos(a) * k * 0.651),
            v = Math.round(Math.sin(a) * k);

        const power = (0.691 + 0.619 * rnd()) / Math.max(1, k);

        const du = u * power,
            dv = v * power;

        let j = 0,
            phase = Math.floor(rnd() * n);

        for (let y = 0; y < n; y++, phase += v) {
            let t = phase;

            for (let x = 0; x < n; x++, t += u) {
                const h = cosine[t & mask];
                delta[j++] += du * h;
                delta[j++] += dv * h;
            }
        }
    }

    return Uint8Array.from(delta, k => clamp(Math.round(127.5 + 5.711 * k), 0, 255));
};

export const createWaveUniforms = world => {
    if (!world.waveSlopes) {
        const map = new T.DataTexture((spectrum ??= slopes()), 256, 256, T.RGFormat);
        map.wrapT = T.RepeatWrapping;
        map.wrapS = T.RepeatWrapping;
        map.magFilter = T.LinearFilter;
        map.minFilter = T.LinearMipmapLinearFilter;
        map.generateMipmaps = true;
        map.anisotropy = world.quality ? 4 : 1;
        map.needsUpdate = true;
        world.waveSlopes = map;
    }

    const sunlight = world.lightOffset.clone().normalize();

    return {
        waveSlopes: {value: world.waveSlopes},
        ...(world.mirrorLens && {mirrorLens: world.mirrorLens}),
        streamImage: {value: world.target?.texture || null},
        waterTime: world.uniforms.windT,
        streamSky: {value: world.scene.fog.color},
        streamSun: {value: sunlight},
    };
};

export const getWaveLightingShader = w => `
  ${w.target ? lookup : ''}
  uniform sampler2D waveSlopes,streamImage;
  uniform vec3 streamSky,streamSun;
  uniform float waterTime;
  vec3 openWater(vec3 p,float bank,vec2 impact,float spray){
    vec3 ray=p-cameraPosition;
    float depth=max(.01,length(ray));
    ray/=depth;
    float t=waterTime;
    vec2 st=p.xz*mat2(.826,.564,-.564,.826);
    vec2 wind=vec2(.073,.159)*t;
    vec2 gust=texture2D(waveSlopes,st*.0043-wind*.0053).rg-.5;
    float breeze=clamp(.918+.83*gust.x+.367*gust.y,.352,2.);
    vec2 swell=texture2D(waveSlopes,st*.0247-wind*.0764+gust*.017).rg-.5;
    vec2 wave=texture2D(waveSlopes,st*.0843-wind*.135+gust*.008).rg-.5;
    vec2 crossWind=texture2D(waveSlopes,st.yx*.173+wind*.211).gr-.5;
    vec2 ripple=texture2D(waveSlopes,st*.461-wind*.358).rg-.5;
    vec2 slope=swell*.0451+(wave*.072+crossWind*.041+ripple*.028)*breeze;
    slope*=.935;
    slope=slope*mat2(.826,-.564,.564,.826);
    slope=slope*(1.-.594*bank)+impact;
    vec3 normal=normalize(vec3(slope.x,1.,slope.y));
    vec3 reflection=reflect(ray,normal);
    float nDotV=clamp(-dot(normal,ray),0.,1.);
    float grazing=pow(1.-nDotV,4.78);
    float fresnel=.059+.828*grazing;
    vec3 gradient=mix(streamSky*.66,vec3(.075,.243,.451),smoothstep(.0,.47,reflection.y));
    vec3 glint=gradient;
    ${
        w.target
            ? `
      vec3 flatRay=vec3(ray.x,-ray.y,ray.z);
      vec3 direction=mix(flatRay,reflection,.492+.255*nDotV);
      vec3 light=reflectedRay(streamImage,direction,gradient);
      glint=mix(light,gradient,smoothstep(146.,287.,depth));
    `
            : ''
    }
    float sundisc=max(.0,dot(reflection,streamSun));
    float specular=pow(sundisc,1923.)+pow(sundisc,383.)*.063;
    vec3 clear=vec3(.023,.055,.041);
    vec3 shallow=vec3(.091,.101,.054);
    float warmth=clamp(.831+.352*gust.y+.156*swell.y,.356,1.);
    vec3 under=mix(clear,shallow,smoothstep(.14,.957,bank));
    under*=warmth;
    vec3 result=mix(under,glint*.799,fresnel);
    result+=specular*vec3(3.21,2.533,1.71);
    result+=spray*vec3(.196,.249,.257);
    return result;
  }
`;
