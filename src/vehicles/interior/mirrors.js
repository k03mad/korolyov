import * as T from 'three';

import {TAU} from '../../core/planar.js';
import {MIRROR_DETAIL, STREET_DETAIL, STREET_MIRROR} from '../../engine/camera/visibility.js';
import {box, surface, tube, basic, standard} from '../../engine/geometry/primitives.js';

const round = (v, e) => Math.sign(v) * Math.abs(v) ** e;

// all three mirrors sample different parts of a single wide rear view
export const createRearViewMirrors = (world, group, paint, kit) => {
    const dark = standard(0x0b_0e_13, 0.243, 0.317);
    const {plastic, tin} = kit;
    const mirrorHeight = world.quality ? 220 : 160;
    const map = new T.WebGLRenderTarget(3 * mirrorHeight, mirrorHeight);
    const camera = new T.PerspectiveCamera(36, 3, 0.162, 2120);
    camera.layers.enable(MIRROR_DETAIL);
    camera.layers.enable(world.quality ? STREET_MIRROR : STREET_DETAIL);
    camera.rotation.order = 'YXZ';

    const unit = (s, center, width, height) => {
        const lens = basic(s ? 0xab_bc_d3 : 0xc2_cb_ce, {map: map.texture});
        const [x, y, z] = center;

        const path = (k, d) =>
            Array.from({length: 41}, (_, i) => {
                const a = (i / 40) * TAU;
                let horizontalScale;

                if (s) {
                    horizontalScale = world.car ? 0.52 : 0.707;
                } else {
                    horizontalScale = 0.328;
                }

                const u = round(Math.cos(a), horizontalScale) * k;
                let verticalScale;

                if (s) {
                    verticalScale = world.car ? 0.58 : 0.742;
                } else {
                    verticalScale = 0.338;
                }

                const v = round(Math.sin(a), verticalScale) * k;

                return [
                    x + u * width * 0.5,
                    y + (v + (s ? (v + 0.66) * u * 0.046 * s : 0)) * height * 0.5,
                    z - u * (s ? -0.39 * s : -0.046) * width * 0.5 + d,
                ];
            });

        surface(group, plastic, [
            path(0.33, -0.055),
            path(0.94, -0.039),
            path(1.11, -0.021),
            path(1.102, -0.007),
            path(1.046, 0.0035),
        ]);

        surface(group, dark, [
            path(1.063, 0.002),
            path(1.014, 0.004),
            path(0.985, -0.002),
            path(0.93, -0.016),
        ]);

        const face = surface(group, lens, [path(1, 0), path(0.51, 0.0008), path(0, 0.0013)]);
        const {position, uv} = face.geometry.attributes;

        for (let i = 0; i < position.count; i++) {
            const u = 0.5 - (position.getX(i) - x) / width;
            const v = 0.5 + (position.getY(i) - y) / height;

            if (s) {
                uv.setXY(i, (s < 0 ? 0.58 : 0.001) + u * 0.419, 0.13 + 0.74 * v);
            } else {
                uv.setXY(i, 0.231 + u * 0.538, 0.258 + 0.492 * v);
            }
        }

        if (s) {
            const cover = paint.clone();
            cover.metalness = 0.45;
            cover.roughness = 0.327;

            surface(group, world.car ? cover : dark, [
                path(0.58, -0.06),
                path(1.087, -0.048),
                path(1.156, -0.024),
                path(1.106, -0.016),
            ]);

            tube(
                group,
                dark,
                [
                    [x - s * 0.048, y - 0.033, z - 0.028],
                    [x - s * 0.074, y - 0.069, z - 0.047],
                    [x - s * 0.151, y - 0.118, z - 0.074],
                ],
                0.017,
                8,
            );

            for (let j = 0; j < 4; j++) {
                const px = x + s * (0.033 + 0.007 * j),
                    py = y - 0.021;

                tube(
                    group,
                    tin,
                    [
                        [px, py, z + 0.016],
                        [px - s * 0.004, py + 0.01, z + 0.014],
                    ],
                    0.00074,
                    4,
                );
            }
        } else {
            box(group, dark, x, y + 0.069, z - 0.044, 0.019, 0.081, 0.017, 0.007);

            tube(
                group,
                dark,
                [
                    [x, y + 0.055, z - 0.02],
                    [x, y + 0.054, z - 0.041],
                    [x, y + 0.119, z - 0.058],
                ],
                0.011,
            );

            box(group, dark, x, y - 0.048, z - 0.008, 0.049, 0.015, 0.022, 0.005);
            box(group, basic(0x74_c9_99), x + 0.079, y - 0.039, z + 0.001, 0.004, 0.0015, 0.004);
            tube(group, tin, path(1.029, 0.001), 0.00047);
        }
    };

    unit(0, [0.344, world.car ? 0.326 : 0.312, -0.689], 0.253, 0.075);
    unit(-1, [-0.579, -0.039, -0.682], 0.163, world.car ? 0.094 : 0.083);
    unit(1, [1.247, -0.034, -0.687], 0.188, 0.104);

    let last = -Infinity;

    return {
        texture: map.texture,
        update(pose, renderer, t) {
            const interval = (pose.speed < 0.073 ? 1 / 10 : 1 / 30) - 0.001;

            if (!world.cut && t >= last && t - last < interval) {
                return;
            }

            const offset = 1.961;

            camera.position.set(
                pose.x - Math.sin(pose.yaw) * offset,
                pose.y + 1.415 - offset * Math.sin(pose.pitch),
                pose.z + Math.cos(pose.yaw) * offset,
            );

            camera.rotation.set(-pose.pitch - 0.027, Math.PI - pose.yaw, -pose.bank);
            camera.updateMatrixWorld();
            world.moveSky(camera.position);
            const target = renderer.getRenderTarget();
            const shadows = renderer.shadowMap.autoUpdate;
            renderer.shadowMap.autoUpdate = false;
            renderer.setRenderTarget(map);
            renderer.render(world.scene, camera);
            renderer.setRenderTarget(target);
            renderer.shadowMap.autoUpdate = shadows;
            last = t;
        },
        dispose() {
            map.dispose();
        },
    };
};
