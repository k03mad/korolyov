import * as T from 'three';

import {box, surface, tube, standard} from '../../engine/geometry/primitives.js';
import {steps} from '../exterior/bodywork.js';

const fragmentShader = `
varying vec2 vUv;
void main(){
  float frit=smoothstep(.778,.98,vUv.y);
  vec3 tint=vec3(.007,.015,.029);
  float depth=.011+.296*frit;
  float line=length((vUv-vec2(.484,.99))*vec2(2.4,.986));
  float surround=1.-smoothstep(.174,.187,line);
  float points=length(fract(vUv*vec2(538.,195.))-.5);
  depth+=.625*(1.-smoothstep(.132,.223,points))*smoothstep(.813,.911,vUv.y)+surround*.402;
  gl_FragColor=vec4(tint,clamp(depth,.0,1.));
  #include <colorspace_fragment>
}`;

// draw all drops and their trails into the windscreen normal map in one pass
export const buildWindshield = (scene, w) => {
    const left = -0.676;
    const width = 2.025;
    const base = -0.281;
    const span = 0.718;
    const tilt = 0.687;
    const back = -1.071;

    const mat = new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
        forceSinglePass: true,
        vertexShader: `
      varying vec2 vUv;
      void main(){
        vUv=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
        fragmentShader,
    });

    const pane = surface(
        scene,
        mat,
        steps(1, t => steps(1, x => [left + x * width, base + t * span, back + tilt * t * span])),
    );

    pane.renderOrder = 10;

    const arms = [],
        blade = standard(0x0b_0d_12, 0.209, 0.49),
        hinge = standard(0x24_26_2b, 0.37, 0.295);

    const low = 0.092;

    for (const [x, tip, angle] of [
        [0.102, 0.734, 1.686],
        [0.773, 0.796, 1.493],
    ]) {
        const arm = new T.Group();
        const mid = (0.084 + tip) * 0.5;
        arm.position.set(x, base, back - 0.032);
        arm.rotation.x = Math.atan(tilt);
        arm.rotation.z = -low;
        scene.add(arm);

        tube(
            arm,
            blade,
            [
                [0, 0, -0.013],
                [-0.074, -0.005, -0.014],
                [-0.23, 0.003, -0.012],
                [-mid, 0.016, -0.009],
            ],
            0.006,
            8,
        );

        box(arm, hinge, -mid, 0.016, -0.008, 0.056, 0.021, 0.024, 0.004);

        tube(
            arm,
            hinge,
            [
                [-0.079, 0, 0],
                [-mid * 0.74, 0.006, 0.003],
                [-mid, 0.007, 0.004],
                [-mid * 1.35, 0.007, 0.004],
                [-tip, 0, 0],
            ],
            0.0054,
            7,
        );

        box(arm, blade, -mid, 0.002, 0.006, tip - 0.084, 0.006, 0.013, 0.002);
        arms.push({arm, angle});
    }

    return () => {
        for (const {arm, angle} of arms) {
            arm.rotation.z = -low - w.sweep * (angle - low);
        }
    };
};
