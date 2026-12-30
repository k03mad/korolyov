import * as T from 'three';

import {REFLECTION_INTERVAL, STREET_OUTLINE} from '../camera/visibility.js';

// sharp reflections over the broader, prefiltered light used by the base finish
export const createCarFinish = () => {
    const env = {value: null},
        local = {value: null},
        strength = {value: 0},
        turn = {value: 0};

    const empty = Array.from({length: 5}, () => new T.Vector4(0, 0, 0, 0));

    const pools = {value: empty},
        strengthLamp = {value: 0};

    const attach = (material, glazing = false) => {
        const original = material.onBeforeCompile;

        material.onBeforeCompile = shader => {
            original.call(material, shader);

            Object.assign(shader.uniforms, {
                garageScene: env,
                localScene: local,
                finishWeight: strength,
                garageAngle: turn,
                cityLight: pools,
                lampWeight: strengthLamp,
            });

            shader.vertexShader = `varying vec3 coatPosition;\n${shader.vertexShader.replace(
                '#include <project_vertex>',
                `
        coatPosition=(modelMatrix*vec4(transformed,1.)).xyz;
        #include <project_vertex>
      `,
            )}`;

            shader.fragmentShader = `
        uniform sampler2D garageScene;
        uniform samplerCube localScene;
        uniform float finishWeight,garageAngle,lampWeight;
        varying vec3 coatPosition;
        uniform vec4 cityLight[5];
      ${shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
        vec3 viewDir=normalize(vViewPosition);
        vec3 reflectionDir=inverseTransformDirection(reflect(-viewDir,${glazing ? 'normal' : 'clearcoatNormal'}),viewMatrix);
        float edge=pow(1.-clamp(dot(viewDir,normal),.0,1.),3.);
        vec3 scenery=vec3(0.);
        float shine=0.;
        if(finishWeight<0.){
          vec2 coords=equirectUv(reflectionDir);
          coords.x+=garageAngle;
          scenery=texture2D(garageScene,coords,1.28).rgb;
          shine=-finishWeight;
        }else if(finishWeight>.0){
          scenery=textureCube(localScene,reflectionDir).rgb;
          shine=finishWeight;
        }
        if(lampWeight>.0){
          vec3 n=inverseTransformDirection(normal,viewMatrix);
          vec3 highlights=vec3(.0);
          for(int i=0;i<5;i++){
            vec3 v=cityLight[i].xyz-coatPosition;
            float spot=dot(v.xz,v.xz);
            float focus=max(6.,v.y*v.y);
            vec3 dir=normalize(v);
            float lighting=abs(cityLight[i].w)*lampWeight;
            vec3 hue=cityLight[i].w>.0?vec3(1.,.602,.318):vec3(.521,.739,1.);
            float fresnel=exp(-spot/(focus*2.7));
            float radiance=lighting*max(0.,dot(dir,n));
            float reflected=clamp(dot(reflectionDir,dir),.0,1.);
            float broad=pow(reflected,22.)*.158;
            float glint=pow(reflected,221.)*2.56;
            highlights+=hue*radiance*((broad+glint)*fresnel${glazing ? '' : '+diffuseColor.rgb*(.163+fresnel)*fresnel*.719'});
          }
          outgoingLight+=highlights;
        }
        ${
            glazing
                ? `
          float amount=(.153+.454*edge)*shine;
          outgoingLight=outgoingLight*(1.-amount*.38)+scenery*amount;
          diffuseColor.a=min(.969,diffuseColor.a+.08*edge);
        `
                : `
          float coat=(.058+.277*edge)*shine*(1.-buildup);
          float pearl=.914+.091*max(0.,dot(normal,viewDir));
          outgoingLight=outgoingLight*(pearl-coat*.24)+scenery*coat;
          vec3 shoulder=max(outgoingLight-vec3(.62),vec3(0.));
          outgoingLight-=shoulder*shoulder/(shoulder+.414);
        `
        }
        #include <opaque_fragment>`,
      )}`;
        };

        material.customProgramCacheKey = () => (glazing ? 'panoramic-glass' : 'pearl-clearcoat');
    };

    return {
        attach,
        showroom(image, radians) {
            pools.value = empty;
            strengthLamp.value = 0;
            env.value = image;
            turn.value = radians / (2 * Math.PI);
            strength.value = -1;
            local.value = null;
        },
        road(map, amount, world) {
            pools.value = world?.uniforms?.lampPos.value || empty;
            strengthLamp.value = 0;
            local.value = map;
            env.value = null;
            strength.value = amount;
        },
    };
};

// update individual cube faces between frames and keep the last sample while stopped
export const createCarReflections = (world, car, renderer) => {
    const high = world.quality === 2;

    if (!world.quality || !renderer.extensions.has('EXT_color_buffer_float')) {
        car.finish.road(null, 0, world);
        return null;
    }

    const target = new T.WebGLCubeRenderTarget(high ? 160 : 96, {
        type: T.HalfFloatType,
        depthBuffer: true,
    });

    const sensor = new T.CubeCamera(0.32, 2120, target);
    sensor.layers.enable(STREET_OUTLINE);
    sensor.coordinateSystem = renderer.coordinateSystem;
    sensor.updateCoordinateSystem();
    const strength = 0.874;
    car.finish.road(target.texture, strength, world);
    const order = [4, 0, 1, 5, 2, 3];
    const movingInterval = high ? 1 / 82 : REFLECTION_INTERVAL;
    let frame = 0;
    let last = -5;
    let pending = 0;
    let fade = -1;
    const lastPos = new T.Vector3();

    const update = (pose, time) => {
        const location = sensor.position.set(pose.x, pose.y + 1.54, pose.z);
        const moved = lastPos.distanceToSquared(location) > 100;
        const reset = frame === 0 || time < last || (world.cut && moved);

        if (reset) {
            pending = 0;
            fade = -1;
            car.finish.road(target.texture, strength, world);
        } else if (moved) {
            // a map transfer or a long drive inside must not render six extra views in one frame
            pending = 6;
            fade = -1;
            car.finish.road(target.texture, 0, world);
        } else if (
            !pending &&
            fade < 0 &&
            time - last < (pose.speed > 0.52 || world.flow?.near ? movingInterval : 1 / 14)
        ) {
            return;
        }

        lastPos.copy(location);
        last = time;
        sensor.updateMatrixWorld();
        const saved = renderer.getRenderTarget();
        const shadowUpdate = renderer.shadowMap.autoUpdate;
        renderer.shadowMap.autoUpdate = false;
        car.body.visible = false;

        for (const wheel of car.wheels) {
            wheel.pivot.visible = false;
        }

        world.moveSky(location);
        // shop glass may sample this cube only after all writes for the frame have ended
        const panes = world.paneScene;

        if (panes) {
            panes.live.value = null;
            panes.eye.value.w = 0;
        }

        let count;

        if (reset) {
            count = 6;
        } else {
            count = high ? 2 : 1;
        }

        for (let i = 0; i < count; i++) {
            const side = order[frame++ % 6];
            renderer.setRenderTarget(target, side);
            renderer.render(world.scene, sensor.children[side]);
        }

        if (pending) {
            pending = Math.max(0, pending - count);

            if (!pending) {
                fade = time;
            }
        }

        if (fade >= 0) {
            const blend = Math.min(1, (time - fade) / 0.083);
            car.finish.road(target.texture, strength * blend, world);

            if (blend === 1) {
                fade = -1;
            }
        }

        renderer.setRenderTarget(saved);

        if (panes) {
            let blend;

            if (pending) {
                blend = 0;
            } else {
                blend = fade < 0 ? 1 : Math.min(1, (time - fade) / 0.083);
            }

            panes.eye.value.set(location.x, location.y, location.z, blend);
            panes.live.value = target.texture;
        }

        renderer.shadowMap.autoUpdate = shadowUpdate;
        car.body.visible = true;

        for (const wheel of car.wheels) {
            wheel.pivot.visible = true;
        }
    };

    return {
        update,
        dispose() {
            car.finish.road(null, 0);
            target.dispose();
        },
    };
};
