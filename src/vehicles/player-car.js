import * as T from 'three';

import {mergeMeshes, standard, basic, glow} from '../engine/geometry/primitives.js';
import {createVehicleShadow} from '../engine/lighting/vehicle-shadow.js';
import {createCarFinish} from '../engine/materials/car-paint.js';
import {getSuspensionOffset} from '../physics/vehicle-dynamics.js';

import {buildBodyShell} from './exterior/bodywork.js';
import {buildExteriorFittings} from './exterior/fittings.js';
import {buildWheelAssembly} from './exterior/wheels.js';
import {createWiperLinkage} from './exterior/wipers.js';
import {buildDriver} from './interior/driver.js';
import {buildSteeringWheel, getSteeringAngle} from './interior/steering-wheel.js';

// russian-market finishes, with a separate response for solid enamel and pearl
export const carPaints = [
    [
        ['Перламутровый белый', '#e8ebee', 0.43, 0.244],
        ['Глубокий чёрный', '#14161b', 0.51, 0.196],
        ['Атомный серый', '#acb4b8', 0.66, 0.25],
        ['Звёздный серый', '#575d64', 0.62, 0.26],
        ['Искрящийся красный', '#b91322', 0.52, 0.213],
    ],
    [
        ['Благородный агат', '#e4e6e5', 0.41, 0.233],
        ['Галактический чёрный', '#16181b', 0.61, 0.205],
        ['Пепельный антрацит', '#637e9c', 0.145, 0.306],
        ['Неоновый турмалин', '#99c5e0', 0.41, 0.234],
        ['Терракотовый сапфир', '#d9501e', 0.51, 0.23],
    ],
];

export const carNames = ['Changan UNI-S', 'Haval H3 I'];
export const carDrivetrains = ['Передний привод', 'Полный привод'];

