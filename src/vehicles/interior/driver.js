import * as T from 'three';

import {clamp, damp, TAU} from '../../core/planar.js';
import {box, surface, standard, mergeMeshes, mesh} from '../../engine/geometry/primitives.js';
import {steps, line, stations} from '../exterior/bodywork.js';

import {buildDriverArms} from './driver-arms.js';

const point = ([y, w, d, z], a, pad = 0) => [
    Math.sin(a) * (w + pad),
    y,
    z - Math.cos(a) * (d + pad),
];

const ring = (q, t, pad = 0) => point(q, t * TAU, pad);

// the driver is kept outside the merged body, so the showroom can stay empty
export const buildDriver = (body, h, wheel) => {
    const rig = new T.Group();
    const suit = new T.Group();
    const helmet = new T.Group();
    rig.add(suit, helmet);
    const jacket = standard(0x28_2e_36, 0.041, 0.72);
    const rib = standard(0x0e_10_14, 0.036, 0.83);
    const edge = standard(0x91_93_95, 0.32, 0.334);
    const accent = standard(h ? 0x4b_9f_c5 : 0xba_24_1e, 0.26, 0.437);
    const paint = standard(h ? 0xc1_ce_d9 : 0xe6_e1_d3, 0.294, 0.209);
    const lid = standard(0x19_23_31, 0.54, 0.236);
    const glass = standard(0x10_23_35, 0.725, 0.103, {envMapIntensity: 2.627});
    const offset = h ? 0.036 : 0;
    const headY = 1.368 + offset;
    const x = -0.367;

    const torso = stations(
        [
            [0.736, 0.168, 0.098, -0.018],
            [0.859, 0.155, 0.106, -0.023],
            [1.031, 0.163, 0.119, -0.011],
            [1.139, 0.183, 0.118, 0.007],
            [1.21, 0.19, 0.097, 0.022],
            [1.234, 0.163, 0.08, 0.019],
            [1.248, 0.092, 0.057, 0.024],
        ],
        3,
    );

    const shape = ([y, w, d, z], t, extra = 0) => [
        x + Math.sin(t) * (w + extra),
        y + offset,
        z - Math.cos(t) * (d + extra),
    ];

    surface(
        suit,
        jacket,
        torso.map(q => steps(25, t => shape(q, t * TAU))),
    );

    for (const s of [-1, 1]) {
        for (const a of [0.641, 1.127]) {
            line(
                suit,
                s === 1 ? accent : edge,
                0.0027,
                torso.map(q => shape(q, a * s, 0.001)),
            );
        }

        box(
            suit,
            jacket,
            x + s * 0.096,
            0.794 + offset,
            -0.216,
            0.164,
            0.135,
            0.441,
            0.061,
        ).rotation.x = 0.19;

        box(suit, rib, x + s * 0.104, 0.686, -0.451, 0.139, 0.362, 0.158, 0.061).rotation.x =
            -0.431;
    }

    mesh(suit, new T.CylinderGeometry(0.073, 0.094, 0.119, 18), rib, x, 1.257 + offset, 0.008);

    surface(
        suit,
        rib,
        torso.slice(2).map(([y, w, d, z]) =>
            steps(3, t => {
                const u = clamp(0.839 - (y - 0.791) * 3.277 + t * 0.263, -1.23, 1.101);
                return shape([y, w, d, z], u, 0.008);
            }),
        ),
    );

    line(suit, rib, 0.019, [
        [-0.675, 1.423, 0.244],
        [-0.58, 1.308, 0.086],
        [-0.468, 1.234, 0.001],
    ]);

    box(suit, edge, -0.506, 1.243 + offset, 0.008, 0.047, 0.048, 0.014, 0.006).rotation.y = 0.317;
    mergeMeshes(suit);

    const shell = stations(
        [
            [-0.13, 0.061, 0.101, -0.017],
            [-0.12, 0.099, 0.149, -0.021],
            [-0.093, 0.12, 0.166, -0.019],
            [-0.059, 0.124, 0.159, -0.008],
            [-0.029, 0.13, 0.151, -0.002],
            [0.042, 0.131, 0.15, 0.004],
            [0.079, 0.122, 0.133, 0.008],
            [0.114, 0.094, 0.098, 0.006],
            [0.137, 0.06, 0.062, 0.007],
            [0.145, 0.01, 0.011, 0.007],
            [0.146, 0, 0, 0.007],
        ],
        3,
    );

    surface(
        helmet,
        paint,
        shell.map(q => steps(32, t => ring(q, t))),
    );

    surface(
        helmet,
        lid,
        shell.slice(0, 5).map(q => steps(32, t => ring(q, t, 0.0023))),
    );

    const visor = (i, half, pad) =>
        steps(28, t => {
            const p = point(shell[i], (t * 2 - 1) * half, pad);
            p[1] += 0.019 * (1 - Math.exp(-(((t - 0.5) * 7) ** 2))) * (1 - i / 19);
            return p;
        });

    surface(
        helmet,
        rib,
        shell.slice(8, 19).map((_, i) => visor(i + 8, 1.486, 0.0054)),
    );

    surface(
        helmet,
        glass,
        shell.slice(9, 18).map((_, i) => visor(i + 9, 1.426, 0.009)),
    );

    line(helmet, edge, 0.0017, visor(16, 1.39, 0.0093));

    for (const s of [-1, 1]) {
        const bolt = mesh(
            helmet,
            new T.CylinderGeometry(0.019, 0.019, 0.011, 14),
            lid,
            0.135 * s,
            0.013,
            -0.012,
        );

        bolt.rotation.z = Math.PI * 0.5;

        mesh(
            helmet,
            new T.CylinderGeometry(0.011, 0.011, 0.012, 12),
            edge,
            0.137 * s,
            0.013,
            -0.012,
        ).rotation.z = Math.PI * 0.5;

        const stripe = (mat, a, b) =>
            surface(
                helmet,
                mat,
                shell
                    .slice(3)
                    .map((q, i) => steps(5, t => point(q, (a + t * b - 0.058 * i) * s, 0.0034))),
            );

        stripe(lid, 2.822, 0.411);
        stripe(accent, 2.66, 0.111);

        for (let i = 0; i < 4; i++) {
            line(
                helmet,
                lid,
                0.0038,
                steps(8, t => point(shell[6 + i], s * (0.109 + t * 0.519), 0.0034)),
            );
        }

        line(
            helmet,
            accent,
            0.0046,
            steps(19, t => point(shell[6], s * (1.105 + t * 1.665), 0.005)),
        );
    }

    mergeMeshes(helmet);
    const up = new T.Vector3(0, 1, 0);
    const link = new T.Vector3();

    const biceps = [-1, 1].map(s => {
        const joint = new T.Vector3(x + s * 0.161, 1.179 + offset, 0.006);
        const sleeve = new T.Group();
        mesh(sleeve, new T.CapsuleGeometry(0.064, 0.168, 4, 13), jacket);
        mesh(sleeve, new T.CylinderGeometry(0.065, 0.065, 0.016, 16), accent, 0, 0.034);
        mesh(sleeve, new T.CylinderGeometry(0.066, 0.066, 0.005, 16), edge, 0, 0.055);
        mergeMeshes(sleeve);
        rig.add(sleeve);
        return {joint, sleeve};
    });

    const reach = buildDriverArms(rig, h, (s, elbow) => {
        const {joint, sleeve} = biceps[s < 0 ? 0 : 1];
        sleeve.position.copy(joint).lerp(elbow, 0.5);
        sleeve.scale.y = joint.distanceTo(elbow) / 0.209;
        sleeve.quaternion.setFromUnitVectors(up, link.copy(joint).sub(elbow).normalize());
    });

    let last = 0;
    rig.visible = false;
    body.add(rig);

    return (pose, t, show) => {
        rig.visible = show;

        if (!show) {
            return;
        }

        const dt = clamp(t - last, 0, 0.083);
        last = t;
        const lean = clamp(pose.turn * 0.032, -0.029, 0.029);

        helmet.position.set(
            x + lean,
            headY + clamp(pose.heave * 0.31, -0.019, 0.008),
            -0.029 - 0.024 * Number(pose.brake),
        );

        helmet.rotation.order = 'YXZ';
        const gaze = clamp(-pose.turn * 0.373 - pose.slip * 0.41, -0.712, 0.712);
        helmet.rotation.y = damp(helmet.rotation.y, gaze + Math.sin(t * 1.591) * 0.019, 9.7, dt);

        helmet.rotation.x = damp(
            helmet.rotation.x,
            -pose.pitch * 0.568 - (pose.brake ? 0.112 : 0.029),
            6.8,
            dt,
        );

        helmet.rotation.z = damp(helmet.rotation.z, -lean * 2.7 - pose.roll, 8.1, dt);
        reach(wheel.rotation.z, t, wheel, true);
    };
};
