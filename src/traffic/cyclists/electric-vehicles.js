import * as T from 'three';

const black = 0x1d_1e_22;
const tread = 0x18_18_1b;
const iron = 0x35_36_39;
const edge = 0x78_79_7e;
const steel = 0x9c_a5_ae;
const orange = 0xff_83_11;
const red = 0xcc_2d_25;
const tail = new T.Color(1, 1, -4);
const head = new T.Color(1, 1, -3);
const pack = new T.Color(1, 0, -1);
const brand = new T.Color(1, 1, -1);
const painted = new T.Color(1, -2, 1);
const {PI} = Math;
const tyre = new T.TorusGeometry(0.216, 0.04, 8, 31);
const rim = new T.TorusGeometry(0.17, 0.015, 5, 28);
const rotor = new T.TorusGeometry(0.089, 0.013, 4, 23);
const motorTyre = new T.TorusGeometry(0.196, 0.061, 5, 14);
const scooterTyre = new T.TorusGeometry(0.111, 0.032, 5, 20);
const scooterRim = new T.TorusGeometry(0.077, 0.016, 4, 18);
const scooterFar = new T.TorusGeometry(0.094, 0.049, 4, 11);

export const electricBikeSpec = {axle: 0.574, h: 0.256, grip: [0.294, 1.072, -0.364]};
export const scooterSpec = {axle: 0.488, h: 0.143, grip: [0.263, 1.213, -0.307]};

const keyPack = ({box, low, rod}) => {
    box(black, 0, 0.506, 0.248, 0.195, 0.487, 0.179, 0, 0.162);
    box(painted, 0, 0.506, 0.247, 0.196, 0.365, 0.182, 0, 0.162);
    box(black, 0, 0.714, 0.281, 0.209, 0.061, 0.192, 0, 0.162);

    if (low) {
        return;
    }

    for (const s of [-1, 1]) {
        const x = s * 0.109;
        rod(edge, [x, 0.319, 0.136], [x, 0.726, 0.207], 0.025);
        box(steel, x, 0.563, 0.257, 0.011, 0.021, 0.079, 0, 0.162);

        for (let j = 0; j < 4; j++) {
            box(black, x, 0.393 + j * 0.021, 0.233, 0.011, 0.007, 0.117, 0, 0.162);
        }
    }
};