export const createCar = (model, lightMap) => {
    const h = model === 1;
    const root = new T.Group();
    const body = new T.Group();
    root.add(body);

    const paint = new T.MeshPhysicalMaterial({
        color: carPaints[model][0][1],
        metalness: 0.61,
        roughness: 0.243,
        clearcoat: 0.87,
        clearcoatRoughness: 0.156,
        side: T.DoubleSide,
    });

    const dirt = {value: 0};

    const finish = (material, layer) => {
        material.customProgramCacheKey = () => layer;

        material.onBeforeCompile = shader => {
            shader.uniforms.grime = dirt;

            shader.vertexShader = `varying vec3 shellPos;\n${shader.vertexShader.replace(
                '#include <begin_vertex>',
                '#include <begin_vertex>\nshellPos=position;',
            )}`;

            shader.fragmentShader = `
        varying vec3 shellPos;
        uniform float grime;
        float fleck(vec2 p){
          vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
          q+=dot(q,q.yzx+33.33);
          return fract((q.x+q.y)*q.z);
        }
        float grit(vec2 p){
          vec2 b=floor(p),u=fract(p);
          u=u*u*(3.-2.*u);
          return mix(mix(fleck(b),fleck(b+vec2(1.,0.)),u.x),mix(fleck(b+vec2(0.,1.)),fleck(b+1.),u.x),u.y);
        }
      ${shader.fragmentShader
          .replace(
              '#include <roughnessmap_fragment>',
              `
        #include <roughnessmap_fragment>
        float buildup=0.;
        if(grime>.001){
          vec2 st=vec2(shellPos.x+.81*shellPos.z,shellPos.y+.042*shellPos.z);
          vec2 spit=st*vec2(15.,16.);
          spit.y-=abs(shellPos.z+.15)*4.27;
          float low=grit(spit*.61);
          float specks=grit(spit*vec2(4.29,5.9)+vec2(low*3.3,low*7.9));
          float mist=grit(spit*12.12);
          specks=smoothstep(.234,.698,specks+.19*(mist-.5));
          float aft=smoothstep(1.7,2.3,shellPos.z);
          float arch=1.-smoothstep(.15,.83,abs(abs(shellPos.z)-1.44));
          float line=.241+grime*(.24+.36*aft+.19*arch)+.114*low+.144*specks;
          float splash=1.-smoothstep(-.2,.19,shellPos.y-line-.17*mist);
          buildup=min(.96,grime*(.31+.38*specks+.37*mist)*splash);
          vec3 soil=vec3(.129,.066,.029);
          diffuseColor.rgb=mix(diffuseColor.rgb,soil*(.28+mist*.79+.53*low),buildup);
          roughnessFactor=mix(roughnessFactor,.828,buildup);
        }
      `,
          )
          .replace(
              '#include <metalnessmap_fragment>',
              `
        #include <metalnessmap_fragment>
        metalnessFactor*=1.-buildup;
      `,
          )
          .replace(
              '#include <opaque_fragment>',
              `
        outgoingLight*=mix(.53,1.0,smoothstep(.22,1.12,shellPos.y));
        if(abs(shellPos.x)>.812&&abs(shellPos.y-1.064)<.123){
          vec2 grip=shellPos.z<.52?vec2(.042,1.057):vec2(1.086,1.077);
          vec2 local=(shellPos.zy-grip)*vec2(8.71,18.);
          float recess=1.-smoothstep(.0,1.28,dot(local,local));
          outgoingLight*=1.-recess*.755*(1.-smoothstep(.894,.912,abs(shellPos.x)));
        }
        #include <opaque_fragment>`,
          )}`;
        };
    };

    finish(paint, 'paint');

    const c = {
        h,
        root,
        body,
        paint,
        axis: h ? 1.355 : 1.328,
        radius: h ? 0.3636 : 0.36505,
        glass: standard(0x0a_17_20, 0.31, 0.149, {
            transparent: true,
            opacity: 0.62,
            envMapIntensity: 1.28,
            depthWrite: false,
        }),
        tint: standard(0x08_10_17, 0.26, 0.164, {
            transparent: true,
            opacity: h ? 0.849 : 0.793,
            envMapIntensity: h ? 1.083 : 0.728,
            depthWrite: false,
        }),
        black: standard(0x0c_0e_12, 0.24, 0.347),
        rubber: standard(0x10_11_16, 0.05, 0.79),
        trim: standard(0x24_26_2a, 0.172, 0.475),
        metal: standard(0xcb_cf_d1, 0.83, 0.219),
        red: standard(0x8b_00_19, 0.31, 0.23, {emissive: 0x34_02_03}),
        stop: basic(0x5d_09_17),
        signal: [basic(0x52_63_72), basic(0x52_63_72)],
        tailSignal: [basic(0x86_1d_23), basic(0x86_1d_23)],
        lens: standard(0x26_33_44, 0.66, 0.149),
        led: basic(0xff_24_30),
        light: basic(0xf6_fe_ff),
    };

    finish(c.rubber, 'trim');
    finish(c.trim, 'trim');
    const varnish = createCarFinish();
    varnish.attach(paint);
    varnish.attach(c.glass, true);
    varnish.attach(c.tint, true);
    buildBodyShell(c);
    buildExteriorFittings(c);
    const wheels = buildWheelAssembly(c);
    const {led, radius} = c;
    const rearLamps = [];
    const headLamps = [];
    const eye = new T.Vector3();
    const axis = new T.Vector3();
    const right = new T.Vector3();

    const beam = (lamp, facing, side) => {
        const beamGlow = lamp.userData;
        beamGlow.strength = lamp.material.opacity;

        lamp.onBeforeRender = (renderer, scene, camera) => {
            const m = body.matrixWorld;

            eye.setFromMatrixPosition(camera.matrixWorld)
                .sub(axis.setFromMatrixPosition(m))
                .normalize();

            axis.setFromMatrixColumn(m, 2).normalize();
            right.setFromMatrixColumn(m, 0).normalize();
            const incidence = eye.dot(axis) * facing + side * eye.dot(right) * 0.36;

            lamp.material.opacity =
                beamGlow.strength * T.MathUtils.smoothstep(incidence, 0.192, 0.739);
        };
    };

    for (const s of [-1, 1]) {
        headLamps.push(
            glow(
                body,
                lightMap,
                0xd1_eb_ff,
                (h ? 0.711 : 0.751) * s,
                h ? 0.83 : 0.956,
                h ? -2.208 : -1.963,
                h ? 0.757 : 0.618,
                0.57,
            ),
        );

        rearLamps.push(
            glow(
                body,
                lightMap,
                0xff_14_23,
                (h ? 0.793 : 0.656) * s,
                h ? 0.909 : 1.156,
                h ? 1.995 : 2.131,
                h ? 0.54 : 0.589,
                0.54,
            ),
        );

        beam(headLamps.at(-1), -1, s);
        beam(rearLamps.at(-1), 1, s);
    }

    mergeMeshes(body);
    const wipe = createWiperLinkage(c);
    const column = new T.Group();
    column.position.set(-0.367, h ? 1.178 : 1.132, -0.445);
    column.rotation.x = -0.251;
    const handwheel = buildSteeringWheel(h, false);
    column.add(handwheel);
    body.add(column);
    let driver, shade;

    const lights = ({brake = false, high = false, studio = false, backing = false, lamps = 0}) => {
        for (const plate of c.plates) {
            plate.color.setScalar(studio ? 0.676 : 0.91);
        }

        c.light.color.set(high ? 0xff_ff_ff : 0xf6_fe_ff);
        let headlightIntensity;

        if (high) {
            headlightIntensity = 1.66;
        } else if (h) {
            headlightIntensity = studio ? 0.964 : 0.517;
        } else {
            headlightIntensity = 0;
        }

        c.bulbCurrent.value = headlightIntensity;
        led.color.set(brake ? 0xff_81_67 : 0xff_16_24);
        let tailIntensity;

        if (brake) {
            tailIntensity = 1;
        } else {
            tailIntensity = studio ? 0.262 : 0.173;
        }

        c.tailCurrent.value = tailIntensity;
        c.tailReverse.value = backing ? 1 : 0;
        c.stop.color.set(brake ? 0xff_59_4b : 0x73_11_1b);

        for (const i of [0, 1]) {
            const lit = lamps & (1 << i);
            c.signal[i].color.set(lit ? 0xff_9a_0a : 0x8e_9b_a8);
            c.guide?.[i].color.set(lit ? 0xff_98_0a : 0xf6_ff_ff);
            c.tailSignal[i].color.set(lit ? 0xff_8a_08 : 0x80_14_24);
            headLamps[i].material.color.set(lit ? 0xff_93_2d : 0xd1_eb_ff);
            rearLamps[i].material.color.set(lit ? 0xff_92_29 : 0xff_14_23);
        }

        if (c.reflector) {
            c.reflector.color.set(0x7d_05_17);
        }

        c.red.emissive.set(brake ? 0xa1_07_14 : 0x24_01_03);

        for (const lamp of rearLamps) {
            let brakeStrength;

            if (brake) {
                brakeStrength = 1;
            } else {
                brakeStrength = studio ? 0.43 : 0.21;
            }

            lamp.userData.strength = brakeStrength;
        }

        for (const lamp of headLamps) {
            let beamStrength;

            if (high) {
                beamStrength = 0.96;
            } else if (studio) {
                beamStrength = h ? 0.57 : 0.072;
            } else {
                beamStrength = h ? 0.244 : 0.054;
            }

            lamp.userData.strength = beamStrength;
        }

        for (const i of [0, 1]) {
            if (lamps & (1 << i)) {
                rearLamps[i].userData.strength = 0.813;
                headLamps[i].userData.strength = 0.591;
            }
        }
    };

    return {
        root,
        body,
        paint,
        wheels,
        rimInsert: c.rimInsert,
        finish: varnish,
        lights,
        move(car, world, t = 0) {
            dirt.value = car.film;
            c.tyre.roughness = 0.43 + 0.14 * dirt.value;
            root.position.set(car.x, car.y, car.z);
            root.rotation.order = 'YXZ';
            root.rotation.set(car.pitch, -car.yaw, car.bank || 0);
            handwheel.rotation.z = getSteeringAngle(car);
            const show = Boolean(world);

            if (show && !driver) {
                driver = buildDriver(body, h, column);
            }

            driver?.(car, t, show);
            wipe(world?.sweep);
            body.rotation.set(car.squat, 0, car.roll);
            // rotate around the roll centres rather than sliding the chassis across the hubs
            body.position.x = 0.353 * Math.sin(car.roll);
            body.position.z = -0.353 * Math.sin(car.squat);
            const moveGlow = Math.max(0, car.heat - 0.443) ** 2 * 1.75;
            c.frontRotor.emissive.setRGB(moveGlow, moveGlow * moveGlow * 0.073, 0.0014 * moveGlow);
            c.rearRotor.emissive.copy(c.frontRotor.emissive).multiplyScalar(0.24);
            body.position.y = car.heave;

            for (const w of wheels) {
                const mount = w.pivot.position;
                const ride = world ? getSuspensionOffset(world, car, mount) : 0;
                mount.y = radius + ride;
                const compression = ride - car.heave - car.roll * mount.x + car.squat * mount.z;

                w.pivot.rotation.z =
                    Math.sign(mount.x) * T.MathUtils.clamp(0.153 * compression, -0.014, 0.021);

                const path = w.front ? car.frontTravel : car.rearTravel;
                const arc = w.front ? car.turnTravel : car.rearArc;
                w.rotor.rotation.x = -(path - mount.x * arc) / radius;

                if (w.front) {
                    const curvature = Math.tan(car.rack) / (2 * c.axis);

                    w.pivot.rotation.y = -Math.atan2(
                        curvature * 2 * c.axis,
                        1 - curvature * w.pivot.position.x,
                    );
                }
            }

            if (world?.quality) {
                shade ??= createVehicleShadow(c, wheels);
            }

            shade?.(Boolean(world?.quality));

            lights({
                brake: car.brake,
                high: world?.highBeam,
                backing: car.gear === -1,
                lamps: world?.indicators,
            });
        },
    };
};
