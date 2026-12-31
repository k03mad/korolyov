import {getCountryFront} from '../../../../city/architecture/country-house.js';

import {countryHouses} from './houses.js';
import {forEachOrchardFence, plantGardenLanes} from './orchards.js';

const brown = 0x7d_46_36;
const cherry = 0x8e_39_37;
const sand = 0xb5_88_52;
const iron = 0x6e_78_73;
const green = 0x3e_65_54;
const brick = 0xb5_6d_4e;

// distance along the lane, signed setback, material and position of the wicket or garage
const boundaries = [
    [2630, 0.17, 23.483, 3.456, brown, 14.265],
    [2630, 23.483, 37.344, 3.456, 0x6d_42_36, 31.243, '10'],
    [2630, 37.344, 71.76, 3.456, 0x38_51_4b, 0, '', 'log'],
    [2630, 71.76, 81.652, 3.456, 0x38_51_4b, 77.915, '8', 'log'],
    [2630, 81.652, 113.224, 3.456, 0x38_51_4b, 0, '', 'log'],
    [2630, 0.657, 8.398, -3.558, iron, 4.528],
    [2630, 8.398, 17.146, -3.558, brick, 12.715, '', 'garage'],
    [2630, 17.146, 26.171, -3.558, brick, 21.917, '14', 'brick'],
    [2630, 26.171, 37.411, -3.558, cherry],
    [2630, 64.99, 76.134, -4.233, sand],
    [2630, 76.134, 85.729, -4.233, sand, 81.462, '6', 'garage'],
    [2630, 85.729, 91.575, -4.233, sand],
    [2630, 91.575, 104.215, -3.242, 0xb0_64_38, 100.141, '6А'],
    [2630, 104.215, 113.265, -3.242, brick, 108.731, '', 'garage'],
    [2630, 113.265, 117.751, -3.242, 0xa4_63_38],
    [2629, 52.213, 74.264, -4.867, brown, 65.156, '1'],
    [2629, 74.264, 89.637, -4.867, 0x96_58_47, 80.572, '', 'garage'],
    [2629, 89.637, 116.87, -4.867, green, 112.479, '5Б'],
    [2629, 116.87, 147.486, -4.867, green, 138.742, '5'],
    [2629, 147.486, 157.71, -4.867, green, 152.191, '', 'garage'],
    [2629, 157.71, 182.795, -4.867, green, 175.873, '5А'],
    [2629, 56.363, 83.165, 4.157, iron, 68.137, '2'],
    [2629, 83.165, 105.849, 4.157, green, 93.279, '4'],
    [2629, 105.849, 118.335, 4.157, green],
    [2629, 131.094, 146.788, 4.248, 0x38_51_4b, 0, '', 'log'],
    [2629, 146.788, 172.195, 4.248, green],
    [2676, 31.981, 56.726, -3.312, brown],
    [2676, 56.726, 90.056, -3.312, brown, 65.982, '1'],
    [2676, 90.056, 112.581, -3.312, 0x89_47_39, 98.476, '3', 'pickets'],
    [2676, 112.581, 122.577, -3.312, 0x6c_3c_34, 117.515, '', 'garage'],
    [2676, 122.577, 154.873, -3.312, 0x79_3e_34, 146.623, '5'],
    [2676, 154.873, 190.342, -3.312, brown, 184.616],
    [2676, 101.577, 123.688, 3.716, 0x84_5a_44, 112.135, '2'],
    [2676, 123.688, 133.918, 3.716, 0xea_e1_d5, 128.717, '', 'garage'],
    [2676, 133.918, 156.772, 3.716, 0x97_87_71, 142.79, '2Б'],
    [2676, 156.772, 173.543, 3.716, iron, 164.414, '2А'],
    [2676, 173.543, 193.455, 3.716, 0xa6_a8_a0, 183.77, '4'],
    [2681, 2.911, 23.67, 2.637, 0x85_91_8c, 13.553],
    [2681, 23.67, 46.116, 2.637, brown, 36.73, '7'],
    [2681, 46.116, 76.75, 2.637, brown, 55.589, '5А'],
    [2681, 1.66, 35.585, -2.628, 0x8d_93_87, 6.239, '13'],
    [2681, 35.585, 77.13, -2.628, 0xa5_ad_a0, 59.432],
    [2679, 36.745, 79.136, -3.446, green, 57.27, '9'],
    [2679, 79.136, 99.656, -3.446, 0x8a_51_43, 93.616, '11'],
    [2679, 116.331, 168.57, -3.446, 0x86_37_36, 155.188, '19'],
];

export const getLaneFenceHeight = kind =>
    ({pickets: 1.577, log: 1.964, wood: 1.595})[kind] ?? 1.945;

export const forEachLaneStructure = (plan, visit) => {
    forEachOrchardFence(visit);

    for (const [id, start, end, offset, color, gate, number, kind] of boundaries) {
        const road = plan.roads[id];
        const garage = kind === 'garage';
        const span = garage ? 3.019 : 1.824;
        const points = gate ? [start, gate - span, gate + span, end] : [start, end];

        for (let i = 1; i < points.length; i++) {
            const entrance = i === 2;
            const a = road.at(points[i - 1], offset);
            const b = road.at(points[i], offset);

            const frame = {
                x: (a.x + b.x) / 2,
                z: (a.z + b.z) / 2,
                a: Math.atan2(b.z - a.z, b.x - a.x) + (offset > 0 ? Math.PI : 0),
            };

            const w = Math.hypot(b.x - a.x, b.z - a.z);

            visit(frame, w, {
                color,
                gate: entrance,
                number: entrance ? number : null,
                garage: garage && entrance,
                kind,
                road,
                id,
                offset,
                d: gate,
            });
        }
    }
};

export const endGate = {x: -533.49, z: -2208.17, a: 0.065};

export const prepareGardenLanes = (cityData, {estate, block, frame, apron, entry, path}) => {
    for (const [id, style] of countryHouses) {
        const {a, d} = getCountryFront(cityData.architecture[id], style.turn);
        const {f, plantedBed} = estate(id, a + (style.backDoor ? Math.PI : 0));
        const x = style.door;
        block(f, x, d / 2 + 0.696, 1.716, 1.382, 0.457);
        path(f, x, d / 2 + 0.135, x, d / 2 + 2.214, 1.599, 1);
        plantedBed(x + 1.336, d / 2 + 0.702, 0.647, 2, 1.221);
    }

    plantGardenLanes(cityData, estate);
    block(frame(endGate.x, endGate.z, endGate.a), 0, 0, 7.17, 0.143, 1.944, 'rail');

    forEachLaneStructure(cityData.plan, (f, w, {gate, garage, id, offset, road, d, kind}) => {
        const axes = frame(f.x, f.z, f.a);

        if (garage) {
            block(axes, 0, -2.824, w, 5.631, 2.72);
        } else {
            block(axes, 0, 0, w, 0.128, getLaneFenceHeight(kind), 'rail');
        }

        if (gate) {
            apron(axes, -w / 2, -0.247, w / 2, Math.abs(offset) - road.half + 0.043);
            entry(id, Math.sign(offset), d - w / 2, d + w / 2);
        }
    });
};
