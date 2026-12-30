import {buildStreetBillboard} from '../../../../../city/furniture/digital-billboards.js';
import {buildRoadSignGroup} from '../../../../../city/roads/restriction-signs.js';
import {random} from '../../../../../core/planar.js';

import {sidingParkingBays, sidingDisplays, sidingSigns} from './siding-plan.js';

// the aggregate darkens in the wheel tracks beside the parked cars
const gravel = (builder, x, u, z, v) => {
    const n = Math.ceil((u - x) / 2.734);
    const substrate = builder.gravel;
    const bands = [z, z + 1.6, z + 3.156, z + 5.774, v - 2.807, v - 2.024, v - 1.339, v - 0.526, v];

    const rows = bands.map(a => {
        const row = [];

        for (let i = 0; i <= n; i++) {
            const b = x + ((u - x) * i) / n;
            row.push([b, builder.ground(b, a) + 0.016, a, b * 0.681, a * 0.681]);
        }

        return row;
    });

    const tone = point => {
        const a = point[2];
        const b = Math.min(Math.abs(v - 2.024 - a), Math.abs(v - 0.526 - a));
        return (0.947 + 0.071 * Math.sin(point[0] * 2.59)) * (1 - 0.266 * Math.exp(-b * b * 7));
    };

    builder.skin(substrate, 0xf9_ee_d2, rows, true, tone);
};

const edge = x => 41.614 - 0.0078 * x;

// rust and grass cover the surviving lengths between the two crossings
const siding = (builder, first, last, rnd) => {
    const {box, metal} = builder;

    const n = Math.ceil((last - first) / 4.3);

    for (const s of [-1, 1]) {
        let start;

        for (let i = 0; i <= n; i++) {
            const x = first + ((last - first) * i) / n;
            const z = edge(x) + s * 0.763;
            const end = [x, builder.ground(x, z) + 0.062, z];

            if (i) {
                const span = Math.hypot(end[0] - start[0], end[2] - start[2]);
                const rise = Math.atan2(end[1] - start[1], span);

                const sidingX = (end[0] + start[0]) * 0.5;
                const y = (end[1] + start[1]) * 0.5;
                const sidingZ = (end[2] + start[2]) * 0.5;

                box(
                    metal,
                    0x56_3e_32,
                    sidingX,
                    y - 0.067,
                    sidingZ,
                    span + 0.007,
                    0.115,
                    0.049,
                    -0.0078,
                    0,
                    rise,
                );

                box(
                    metal,
                    0x82_68_59,
                    sidingX,
                    y,
                    sidingZ,
                    span + 0.008,
                    0.043,
                    0.083,
                    -0.0078,
                    0,
                    rise,
                );
            }

            start = end;
        }
    }

    builder.level(136);
    const count = Math.floor((last - first) / 0.631);

    for (let i = 0; i < count; i++) {
        const x = first + ((i + 0.5) * (last - first)) / count,
            z = edge(x);

        const v = builder.ground(x, z);

        if (rnd() < 0.18) {
            continue;
        }

        box(
            builder.matte,
            0x65_56_4b,
            x,
            v - 0.118,
            z,
            0.193,
            0.127,
            2.594,
            0.033 * rnd() - 0.029,
            0.009,
        );

        if (i % 4 === 0) {
            const size = 0.081 + rnd() * 0.139;

            box(
                builder.matte,
                0x8e_86_73,
                x,
                v - 0.063,
                z + 0.61 * rnd(),
                size,
                0.146,
                size * 0.87,
                0.661,
            );
        }
    }

    builder.level();
};

const crossbuck = (builder, x, z, a) => {
    const {box, metal} = builder;

    builder.pose(x, builder.ground(x, z), z, a, () => {
        builder.drum(metal, 0x93_96_98, 0, 1.43, 0, 0.052, 3.124, 0.043, 8);

        for (const s of [-1, 1]) {
            const angle = 0.536 * s;

            builder.pose(
                0,
                2.724,
                0.085 + s * 0.031,
                0,
                () => {
                    box(metal, 0xa9_a5_a0, 0, 0, 0, 1.377, 0.168, 0.034);
                    box(metal, 0xad_24_24, 0, 0, 0.021, 1.358, 0.162, 0.015);
                    box(metal, 0xf0_f0_f3, 0, 0, 0.036, 1.248, 0.092, 0.012);
                },
                1,
                0,
                angle,
            );
        }
    });
};

export const buildSidingStreetFixtures = builder => {
    crossbuck(builder, -154.313, 48.36, -0.226);
    crossbuck(builder, -168.486, 38.484, Math.PI - 0.226);

    for (const [x, u, z, v] of sidingParkingBays) {
        gravel(builder, x, u, z, v);
    }

    const rnd = random(18_622);

    for (const [x, u] of [
        [-144.355, -61.034],
        [-51.956, 66.678],
    ]) {
        siding(builder, x, u, rnd);
    }

    for (const [x, z, a, k, offset] of sidingDisplays) {
        buildStreetBillboard(builder, x, builder.ground(x, z), z, a, k, offset);
    }

    buildRoadSignGroup(builder, sidingSigns);
};
