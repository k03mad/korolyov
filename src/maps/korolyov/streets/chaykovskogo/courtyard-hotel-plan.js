import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

// the garage on the survey is now a courtyard hotel with a shop on the ground floor
const origin = {x: -2721.05, z: 210.1, a: 1.7085118};
export const chaykovskogoPavilion = [-83.836, -2.018, -30.131, 12.784];
export const HOTEL_FRONT = 1.472;
export const HOTEL_LEFT = -23.608;
export const HOTEL_WING = 21.892;
export const HOTEL_BACK = -8.661;
export const HOTEL_RIGHT = 30.195;
export const HOTEL_END = 12.472;

const outline = points => {
    const c = Math.cos(origin.a),
        s = Math.sin(origin.a);

    return points.flatMap(([u, v]) => [
        10 * (origin.x + u * c - v * s),
        10 * (origin.z + u * s + v * c),
    ]);
};

export const addChaykovskogoHotelBuildings = (structures, apart) => {
    const [a, b, x, z] = chaykovskogoPavilion;

    const hotel = outline([
        [HOTEL_LEFT, HOTEL_BACK],
        [HOTEL_RIGHT, HOTEL_BACK],
        [HOTEL_RIGHT, HOTEL_END],
        [HOTEL_WING, HOTEL_END],
        [HOTEL_WING, HOTEL_FRONT],
        [HOTEL_LEFT, HOTEL_FRONT],
    ]);

    structures[2079] = [4, 4, ...structures[2079].slice(2, 4), hotel, null, 1, 145];
    // the single storey garage continues on the other side of the hotel wing
    const garages = [...structures[1948]];
    const plan = [...garages[4]];

    for (let i = 0; i < plan.length; i += 2) {
        const dx = plan[i] * 0.1 - origin.x,
            dz = plan[i + 1] * 0.1 - origin.z;

        const u = dx * Math.cos(origin.a) + dz * Math.sin(origin.a);

        if (u < HOTEL_RIGHT) {
            plan[i] += 10 * Math.cos(origin.a) * (HOTEL_RIGHT - u);
            plan[i + 1] += 10 * Math.sin(origin.a) * (HOTEL_RIGHT - u);
        }
    }

    garages[4] = plan;
    structures[1948] = garages;
    apart.add(2079);
    apart.add(structures.length);

    structures.push([
        4,
        2,
        0,
        '',
        outline([
            [a, b],
            [x, b],
            [x, z],
            [a, z],
        ]),
        null,
        1,
        73,
    ]);
};

export const hotelPassages = [
    [-28.391, -20.524, 16.513, -1],
    [10.106, 17.827, 16.403, 1],
];

export const hotelCanopies = [-7.335, 3.717];
export const hotelMirror = [19.445, 20.082];
export const HOTEL_SHOP_X = -19.299;
export const HOTEL_LOBBY_X = 15.234;

