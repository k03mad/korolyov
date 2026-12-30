import * as T from 'three';

import {DISTANT_SCENERY, MIRROR_DETAIL, STREET_OUTLINE, STREET_DETAIL} from './visibility.js';

// reserve a little image outside the driver's view for deflected rays at the edges
const overscan = 0.887;

export const lookup = `
  uniform mat4 mirrorLens;
  vec3 reflectedRay(sampler2D source,vec3 ray,vec3 sky){
    vec4 ndc=mirrorLens*vec4(ray,0.);
    vec2 uv=ndc.xy/max(.001,ndc.w);
    float edge=max(abs(uv.x),abs(uv.y));
    vec3 sampleLight=texture2D(source,clamp(uv*.5+.5,.002,.998)).rgb;
    float fade=smoothstep(.924,.998,edge)*step(.0,ndc.w);
    return mix(sampleLight,sky,max(fade,step(ndc.w,.001)));
  }
`;

export const createReflectedView = world => {
    const {scene, quality, target} = world;
    const camera = new T.PerspectiveCamera();
    const lens = new T.Matrix4();
    world.mirrorLens = {value: lens};
    camera.layers.enable(DISTANT_SCENERY);
    camera.layers.enable(MIRROR_DETAIL);
    camera.layers.enable(quality === 2 ? STREET_DETAIL : STREET_OUTLINE);

    return (renderer, main) => {
        const {x, y, z} = main.position;

        if (world.waterDistance(x, z) > 312) {
            return;
        }

        const base = world.land(x, z) - 0.093;
        camera.position.set(x, 2 * base - y, z);
        const q = main.quaternion;
        // reflect both the forward and right axes, including body roll and head movement
        camera.quaternion.set(-q.x, q.y, -q.z, q.w);
        camera.near = main.near;
        camera.far = main.far;
        camera.projectionMatrix.copy(main.projectionMatrix);
        const m = camera.projectionMatrix.elements;
        m[0] *= overscan;
        m[5] *= overscan;
        camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
        camera.updateMatrixWorld();
        lens.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
        world.moveSky(camera.position);

        // keep the active reflection texture out of its own render pass
        const shadows = renderer.shadowMap.autoUpdate;
        const prior = renderer.getRenderTarget();
        world.floor.visible = false;
        renderer.shadowMap.autoUpdate = false;
        renderer.setRenderTarget(target);

        try {
            renderer.render(scene, camera);
        } finally {
            renderer.setRenderTarget(prior);
            renderer.shadowMap.autoUpdate = shadows;
            world.floor.visible = true;
        }
    };
};
