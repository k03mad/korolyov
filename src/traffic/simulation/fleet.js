import {rect} from '../../core/planar.js';

import {lanes} from './lane-geometry.js';

export const PEOPLE_CARRIER = 13;
export const BOX_TRUCK = 14;
export const DUMP_TRUCK = 15;
export const FUEL_TRUCK = 16;

// distances are measured from the centre of the collision box. Masses are in tonnes
export const fleetSpec = {
    [PEOPLE_CARRIER]: {
        w: 1.904,
        l: 4.904,
        h: 1.97,
        mass: 2.182,
        front: 1.547,
        rear: 1.453,
        tyre: 0.34,
        track: 0.822,
        head: 0.694,
        beam: 0.89,
        rearX: 0.82,
        tail: 0.986,
        pace: 0.956,
    },
    [BOX_TRUCK]: {
        w: 2.154,
        l: 5.683,
        h: 3.064,
        mass: 3.314,
        front: 1.781,
        rear: 1.364,
        tyre: 0.354,
        track: 0.884,
        head: 0.722,
        beam: 0.944,
        rearX: 0.842,
        tail: 0.688,
        pace: 0.876,
    },
    [DUMP_TRUCK]: {
        w: 2.521,
        l: 6.715,
        h: 3.068,
        mass: 18.75,
        front: 2.018,
        rear: 1.832,
        tandem: 0.66,
        tyre: 0.533,
        track: 1.031,
        head: 0.907,
        beam: 0.736,
        rearX: 1.022,
        tail: 0.842,
        pace: 0.806,
    },
    [FUEL_TRUCK]: {
        w: 2.535,
        l: 8.53,
        h: 3.51,
        mass: 22.49,
        front: 2.931,
        rear: 2.002,
        tandem: 0.66,
        tyre: 0.533,
        track: 1.031,
        head: 0.907,
        beam: 0.736,
        rearX: 1.019,
        tail: 0.841,
        pace: 0.746,
    },
};

const van = [
    0x26_35_42, 0xe3_e5_e4, 0xb8_be_c3, 0x64_6e_79, 0x34_3b_4f, 0x74_2f_2a, 0xec_e9_e3, 0x22_21_24,
];

const truck = [0xee_e9_e4, 0xe7_e6_da, 0xca_cd_d2, 0xf6_f5_ea, 0x41_7c_b3, 0x42_52_65, 0xeb_ec_e4];
const tipper = [0xd6_5c_21, 0xea_70_19, 0xc7_5d_22, 0x3f_78_aa, 0xe8_79_22];

export const configureFleet = (vehicle, kind, n) => {
    const spec = fleetSpec[kind];
    let colors;

    if (kind === PEOPLE_CARRIER) {
        colors = van;
    } else {
        colors = kind === BOX_TRUCK ? truck : tipper;
    }

    return Object.assign(vehicle, rect(0, 0, spec.w, spec.l), {
        kind,
        height: spec.h,
        steer: 0,
        lean: 0,
        col: kind === FUEL_TRUCK ? 0xf0_68_18 : colors[n % colors.length],
        spec,
    });
};

// the two end loops close the highway at the boundary of the model
export const isThroughRoad = road => road.rim || road.id === 3036 || road.id === 3040;

export const getTruckLane = edge => {
    const n = lanes(edge.road, edge.dir);

    if (edge.moves) {
        for (const [next, lines] of edge.moves) {
            if (isThroughRoad(next.road) && next !== edge.reverse && !next.wrongWay) {
                const i = lines.findLastIndex(lane => lane >= 0);

                if (i !== -1) {
                    return i;
                }
            }
        }
    }

    return n - 1;
};

// replace occasional cars in the existing stream, without filling any extra lane
export const configureLocalFleet = (vehicle, edge, random, seed) => {
    if (vehicle.kind > 2 || vehicle.taxi || vehicle.trip) {
        return;
    }

    const {road} = edge;
    const k = random(seed + Math.imul(vehicle.id, 6841));
    const n = Math.floor(random(seed + Math.imul(vehicle.id, 2551)) * 65_536);

    if (k < 0.168 && road.rim && !edge.wrongWay) {
        return configureFleet(vehicle, DUMP_TRUCK, n);
    }

    if (k > (road.rim ? 0.168 : 0) + 0.196) {
        return;
    }

    const delivery =
        k < (road.rim ? 0.241 : 0.079) &&
        road.width > 6.23 &&
        road.rank >= 1 &&
        !road.dirt &&
        !road.local;

    configureFleet(vehicle, delivery ? BOX_TRUCK : PEOPLE_CARRIER, n);
};
