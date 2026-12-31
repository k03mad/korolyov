import {addVergeGuardrail} from '../../roads/guardrails.js';

import {getGreenwayPoint} from './ravine-terrain.js';

// the pavement changes sides at the zebra between the two building sites
export const FOREST_WALK_CROSSING = 506.45;

export const isForestShoulder = (d, side) => {
    if (d < 5.231) {
        return true;
    }

    return side < 0
        ? d < FOREST_WALK_CROSSING - 2.53
        : d > FOREST_WALK_CROSSING + 2.53 && d < 883.34;
};

// only the foot and cycle tracks reach the zebra on the road across Losiny Ostrov
export const shortenForestDrives = links => {
    links[852][5].splice(0, 2, -16_699, 7970);
    links[69][5].splice(-4, 4, -16_597, 8266);
    links[69][6][1] = links[69][5].length / 2 - 1;
};

export const prepareGreenwayAccess = (cityData, frame, block) => {
    const {plan} = cityData;
    const gates = [];
    const blocks = [];
    const highway = plan.roads[753];

    for (const [d, offset, w] of [
        [196.64, -7.72, 8.35],
        [195.54, 8.62, 8.64],
    ]) {
        const p = highway.at(d, offset);
        const f = frame(p.x, p.z, p.a - Math.PI / 2);
        block(f, 0, 0, w, 0.123, 1.02, 'rail');
        gates.push({f, w});
    }

    for (const [u, d, a] of [
        [23.93, 1609.83, -0.314],
        [27.83, 1609.74, -0.387],
        [23.74, 1628.64, -0.42],
        [27.29, 1628.78, 0.728],
    ]) {
        const f = frame(...getGreenwayPoint(u, d), a);
        block(f, 0, 0, 2.38, 0.497, 0.626, 'rail');
        blocks.push(f);
    }

    // the road crosses the conduits on a short concrete slab, west of the zebra
    const supports = [];
    const road = plan.roads[59];
    const end = road.length;

    for (const s of [-1, 1]) {
        addVergeGuardrail(cityData, 59, end - 82.16, end - 5.73, s * 4.429);
        addVergeGuardrail(cityData, 861, 6.12, 53.79, s * 4.438);

        const p = road.at(end - 37.45, s * 5.384);
        const f = frame(p.x, p.z, p.a);
        block(f, 0, 0, 1.652, 36.73, 0.521, 'rail');
        supports.push(f);
    }

    return {gates, blocks, supports};
};

const red = 0xb9_28_16;
const white = 0xec_eb_e2;

const low = i => 0.186 + (0.748 * i) / 6;

const accessGate = (builder, w) => {
    const {box, metal, rod} = builder;

    for (const x of [-w * 0.5, w * 0.5]) {
        box(metal, red, x, 0.46, 0, 0.104, 1.071, 0.098);
        box(metal, 0x6a_64_5e, x, 0.988, 0, 0.117, 0.022, 0.111);
        box(metal, 0x61_5c_51, x, 0, 0, 0.17, 0.068, 0.181);
    }

    const at = (i, h) => [w * (i / 6 - 0.5), h, 0];

    for (let i = 0; i < 6; i++) {
        const color = i % 2 ? white : red;
        rod(metal, color, at(i, 0.934), at(i + 1, 0.934), 0.058, 0.061);
        rod(metal, color, at(i, low(i)), at(i + 1, low(i + 1)), 0.05, 0.05);

        if (i > 0) {
            rod(metal, color, at(i, low(i)), at(i, 0.934), 0.045, 0.047);
        }
    }

    for (const h of [0.185, 0.919]) {
        box(metal, 0x6c_5e_4d, -w * 0.5, h, 0.015, 0.153, 0.104, 0.14);
    }
};

const concreteBarrier = builder => {
    const {concrete, box, rod, metal} = builder;
    box(concrete, 0xa5_9c_8c, 0, -0.045, 0, 2.38, 0.183, 0.494);

    for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 0.595;
        const tint = i % 2 ? 0xdb_dc_d5 : 0xb0_48_37;
        box(concrete, tint, x, 0.308, 0, 0.596, 0.577, 0.331);

        for (const s of [-1, 1]) {
            builder.pose(
                x,
                0.286,
                0.187 * s,
                0,
                () => box(concrete, tint, 0, 0, 0, 0.596, 0.617, 0.061),
                1,
                0.135 * s,
            );
        }
    }

    builder.level(57);

    for (const x of [-0.778, 0.778]) {
        builder.line(
            metal,
            0x67_60_55,
            [
                [x - 0.069, 0.587, 0],
                [x - 0.048, 0.661, 0],
                [x + 0.048, 0.661, 0],
                [x + 0.069, 0.587, 0],
            ],
            0.019,
        );

        rod(metal, 0x64_56_48, [x - 0.052, 0.602, 0], [x + 0.052, 0.602, 0], 0.022, 0.022);
    }

    builder.level();
};

export const buildGreenwayAccess = (site, access) => {
    for (const {f, w} of access.gates) {
        site(f, builder => accessGate(builder, w), 194);
    }

    for (const f of access.supports) {
        site(
            f,
            builder => {
                const {box, concrete, metal} = builder;

                for (let j = 0; j < 8; j++) {
                    const z = (j - 3.5) * 4.59;
                    const y = builder.ground(0, z);
                    box(concrete, 0xa4_9e_92, 0, y - 0.369, z, 1.63, 1.565, 4.582);
                    box(concrete, 0xc0_bb_a8, 0, y + 0.444, z, 1.68, 0.083, 4.579);

                    for (const s of [-1, 1]) {
                        box(metal, 0x6a_64_54, s * 0.546, y + 0.483, z, 0.188, 0.027, 0.221);
                    }
                }
            },
            219,
            20,
        );
    }

    for (const f of access.blocks) {
        site(f, concreteBarrier, 179);
    }
};