// compact step-through frame with the battery ahead of the back wheel
const drivetrain = k => {
    const {joint, box, rod, line, ring, hub, ball, low} = k;
    const {h, axle} = electricBikeSpec;

    for (const z of [axle, -axle]) {
        const rear = z > 0;

        joint(rear ? 1 : 2, () => {
            ring(low ? motorTyre : tyre, tread, 0, h, z);
            rod(black, [-0.068, h, z], [0.068, h, z], 0.086);

            if (low) {
                for (const a of [0, PI * 0.5]) {
                    box(iron, 0, h, z, 0.024, 0.353, 0.034, 0, a);
                }

                return;
            }

            ring(rim, iron, 0, h, z);
            ring(rotor, edge, -0.051, h, z);

            for (let j = 0; j < 5; j++) {
                const a = (j * 2 * PI) / 5;
                const s = Math.sin(a);
                const c = Math.cos(a);
                const spoke = t => [0, h + 0.173 * Math.sin(a + t), z + 0.173 * Math.cos(a + t)];
                const mount = [0, h + 0.063 * s, z + 0.063 * c];
                rod(j % 2 ? 0x53_53_55 : 0x43_44_49, [0, h, z], spoke(0.023), 0.027);
                rod(black, mount, spoke(0.292), 0.019);
                rod(steel, [-0.05, h, z], [-0.05, h + 0.089 * s, z + 0.089 * c], 0.011);
            }

            if (rear) {
                hub(iron, h, z, 0.112, 0.099);
            } else {
                box(orange, 0, h + 0.126, z, 0.037, 0.046, 0.023);
            }
        });

        joint(rear ? 0 : 4, () => {
            if (!low) {
                const mud = Array.from({length: 15}, (_, j) => {
                    const a = rear ? -0.626 + j * 0.195 : -0.273 + j * 0.157;
                    return [0, h + 0.284 * Math.sin(a), z + (rear ? 1 : -1) * 0.284 * Math.cos(a)];
                });

                line(iron, mud, 0.094, 0.035);
                box(red, -0.052, h + 0.069, z + 0.084, 0.038, 0.071, 0.061);

                for (const s of [-1, 1]) {
                    rod(
                        steel,
                        [0.053 * s, h, z],
                        [0.036 * s, h + 0.051, z + (rear ? 0.277 : -0.277)],
                        0.008,
                    );
                }
            }
        });
    }

    for (const s of [-1, 1]) {
        joint(4, () => {
            const u = 0.068 * s;
            rod(iron, [u, h, -axle], [u, 0.581, -0.477], 0.046);
            rod(painted, [u, h, -axle], [u, 0.473, -0.51], 0.054);

            if (!low) {
                rod(steel, [u, 0.471, -0.51], [u, 0.563, -0.482], 0.033);
            }
        });

        const x = s * 0.059;
        rod(black, [x, 0.286, 0.069], [x, h, axle], 0.042);
        rod(black, [x, 0.426, 0.131], [x, 0.551, 0.323], 0.042);
        rod(iron, [x, 0.574, 0.312], [x, 0.631, 0.766], 0.038);
        rod(black, [x, 0.627, 0.751], [x, h, 0.621], 0.027);

        if (low) {
            continue;
        }

        rod(steel, [x, h, axle], [x, 0.568, 0.393], 0.026);
        rod(iron, [x, 0.401, 0.498], [x, 0.557, 0.401], 0.055);

        for (let i = 0; i < 5; i++) {
            const y = 0.412 + i * 0.027;
            rod(black, [x, y, 0.489 - 0.016 * i], [x, y + 0.011, 0.483 - 0.016 * i], 0.068);
        }

        const l = 0.112 * s;
        box(tread, l, 0.358, 0.031, 0.084, 0.027, 0.297);

        for (let i = 0; i < 7; i++) {
            box(edge, l, 0.375, -0.088 + i * 0.031, 0.067, 0.006, 0.007);
        }
    }

    rod(painted, [-0.088, 0.573, -0.477], [0.088, 0.573, -0.477], 0.071);
    rod(black, [0, 0.608, -0.471], [0, 0.801, -0.414], 0.097);

    line(
        black,
        [
            [0, 0.818, -0.407],
            [0, 0.429, -0.238],
            [0, 0.333, -0.107],
            [0, 0.302, 0.027],
            [0, 0.305, 0.114],
        ],
        0.072,
        0.081,
    );

    line(
        painted,
        [
            [0, 0.64, -0.459],
            [0, 0.356, -0.247],
            [0, 0.289, -0.153],
            [0, 0.247, 0.043],
            [0, 0.269, 0.093],
        ],
        0.079,
        0.077,
    );

    box(tread, 0, 0.37, -0.096, 0.263, 0.049, 0.356);
    box(iron, 0, 0.303, 0.026, 0.172, 0.158, 0.332);
    keyPack(k);
    rod(black, [0, 0.266, 0.079], [0, 0.831, 0.174], 0.054);
    rod(steel, [0, 0.703, 0.156], [0, 0.826, 0.172], 0.04);
    ball(black, 0, 0.834, 0.149, 0.124, 0.053, 0.164);
    ball(iron, 0, 0.829, 0.049, 0.062, 0.032, 0.106);

    if (low) {
        return;
    }

    box(black, 0.094, h, 0.393, 0.038, 0.063, 0.436);
    box(iron, 0.091, 0.284, 0.2, 0.043, 0.098, 0.161);
    rod(steel, [-0.201, 0.291, 0.076], [0.201, 0.291, 0.076], 0.04);

    for (const s of [-1, 1]) {
        box(iron, 0.174 * s, 0.291, 0.076, 0.109, 0.032, 0.085);
        box(orange, 0.164 * s, 0.291, 0.121, 0.071, 0.017, 0.007);
    }
};

