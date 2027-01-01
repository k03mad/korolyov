import {podlipkiStationAxis} from './concourse-plan.js';

export const southShopOutline = [
    [66.104, 31.323],
    [85.252, 31.323],
    [85.252, 36.654],
    [66.104, 36.654],
];

export const southStairOutline = [
    [85.573, 31.086],
    [96.13, 31.086],
    [96.13, 36.419],
    [85.573, 36.419],
];

export const addWestStairwell = add => {
    add({
        origin: podlipkiStationAxis,
        loop: [
            [47.456, 31.264],
            [64.917, 31.264],
            [64.917, 36.651],
            [47.456, 36.651],
        ],
        kind: 9,
        height: 3.437,
    });
};

// the two pairs of stairs descend from opposite ends of the station canopies
export const prepareStationUnderpass = (cityData, {frame, block, glow}) => {
    cityData.podlipkiStairs = [2597, 2598, 15_179, 2439].map(id => {
        const building = cityData.architecture[id];
        const fromEast = id === 2598 || id === 2439;
        const f = frame(building.x, building.z, building.a + (fromEast ? Math.PI : 0));
        const half = building.w * 0.5 - 0.545;
        const radius = building.l * 0.5 - 0.397;
        block(f, 0, 0, 2 * half + 0.143, 2 * radius + 0.184, 3.407);
        glow(f, 0.613 - half, 0, 2.553, 0xff_f1_ce);
        return {f, half, radius};
    });

    const seats = [];
    const axis = cityData.podlipki;

    const bench = (x, z, a) => {
        seats.push([x, z, a]);
        block(axis, x, z, 5.787, 0.634, 0.46, 'wall', a);

        for (const end of [-1, 1]) {
            block(axis, x + end * 2.844, z + end * Math.sin(a) * 2.844, 0.49, 0.49, 0.684);
        }
    };

    for (const dir of [-1, 1]) {
        for (const lane of [-1, 1]) {
            bench(76.29 + dir * 4.68, -32.211 + lane * 1.418 - dir * 0.088, -0.019);
        }
    }

    for (const x of [52.104, 60.698, 90.841]) {
        bench(x, 37.472, 0);
    }

    for (const x of [67.932, 72.833, 76.929, 82.362]) {
        glow(axis, x, 37.177, 2.824, 0xff_e8_c2);
    }

    cityData.podlipkiSeats = seats;
};
