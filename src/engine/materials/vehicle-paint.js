import {getStreetReflectionShader} from './shop-reflections.js';

// sample the existing paint probe after it has finished rendering, falling back to the sky at a distance
export const applyVehicleFinish = (world, material, glass = false) => {
    if (!world.quality) {
        return material;
    }

    const stock = material.onBeforeCompile;
    const key = material.customProgramCacheKey();
    material.customProgramCacheKey = () => `${key}/passing/${glass ? 'glass' : 'paint'}`;

    material.onBeforeCompile = (shader, r) => {
        stock.call(material, shader, r);

        shader.fragmentShader =
            getStreetReflectionShader(world, shader) +
            shader.fragmentShader.replace(
                '#include <opaque_fragment>',
                `
      float distanceToCar=length(vViewPosition);
      if(distanceToCar<61.){
        vec3 ray=inverseTransformDirection(normalize(-vViewPosition),viewMatrix);
        vec3 face=inverseTransformDirection(normal,viewMatrix);
        vec3 spot=cameraPosition+distanceToCar*ray;
        float grazing=pow(max(0.,1.+dot(ray,face)),3.);
        vec3 echo=streetImage(ray,face,spot,1.-smoothstep(16.,41.,distanceToCar));
        float strength=(1.-smoothstep(34.,61.,distanceToCar))*${glass ? '(.168+.356*grazing)' : '(.081+.239*grazing)'};
        outgoingLight=outgoingLight*(1.-strength*.62)+echo*strength;
      }
      #include <opaque_fragment>
    `,
            );
    };

    return material;
};
