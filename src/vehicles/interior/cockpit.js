import * as T from 'three';

import {clamp} from '../../core/planar.js';
import {
    box,
    surface,
    mergeMeshes,
    createCanvasTexture,
    standard,
    disposeGroup,
} from '../../engine/geometry/primitives.js';
import {steps, line} from '../exterior/bodywork.js';

import {trimPalette} from './cabin.js';
import {buildDashboard} from './dashboard.js';
import {drawInstrumentCluster, drawNavigationDisplay} from './displays.js';
import {buildDoorPanels} from './door-panels.js';
import {buildDriverArms} from './driver-arms.js';
import {stitched, trimMaps} from './fabrics.js';
import {createRearViewMirrors} from './mirrors.js';
import {buildSteeringWheel, getSteeringAngle} from './steering-wheel.js';
import {buildWindshield} from './windshield.js';

// an indoor reflection probe gives the glass, piano black and brushed trim the same windows
let probe;

const windowLight = () => {
    if (probe) {
        return probe;
    }

    probe = createCanvasTexture(768, 384, (ctx, s, h) => {
        const fade = (a, b, colors) => {
            const gradient = ctx.createLinearGradient(0, a, 0, b);

            for (const [k, v] of colors) {
                gradient.addColorStop(k, v);
            }

            return gradient;
        };

        const sky = fade(78, 227, [
            [0, '#94b4eb'],
            [0.631, '#eff5ff'],
            [0.825, '#ffffff'],
            [1, '#70809a'],
        ]);

        ctx.fillStyle = fade(24, 245, [
            [0, '#292734'],
            [0.5, '#4c4e53'],
            [0.711, '#191a23'],
            [0.92, '#333538'],
            [1, '#12141c'],
        ]);

        ctx.fillRect(0, 0, s, h);

        // mark the A pillars and window sills in longitude and elevation
        for (const [x, y, width, height, lean] of [
            [0.25, 141, 191, 99, 27],
            [0.5, 168, 167, 94, 15],
            [0.751, 169, 134, 74, 14],
            [1, 168, 158, 99, 19],
            [0, 168, 158, 99, 19],
        ]) {
            const a = s * x - width / 2;
            const b = s * x + width / 2;
            const r = y + height * 0.48;
            const l = y - height * 0.5;
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(a + 4, r);
            ctx.quadraticCurveTo(a - 3, r, a + 3, r - 11);
            ctx.lineTo(a + lean, l + 17);
            ctx.quadraticCurveTo(a + lean + 4, l + 8, a + lean + 19, l + 6);
            ctx.quadraticCurveTo(s * x, l - 7, b - lean - 7, l + 6);
            ctx.quadraticCurveTo(b - lean, l + 6, b - lean + 3, l + 21);
            ctx.lineTo(b - 1, r - 9);
            ctx.quadraticCurveTo(b + 2, r - 2, b - 8, r);
            ctx.quadraticCurveTo(s * x, r + 9, a + 4, r);
            ctx.fillStyle = sky;
            ctx.fill();
            ctx.clip();

            // a discontiguous horizon keeps narrow highlights legible in the chrome
            for (let j = 0; j < 21; j++) {
                const rise = r - 4 - Math.abs(28 * Math.sin(j + 12 * x) + 8 * Math.cos(j * 0.81));
                ctx.fillStyle = j % 3 ? '#5c6873' : '#758798';
                ctx.fillRect(a + (j * width) / 21, rise, 8 + (j % 8), 37);
            }

            ctx.restore();
        }

        ctx.fillStyle = '#849db1';
        ctx.fillRect(190, 205, 31, 14);
        ctx.fillStyle = '#11151c';
        ctx.fillRect(183, 225, 61, 6);

        for (const x of [25, 139, 337, 476, 626, 744]) {
            ctx.fillStyle = '#a5afbe';
            ctx.fillRect(x, 226, 76, 1.9);
        }
    });

    probe.mapping = T.EquirectangularReflectionMapping;
    return probe;
};

const display = (w, h) => {
    const map = createCanvasTexture(w, h);
    map.generateMipmaps = false;
    map.minFilter = T.LinearFilter;
    return {map, ctx: map.image.getContext('2d')};
};

