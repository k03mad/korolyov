import * as T from 'three';

import {TAU, mix, clamp} from '../../core/planar.js';
import {box, surface, standard, mergeMeshes} from '../../engine/geometry/primitives.js';
import {line, steps, stations, ease} from '../exterior/bodywork.js';

import {buildDrivingGlove} from './driving-glove.js';
import {stitched, textile} from './fabrics.js';
import {getGripRadius as rim} from './steering-wheel.js';

const vec = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);

const point = ([z, r], a, extra = 0) => {
    const l = clamp(20 * (z - 0.033), 0, 1) * clamp(10 * (0.242 - z), 0, 1);

    const fold =
        l *
        (0.0028 * Math.sin(3 * a + z * 79) +
            0.0018 * Math.cos(8 * a + z * 56) +
            0.0012 * Math.cos(a * 2 - z * 103));

    const offset = l * 0.009 * Math.cos(2.4 * a + z * 43);

    return [Math.cos(a) * (r + extra + fold), Math.sin(a) * (0.92 * r + extra + fold), z + offset];
};

const jacket = (kit, full) => {
    const sleeve = new T.Group();
    const {knit, suede, thread, hide, tip, coat, ivory, seam} = kit;

    const path = [
        [-0.024, 0.027],
        [-0.016, 0.031],
        [-0.008, 0.034],
        [0.009, 0.034],
        [0.018, 0.034],
        [0.023, 0.035],
        [0.03, 0.037],
        [0.041, 0.039],
        [0.047, 0.042],
        [0.054, 0.043],
        [0.064, 0.041],
        [0.073, 0.047],
        [0.08, 0.049],
        [0.09, 0.046],
        [0.097, 0.05],
        [0.107, 0.051],
        [0.116, 0.048],
        [0.128, 0.053],
        [0.152, 0.055],
        [0.187, 0.056],
        [0.24, 0.06],
        [0.32, 0.066],
        [0.397, 0.062],
    ];

    const rows = full ? stations(path, 2) : path;

    const shell = rows.map(q => steps(full ? 24 : 12, t => point(q, t * TAU)));
    const idx = full ? 2 : 1;
    surface(sleeve, knit, shell.slice(0, 6 * idx + 1));
    surface(sleeve, hide, shell.slice(6 * idx, 8 * idx + 1));
    surface(sleeve, coat, shell.slice(8 * idx));
    const piping = (which, m, d = 0.0012) => line(sleeve, m, d, shell[which * idx], 6);
    piping(1, seam);
    piping(2, thread, 0.0008);
    piping(7, ivory, 0.00151);
    piping(8, tip, 0.002);

    if (full) {
        for (let i = 3; i < 11; i++) {
            line(sleeve, seam, 0.00066, shell[i], 4);
        }

        for (const a of [0.764, 2.378, 4.914]) {
            const near = rows.slice(17);
            const part = near.map(q => steps(6, t => point(q, a + t * 0.385, 0.001)));
            surface(sleeve, suede, part);

            line(
                sleeve,
                thread,
                0.00075,
                part.map(r => r[0]),
                4,
            );

            line(
                sleeve,
                seam,
                0.00087,
                part.map(r => r.at(-1)),
                4,
            );
        }
    }

    mergeMeshes(sleeve);
    return sleeve;
};

