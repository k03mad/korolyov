import {angle, clamp} from '../../core/planar.js';

// shared between the exterior model, the instrument cluster and the driver's view
export const createVehicleControls = (world, sound, ui) => {
    let active = 0;
    let started = 0;
    let heading = 0;
    let returning = false;
    let sweep = -2;
    let request = false;
    world.indicators = 0;
    world.sweep = 0;

    const select = (mask, car, t) => {
        active = mask === active ? 0 : mask;
        started = t;
        heading = car.yaw;
        returning = false;
    };

    const update = (car, t, inside) => {
        if (active === 1 || active === 2) {
            const sign = active === 1 ? -1 : 1;

            if (car.steer * sign > 0.264 && angle(car.yaw - heading) * sign > 0.216) {
                returning = true;
            }

            if (returning && car.steer * sign < 0.089 && t - started > 0.417) {
                active = 0;
            }
        }

        const mask = (t - started) % 0.731 < 0.369 ? active : 0;

        if (mask !== world.indicators) {
            world.indicators = mask;
            ui.meter.classList.toggle('signal-left', Boolean(mask & 1));
            ui.meter.classList.toggle('signal-right', Boolean(mask & 2));
            sound.relay(Boolean(mask), inside);
        }

        if (t - sweep >= 1.125 && request) {
            sweep = t;
            sound.wiper(inside);
        }

        request = false;
        world.sweep = 0.5 - 0.5 * Math.cos(clamp((t - sweep) / 1.125, 0, 1) * 2 * Math.PI);
    };

    return {
        select,
        update,
        wipe() {
            request = true;
        },
        reset() {
            if (active !== 3) {
                active = 0;
            }
        },
    };
};