// bake the falloff below the side windows once, without another shadow pass
const shadeLinings = root => {
    const k = new T.Vector3(),
        rgb = new T.Color();

    root.updateMatrixWorld(true);

    root.traverse(node => {
        if (
            !node.isMesh ||
            !node.material.isMeshStandardMaterial ||
            node.material.transparent ||
            node.material.isMeshPhysicalMaterial
        ) {
            return;
        }

        const {geometry} = node,
            points = geometry.attributes.position;

        const colors = new T.Uint8BufferAttribute(new Uint8Array(points.count * 3), 3, true);

        for (let i = 0; i < points.count; i++) {
            k.fromBufferAttribute(points, i).applyMatrix4(node.matrixWorld);
            const {x, y, z} = k;
            const shade = y < -0.185 ? clamp((-y - 0.185) * 1.664, 0, 1) : 0;
            const side = clamp((Math.abs(x - 0.334) - 0.475) * 4.37, 0, 1);

            const tunnel =
                clamp((0.178 - Math.abs(x - 0.341)) / 0.036, 0, 1) *
                clamp((z + 0.756) / 0.221, 0, 1);

            const roof = clamp((y - 0.205) * 6.8, 0, 1);
            const footing = clamp((-0.434 - y) * 4.65, 0, 1);
            const recess = clamp((-0.405 - z) * 4.78, 0, 1);

            const spill = clamp(
                1.038 -
                    0.709 * shade -
                    0.364 * footing +
                    0.215 * side * shade +
                    0.269 * tunnel * shade -
                    0.284 * roof -
                    0.241 * recess * shade,
                0.092,
                1.01,
            );

            rgb.setRGB(spill * (1 - 0.07 * shade), spill, spill * (1 + 0.082 * shade));
            colors.setXYZ(i, Math.min(1, rgb.r), Math.min(1, rgb.g), Math.min(1, rgb.b));
        }

        geometry.setAttribute('color', colors);
        node.material.vertexColors = true;
    });
};

const bonnet = (group, world, finish, black) => {
    const h = world.car === 1;
    const paint = finish.clone();
    paint.envMap = world.scene.environment;
    paint.envMapIntensity = 0.681;

    const point = (t, u) => {
        const k = Math.abs(u),
            ridge = Math.exp(-(((k - 0.77) / 0.091) ** 2));

        const fall = (h ? 0.162 : 0.24) * t;
        const front = (h ? -2.056 : -2.114) + (h ? 0.11 : 0.138) * k * k;
        const x = 0.334 + u * (0.87 + 0.049 * Math.sin(Math.PI * t) - 0.038 * t * t);

        const y =
            (h ? -0.207 : -0.198) -
            fall +
            0.037 * Math.sin(Math.PI * t) -
            0.027 * k * k +
            (0.004 + 0.024 * Math.sin(t * 2.88)) * ridge -
            0.036 * Math.max(0, 6 * k - 5);

        return [x, y, -1.105 + (front + 1.105) * t];
    };

    surface(
        group,
        paint,
        steps(22, t => steps(52, i => point(t, i * 2 - 1))),
    );

    for (const s of [-1, 1]) {
        line(
            group,
            black,
            0.00238,
            steps(18, t => point(t, s * (h ? 0.823 : 0.776))),
        );
    }

    surface(
        group,
        black,
        steps(6, t =>
            steps(37, i => [
                i * 1.684 - 0.511,
                -0.243 - 0.036 * Math.sin(Math.PI * t),
                -0.99 - 0.164 * t + 0.079 * (i - 0.5) ** 2,
            ]),
        ),
    );
};

