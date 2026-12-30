import * as T from 'three';

import {MIRROR_DETAIL} from '../../../engine/camera/visibility.js';
import {getTyreContact} from '../../../engine/effects/driving.js';
import {createGeometryBuilder} from '../../../engine/geometry/assembly.js';
import {standard, basic, createCanvasTexture, mesh} from '../../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../../engine/lighting/materials.js';
import {applyVehicleFinish} from '../../../engine/materials/vehicle-paint.js';

import {axles, RUBBER, DROP, buildPrioraBody} from './body.js';
import {buildPrioraLights} from './lights.js';

const {PI} = Math;

const mark = name => {
    const map = createCanvasTexture(270, 52, (ctx, w) => {
        ctx.fillStyle = '#eeeeed';
        ctx.font = 'italic bold 46px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(name, w * 0.5, 42, w - 4);
    });

    return standard(0xd3_d5_d9, 0.51, 0.271, {map, alphaTest: 0.49});
};

const tag = () => {
    const map = createCanvasTexture(520, 112, (ctx, w, h) => {
        ctx.fillStyle = '#17171c';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#f8f8f7';
        ctx.fillRect(5, 5, w - 10, h - 10);
        ctx.fillStyle = '#11151b';
        ctx.font = 'bold 76px Arial';
        ctx.fillText('М', 11, 88);
        ctx.fillText('КО', 253, 88, 113);
        ctx.font = 'bold 94px Arial';
        ctx.fillText('217', 84, 89, 158);
        ctx.fillRect(382, 0, 4, h);
        ctx.font = 'bold 67px Arial';
        ctx.fillText('50', 412, 65);
        ctx.font = 'bold 28px Arial';
        ctx.fillText('RUS', 397, 97);
        ctx.fillStyle = '#12469e';
        ctx.fillRect(460, 84, 38, 7);
        ctx.fillStyle = '#bc1b28';
        ctx.fillRect(460, 91, 38, 7);
    });

    return standard(0xff_ff_ff, 0.083, 0.392, {map});
};

const tyre = (parent, materials) => {
    const builder = createGeometryBuilder(parent);

    const ring = (mat, col, section) => {
        builder.skin(
            mat,
            col,
            section.map(([x, r]) => {
                const row = [];

                for (let j = 0; j <= 32; j++) {
                    const a = (PI * j) / 16;
                    row.push([x, Math.cos(a) * r, Math.sin(a) * r]);
                }

                return row;
            }),
        );
    };

    ring(materials.trim, 0x19_19_1b, [
        [-0.094, 0.203],
        [-0.099, 0.257],
        [-0.087, 0.282],
        [-0.074, RUBBER],
        [0.069, RUBBER],
        [0.089, 0.284],
        [0.097, 0.261],
        [0.098, 0.239],
        [0.089, 0.211],
    ]);

    ring(materials.alloy, 0x44_46_51, [
        [0.089, 0.217],
        [0.097, 0.206],
        [0.089, 0.188],
        [-0.099, 0.189],
        [-0.094, 0.209],
    ]);

    ring(materials.alloy, 0xac_af_b7, [
        [0.094, 0.215],
        [0.1, 0.211],
        [0.1, 0.207],
        [0.096, 0.199],
    ]);

    ring(materials.trim, 0x27_27_2c, [
        [0.096, 0.253],
        [0.099, 0.25],
        [0.098, 0.242],
    ]);

    builder.pose(
        0,
        0,
        0,
        0,
        () => {
            builder.drum(materials.alloy, 0x65_66_71, 0, 0.052, 0, 0.142, 0.019, 0.142, 26);
            builder.drum(materials.trim, 0x17_18_1a, 0, 0.074, 0, 0.061, 0.035, 0.061, 18);
            builder.drum(materials.alloy, 0x86_89_93, 0, 0.083, 0, 0.061, 0.031, 0.061, 14);
            builder.drum(materials.trim, 0x17_18_1c, 0, 0.103, 0, 0.031, 0.01, 0.031, 18);
        },
        1,
        0,
        -PI * 0.5,
    );

    for (let i = 0; i < 8; i++) {
        builder.pose(
            0,
            0,
            0,
            0,
            () => {
                builder.rod(
                    materials.alloy,
                    0xd1_d2_d3,
                    [0.082, 0.041, 0.002],
                    [0.098, 0.198, 0.043],
                    0.025,
                    0.036,
                    5,
                );

                builder.rod(
                    materials.alloy,
                    0x9c_a0_a3,
                    [0.086, 0.072, 0.013],
                    [0.098, 0.197, -0.009],
                    0.013,
                    0.018,
                    5,
                );

                builder.rod(
                    materials.trim,
                    0x0b_0d_10,
                    [0.062, 0.116, 0.021],
                    [0.068, 0.116, 0.021],
                    0.008,
                    0.008,
                    5,
                );

                if (i % 2 === 0) {
                    builder.rod(
                        materials.trim,
                        0x24_24_27,
                        [0.096, 0.044, 0.003],
                        [0.101, 0.044, 0.003],
                        0.015,
                        0.015,
                        6,
                    );
                }
            },
            1,
            (2 * PI * i) / 8,
        );
    }

    builder.finish();

    parent.traverse(node => {
        node.castShadow = false;
        node.layers.set(MIRROR_DETAIL);
    });
};

