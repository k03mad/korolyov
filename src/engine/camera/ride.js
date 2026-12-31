import {clamp, damp} from '../../core/planar.js';

const turn = (from, to, response, limit, dt) => {
    const travel = limit * dt;
    return from + clamp(damp(from, to, response, dt) - from, -travel, travel);
};

// the chase boom pivots around the car. the horizon responds to a longer run of terrain than the wheelbase
export const createCameraRide = () => {
    const ride = {y: 0, focus: 0, grade: 0, lift: 0, pitch: 0, bank: 0};
    let ready = false;

    return (world, car, heading, dt) => {
        const {pitch, bank, y, ground} = car;
        const span = 3.9 + Math.min(3.2, car.speed * 0.1);
        const dx = span * Math.sin(heading);
        const dz = span * Math.cos(heading);
        const front = world.height(car.x + dx, car.z - dz, ground);
        const rear = world.height(car.x - dx, car.z + dz, ground);
        const slope = clamp((front - rear) / (2 * span), -0.412, 0.412);
        const turnAngle = heading - car.yaw;

        const incline =
            Math.sin(pitch) * Math.cos(turnAngle) + Math.sin(bank) * Math.sin(turnAngle);

        const grade = clamp(slope * 0.217 + incline * (car.air ? 0.121 : 0.263), -0.186, 0.186);
        const lift = clamp((y - ground) / 18, 0, 1);

        if (!ready || world.cut) {
            ready = true;
            Object.assign(ride, {y, focus: y, grade, lift, pitch, bank});
            return ride;
        }

        ride.y = damp(ride.y, y, 11.3, dt);
        ride.focus = damp(ride.focus, y, 18.6, dt);
        ride.lift = damp(ride.lift, lift, 9.1, dt);
        ride.grade = turn(ride.grade, grade, 7.17, 0.734, dt);
        ride.pitch = turn(ride.pitch, pitch, 13.4, 1.722, dt);
        ride.bank = turn(ride.bank, bank, 11.5, 1.264, dt);
        return ride;
    };
};