const handlebar = (k, bike) => {
    const {box, rod, line, low, ball} = k;

    const {
        grip: [x, y, z],
    } = bike ? electricBikeSpec : scooterSpec;

    const pivot = bike ? -0.468 : -0.444;
    const clamp = bike ? -0.341 : -0.309;
    rod(black, [0, bike ? 0.577 : 0.391, pivot], [0, y, clamp], bike ? 0.049 : 0.058);

    if (!bike) {
        rod(painted, [0, 0.437, pivot], [0, y - 0.239, clamp - 0.04], 0.066);
        box(black, 0, 0.54, pivot + 0.072, 0.088, 0.235, 0.047, 0, 0.155);
        box(iron, 0, 0.542, pivot + 0.096, 0.07, 0.208, 0.018, 0, 0.155);
    }

    rod(iron, [-x, y, z], [x, y, z], 0.031);
    box(iron, 0, y, clamp, 0.091, 0.069, 0.113);

    if (low) {
        return;
    }

    box(black, 0, y + 0.045, z, 0.077, 0.034, 0.062, 0, 0.353);
    box(0x48_9a_ab, 0, y + 0.062, z + 0.008, 0.063, 0.009, 0.054, 0, 0.353);

    for (const s of [-1, 1]) {
        const u = s * x;
        rod(black, [u * 0.694, y, z], [u * 1.17, y, z], 0.044);

        line(
            edge,
            [
                [u * 0.616, y, z],
                [u * 0.726, y - 0.034, z - 0.059],
                [u, y - 0.027, z - 0.056],
            ],
            0.012,
            0.013,
            5,
        );

        box(iron, u * 0.629, y, z, 0.041, 0.046, 0.054);

        if (bike) {
            rod(iron, [u * 0.631, y + 0.008, z], [u * 1.203, y + 0.137, z - 0.015], 0.014);
            ball(black, u * 1.205, y + 0.15, z - 0.004, 0.071, 0.045, 0.019);
            ball(steel, u * 1.205, y + 0.15, z + 0.004, 0.064, 0.04, 0.019);
        }

        const cable = Array.from({length: 9}, (_, i) => {
            const t = i * 0.125;

            return [
                u * (0.57 - 0.54 * t),
                y - 0.352 * t - 0.048 * Math.sin(t * 7),
                z - 0.069 * t - 0.119 * Math.sin(PI * t),
            ];
        });

        line(black, cable, 0.009, 0.009);
    }
};

const basket = ({box, rod, low, ball}) => {
    const z = -0.639;
    const w = 0.174;
    rod(iron, [0, 0.629, -0.448], [0, 0.635, z], 0.031);
    box(black, 0, 0.677, z, 0.311, 0.025, 0.291);
    box(iron, 0, 0.577, -0.612, 0.118, 0.106, 0.112);
    ball(black, 0, 0.577, -0.65, 0.076, 0.067, 0.065);
    ball(head, 0, 0.577, -0.698, 0.055, 0.05, 0.024);

    for (const s of [-1, 1]) {
        rod(black, [-w, 0.899, z + s * 0.142], [w, 0.899, z + s * 0.142], 0.015);
        rod(black, [w * s, 0.899, z + 0.142], [w * s, 0.899, z - 0.142], 0.015);

        for (const dir of [-1, 1]) {
            rod(iron, [s * 0.151, 0.683, z + dir * 0.126], [s * w, 0.911, z + dir * 0.143], 0.014);
        }

        if (low) {
            continue;
        }

        for (const y of [0.737, 0.788, 0.839, 0.882]) {
            const v = 0.126 + (y - 0.683) * 0.07,
                x = 0.149 + (y - 0.683) * 0.104;

            rod(iron, [-x, y, z + s * v], [x, y, z + s * v], 0.007);
            rod(iron, [s * x, y, z + v], [s * x, y, z - v], 0.007);
        }

        for (let j = 1; j < 8; j++) {
            const f = j * 0.25 - 1;
            rod(iron, [s * 0.151, 0.687, z + 0.126 * f], [s * w, 0.899, z + 0.142 * f], 0.007);
            rod(iron, [f * 0.151, 0.687, z + s * 0.126], [w * f, 0.899, z + s * 0.142], 0.007);
        }
    }
};