export const buildPriora = world => {
    const parent = new T.Group();
    world.decor.add(parent);

    const coat = new T.MeshPhysicalMaterial({
        color: 0xff_ff_ff,
        clearcoat: 0.476,
        clearcoatRoughness: 0.134,
        metalness: 0.29,
        roughness: 0.248,
        side: T.DoubleSide,
        envMapIntensity: 0.864,
        vertexColors: true,
    });

    const materials = {
        bodywork: applyCityLighting(world, coat, 'priora'),
        glass: standard(0xff_ff_ff, 0.304, 0.106, {vertexColors: true, envMapIntensity: 0.652}),
        alloy: standard(0xff_ff_ff, 0.631, 0.274, {vertexColors: true, envMapIntensity: 1.06}),
        trim: standard(0xff_ff_ff, 0.117, 0.554, {vertexColors: true}),
        front: basic(0xff_ff_ff, {vertexColors: true}),
        fog: basic(0xff_ff_ff, {vertexColors: true}),
        lens: standard(0xff_ff_ff, 0.537, 0.131, {
            vertexColors: true,
            transparent: true,
            opacity: 0.247,
            depthWrite: false,
        }),
        tail: standard(0xff_ff_ff, 0.34, 0.199, {vertexColors: true, emissive: 0x37_05_07}),
        stop: standard(0xff_ff_ff, 0.27, 0.198, {vertexColors: true}),
        plate: tag(),
        names: [mark('LADA'), mark('PRIORA')],
    };

    applyVehicleFinish(world, materials.bodywork);
    applyVehicleFinish(world, materials.glass, true);
    materials.front.color.setRGB(4.321, 4.676, 5.044);
    materials.fog.color.setRGB(3.21, 3.98, 3.66);
    materials.lens.forceSinglePass = true;
    materials.trim.userData.shadow = false;
    materials.alloy.userData.shadow = false;
    const body = new T.Group();
    parent.add(body);
    const p = createGeometryBuilder(body);
    buildPrioraBody(p, materials);
    buildPrioraLights(p, materials);
    p.finish();
    const wheel = new T.Group();
    tyre(wheel, materials);
    const wheels = [];

    for (const z of axles) {
        for (const side of [-1, 1]) {
            const hub = new T.Group(),
                rim = wheel.clone();

            const inset = z < 0 ? 0.705 : 0.69;
            parent.add(hub);
            hub.add(rim);
            hub.position.set(inset * side, RUBBER, z);
            hub.rotation.y = side < 0 ? PI : 0;
            wheels.push({hub, rim, side, z});
        }
    }

    const shade = basic(0xff_ff_ff, {
        map: getTyreContact(1.265),
        transparent: true,
        depthWrite: false,
        opacity: 0.95,
    });

    const floor = mesh(
        parent,
        new T.PlaneGeometry(3.02, 5.92).rotateX(-PI * 0.5),
        shade,
        0,
        0.039,
        -0.069,
    );

    floor.renderOrder = 3;

    const add = (car, d2) => {
        if (d2 > 326 ** 2) {
            return;
        }

        parent.visible = true;
        parent.position.set(car.x, car.y ?? 0, car.z);
        parent.rotation.set(car.slope || 0, -car.a, 0, 'YXZ');
        materials.stop.emissive.setRGB(car.braking ? 3.907 : 0.279, 0.011, 0.004);
        body.position.y = -DROP + (car.braking ? 0.003 : 0);
        body.rotation.x = car.braking && car.speed > 2 ? -0.009 : 0;
        body.rotation.z = car.lean;

        for (const {hub, rim, side, z} of wheels) {
            hub.rotation.y = (side < 0 ? PI : 0) - (z < 0 ? car.steer : 0);
            rim.rotation.x = -(car.spin || 0) * side;
        }
    };

    return {
        add,
        begin() {
            parent.visible = false;
        },
    };
};
