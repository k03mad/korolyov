import {fixture} from '../../city/furniture/fixtures.js';
import {rect, overlap} from '../../core/planar.js';

// summer rental points are local to the current drive, unlike the year-round collision grid
const scooterRacks = (world, cityData) => {
    const racks = new Map();

    for (const b of cityData.rentals) {
        const row = [];
        const stop = b.code === 'bus';
        const start = stop ? b.platform.span + 1.316 : 2.17;
        const count = b.pair?.length ?? 3 + (b.k % 3);

        for (let i = 0; i < count; i++) {
            const along = start + i * 0.616;
            const reach = 0.26 + Math.sin(7 * i + b.k) * 0.15;

            const dx = b.side * along,
                dz = b.side * (reach - 0.406);

            const [x, z, a] = b.pair?.[i] ?? [
                b.x - b.s * dx - b.c * dz,
                b.z + b.c * dx - b.s * dz,
                b.a + b.side * Math.PI * 0.5 + 0.114 * Math.cos(i * 8.371 + b.k),
            ];

            const gap = rect(x, z, 0.533, 1.083, a);

            if (cityData.touchRoad(gap) || cityData.occupied(gap, 0.41)) {
                continue;
            }

            if (world.sceneryBlocks.at(x, z).some(p => overlap(p, gap))) {
                continue;
            }

            const body = fixture(rect(x, z, 0.379, 1.011, a), 'scooter', cityData.land(x, z));
            body.height = 1.252;
            body.material = 'rail';
            world.sceneryBlocks.box(body, 13);
            row.push(body);
        }

        if (row.length > 0) {
            racks.set(b, row);
        }
    }

    return racks;
};

const tires = 0x17_1b_20;
const hardware = 0x27_2a_31;
const iron = 0x76_7d_85;

export const createScooterRentals = (draw, world, data) => {
    const {orient, part} = draw;
    const racks = scooterRacks(world, data);

    return (b, d) => {
        const row = racks.get(b);

        if (!row || d > 93 ** 2) {
            return;
        }

        const accent = b.seed > 0.4 ? 0xff_be_15 : 0xba_3e_ae;

        for (const body of row) {
            const {x, z, a, base: y} = body;
            orient({x, y, z, a});
            world.damage.parts.open(body);
            part('shade', 0xff_ff_ff, 0, 0.06, 0, 0.57, 1, 1.497);
            part('trim', accent, 0, 0.199, -0.026, 0.171, 0.075, 0.829);
            part('trim', hardware, 0, 0.251, 0.394, 0.092, 0.198, 0.217);
            part('trim', accent, 0, 0.734, 0.321, 0.072, 1.115, 0.067, 0, -0.191);
            part('trim', tires, 0, 1.256, 0.211, 0.535, 0.061, 0.084);
            part('bright', 0xff_e6_d4, 0, 1.255, 0.268, 0.097, 0.043, 0.039);

            for (const v of [0.406, -0.406]) {
                part('rod', tires, 0, 0.166, v, 0.217, 0.087, 0.217, Math.PI * 0.5, Math.PI * 0.5);

                if (d > 57 ** 2) {
                    continue;
                }

                part('rod', iron, 0, 0.166, v, 0.103, 0.096, 0.103, Math.PI * 0.5, Math.PI * 0.5);

                part(
                    'rod',
                    hardware,
                    0,
                    0.166,
                    v,
                    0.046,
                    0.128,
                    0.046,
                    Math.PI * 0.5,
                    Math.PI * 0.5,
                );
            }

            if (d < 48 ** 2) {
                part('trim', hardware, 0, 0.983, 0.269, 0.079, 0.311, 0.082, 0, -0.191);
                part('trim', 0x22_22_28, 0, 0.242, -0.024, 0.164, 0.023, 0.55);
                part('trim', 0x9b_22_20, 0, 0.267, -0.459, 0.094, 0.048, 0.036);
                part('trim', hardware, 0, 1.299, 0.187, 0.127, 0.066, 0.148, 0, -0.349);
                part('trim', 0x84_95_a2, 0, 1.333, 0.198, 0.099, 0.009, 0.101, 0, -0.349);
                part('trim', tires, 0.063, 0.149, -0.169, 0.026, 0.174, 0.031, 0, 0.488);
            }

            world.damage.parts.close(body);
        }
    };
};
