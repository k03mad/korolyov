import {angle, clamp} from '../../core/planar.js';

// bars and footrests are hand and boot contact points in metres, relative to the axle midpoint
export const motorcycleSpecs = [
    {
        axle: 0.6825,
        rear: 0.306,
        front: 0.293,
        saddle: [0.795, 0.266],
        pitch: 0.455,
        grip: [0.329, 1.034, -0.331],
        peg: [0.234, 0.279, 0.232],
        lamp: [0.827, -0.576],
        tail: [0.929, 0.759],
    },
    {
        axle: 0.6825,
        rear: 0.306,
        front: 0.293,
        saddle: [0.795, 0.278],
        pitch: 0.673,
        grip: [0.302, 0.932, -0.337],
        peg: [0.228, 0.308, 0.304],
        lamp: [0.774, -0.799],
        tail: [0.928, 0.782],
    },
    {
        axle: 0.7525,
        rear: 0.327,
        front: 0.348,
        saddle: [0.82, 0.33],
        pitch: 0.302,
        grip: [0.372, 1.136, -0.256],
        peg: [0.242, 0.284, 0.218],
        lamp: [1.017, -0.953],
        tail: [0.902, 0.954],
    },
];

export const updateMotorcycleBalance = (vehicle, travel, dt) => {
    const turn = angle(vehicle.a - vehicle.lastAngle);
    const length = motorcycleSpecs[vehicle.bike].axle * 2;

    // yaw to curvature for the bars, lateral acceleration to a bank angle around the contact patch
    const steer =
        travel > 0.0002
            ? clamp(Math.atan((turn * length) / travel), -0.569, 0.569) *
              (vehicle.reversing ? -1 : 1)
            : 0;

    const bank =
        travel > 0.0002
            ? -clamp(Math.atan((turn * vehicle.speed) / (9.81 * dt)), -0.574, 0.574)
            : 0;

    vehicle.steer += (steer - vehicle.steer) * (1 - Math.exp(-13.7 * dt));
    vehicle.lean += (bank - vehicle.lean) * (1 - Math.exp(-8.2 * dt));
};

export const configureMotorcycle = (vehicle, style, paint) => {
    const touring = style === 2;
    vehicle.kind = 6;
    vehicle.bike = style;
    vehicle.col = paint;
    vehicle.steer = 0;
    vehicle.lean = 0;
    vehicle.down = 0;
    vehicle.w = touring ? 0.974 : 0.786;
    vehicle.l = touring ? 2.21 : 1.99;
    vehicle.r = 0.5 * Math.hypot(vehicle.w, vehicle.l);

    if (touring) {
        vehicle.height = 1.726;
    } else {
        vehicle.height = style ? 1.562 : 1.648;
    }
};