// the knees, boots and elbows enter view when the driver looks down or sideways
const lap = (unit, kit) => {
    const rig = new T.Group();
    const {coat, thread, hide, tip, knit} = kit;

    const path = stations(
        [
            [-0.705, -0.858, 0.065, 0.044, 0.024],
            [-0.61, -0.763, 0.058, 0.068, 0.071],
            [-0.563, -0.662, 0.088, 0.076, 0.085],
            [-0.522, -0.583, 0.099, 0.085, 0.098],
            [-0.474, -0.555, 0.102, 0.091, 0.102],
            [-0.41, -0.561, 0.11, 0.094, 0.108],
            [-0.335, -0.593, 0.115, 0.104, 0.116],
            [-0.264, -0.626, 0.117, 0.11, 0.125],
            [-0.112, -0.665, 0.114, 0.117, 0.134],
            [0.079, -0.695, 0.104, 0.12, 0.134],
            [0.15, -0.71, 0.095, 0.106, 0.091],
        ],
        4,
    );

    for (const s of [-1, 1]) {
        const shape = ([z, y, l, w, h], a, pad = 0) => {
            const x = -0.044 + l * s;

            const fold =
                0.00417 * Math.sin(z * 61 + 3 * Math.sin(a)) + 0.0031 * Math.cos(z * 83 - a * 2.7);

            return [x + s * Math.cos(a) * (w + fold + pad), y + Math.sin(a) * (h + fold + pad), z];
        };

        const rings = path.map(q => steps(26, t => shape(q, t * TAU)));
        surface(rig, coat, rings);

        surface(
            rig,
            hide,
            path.slice(6, 25).map(q => steps(12, t => shape(q, 0.706 + t * 1.651, 0.002))),
        );

        surface(
            rig,
            knit,
            path.slice(8, 21).map(q => steps(12, t => shape(q, 0.841 + t * 1.402, 0.0038))),
        );

        for (const a of [0.483, 0.57, 2.426]) {
            line(
                rig,
                a === 0.483 ? tip : thread,
                a === 0.483 ? 0.002 : 0.00085,
                path.slice(5).map(q => shape(q, a, 0.0014)),
                5,
            );
        }

        for (const i of [9, 20]) {
            line(
                rig,
                thread,
                0.0008,
                steps(16, t => shape(path[i], 0.844 + t * 1.39, 0.004)),
                4,
            );
        }

        for (const i of [11, 13, 15, 17, 19]) {
            line(
                rig,
                coat,
                0.00174,
                steps(16, t => shape(path[i], 0.839 + t * 1.41, 0.004)),
                5,
            );
        }

        const x = -0.04 + 0.086 * s;
        box(rig, hide, x, -0.862, -0.596, 0.115, 0.151, 0.221, 0.053).rotation.x = 0.387;
        box(rig, knit, x, -0.896, -0.61, 0.12, 0.088, 0.243, 0.036).rotation.x = 0.387;
    }

    mergeMeshes(rig);
    unit.add(rig);
    return rig;
};

const elbowSleeveShape = ([z, r], a, raise = 0) => {
    const fold = 0.0037 * Math.cos(a * 4 + z * 48) + raise;

    return [
        Math.cos(a) * (r + fold),
        Math.sin(a) * (r + fold),
        z + 0.006 * Math.sin(a * 3 + z * 42),
    ];
};

const elbowSleeve = (unit, kit, s) => {
    const part = new T.Group(),
        root = vec(s * 0.184 - 0.032, -0.191, 0.134);

    const rows = stations(
        [
            [-0.05, 0.006],
            [-0.04, 0.046],
            [-0.01, 0.058],
            [0.028, 0.063],
            [0.09, 0.062],
            [0.195, 0.078],
            [0.318, 0.086],
            [0.408, 0.077],
        ],
        3,
    );

    surface(
        part,
        kit.coat,
        rows.map(q => steps(18, t => elbowSleeveShape(q, t * TAU))),
    );

    for (const a of [0.853, 2.517]) {
        line(
            part,
            kit.thread,
            0.00116,
            rows.slice(4).map(q => elbowSleeveShape(q, a, 0.0007)),
            4,
        );
    }

    for (const index of [10, 11]) {
        line(
            part,
            index === 11 ? kit.ivory : kit.tip,
            0.00227,
            steps(23, t => elbowSleeveShape(rows[index], t * TAU, 0.0016)),
            6,
        );
    }

    mergeMeshes(part);
    unit.add(part);
    const joint = vec();
    const axis = vec(0, 0, 1);

    return (pose, show) => {
        part.visible = show;

        if (!show) {
            return;
        }

        part.position.copy(pose);
        part.scale.z = joint.copy(root).sub(pose).length() / 0.402;
        part.quaternion.setFromUnitVectors(axis, joint.normalize());
    };
};

