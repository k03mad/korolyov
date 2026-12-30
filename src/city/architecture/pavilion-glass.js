import * as T from 'three';

import {standard} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';
import {getStreetReflectionShader} from '../../engine/materials/shop-reflections.js';

// single panes have to show the truss, lights and passengers behind them
export const getPavilionGlass = world => {
    if (world.pavilionGlass) {
        return world.pavilionGlass;
    }

    const material = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.279, 0.143, {
            vertexColors: true,
            transparent: true,
            depthWrite: false,
            forceSinglePass: true,
            side: T.DoubleSide,
            opacity: 0.296,
        }),
        'station-glass',
    );

    const stock = material.onBeforeCompile;

    material.onBeforeCompile = (shader, r) => {
        stock.call(material, shader, r);

        shader.fragmentShader =
            getStreetReflectionShader(world, shader) +
            shader.fragmentShader.replace(
                '#include <opaque_fragment>',
                `
      vec3 ray=inverseTransformDirection(normalize(-vViewPosition),viewMatrix);
      vec3 face=inverseTransformDirection(normal,viewMatrix);
      vec3 spot=cameraPosition+length(vViewPosition)*ray;
      float grazing=pow(max(0.,1.+dot(ray,face)),3.);
      vec3 echo=streetImage(ray,face,spot,1.-smoothstep(23.,76.,length(vViewPosition)));
      float coat=.36+.536*grazing;
      outgoingLight=mix(outgoingLight,echo*(.89+.107*diffuseColor.g),coat);
      diffuseColor.a+=.423*grazing;
      #include <opaque_fragment>
    `,
            );
    };

    world.pavilionGlass = material;
    return material;
};
