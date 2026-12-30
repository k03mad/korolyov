import * as T from 'three';

import {TAU} from '../../core/planar.js';
import {
    MIRROR_DETAIL,
    REFLECTION_INTERVAL,
    STREET_DETAIL,
    STREET_MIRROR,
} from '../../engine/camera/visibility.js';
import {box, surface, tube, basic, standard} from '../../engine/geometry/primitives.js';

const round = (v, e) => Math.sign(v) * Math.abs(v) ** e;

// the broad rear camera covers both blind spots on smaller GPUs
export const createRearViewMirrors = (world, group, paint, kit) => {
    const isHigh = world.quality === 1;
    const isUltra = world.quality === 2;
    const dark = standard(0x0b_0e_13, 0.243, 0.317);
    const {plastic, tin} = kit;
    const views = [];

    const view = (s, width, height, fov) => {
        const map = new T.WebGLRenderTarget(width, height);
        const camera = new T.PerspectiveCamera(fov, width / height, 0.162, 2120);
        camera.layers.enable(MIRROR_DETAIL);
        camera.layers.enable(world.quality ? STREET_MIRROR : STREET_DETAIL);
        const v = {map, camera, s, stamp: -1};
        views.push(v);
        return v;
    };

    const main = isUltra
        ? view(0, 512, 164, 22)
        : view(0, world.quality ? 660 : 480, world.quality ? 220 : 160, 36);

    const unit = (s, center, width, height) => {
        const target = isUltra && s ? view(s, 307, 182, 32) : main;
        const lens = basic(s ? 0xab_bc_d3 : 0xc2_cb_ce, {map: target.map.texture});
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

            if (isUltra) {
                uv.setXY(i, u, v);
            } else if (s) {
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
    let frame = 0;

    return {
        targets: views.map(v => v.map.texture),
        update(pose, renderer, t, pan) {
            const old = renderer.shadowMap.autoUpdate;
            renderer.shadowMap.autoUpdate = false;
            const si = Math.sin(pose.yaw);
            const co = Math.cos(pose.yaw);
            const target = renderer.getRenderTarget();

            for (const current of views) {
                const {camera, map, s} = current;
                let index;

                if (s < 0) {
                    index = 1;
                } else {
                    index = s > 0 ? 2 : 0;
                }

                const age = t - current.stamp;

                if (age >= 0 && age < 0.3 && !(isHigh && world.cut)) {
                    if (s === 1 && pan < 0.31) {
                        continue;
                    }

                    if (s && frame % 2 !== index % 2) {
                        continue;
                    }

                    if (!s && !world.quality && frame % 2 === 1) {
                        continue;
                    }

                    if (isHigh && age < REFLECTION_INTERVAL) {
                        continue;
                    }

                    if (pose.speed < 0.073 && age < 0.059) {
                        continue;
                    }
                }

                const offset = s ? -0.6 : 1.961;

                camera.position.set(
                    pose.x - si * offset + 1.062 * s * co,
                    pose.y + (s ? 1.262 : 1.415) - offset * Math.sin(pose.pitch),
                    pose.z + co * offset + 1.062 * s * si,
                );

                camera.rotation.order = 'YXZ';

                camera.rotation.set(
                    -pose.pitch - (s ? 0.057 : 0.027),
                    Math.PI - pose.yaw + s * 0.262,
                    -pose.bank,
                );

                camera.updateMatrixWorld();
                world.moveSky(camera.position);
                renderer.setRenderTarget(map);
                renderer.render(world.scene, camera);
                current.stamp = t;
            }

            frame++;
            renderer.shadowMap.autoUpdate = old;
            renderer.setRenderTarget(target);
        },
        dispose() {
            for (const v of views) {
                v.map.dispose();
            }
        },
    };
};