// the interior has its own lens, but sunlight and the shadows outside still belong to the road
const castDaylight = (world, unit, body) => {
    if (!world.quality || !body) {
        return;
    }

    const mount = new T.Matrix4().makeTranslation(-0.333, world.car ? 1.52 : 1.431, -0.149);

    const uniforms = {
        roadShadow: {value: null},
        driverToSun: {value: new T.Matrix4()},
        sunward: {value: new T.Vector3()},
        daylight: {value: 0},
    };

    const finishes = new Set();

    unit.traverse(node => {
        if (node.material?.isMeshStandardMaterial && !node.material.transparent) {
            finishes.add(node.material);
        }
    });

    // leave the three mirrors, instrument cluster and centre display at their own exposure
    for (const material of finishes) {
        material.onBeforeCompile = shader => {
            Object.assign(shader.uniforms, uniforms);

            shader.vertexShader = `
        uniform mat4 driverToSun;
        uniform vec3 sunward;
        varying vec4 vStreetSun;
      ${shader.vertexShader.replace(
          '#include <project_vertex>',
          `
        vec4 panel=modelMatrix*vec4(transformed,1.);
        vec3 roof=panel.xyz+sunward*max(.0,.347-panel.y);
        float side=smoothstep(.552,.706,abs(roof.x-.334));
        float windowLight=max(side,max(smoothstep(.548,.737,-roof.z),smoothstep(1.34,1.56,roof.z)));
        vStreetSun=vec4((driverToSun*panel).xyz,windowLight);
        #include <project_vertex>
      `,
      )}`;

            shader.fragmentShader = `
        uniform highp sampler2DShadow roadShadow;
        uniform float daylight;
        varying vec4 vStreetSun;
      ${shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
        // bias past the opaque exterior shell used for the car's shadow
        float through=texture(roadShadow,vStreetSun.xyz-vec3(.0,.0,.0126));
        float exposure=through*mix(.406,1.,vStreetSun.w);
        outgoingLight*=mix(vec3(1.),vec3(.374,.451,.567),daylight*(1.-exposure));
        #include <opaque_fragment>
      `,
      )}`;
        };
    }

    const rotation = new T.Matrix4();

    return () => {
        const {shadow} = world.sun;

        if (!shadow.map) {
            return;
        }

        uniforms.roadShadow.value = shadow.map.depthTexture;

        uniforms.driverToSun.value
            .multiplyMatrices(shadow.matrix, body.matrixWorld)
            .multiply(mount);

        rotation.extractRotation(body.matrixWorld).transpose();

        const direction = uniforms.sunward.value
            .copy(world.lightOffset)
            .transformDirection(rotation);

        direction.divideScalar(Math.max(0.126, direction.y));
        uniforms.daylight.value = 0.832 * (1 - (world.shelter || 0));
    };
};

export const createCockpit = (world, renderer, sound, map, paint, body) => {
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(63, 1, 0.021, 8);
    const unit = new T.Group();
    const interior = new T.Group();
    const wheel = buildSteeringWheel(world.car === 1);
    scene.add(unit);
    unit.add(interior, wheel);
    const h3 = world.car === 1;
    const trim = trimPalette(h3);
    camera.position.set(-0.011, h3 ? 0.145 : 0.136, 0.018);
    const hands = buildDriverArms(unit, h3);
    const leather = stitched(0x28_27_2d, 'grain', 5, 1.6, 0.587);
    const fabric = stitched(0x17_1b_22, 'perforated', 2, 1.1, 0.81);
    const black = standard(0x07_0b_0e, 0.174, 0.395);
    const silver = standard(0x9c_a5_b0, 0.693, 0.267);
    const shiny = standard(0x20_23_2b, 0.532, 0.196);

    const screen1 = display(1024, 352),
        screen2 = display(840, 426);

    const base = (...p) => box(interior, ...p);

    const shift = buildDashboard({
        h3,
        interior,
        base,
        leather,
        fabric,
        black,
        silver,
        shiny,
        screen1,
        screen2,
    });

    buildDoorPanels(interior, trim, h3);
    const rear = createRearViewMirrors(world, interior, paint, trim);
    bonnet(interior, world, paint, black);
    mergeMeshes(interior);
    shadeLinings(interior);
    scene.environment = windowLight();
    const ambience = 2.08;
    scene.environmentIntensity = ambience;
    const hemi = new T.HemisphereLight(0xe9_f1_ff, 0x34_33_38, 1.048);
    const glowLight = new T.PointLight(0xff_ae_5f, 0, 3.8, 1.438);
    const sunlight = new T.DirectionalLight(0xec_f5_ff, 1.682);
    sunlight.target.position.set(0.13, -0.25, -0.6);
    sunlight.castShadow = world.quality === 2;

    if (sunlight.castShadow) {
        sunlight.shadow.mapSize.set(1024, 1024);

        Object.assign(sunlight.shadow.camera, {
            left: -1,
            right: 1,
            top: 1,
            bottom: -1,
            near: 0.1,
            far: 5.7,
        });

        sunlight.shadow.camera.updateProjectionMatrix();
        sunlight.shadow.normalBias = 0.00133;
        sunlight.shadow.bias = -0.00015;
        sunlight.shadow.radius = 3.87;
    }

    const screenLight = new T.PointLight(h3 ? 0x86_c8_ff : 0xff_96_62, 0.014, 1.32, 1.476);
    screenLight.position.set(0.343, -0.149, -0.532);
    const edgeLight = new T.DirectionalLight(0xd6_e8_ff, 1.752);
    edgeLight.position.set(-0.96, 1.07, -0.275);
    scene.add(glowLight, hemi, screenLight, sunlight, sunlight.target, edgeLight);
    const wipe = buildWindshield(unit, world);
    const sunShade = castDaylight(world, unit, body);
    let lastPanel = -1;
    let lastMap = -1;

    return {
        prepare(lens) {
            lens.prepare(scene, camera);
        },
        render(pose, cam, t, pan, lens, glance = 0) {
            const daylight = 1 - (world.shelter || 0) * 0.82;
            sunlight.intensity = 2.995 * daylight;
            scene.environmentIntensity = ambience * daylight;
            edgeLight.intensity = 1.795 * daylight;
            const s = Math.sin(pose.yaw);
            const c = Math.cos(pose.yaw);
            const from = world.lightOffset;

            sunlight.position
                .set(c * from.x + s * from.z, from.y, c * from.z - s * from.x)
                .setLength(2.634)
                .add(sunlight.target.position);

            rear.update(pose, renderer, t, pan);
            world.moveSky(cam.position);
            // keep instrument and navigation uploads on separate frames while driving
            const first = lastPanel < 0 || t < lastPanel || t - lastPanel > 0.3;

            if (first || (t - lastPanel > 0.044 && lastPanel <= lastMap)) {
                drawInstrumentCluster(screen1.ctx, pose, world, t);
                screen1.map.needsUpdate = true;
                lastPanel = t;
            }

            if (first || (lastPanel > lastMap && lastPanel < t)) {
                drawNavigationDisplay(screen2.ctx, map, pose, world, sound, t);
                screen2.map.needsUpdate = true;
                lastMap = t;
            }

            wipe();
            shift(pose);
            camera.aspect = cam.aspect;
            camera.fov = cam.aspect < 1 ? 82 : 65;
            camera.updateProjectionMatrix();
            camera.rotation.order = 'YXZ';
            const response = world.motion ? 1 : 0.31;

            camera.rotation.set(
                -0.098 - pose.squat * response * 0.32 - glance,
                -pan,
                -pose.roll * 0.51 * response,
            );

            unit.position.x = clamp(pose.turn * 0.015, -0.021, 0.021) * response;

            unit.position.y =
                -0.011 +
                response *
                    (pose.heave * 0.48 + Math.min(0.003, pose.speed * 0.00014) * Math.sin(t * 23));

            wheel.scale.setScalar(h3 ? 0.953 : 0.901);
            wheel.position.set(-0.015, h3 ? -0.242 : -0.278, -0.602);
            wheel.rotation.set(-0.261, 0, getSteeringAngle(pose));
            hands(wheel.rotation.z, t, wheel, true);

            let closest = 34,
                dx = 0,
                dz = 0,
                warm = false;

            for (const lamp of world.uniforms.lampPos.value) {
                const d = Math.hypot(pose.x - lamp.x, pose.z - lamp.z);

                if (!lamp.w || d >= closest) {
                    continue;
                }

                closest = d;
                warm = lamp.w > 0;
                dx = lamp.x - pose.x;
                dz = lamp.z - pose.z;
            }

            glowLight.color.set(warm ? 0xff_b3_5d : 0x9a_ca_ef);

            glowLight.position.set(
                0.13 * (dx * c + dz * s),
                0.49,
                (dz * c - dx * s) * 0.113 - 0.65,
            );

            glowLight.intensity = Math.max(0, 2.75 - closest * 0.221);
            sunShade?.();

            if (lens.driver) {
                lens.driver(scene, camera, unit, wheel);
            } else {
                renderer.autoClear = false;
                renderer.clearDepth();
                renderer.render(scene, camera);
                renderer.autoClear = true;
            }
        },
        dispose() {
            disposeGroup(scene, new Set([...rear.targets, ...trimMaps]));
            sunlight.shadow.dispose();
            rear.dispose();
        },
    };
};