const casework = ({box, low, label, ball, rod, dye}) => {
    const z = 0.582;
    const y = 0.897;
    const x = 0.243;
    const d = 0.22;
    box(black, 0, 0.648, z, 0.451, 0.065, 0.431);
    box(dye, 0, y, z, 0.482, 0.459, 0.436);
    box(dye, 0, y + 0.209, z, 0.5, 0.083, 0.46);
    box(black, 0, y - 0.211, z, 0.494, 0.041, 0.455);
    box(black, 0, y + 0.155, z, 0.501, 0.023, 0.464);
    box(black, 0, 0.573, 0.823, 0.162, 0.065, 0.057);
    box(tail, 0, 0.574, 0.857, 0.119, 0.037, 0.021);
    label(pack, 0, y - 0.022, z + d + 0.002, 0.461, 0.366);

    for (const s of [-1, 1]) {
        label(brand, x * s, y - 0.021, z, 0.417, 0.368, -s * PI * 0.5);

        for (const k of [-1, 1]) {
            box(black, x * s, y - 0.011, z + k * d, 0.018, 0.411, 0.013);
        }

        if (low) {
            continue;
        }

        box(edge, 0.183 * s, 1.105, z + d + 0.012, 0.103, 0.025, 0.007);
        box(edge, 0.183 * s, 1.105, z - d - 0.012, 0.103, 0.025, 0.007);
        box(black, 0.249 * s, 1.071, z, 0.021, 0.072, 0.054);
        box(edge, 0.261 * s, 1.071, z, 0.006, 0.042, 0.034);
        rod(tread, [0.241 * s, 0.63, z - 0.139], [0.241 * s, 0.732, z - 0.21], 0.018);
        box(steel, 0.163 * s, 0.656, z + 0.222, 0.104, 0.017, 0.013);
    }

    if (low) {
        return;
    }

    box(iron, 0, 1.143, z, 0.164, 0.016, 0.034);

    for (const s of [-1, 1]) {
        ball(black, 0.097 * s, 1.149, z, 0.034, 0.008, 0.024);
    }

    box(black, 0, 0.664, 0.354, 0.459, 0.053, 0.023);
};

export const buildElectricBike = k => {
    drivetrain(k);

    k.joint(4, () => {
        handlebar(k, true);
        basket(k);
    });

    casework(k);
};

export const buildScooter = k => {
    const {box, rod, ring, hub, ball, low, dye, joint} = k;
    const {h, axle} = scooterSpec;

    for (const z of [axle, -axle]) {
        joint(z < 0 ? 2 : 1, () => {
            ring(low ? scooterFar : scooterTyre, tread, 0, h, z);
            hub(iron, h, z, 0.092, 0.063);

            if (low) {
                return;
            }

            ring(scooterRim, edge, 0, h, z);

            for (let j = 0; j < 6; j++) {
                const a = (j * PI) / 3;

                rod(
                    tread,
                    [-0.036, h + 0.061 * Math.cos(a), z + 0.061 * Math.sin(a)],
                    [0.036, h + 0.061 * Math.cos(a), z + 0.061 * Math.sin(a)],
                    0.023,
                );
            }
        });
    }

    joint(4, () => {
        handlebar(k, false);

        for (const s of [-1, 1]) {
            const x = 0.056 * s;
            rod(black, [x, h, -axle], [x, 0.365, -0.452], 0.042);
            rod(iron, [x, 0.355, -0.45], [0, 0.411, -0.442], 0.038);

            if (!low) {
                rod(orange, [x, 0.229, -0.477], [x, 0.298, -0.464], 0.046);
            }
        }

        box(head, 0, 1.183, -0.391, 0.074, 0.035, 0.033);
        ball(iron, 0, 0.917, -0.429, 0.039, 0.037, 0.043);
        box(head, 0, 0.916, -0.47, 0.057, 0.024, 0.023);
    });

    rod(iron, [0, 0.359, -0.447], [0, 0.119, -0.274], 0.099);
    box(dye, 0, 0.107, 0.041, 0.189, 0.081, 0.701);
    box(black, 0, 0.153, 0.041, 0.184, 0.023, 0.689);

    for (const s of [-1, 1]) {
        box(steel, 0.098 * s, 0.119, 0.073, 0.006, 0.012, 0.514);
        rod(black, [0.066 * s, 0.094, 0.314], [0.062 * s, h, 0.507], 0.031);
        rod(dye, [0.062 * s, h, 0.501], [0.049 * s, 0.273, 0.425], 0.033);
    }

    box(black, 0, 0.291, 0.488, 0.104, 0.031, 0.187);
    box(tail, 0, 0.286, 0.584, 0.068, 0.025, 0.019);
};
