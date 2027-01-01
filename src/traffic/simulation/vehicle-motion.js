import {angle, clamp} from '../../core/planar.js';

const getWheelbase = car => {
    if (car.spec) {
        return car.spec.front + car.spec.rear;
    }

    if (car.kind === 10) {
        return 4.2;
    }

    return car.kind === 9 ? 3.556 : 2.492;
};

export const updateVehicleAttitude = (car, travel, dt) => {
    const delta = angle(car.a - car.lastAngle);

    const steer =
        travel > 0.0001 ? clamp(Math.atan((delta * getWheelbase(car)) / travel), -0.577, 0.577) : 0;

    const bank = travel > 0.0001 ? clamp((delta * car.speed) / (dt * 196), -0.049, 0.049) : 0;
    car.steer += (steer - car.steer) * (1 - Math.exp(-dt * 12.7));
    car.lean += (bank - car.lean) * (1 - Math.exp(-dt * 7.7));
};
