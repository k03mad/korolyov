import * as T from 'three';

import {MIRROR_DETAIL} from '../../engine/camera/visibility.js';
import {getTyreContact} from '../../engine/effects/driving.js';
import {createGeometryBuilder} from '../../engine/geometry/assembly.js';
import {basic, mesh, createCanvasTexture, standard} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';
import {applyVehicleFinish} from '../../engine/materials/vehicle-paint.js';
import {axle, buildVestaShell} from '../vehicles/vesta/body.js';
import {buildVestaTrim} from '../vehicles/vesta/trim.js';

const {PI} = Math;

const livery = mobile => {
    const lettering = (ctx, w, h, pps = false) => {
        ctx.clearRect(0, 0, w, h);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#f8fafc';
        ctx.font = '900 italic 202px Arial';
        ctx.fillText('ПОЛИЦИЯ', w * 0.5, 193, 991);
        ctx.font = 'bold 146px Arial';
        ctx.fillStyle = '#90969c';
        ctx.fillText('L     A     D     A', w * 0.5, 425, 910);
        ctx.font = '900 252px Arial';
        ctx.fillStyle = '#134399';
        ctx.fillText(pps ? 'ППС' : 'ДПС', 711, 723, 579);
        ctx.fillStyle = '#131b28';
        ctx.fillRect(0, 832, w, 192);
        ctx.fillStyle = '#0c53a1';
        ctx.fillRect(9, 841, w - 18, 174);
        ctx.fillStyle = 'white';
        ctx.font = 'bold 129px Arial';
        ctx.fillText('А', 102, 987);
        ctx.font = 'bold 165px Arial';
        let text;

        if (pps) {
            text = '4218';
        } else {
            text = mobile ? '6107' : '3187';
        }

        ctx.fillText(text, 467, 990, 518);
        ctx.fillRect(746, 841, 6, 174);
        ctx.font = 'bold 122px Arial';
        ctx.fillText('50', 874, 948);
        ctx.font = 'bold 51px Arial';
        ctx.fillText('RUS', 874, 1003);
        ctx.save();
        ctx.translate(184, 654);
        ctx.scale(0.77, 0.77);
        ctx.fillStyle = '#ac7928';
        ctx.beginPath();

        for (let i = 0; i < 32; i++) {
            const a = (i * PI) / 16;
            let r;

            if (i % 2) {
                r = 70;
            } else {
                r = i % 8 ? 121 : 178;
            }

            ctx.lineTo(r * Math.sin(a), r * Math.cos(a));
        }

        ctx.closePath();
        ctx.fill();

        for (let i = 0; i < 8; i++) {
            ctx.fillStyle = '#eeda81';
            ctx.fillRect(-6, 28, 12, i % 2 ? 85 : 121);
            ctx.rotate(PI / 4);
        }

        ctx.fillStyle = '#e9cf79';
        ctx.beginPath();
        ctx.arc(0, 0, 66, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#122e68';
        ctx.beginPath();
        ctx.arc(0, 0, 55, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#e89136';
        ctx.fillRect(-37, -31, 74, 63);
        ctx.fillStyle = '#bf2234';
        ctx.fillRect(-30, -25, 60, 51);
        ctx.fillStyle = '#f6ecda';
        ctx.font = 'bold 41px Arial';
        ctx.fillText('М', 0, 17);
        ctx.restore();
    };

    const map = createCanvasTexture(1024, 1024, lettering);
    const mat = standard(0xff_ff_ff, 0.144, 0.45, {map, alphaTest: 0.395});
    let last = false;

    mat.select = pps => {
        if (last === pps) {
            return;
        }

        lettering(map.image.getContext('2d'), 1024, 1024, pps);
        map.needsUpdate = true;
        last = pps;
    };

    return mat;
};

const steel = (parent, materials) => {
    const builder = createGeometryBuilder(parent);

    const rim = (mat, color, rings) => {
        builder.skin(
            mat,
            color,
            rings.map(([x, r]) =>
                Array.from({length: 31}, (_, i) => [
                    x,
                    r * Math.sin((i * PI) / 15),
                    r * Math.cos((i * PI) / 15),
                ]),
            ),
        );
    };

    rim(materials.trim, 0x1d_1e_20, [
        [-0.091, 0.192],
        [-0.098, 0.264],
        [-0.089, 0.306],
        [-0.067, 0.314],
        [0.071, 0.314],
        [0.091, 0.304],
        [0.099, 0.266],
        [0.093, 0.204],
        [0.087, 0.194],
    ]);

    rim(materials.trim, 0x2a_29_2c, [
        [0.096, 0.222],
        [0.1, 0.264],
        [0.1, 0.271],
        [0.098, 0.273],
    ]);

    rim(materials.chrome, 0x3c_40_47, [
        [-0.097, 0.187],
        [0.096, 0.187],
        [0.103, 0.199],
        [0.104, 0.208],
        [0.096, 0.212],
    ]);

    rim(materials.chrome, 0x32_35_3a, [
        [0.101, 0],
        [0.105, 0.05],
        [0.101, 0.113],
        [0.092, 0.133],
        [0.053, 0.168],
        [0.069, 0.191],
        [0.105, 0.194],
    ]);

    builder.pose(
        0,
        0,
        0,
        0,
        () => {
            builder.drum(materials.trim, 0x10_12_17, 0, 0.112, 0, 0.047, 0.03, 0.046, 16);
            builder.drum(materials.chrome, 0x77_7a_7e, 0, 0.128, 0, 0.022, 0.006, 0.02, 10);
        },
        1,
        0,
        -PI * 0.5,
    );

    for (let i = 0; i < 16; i++) {
        const s = Math.sin((i * PI) / 8);
        const c = Math.cos((i * PI) / 8);

        builder.orb(
            materials.trim,
            0x0b_0c_0e,
            0.075,
            s * 0.153,
            c * 0.153,
            0.014,
            0.017,
            0.017,
            7,
        );

        if (i % 4 === 0) {
            builder.rod(
                materials.chrome,
                0x8c_90_93,
                [0.091, 0.072 * s, 0.072 * c],
                [0.119, 0.072 * s, 0.072 * c],
                0.023,
                0.022,
                6,
            );

            builder.orb(
                materials.chrome,
                0xb5_b7_bc,
                0.121,
                0.072 * s,
                0.072 * c,
                0.006,
                0.011,
                0.011,
                6,
            );
        }
    }

    builder.finish();

    parent.traverse(node => {
        node.castShadow = false;
        node.layers.set(MIRROR_DETAIL);
    });
};

// alternating rotating beacons. Ground spill and the lens share the same phase
export const pulse = t => Math.sin(t * 9.163 + 0.394);

export const buildPatrolCar = (world, mobile = false) => {
    const root = new T.Group();
    world.decor.add(root);

    const coat = new T.MeshPhysicalMaterial({
        color: 0xff_ff_ff,
        clearcoat: 0.327,
        clearcoatRoughness: 0.187,
        roughness: 0.292,
        metalness: 0.206,
        side: T.DoubleSide,
        envMapIntensity: 0.864,
        vertexColors: true,
    });

    const materials = {
        paint: applyVehicleFinish(world, applyCityLighting(world, coat, 'patrol')),
        trim: standard(0xff_ff_ff, 0.125, 0.536, {vertexColors: true}),
        chrome: standard(0xff_ff_ff, 0.594, 0.312, {vertexColors: true}),
        glass: applyVehicleFinish(
            world,
            standard(0xff_ff_ff, 0.256, 0.142, {vertexColors: true}),
            true,
        ),
        lens: standard(0xff_ff_ff, 0.137, 0.116, {
            vertexColors: true,
            transparent: true,
            opacity: 0.294,
            depthWrite: false,
        }),
        marks: livery(mobile),
        bulbs: basic(0xff_ff_ff, {vertexColors: true}),
        blue: basic(0xff_ff_ff),
        flash: basic(0xff_ff_ff),
        red: standard(0xff_ff_ff, 0.314, 0.194, {vertexColors: true, emissive: 0x41_0a_0a}),
    };

    materials.bulbs.color.setRGB(4.09, 3.988, 3.804);
    materials.lens.forceSinglePass = true;
    materials.trim.userData.shadow = false;
    materials.chrome.userData.shadow = false;
    materials.marks.userData.shadow = false;
    const p = createGeometryBuilder(root);
    buildVestaShell(p, materials);
    buildVestaTrim(p, materials);
    p.finish();

    const hub = new T.Group(),
        wheels = [];

    steel(hub, materials);

    for (const z of axle) {
        for (const s of [-1, 1]) {
            const rim = hub.clone();
            rim.position.set(0.755 * s, 0.314, z);
            rim.rotation.order = 'YXZ';
            rim.rotation.y = s < 0 ? PI : 0;
            wheels.push({s, rim, front: z < 0});
            root.add(rim);
        }
    }

    const shade = basic(0xff_ff_ff, {
        map: getTyreContact(1.34),
        transparent: true,
        depthWrite: false,
        opacity: 0.947,
    });

    const floor = mesh(
        root,
        new T.PlaneGeometry(3.128, 6.077).rotateX(-PI * 0.5),
        shade,
        0,
        0.037,
        0,
    );

    floor.renderOrder = 3;

    return {
        begin() {
            root.visible = false;
        },
        add(car, d, t) {
            if (d > 323 ** 2) {
                return;
            }

            root.visible = true;
            root.position.set(car.x, car.y ?? 0, car.z);
            root.rotation.set(car.slope || 0, -car.a, car.lean || 0, 'YXZ');
            const pps = car.kind === 11;
            materials.marks.select(pps);
            materials.paint.color.setScalar(pps ? 0.687 : 1);
            const a = pulse(t);

            const blue = Math.max(0, a) ** 2,
                red = Math.max(0, -a) ** 2;

            materials.blue.color.setRGB(
                0.016 + 0.335 * blue,
                0.049 + 2.614 * blue,
                0.479 + 14.84 * blue,
            );

            if (pps) {
                materials.flash.color.setRGB(
                    0.016 + 0.335 * red,
                    0.049 + 2.614 * red,
                    0.479 + 14.84 * red,
                );
            } else {
                materials.flash.color.setRGB(
                    0.469 + 11.826 * red,
                    0.012 + 0.302 * red,
                    0.018 + 0.08 * red,
                );
            }

            materials.red.emissive.setRGB(car.braking ? 3.281 : 0.186, 0.017, 0.009);

            for (const {rim, s, front} of wheels) {
                rim.rotation.x = -(car.spin || 0) * s;

                if (front) {
                    rim.rotation.y = (s < 0 ? PI : 0) - (car.steer || 0);
                }
            }
        },
    };
};
