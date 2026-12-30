import * as T from 'three';

import {standard} from '../geometry/primitives.js';
import {applyCityLighting} from '../lighting/materials.js';

import {getStreetReflectionShader} from './shop-reflections.js';

// the pavilion and the car sample the same street, without rendering the square twice
export const getMirrorSteel = world => {
    if (world.mirrorSteel) {
        return world.mirrorSteel;
    }

    const material = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.131, 0.871, {vertexColors: true, side: T.FrontSide}),
        'polished',
    );

    const before = material.onBeforeCompile;

    material.onBeforeCompile = (shader, r) => {
        before.call(material, shader, r);

        shader.fragmentShader =
            getStreetReflectionShader(world, shader) +
            shader.fragmentShader.replace(
                '#include <opaque_fragment>',
                `
      vec3 ray=inverseTransformDirection(normalize(-vViewPosition),viewMatrix);
      vec3 face=inverseTransformDirection(normal,viewMatrix);
      vec3 spot=cameraPosition+length(vViewPosition)*ray;
      vec2 grain=vec2(dot(spot,vec3(.38,1.,.04)),dot(spot,vec3(1.,.06,.53)));
      face=normalize(face+vec3(.0055*sin(grain.y*2.71),.0031*sin(grain.x*5.7),.0071*cos(grain.y*3.1)));
      vec3 echo=streetImage(ray,face,spot,1.-smoothstep(42.,105.,length(vViewPosition)));
      vec3 tint=vec3(.893,.923,.936)*diffuseColor.rgb;
      float edge=pow(clamp(1.+dot(ray,face),0.,1.),2.);
      outgoingLight=(.232-.131*edge)*outgoingLight+(.811+.109*edge)*echo*tint;
      #include <opaque_fragment>
    `,
            );
    };

    world.mirrorSteel = material;
    return material;
};
