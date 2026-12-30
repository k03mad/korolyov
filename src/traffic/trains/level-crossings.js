import {rect, clamp} from '../../core/planar.js';

const smooth = x => x * x * (3 - 2 * x);
const lead = 12.217;
const bell = 3.766;
const fall = 3.513;
const rise = 3.028;
const hold = 1.235;

const barrier = ({x, z, a, c, s, right, span}) => {
    const off = right - span * 0.5;
    const arm = rect(x + c * off, z + s * off, span, 0.183, a);
    arm.height = 1.167;
    arm.material = 'rail';
    const history = [];

    arm.yieldAt = (velocity, nx, nz) => {
        const forward = nx * s - nz * c;

        if (velocity < 2.78 && forward < 0.1) {
            return false;
        }

        const time = arm.clock;

        while (history.length > 0 && history[0].restored < time - 314) {
            history.shift();
        }

        arm.damage = {struck: time, restored: Infinity, direction: forward > 0 ? 1 : -1};
        history.push(arm.damage);
        return true;
    };

    arm.swing = time => {
        let i = history.length - 1;

        while (i >= 0 && history[i].struck > time) {
            i--;
        }

        if (i < 0) {
            return 0;
        }

        const hit = history[i];

        const age = time - hit.struck,
            returning = clamp((time - hit.restored) / 0.763, 0, 1);

        return (
            hit.direction *
            (1.463 - 1.463 * Math.exp(-age * 18.6) * Math.cos(age * 9.86)) *
            (1 - smooth(returning))
        );
    };

    return arm;
};

const update = (g, t) => {
    let start = Infinity;
    let end = -Infinity;

    for (const slot of g.slots) {
        const offset = Math.round((t - slot.first - slot.duration * 0.5) / slot.interval);

        if (slot.short && (offset + slot.short.index) % slot.short.count === 0) {
            slot.end = -Infinity;
            slot.start = -Infinity;
            continue;
        }

        const a = slot.first + offset * slot.interval;
        slot.start = a;
        slot.end = a + slot.duration;

        if (a <= t && t <= slot.end) {
            start = Math.min(start, a);
            end = Math.max(end, slot.end);
        }
    }

    if (g.slots.length === 2) {
        const [a, b] = g.slots;

        if (a.start < b.end + 4.5 && b.start < a.end + 4.5) {
            start = Math.min(a.start, b.start);
            end = Math.max(a.end, b.end);
        }
    }

    g.red = start <= t && t <= end;
    g.down = smooth(clamp(Math.min((t - start - bell) / fall, (end - t) / rise), 0, 1));
};

// each half-barrier shares its hinge and stop line with the traffic simulation
// merge close passages on the two tracks so the arm never waves between trains
export const createLevelCrossings = (world, network, lines) => {
    const gates = network.crossings.map(({centre, ends, passages}) => {
        const slots = passages.map(({route, step}) => {
            const {half, table, interval, phase, short} = lines[route];
            const start = table.timeAt(step - half - 6.1) - phase - lead;
            const end = table.timeAt(step + half + 6.1) - phase + hold + rise;
            return {duration: end - start, first: start, interval, short};
        });

        return {centre, slots, arms: ends.map(end => barrier(end)), red: false, down: 0};
    });

    world.gates = gates;

    const step = (t, car, near) => {
        for (const gate of gates) {
            update(gate, t);

            for (const arm of gate.arms) {
                arm.clock = t;

                if (gate.down < 0.4 && arm.damage) {
                    arm.damage.restored = t;
                    arm.damage = null;
                }

                if (
                    gate.down > 0.924 &&
                    !arm.damage &&
                    Math.abs(arm.x - car.x) < 42 &&
                    Math.abs(arm.z - car.z) < 42
                ) {
                    near.push(arm);
                }
            }
        }
    };

    const show = (t, car) => {
        world.levelCrossing = null;

        for (const gate of gates) {
            update(gate, t);
            const {centre: p} = gate;

            if (gate.red && (p.x - car.x) ** 2 + (p.z - car.z) ** 2 < 144 ** 2) {
                world.levelCrossing = p;
            }
        }
    };

    return {step, show};
};