export const prepareChaykovskogoHotelYard = (
    cityData,
    {estate, apron, tiles, entry, pad, glow, block},
) => {
    const {f: frame, tree, railing, plantedBed} = estate(origin);
    cityData.depot = frame;

    addBuildingVolumes(cityData.architecture[2079], frame, [
        [HOTEL_LEFT, HOTEL_BACK, HOTEL_WING, HOTEL_FRONT, 14.55],
        [HOTEL_WING, HOTEL_BACK, HOTEL_RIGHT, HOTEL_END, 14.55],
    ]);

    apron(frame, -29.564, HOTEL_FRONT - 0.972, HOTEL_WING, 16.737);
    apron(frame, HOTEL_WING, HOTEL_END - 0.73, HOTEL_RIGHT, 16.327);
    apron(frame, -29.93, -3.14, HOTEL_LEFT, 9.522);

    tiles(
        frame,
        [
            [-83.961, 12.684],
            [-29.331, 12.684],
            [-29.331, 16.537],
            [-83.961, 16.725],
        ],
        'asphalt',
    );

    tiles(
        frame,
        [
            [-30.321, 12.165],
            [HOTEL_WING, 12.165],
            [HOTEL_WING, 16.521],
            [-30.321, 16.521],
        ],
        'asphalt',
    );

    for (const [x, u, z] of hotelPassages) {
        const a = x - 1.42,
            b = u + 1.51;

        entry(436, -1, 110.636 + a, 110.636 + b);

        tiles(
            frame,
            [
                [x - 0.091, z - 0.441],
                [u + 0.091, z - 0.441],
                [b, 21.341],
                [a, 21.341],
            ],
            'asphalt',
            0.013,
        );

        for (const i of [x, u]) {
            block(frame, i, z, 0.331, 0.358, 1.139, 'rail');
        }
    }

    for (const [x, u] of [
        [-30.222, -28.61],
        [-20.458, 10.067],
        [17.966, 29.748],
    ]) {
        railing(x, 16.517, u, 16.51, 0x44_45_41, 1.427, 13);
    }

    block(frame, ...hotelMirror, 0.172, 0.181, 3.547, 'rail');
    block(frame, HOTEL_SHOP_X, HOTEL_FRONT + 1.487, 2.966, 3.015, 1.311);
    block(frame, -14.483, HOTEL_FRONT + 1.458, 6.771, 1.658, 0.987, 'rail');
    block(frame, -26.215, HOTEL_FRONT - 0.376, 4.542, 5.451, 2.997);
    block(frame, 19.794, HOTEL_FRONT + 3.073, 3.711, 5.77, 2.11);
    block(frame, HOTEL_LOBBY_X, HOTEL_FRONT + 1.638, 5.742, 3.442, 0.484);

    for (const x of hotelCanopies) {
        block(frame, x, HOTEL_FRONT + 1.118, 2.71, 2.393, 1.086, 'rail');
    }

    for (const x of [HOTEL_SHOP_X, HOTEL_LOBBY_X, ...hotelCanopies]) {
        glow(frame, x, HOTEL_FRONT + 2.133, 3.074, x === HOTEL_LOBBY_X ? 0xff_bc_68 : 0xc9_f0_e2);
    }

    const [a, backEdge, b, d] = chaykovskogoPavilion;

    for (let x = a + 4; x < b; x += 10.338) {
        glow(frame, x, d + 0.482, 3.122, 0xff_e6_c6);
    }

    // stair landings above the forecourt of the glazed wing
    for (const [x, z, count, turn] of [
        [a, d, 4, 0],
        [a, backEdge, 1, Math.PI * 0.5],
    ]) {
        const len = turn ? d - backEdge : b - a;

        for (let i = 0; i < count; i++) {
            const delta = ((i * 8 + 1.5) * len) / (turn ? 8 : 28);

            block(
                frame,
                turn ? x - 0.951 : x + delta,
                turn ? z + delta : z + 0.951,
                2.42,
                1.983,
                0.497,
                'wall',
                turn,
            );
        }
    }

    // cars back up to the black railing, keeping the lane between them and the ramp clear
    pad(
        frame,
        -5.459,
        13.338,
        Math.PI,
        [true, false, false, true, false, false, true, false, true, true],
        2.837,
    );

    const pair = [
        [-21.644, 4.495, -0.274],
        [-21.017, 5.096, 0.311],
    ].map(([u, v, angle]) => [...frame.at(u, v), frame.a + angle]);

    const [x, z] = pair[0],
        stall = {x, z, a: frame.a, k: 1, code: 'rental', seed: 0.621, pair};

    cityData.rentals.push(stall);
    cityData.registry.add('street', stall);

    for (const [u, v, h] of [
        [-78.03, 18.302, 8.781],
        [-57.12, 18.2, 9.464],
        [-44.162, 18.416, 8.674],
        [-16.717, 18.138, 8.913],
        [-10.412, 18.133, 9.934],
        [-1.171, 18.265, 10.743],
        [6.212, 18.361, 8.666],
        [21.755, 17.363, 10.261],
        [23.844, 18.352, 10.32],
    ]) {
        tree(u, v, h, 0, true);

        for (let i = 0; i < 3; i++) {
            plantedBed(u + i * 0.517 - 0.318, v - 0.594, 0.717 + i * 0.127, 3);
        }
    }
};