export const buildDriverArms = (unit, h, sleeves) => {
    const kit = {
        suede: stitched(0x36_38_41, 'grain', 1.8, 2, 0.503),
        ivory: stitched(0xe4_dd_cd, 'grain', 1.8, 2.2, 0.53),
        coat: standard(0x45_49_54, 0.035, 0.691, {
            map: textile('weave', 3, 2.8),
            bumpMap: textile('weave', 3, 2.8),
            bumpScale: 0.00033,
        }),
        knit: standard(0x36_39_44, 0.01, 0.764, {
            map: textile('weave', 5, 4.2),
            bumpMap: textile('weave', 5, 4.2),
            bumpScale: 0.00031,
        }),
        hide: stitched(0x15_16_1a, 'grain', 1.33, 0.75, 0.488),
        thread: standard(0x9c_a5_ae, 0.011, 0.642),
        seam: standard(0x15_18_1e, 0.03, 0.58),
        tip: standard(h ? 0x3e_9e_cc : 0xf0_49_23, 0.14, 0.53),
    };

    const master = buildDrivingGlove(h, !sleeves);
    const coat = jacket(kit, !sleeves);
    const lower = sleeves ? null : lap(unit, kit);

    const both = [-1, 1].map(s => {
        const hand = s > 0 ? master : master.clone();
        const arm = s > 0 ? coat : coat.clone();
        const pivot = new T.Group();
        pivot.add(hand);
        unit.add(pivot, arm);

        return {
            hand,
            arm,
            pivot,
            s,
            bend: sleeves ? null : elbowSleeve(unit, kit, s),
            glove: hand.getObjectByName('glove'),
            grip: 0,
            release: -1,
            since: 0,
            angle: 0,
        };
    });

    const elbow = vec();
    const joint = vec();
    const along = vec(0, 0, 1);
    let last = -1;
    let previous = 0;
    let active = false;

    return (turn, t, wheel, show) => {
        const snap = !active || t < last || t - last > 0.31;
        const dt = snap ? 0 : clamp(t - last, 0, 0.083);
        const delta = clamp(turn - previous, -10.9 * dt, 10.9 * dt);

        if (lower) {
            lower.visible = show;
        }

        active = show;
        last = t;
        previous = turn;

        for (const state of both) {
            const {hand, arm, pivot, s, glove} = state;
            arm.visible = show;
            pivot.visible = show;

            if (!show) {
                state.bend?.(elbow, false);
                continue;
            }

            const input = delta * s;
            let lift = 0;

            if (snap) {
                state.grip = clamp(turn * s, -0.682, 0.61);
                state.release = -1;
            } else if (state.release >= 0) {
                state.release = Math.min(1, state.release + dt / 0.208);
                const k = ease(state.release);
                lift = Math.sin(k * Math.PI);
                state.grip = mix(state.since, state.target, k);

                if (k >= 1) {
                    state.release = -1;
                }
            } else {
                const travel = state.grip + input;
                state.grip = clamp(travel, -1.053, 0.844);
                const other = both[s < 0 ? 1 : 0];

                if (
                    Math.abs(travel - state.grip) > 0.0005 &&
                    other.release < 0 &&
                    Math.abs(turn) > 0.29
                ) {
                    state.release = 0;
                    state.since = state.grip;
                    state.target = state.grip > 0 ? -0.538 : 0.437;
                }

                if (Math.abs(turn) < 0.29) {
                    state.grip = mix(state.grip, s * turn, 1 - Math.exp(-dt * 13.7));
                }
            }

            const base = h ? 0.251 : 0.287;
            const a = s > 0 ? base + state.grip : Math.PI - base - state.grip;
            const d = a - turn;
            const radial = rim(h, d) + 0.011 * lift;
            const tilt = Math.atan((rim(h, d + 0.028) - rim(h, d - 0.028)) / (0.056 * radial));
            // smooth the wrist over the corners of the flat-bottomed wheel
            const wrist = a - (s < 0 ? Math.PI : 0) - tilt * 0.681;
            state.angle = snap ? wrist : mix(state.angle, wrist, 1 - Math.exp(-dt * 41));
            pivot.rotation.x = wheel.rotation.x;
            pivot.position.copy(wheel.position);
            pivot.scale.copy(wheel.scale);
            hand.rotation.z = state.angle;
            hand.rotation.y = -s * 0.142 * lift;
            glove.morphTargetInfluences[0] = lift;
            hand.position.set(Math.cos(a) * radial, Math.sin(a) * radial, 0.001 + 0.037 * lift);
            hand.scale.x = s;
            joint.set(0.005 * s, -0.071, 0.079);

            joint
                .applyQuaternion(hand.quaternion)
                .add(hand.position)
                .multiply(pivot.scale)
                .applyQuaternion(pivot.quaternion)
                .add(pivot.position);

            arm.position.copy(joint);

            if (sleeves) {
                elbow.set(
                    s * 0.223 - 0.365,
                    0.989 + (h ? 0.038 : 0) + Math.max(0, joint.y - 1.153) * 0.628,
                    -0.108 - (s * joint.x + 0.367 * s) * 0.144,
                );

                sleeves(s, elbow);
            } else {
                const pull = Math.max(0, state.grip);
                const height = Math.max(0, joint.y + 0.255);
                const reach = Math.max(0, -joint.y - 0.264);

                elbow.set(
                    (s > 0 ? 0.161 : -0.227) - s * 0.031 * pull,
                    -0.389 + height * 0.544 - reach * 0.119,
                    -0.131 - 0.128 * pull,
                );

                state.bend(elbow, show);
            }

            arm.scale.z = joint.distanceTo(elbow) / 0.394;
            arm.quaternion.setFromUnitVectors(along, elbow.sub(joint).normalize());
        }
    };
};
